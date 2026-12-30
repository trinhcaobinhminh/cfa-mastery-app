param(
    [int]$Port = 8765,
    [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = "Stop"

if (-not $Root) {
    $Root = (Get-Location).Path
}
$RootFull = [System.IO.Path]::GetFullPath($Root)
$Prefix = "http://localhost:$Port/"

$MimeTypes = @{
    ".html"        = "text/html; charset=utf-8"
    ".htm"         = "text/html; charset=utf-8"
    ".css"         = "text/css; charset=utf-8"
    ".js"          = "application/javascript; charset=utf-8"
    ".json"        = "application/json; charset=utf-8"
    ".webmanifest" = "application/manifest+json; charset=utf-8"
    ".svg"         = "image/svg+xml"
    ".png"         = "image/png"
    ".jpg"         = "image/jpeg"
    ".jpeg"        = "image/jpeg"
    ".ico"         = "image/x-icon"
    ".txt"         = "text/plain; charset=utf-8"
    ".md"          = "text/markdown; charset=utf-8"
    ".tsv"         = "text/tab-separated-values; charset=utf-8"
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)

try {
    $Listener.Start()
} catch {
    Write-Error "Failed to start HttpListener on $Prefix. Port may be in use. Error: $_"
    exit 1
}

Write-Host ""
Write-Host "  CFA Mastery Local Server" -ForegroundColor Cyan
Write-Host "  URL:   $Prefix" -ForegroundColor Green
Write-Host "  Root:  $RootFull" -ForegroundColor Gray
Write-Host "  Press Ctrl+C to stop." -ForegroundColor Yellow
Write-Host ""

try {
    while ($Listener.IsListening) {
        $AsyncResult = $Listener.BeginGetContext($null, $null)
        while (-not $AsyncResult.AsyncWaitHandle.WaitOne(200)) {
            if (-not $Listener.IsListening) { break }
        }
        if (-not $Listener.IsListening) { break }

        $Context = $Listener.EndGetContext($AsyncResult)
        $Request = $Context.Request
        $Response = $Context.Response

        try {
            $RawPath = [System.Uri]::UnescapeDataString($Request.Url.AbsolutePath)
            if ([string]::IsNullOrWhiteSpace($RawPath) -or $RawPath -eq "/") {
                $RawPath = "/index.html"
            }

            $RelPath = $RawPath.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
            $Candidate = [System.IO.Path]::GetFullPath((Join-Path $RootFull $RelPath))

            if (-not $Candidate.StartsWith($RootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
                $Response.StatusCode = 403
                $Bytes = [System.Text.Encoding]::UTF8.GetBytes("403 Forbidden")
                $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
                continue
            }

            if (Test-Path -LiteralPath $Candidate -PathType Container) {
                $Candidate = Join-Path $Candidate "index.html"
            }

            if (-not (Test-Path -LiteralPath $Candidate -PathType Leaf)) {
                $Response.StatusCode = 404
                $Response.ContentType = "text/plain; charset=utf-8"
                $Bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $RawPath")
                $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
                Write-Host ("  404  {0} {1}" -f $Request.HttpMethod, $RawPath) -ForegroundColor DarkYellow
                continue
            }

            $Ext = [System.IO.Path]::GetExtension($Candidate).ToLowerInvariant()
            if ($MimeTypes.ContainsKey($Ext)) {
                $Response.ContentType = $MimeTypes[$Ext]
            } else {
                $Response.ContentType = "application/octet-stream"
            }

            $Response.AddHeader("X-Content-Type-Options", "nosniff")
            if ($Ext -eq ".js" -and $RawPath -match "sw\.js$") {
                $Response.AddHeader("Cache-Control", "no-cache")
            } else {
                $Response.AddHeader("Cache-Control", "no-cache")
            }

            $Bytes = [System.IO.File]::ReadAllBytes($Candidate)
            $Response.StatusCode = 200
            $Response.ContentLength64 = $Bytes.Length
            $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
            Write-Host ("  200  {0} {1}" -f $Request.HttpMethod, $RawPath) -ForegroundColor DarkGray
        } catch {
            try {
                $Response.StatusCode = 500
                $ErrBytes = [System.Text.Encoding]::UTF8.GetBytes("500 Internal Server Error")
                $Response.OutputStream.Write($ErrBytes, 0, $ErrBytes.Length)
            } catch {}
            Write-Host ("  500  {0}" -f $_.Exception.Message) -ForegroundColor Red
        } finally {
            try { $Response.OutputStream.Close() } catch {}
        }
    }
} finally {
    Write-Host "`n  Stopping server..." -ForegroundColor Yellow
    if ($Listener.IsListening) {
        $Listener.Stop()
    }
    $Listener.Close()
}
