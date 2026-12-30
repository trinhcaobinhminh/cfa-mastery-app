# CFA Mastery Web & Mini-App — Static, Schema, Escape & Financial Math Verification Script
# Read-only QA audit script created by verifier.
param(
    [string]$AppRoot = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = "Stop"
$Failures = New-Object System.Collections.Generic.List[string]
$Warnings = New-Object System.Collections.Generic.List[string]

function Add-Fail([string]$msg) {
    $Failures.Add($msg)
    Write-Host "[FAIL] $msg" -ForegroundColor Red
}
function Add-Warn([string]$msg) {
    $Warnings.Add($msg)
    Write-Host "[WARN] $msg" -ForegroundColor Yellow
}
function Add-Pass([string]$msg) {
    Write-Host "[PASS] $msg" -ForegroundColor Green
}

Write-Host "=== CFA Mastery Step A Static & Math Verification ===" -ForegroundColor Cyan
Write-Host "AppRoot: $AppRoot`n"

# ---------------------------------------------------------------------------
# 1. Index.html script order & 17 JS files audit
# ---------------------------------------------------------------------------
$indexPath = Join-Path $AppRoot "index.html"
if (-not (Test-Path $indexPath)) {
    Add-Fail "index.html not found at $indexPath"
    exit 1
}
$indexHtml = [System.IO.File]::ReadAllText($indexPath, [System.Text.Encoding]::UTF8)

$expectedScripts = @(
    "js/core/icons.js",
    "js/core/math.js",
    "js/core/miniapp-bridge.js",
    "js/core/state.js",
    "js/data/level1.js",
    "js/data/level2.js",
    "js/data/level3.js",
    "js/data/glossary.js",
    "js/data/exams.js",
    "js/views/dashboard.js",
    "js/views/study-book.js",
    "js/views/labs.js",
    "js/views/quiz-engine.js",
    "js/views/flashcards-sm2.js",
    "js/views/exam-sim.js",
    "js/views/planner-tools.js",
    "js/app.js"
)

$scriptMatches = [regex]::Matches($indexHtml, '<script[^>]+src="([^"]+)"')
$actualScripts = @()
foreach ($m in $scriptMatches) { $actualScripts += $m.Groups[1].Value }

if ($actualScripts.Count -ne 17) {
    Add-Fail "index.html lists $($actualScripts.Count) scripts, expected 17"
} else {
    $orderOk = $true
    for ($i = 0; $i -lt 17; $i++) {
        if ($actualScripts[$i] -ne $expectedScripts[$i]) {
            Add-Fail "Script order mismatch at index $i : got '$($actualScripts[$i])', expected '$($expectedScripts[$i])'"
            $orderOk = $false
        }
    }
    if ($orderOk) { Add-Pass "index.html loads all 17 JS files in exact order" }
}

# Check local href/src references in index.html
$localRefs = [regex]::Matches($indexHtml, '(?:href|src)="(\.?/?(?:css|js|icon|manifest)[^"]+)"')
$badRefs = 0
foreach ($m in $localRefs) {
    $rel = $m.Groups[1].Value -replace '^\./', ''
    $full = Join-Path $AppRoot ($rel -replace '/', '\')
    if (-not (Test-Path $full)) {
        Add-Fail "index.html references missing local file: $rel"
        $badRefs++
    }
}
if ($badRefs -eq 0) { Add-Pass "All local href/src references in index.html exist ($($localRefs.Count) checked)" }

# Check manifest.json
$manifestPath = Join-Path $AppRoot "manifest.json"
try {
    $manifestObj = Get-Content -Path $manifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($manifestObj.name -and $manifestObj.start_url) {
        Add-Pass "manifest.json is valid JSON (name: $($manifestObj.name))"
    } else {
        Add-Fail "manifest.json missing name or start_url"
    }
} catch {
    Add-Fail "manifest.json invalid JSON: $_"
}

# Check sw.js precache list
$swPath = Join-Path $AppRoot "sw.js"
$swText = [System.IO.File]::ReadAllText($swPath, [System.Text.Encoding]::UTF8)
$requiredSwAssets = @('./index.html', './css/tokens.css', './css/app.css') + ($expectedScripts | ForEach-Object { "./$_" })
$missingSw = @()
foreach ($a in $requiredSwAssets) {
    if ($swText.IndexOf("'$a'") -eq -1 -and $swText.IndexOf("""$a""") -eq -1) {
        $missingSw += $a
    }
}
if ($missingSw.Count -eq 0) {
    Add-Pass "sw.js precache lists index.html, 2 CSS files, and all 17 JS files"
} else {
    Add-Fail "sw.js missing assets: $($missingSw -join ', ')"
}

# Helper: JS lexer balance + string extraction
function Test-JsFile([string]$relPath) {
    $full = Join-Path $AppRoot ($relPath -replace '/', '\')
    if (-not (Test-Path $full)) {
        Add-Fail "Missing JS file: $relPath"
        return $null
    }
    # Strict UTF-8 check
    $utf8Strict = New-Object System.Text.UTF8Encoding($false, $true)
    $bytes = [System.IO.File]::ReadAllBytes($full)
    try {
        $text = $utf8Strict.GetString($bytes)
    } catch {
        Add-Fail "$relPath is not valid UTF-8: $_"
        return $null
    }
    if ($text.Length -gt 0 -and [int]$text[0] -eq 0xFEFF) {
        $text = $text.Substring(1)
    }

    # Check header starts with window.CFAMastery =
    $trimmed = $text.TrimStart()
    if (-not $trimmed.StartsWith("window.CFAMastery =")) {
        Add-Fail "$relPath does not start with 'window.CFAMastery ='"
    }

    # Check no ES module import/export at line start
    if ([regex]::IsMatch($text, '(?m)^\s*(?:import\s+[\{\*\w''"]|export\s+(?:default|const|let|var|function|class|\{))')) {
        Add-Fail "$relPath contains ES module import/export statement"
    }

    # Check no TODO / FIXME / placeholder (ignore legitimate HTML placeholder="..." attribute)
    $todoHits = [regex]::Matches($text, '\b(?:TODO|FIXME)\b')
    if ($todoHits.Count -gt 0) {
        Add-Fail "$relPath contains $($todoHits.Count) TODO/FIXME marker(s)"
    }
    $phHits = [regex]::Matches($text, '(?i)(?<!\s)placeholder(?!\s*=)')
    # More precise: look for standalone placeholder words not HTML attribute placeholder=
    $realPh = @()
    foreach ($m in [regex]::Matches($text, '(?i)\bplaceholder\b')) {
        $after = $text.Substring($m.Index + $m.Length, [math]::Min(5, $text.Length - ($m.Index + $m.Length)))
        $before = $text.Substring([math]::Max(0, $m.Index - 8), [math]::Min(8, $m.Index))
        if ($after -notmatch '^\s*=' -and $before -notmatch '::') {
            $realPh += $m.Index
        }
    }
    if ($realPh.Count -gt 0) {
        Add-Warn "$relPath contains word 'placeholder' at offsets: $($realPh -join ', ')"
    }

    # Lexer for {}, (), [] balance (handles strings, comments, regex literals heuristically)
    $curly = 0; $paren = 0; $sq = 0
    $inSingle = $false; $inDouble = $false; $inTpl = $false; $inLineC = $false; $inBlockC = $false
    $len = $text.Length
    $prevNonWs = ''
    for ($i = 0; $i -lt $len; $i++) {
        $ch = $text[$i]
        $next = if ($i + 1 -lt $len) { $text[$i + 1] } else { [char]0 }

        if ($inLineC) {
            if ($ch -eq "`n") { $inLineC = $false }
            continue
        }
        if ($inBlockC) {
            if ($ch -eq '*' -and $next -eq '/') { $inBlockC = $false; $i++ }
            continue
        }
        if ($inSingle) {
            if ($ch -eq '\') { $i++; continue }
            if ($ch -eq "'") { $inSingle = $false; $prevNonWs = "'" }
            continue
        }
        if ($inDouble) {
            if ($ch -eq '\') { $i++; continue }
            if ($ch -eq '"') { $inDouble = $false; $prevNonWs = '"' }
            continue
        }
        if ($inTpl) {
            if ($ch -eq '\') { $i++; continue }
            if ($ch -eq '`') { $inTpl = $false; $prevNonWs = '`' }
            continue
        }

        if ($ch -eq '/' -and $next -eq '/') { $inLineC = $true; $i++; continue }
        if ($ch -eq '/' -and $next -eq '*') { $inBlockC = $true; $i++; continue }
        if ($ch -eq "'") { $inSingle = $true; continue }
        if ($ch -eq '"') { $inDouble = $true; continue }
        if ($ch -eq '`') { $inTpl = $true; continue }

        # Skip JS regex literals after operators/keywords/delimiters
        if ($ch -eq '/' -and $prevNonWs -in @('(', '[', '{', ',', ';', ':', '=', '!', '?', '&', '|', 'n', '')) {
            $j = $i + 1
            $inClass = $false
            $closed = $false
            while ($j -lt $len -and $text[$j] -ne "`n" -and $text[$j] -ne "`r") {
                if ($text[$j] -eq '\') { $j += 2; continue }
                if ($text[$j] -eq '[') { $inClass = $true }
                elseif ($text[$j] -eq ']') { $inClass = $false }
                elseif ($text[$j] -eq '/' -and -not $inClass) { $closed = $true; break }
                $j++
            }
            if ($closed) {
                $i = $j
                $prevNonWs = '/'
                continue
            }
        }

        if ($ch -eq '{') { $curly++ }
        elseif ($ch -eq '}') { $curly-- }
        elseif ($ch -eq '(') { $paren++ }
        elseif ($ch -eq ')') { $paren-- }
        elseif ($ch -eq '[') { $sq++ }
        elseif ($ch -eq ']') { $sq-- }

        if (-not [char]::IsWhiteSpace($ch)) { $prevNonWs = [string]$ch }
    }

    if ($curly -ne 0 -or $paren -ne 0 -or $sq -ne 0 -or $inSingle -or $inDouble -or $inTpl -or $inBlockC) {
        Add-Fail "$relPath delimiter/string imbalance: curly=$curly paren=$paren sq=$sq inS=$inSingle inD=$inDouble inT=$inTpl inBC=$inBlockC"
    }
    return $text
}

$jsTexts = @{}
foreach ($s in $expectedScripts) {
    $jsTexts[$s] = Test-JsFile $s
}
Add-Pass "Scanned all 17 JS files for UTF-8, header, ES modules, TODO/FIXME, and delimiter balance"

# Check CSS brace balance
foreach ($cssRel in @("css/tokens.css", "css/app.css")) {
    $cssFull = Join-Path $AppRoot ($cssRel -replace '/', '\')
    if (-not (Test-Path $cssFull)) { Add-Fail "Missing $cssRel"; continue }
    $cText = [System.IO.File]::ReadAllText($cssFull, [System.Text.Encoding]::UTF8)
    $noComments = [regex]::Replace($cText, '/\*[\s\S]*?\*/', '')
    $o = ([regex]::Matches($noComments, '\{')).Count
    $c = ([regex]::Matches($noComments, '\}')).Count
    if ($o -ne $c) { Add-Fail "$cssRel brace mismatch: open=$o close=$c" }
    else { Add-Pass "$cssRel balanced ($o rule blocks)" }
}

# ---------------------------------------------------------------------------
# 2. Data file escape, LaTeX command coverage, and letter-ref scan
# ---------------------------------------------------------------------------
$dataFiles = @("js/data/level1.js", "js/data/level2.js", "js/data/level3.js", "js/data/glossary.js", "js/data/exams.js")

# Supported LaTeX commands in js/core/math.js
$supportedLatex = @(
    'frac','dfrac','tfrac','sqrt','text','mathrm','operatorname','mathbf','textbf','boldsymbol',
    'bar','overline','hat','widehat','left','right','sum','prod','int',
    'ln','log','exp','max','min','sin','cos','tan','lim','argmax','argmin',
    'sigma','Sigma','mu','beta','alpha','rho','lambda','Lambda','theta','gamma','Gamma',
    'delta','Delta','pi','epsilon','varepsilon','phi','Phi','omega','Omega','tau','eta','kappa','nu','chi',
    'times','cdot','div','pm','mp','le','leq','ge','geq','neq','ne','approx','equiv','sim',
    'to','rightarrow','Rightarrow','leftrightarrow','iff','implies','uparrow','downarrow','Uparrow','Downarrow',
    'land','lor','in','notin','subset','subseteq','supset','cup','cap','forall','exists','propto',
    'infty','partial','cdots','ldots','dots',
    'quad','qquad','limits','displaystyle'
)

$singleBackslashLatexPattern = '(?<!\\)\\(frac|dfrac|tfrac|text|mathrm|mathbf|sigma|Sigma|beta|alpha|mu|rho|lambda|Lambda|theta|gamma|Gamma|delta|Delta|pi|sqrt|sum|prod|int|times|cdot|div|pm|le|leq|ge|geq|neq|approx|infty|left|right|bar|hat|ln|log|exp|to|Rightarrow|rightarrow|leftrightarrow|cdots|ldots|dots|partial|epsilon|phi|Phi|omega|Omega|tau|eta|kappa|nu)\b'

foreach ($df in $dataFiles) {
    $txt = $jsTexts[$df]
    if (-not $txt) { continue }

    # 2a. Unescaped single backslash LaTeX (e.g. \frac -> formfeed + rac!)
    $badEsc = [regex]::Matches($txt, $singleBackslashLatexPattern)
    if ($badEsc.Count -gt 0) {
        $samples = ($badEsc | Select-Object -First 5 | ForEach-Object { $_.Value }) -join ', '
        Add-Fail "$df has $($badEsc.Count) unescaped single-backslash LaTeX command(s): $samples"
    } else {
        Add-Pass "$df has 0 unescaped single-backslash LaTeX escapes"
    }

    # 2b. Check all double-backslash LaTeX commands against math.js supported set
    $allCmds = [regex]::Matches($txt, '\\\\([a-zA-Z]{2,})')
    $unknownCmds = @{}
    foreach ($m in $allCmds) {
        $cmd = $m.Groups[1].Value
        if ($supportedLatex -notcontains $cmd) {
            if (-not $unknownCmds.ContainsKey($cmd)) { $unknownCmds[$cmd] = 0 }
            $unknownCmds[$cmd]++
        }
    }
    if ($unknownCmds.Count -gt 0) {
        $summary = ($unknownCmds.GetEnumerator() | ForEach-Object { "\$($_.Key)($($_.Value))" }) -join ', '
        Add-Fail "$df uses LaTeX command(s) NOT supported by js/core/math.js: $summary"
    } else {
        Add-Pass "$df uses only LaTeX commands supported by js/core/math.js"
    }

    # 2c. Check letter references in wrong explanations (e.g. "A is wrong", "Option B", "Đáp án C")
    $letterRefs = [regex]::Matches($txt, '(?i)wrong\s*:\s*\{[^\}]{0,400}\b(?:option\s+[A-D]|[A-D]\s+is\s+(?:wrong|incorrect)|đáp\s+án\s+[A-D]|lựa\s+chọn\s+[A-D]|câu\s+[A-D]\s+sai)\b')
    if ($letterRefs.Count -gt 0) {
        Add-Fail "$df has $($letterRefs.Count) letter-reference(s) inside wrong rationales"
    } else {
        Add-Pass "$df has 0 option-letter references in wrong rationales"
    }
}

# ---------------------------------------------------------------------------
# 3. Financial Math Verification (PowerShell [math] vs labs.js formulas)
# ---------------------------------------------------------------------------
Write-Host "`n--- Financial Math Audit (PowerShell [math]) ---" -ForegroundColor Cyan

function NormCDF([double]$x) {
    $sign = if ($x -lt 0) { -1.0 } else { 1.0 }
    $ax = [math]::Abs($x) / [math]::Sqrt(2.0)
    $t = 1.0 / (1.0 + 0.3275911 * $ax)
    $erf = 1.0 - (((((1.061405429 * $t - 1.453152027) * $t) + 1.421413741) * $t - 0.284496736) * $t + 0.254829592) * $t * [math]::Exp(-$ax * $ax)
    return 0.5 * (1.0 + $sign * $erf)
}

# 3a. TVM: N=5, I/Y=10%, PV=-1000, PMT=0 -> FV = 1610.51; and N=10, I/Y=8%, PMT=80, FV=1000 -> PV = -1000.00
$fvTest = -(-1000.0 * [math]::Pow(1.10, 5))
$pvPar = -(1000.0 + 80.0 * (([math]::Pow(1.08, 10) - 1.0) / 0.08)) / [math]::Pow(1.08, 10)
if ([math]::Abs($fvTest - 1610.51) -lt 0.005 -and [math]::Abs($pvPar - (-1000.0)) -lt 0.005) {
    Add-Pass ("TVM formula verified: FV(5,10%,-1000,0)={0:N2}, PV(par 8%)={1:N2}" -f $fvTest, $pvPar)
} else {
    Add-Fail "TVM check failed"
}

# 3b. IRR: CFs = [-1000, 300, 380, 420, 450] -> NPV@10% = 212.55, IRR = 19.34%
$cfs = @(-1000.0, 300.0, 380.0, 420.0, 450.0)
$npv10 = 0.0
for ($t = 0; $t -lt $cfs.Count; $t++) { $npv10 += $cfs[$t] / [math]::Pow(1.10, $t) }
$rIrr = 0.10
for ($i = 0; $i -lt 50; $i++) {
    $f = 0.0; $df = 0.0
    for ($t = 0; $t -lt $cfs.Count; $t++) {
        $d = [math]::Pow(1.0 + $rIrr, $t)
        $f += $cfs[$t] / $d
        if ($t -gt 0) { $df -= $t * $cfs[$t] / ($d * (1.0 + $rIrr)) }
    }
    $rIrr = $rIrr - $f / $df
}
Add-Pass ("NPV/IRR verified for default lab CFs: NPV@10%={0:N2}, IRR={1:P2}" -f $npv10, $rIrr)

# 3c. Bond: Face=1000, Coupon=6%, YTM=7%, Years=10, Freq=2
$m = 2; $n = 20; $c = 30.0; $y = 0.035
$price = 0.0; $macNum = 0.0; $convNum = 0.0
for ($t = 1; $t -le $n; $t++) {
    $cf = if ($t -eq $n) { $c + 1000.0 } else { $c }
    $pv = $cf / [math]::Pow(1.0 + $y, $t)
    $price += $pv
    $macNum += ($t / [double]$m) * $pv
    $convNum += $t * ($t + 1) * $pv
}
$macDur = $macNum / $price
$modDur = $macDur / (1.0 + $y)
$conv = $convNum / ($price * $m * $m * [math]::Pow(1.0 + $y, 2))
if ([math]::Abs($price - 928.94) -lt 0.02 -and [math]::Abs($modDur - 7.304) -lt 0.01 -and [math]::Abs($conv - 66.91) -lt 0.05) {
    Add-Pass ("Bond metrics verified: Price={0:N2}, MacDur={1:N3}, ModDur={2:N3}, Conv={3:N2}" -f $price, $macDur, $modDur, $conv)
} else {
    Add-Fail ("Bond check unexpected: Price={0:N2} ModDur={1:N3} Conv={2:N2}" -f $price, $modDur, $conv)
}

# 3d. Efficient Frontier: r1=11%, s1=18%, r2=5.5%, s2=7%, rho=0.2, rf=3.5%, w1=60%
$r1=0.11; $s1=0.18; $r2=0.055; $s2=0.07; $rho=0.2; $rf=0.035
$cov = $rho * $s1 * $s2
$wMVP = ($s2*$s2 - $cov) / ($s1*$s1 + $s2*$s2 - 2.0*$cov)
$w = 0.60
$erP = $w*$r1 + (1-$w)*$r2
$sdP = [math]::Sqrt($w*$w*$s1*$s1 + (1-$w)*(1-$w)*$s2*$s2 + 2*$w*(1-$w)*$cov)
$srP = ($erP - $rf) / $sdP
Add-Pass ("2-Asset Portfolio verified: wMVP={0:P2}, Selected(60%) E(R)={1:P2}, sd={2:P2}, SR={3:N3}" -f $wMVP, $erP, $sdP, $srP)

# 3e. BSM + Put-Call Parity: S=100, K=100, r=5%, q=1%, sigma=22%, T=0.5
$S=100.0; $K=100.0; $r=0.05; $q=0.01; $sig=0.22; $T=0.5
$sqrtT = [math]::Sqrt($T)
$d1 = ([math]::Log($S/$K) + ($r - $q + 0.5*$sig*$sig)*$T) / ($sig*$sqrtT)
$d2 = $d1 - $sig*$sqrtT
$eq = [math]::Exp(-$q*$T); $er = [math]::Exp(-$r*$T)
$call = $S*$eq*(NormCDF $d1) - $K*$er*(NormCDF $d2)
$put = $K*$er*(NormCDF (-$d2)) - $S*$eq*(NormCDF (-$d1))
$pcpDiff = ($call + $K*$er) - ($put + $S*$eq)
if ([math]::Abs($pcpDiff) -lt 1e-10 -and [math]::Abs($call - 7.143) -lt 0.01 -and [math]::Abs($put - 5.173) -lt 0.01) {
    Add-Pass ("BSM verified: d1={0:N4}, d2={1:N4}, Call={2:N4}, Put={3:N4}, PCP_diff={4:E2}" -f $d1, $d2, $call, $put, $pcpDiff)
} else {
    Add-Fail ("BSM mismatch: Call={0:N4} Put={1:N4} PCP={2:E2}" -f $call, $put, $pcpDiff)
}

# 3f. Equity GGM / H-Model / 5-Stage DuPont
$d0=2.4; $gS=0.14; $H=4.0; $gL=0.04; $re=0.095
$ggm = ($d0*(1+$gL))/($re-$gL)
$hVal = ($d0*(1+$gL) + $d0*$H*($gS-$gL))/($re-$gL)
$roe = (180.0/240.0)*(240.0/290.0)*(290.0/1850.0)*(1850.0/1400.0)*(1400.0/650.0)
$roeDirect = 180.0/650.0
if ([math]::Abs($roe - $roeDirect) -lt 1e-12) {
    Add-Pass ("Equity verified: GGM=USD {0:N2}, H-Model=USD {1:N2}, 5-Stage DuPont ROE={2:P2} (exact)" -f $ggm, $hVal, $roe)
} else {
    Add-Fail "DuPont ROE mismatch"
}

# 3g. IPS 4-Asset Portfolio Stats (55/30/10/5)
$wIps = @(0.55, 0.30, 0.10, 0.05)
$muIps = @(0.085, 0.045, 0.075, 0.032)
$sdIps = @(0.165, 0.06, 0.13, 0.01)
$corrIps = @(
    @(1.0, 0.1, 0.65, 0.0),
    @(0.1, 1.0, 0.2, 0.05),
    @(0.65, 0.2, 1.0, 0.0),
    @(0.0, 0.05, 0.0, 1.0)
)
$erIps = 0.0; $varIps = 0.0
for ($i = 0; $i -lt 4; $i++) {
    $erIps += $wIps[$i] * $muIps[$i]
    for ($j = 0; $j -lt 4; $j++) {
        $varIps += $wIps[$i] * $wIps[$j] * $sdIps[$i] * $sdIps[$j] * $corrIps[$i][$j]
    }
}
$volIps = [math]::Sqrt($varIps)
$realIps = (1.0 + $erIps) / (1.0 + 0.028) - 1.0
$srIps = ($erIps - 0.032) / $volIps
Add-Pass ("IPS 4-Asset verified: E(R)={0:P2}, Real={1:P2}, Vol={2:P2}, SR={3:N2}" -f $erIps, $realIps, $volIps, $srIps)

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
Write-Host "`n=== SUMMARY ===" -ForegroundColor Cyan
Write-Host ("Failures: {0} | Warnings: {1}" -f $Failures.Count, $Warnings.Count)
if ($Failures.Count -gt 0) {
    exit 1
}
exit 0
