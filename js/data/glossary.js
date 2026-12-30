window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

window.CFAMastery.DATA.glossary = [
  // ==================== ETHICS & GIPS (ETH / GIPS) ====================
  {
    id: 'gl-mnpi',
    term: { vi: 'Thông tin Trọng yếu Chưa công bố (MNPI)', en: 'Material Nonpublic Information (MNPI)' },
    code: 'ETH', level: 'L1',
    def: { vi: 'Thông tin có thể làm thay đổi quyết định của nhà đầu tư hợp lý và chưa được công bố rộng rãi ra thị trường. Standard II(A) cấm giao dịch hoặc khuyến nghị dựa trên MNPI.', en: 'Information that would likely affect a reasonable investor’s decision and has not been broadly disseminated. Standard II(A) bars trading or causing others to trade on MNPI.' },
    formula: null,
    example: { vi: 'Biết trước kết quả lợi nhuận quý của công ty trước ngày họp báo.', en: 'Learning a firm’s unannounced quarterly earnings prior to public release.' }
  },
  {
    id: 'gl-mosaic',
    term: { vi: 'Học thuyết Ghép mảnh (Mosaic Theory)', en: 'Mosaic Theory' },
    code: 'ETH', level: 'L1',
    def: { vi: 'Kỹ thuật nghiên cứu hợp pháp kết hợp thông tin công khai trọng yếu với thông tin chưa công bố KHÔNG trọng yếu để đưa ra nhận định đầu tư.', en: 'Permissible research method combining material public information with nonmaterial nonpublic information to reach an investment conclusion.' },
    formula: null,
    example: { vi: 'Ghép báo cáo ngành công khai với quan sát số lượng xe tải ra vào kho hàng.', en: 'Combining public sector demand data with observations of warehouse truck traffic.' }
  },
  {
    id: 'gl-front-running',
    term: { vi: 'Giao dịch Chạy trước Lệnh Khách hàng', en: 'Front-Running' },
    code: 'ETH', level: 'L1',
    def: { vi: 'Hành vi vi phạm Standard VI(B) khi chuyên viên đặt lệnh tài khoản cá nhân trước khi thực hiện lệnh lớn của khách hàng hoặc trước khi phát hành báo cáo khuyến nghị.', en: 'Trading a personal account ahead of a client order or pending research recommendation, violating Standard VI(B) Priority of Transactions.' },
    formula: null,
    example: { vi: 'Chuyên viên mua cổ phiếu X trước khi phát hành khuyến nghị Mua cho khách hàng.', en: 'Buying Stock X personally one hour before publishing a Buy rating to clients.' }
  },
  {
    id: 'gl-soft-dollars',
    term: { vi: 'Tín dụng Nghiên cứu (Soft Dollars)', en: 'Soft Dollars' },
    code: 'ETH', level: 'L2',
    def: { vi: 'Sử dụng phí môi giới giao dịch của khách hàng để mua dịch vụ nghiên cứu từ bên môi giới. Chỉ hợp lệ theo Standard III(A) nếu dịch vụ trực tiếp hỗ trợ quá trình đầu tư cho khách hàng.', en: 'Using client brokerage commissions to purchase research services. Permissible under Standard III(A) only when services directly benefit clients in the investment decision-making process.' },
    formula: null,
    example: { vi: 'Dùng hoa hồng giao dịch mua dữ liệu tài chính Bloomberg (hợp lệ), không được mua nội thất văn phòng (vi phạm).', en: 'Paying for equity research databases (valid), never office rent or travel (violation).' }
  },
  {
    id: 'gl-gips-composite',
    term: { vi: 'Nhóm Danh mục GIPS (Composite)', en: 'GIPS Composite' },
    code: 'GIPS', level: 'L1',
    def: { vi: 'Tập hợp tất cả các danh mục thực tế, trả phí và có quyền tự quyết (actual, fee-paying, discretionary) cùng theo đuổi một chiến lược đầu tư xác định trước.', en: 'Aggregation of all actual, fee-paying, discretionary portfolios managed to a similar investment mandate, strategy, or objective under GIPS.' },
    formula: null,
    example: { vi: 'Mọi tài khoản cổ phiếu vốn hóa lớn tại công ty đều phải nằm trong Large-Cap Equity Composite.', en: 'Every discretionary fee-paying large-cap mandate must join the firm’s Large-Cap Composite.' }
  },
  {
    id: 'gl-twr',
    term: { vi: 'Lợi suất Gia quyền Thời gian (TWR)', en: 'Time-Weighted Rate of Return (TWR)' },
    code: 'GIPS', level: 'L1',
    def: { vi: 'Phương pháp tính lợi suất chuẩn GIPS ghép chuỗi lợi suất các tiểu kỳ để loại bỏ hoàn toàn tác động của dòng tiền nạp/rút vốn do khách hàng quyết định.', en: 'GIPS-preferred return metric that chain-links sub-period holding returns to neutralize external client cash-flow timing.' },
    formula: 'TWR = \\prod_{t=1}^{n} (1 + R_t) - 1',
    example: { vi: 'Hai tiểu kỳ $+5\\%$ và $-12\\%$ cho $TWR = 1.05 \\times 0.88 - 1 = -7.60\\%$.', en: 'Two sub-periods of $+5\\%$ and $-12\\%$ link to $TWR = 1.05 \\times 0.88 - 1 = -7.60\\%$.' }
  },
  {
    id: 'gl-survivorship',
    term: { vi: 'Thiên lệch Sống sót (Survivorship Bias)', en: 'Survivorship Bias' },
    code: 'GIPS', level: 'L1',
    def: { vi: 'Sai lệch dữ liệu xảy ra khi các quỹ đã giải thể hoặc thua lỗ bị loại khỏi mẫu thống kê lịch sử, làm thổi phồng lợi suất trung bình.', en: 'Upward return bias caused by excluding terminated or failed funds from historical performance databases.' },
    formula: null,
    example: { vi: 'GIPS ngăn survivorship bias bằng cách giữ tài khoản đã đóng trong lịch sử composite.', en: 'GIPS counters survivorship bias by retaining terminated accounts in historical composite returns.' }
  },
  {
    id: 'gl-fiduciary',
    term: { vi: 'Nghĩa vụ Ủy thác (Fiduciary Duty)', en: 'Fiduciary Duty' },
    code: 'ETH', level: 'L1',
    def: { vi: 'Nghĩa vụ pháp lý và đạo đức đòi hỏi nhà quản lý đặt lợi ích của khách hàng lên trước lợi ích của chính mình và công ty.', en: 'Highest standard of care requiring advisors to place client interests strictly ahead of their own and their employer’s.' },
    formula: null,
    example: { vi: 'Phân bổ cổ phiếu IPO công bằng cho mọi khách hàng đủ điều kiện thay vì ưu tiên tài khoản lớn.', en: 'Allocating oversubscribed IPO shares fairly across all suitable clients rather than favoring large accounts.' }
  },

  // ==================== QUANTITATIVE METHODS (QM) ====================
  {
    id: 'gl-ear',
    term: { vi: 'Lãi suất Năm Hiệu quả (EAR)', en: 'Effective Annual Rate (EAR)' },
    code: 'QM', level: 'L1',
    def: { vi: 'Tỷ suất sinh lời thực tế nhận được trong một năm sau khi đã tính đầy đủ hiệu ứng ghép lãi kép nhiều kỳ.', en: 'Actual annualized rate earned after accounting for compounding frequency within the year.' },
    formula: 'EAR = \\left(1 + \\frac{r_s}{m}\\right)^m - 1',
    example: { vi: '$8\\%$ ghép lãi theo quý tương đương $EAR = 8.24\\%$.', en: '$8\\%$ compounded quarterly equals $EAR = 8.24\\%$.' }
  },
  {
    id: 'gl-npv',
    term: { vi: 'Giá trị Hiện tại Ròng (NPV)', en: 'Net Present Value (NPV)' },
    code: 'QM', level: 'L1',
    def: { vi: 'Tổng hiện giá tất cả dòng tiền vào trừ chi phí đầu tư ban đầu theo chi phí vốn $r$. Đo trực tiếp giá trị gia tăng cho cổ đông.', en: 'Sum of present values of all expected cash inflows minus initial outlay discounted at cost of capital $r$. Directly measures wealth added.' },
    formula: 'NPV = \\sum_{t=0}^{n} \\frac{CF_t}{(1 + r)^t}',
    example: { vi: 'Dự án có $NPV = +\\$77.39$ làm tăng giá trị công ty đúng $\\$77.39$.', en: 'A project with $NPV = +\\$77.39$ adds $\\$77.39$ in present-value wealth.' }
  },
  {
    id: 'gl-irr',
    term: { vi: 'Tỷ suất Hoàn vốn Nội bộ (IRR)', en: 'Internal Rate of Return (IRR)' },
    code: 'QM', level: 'L1',
    def: { vi: 'Lãi suất chiết khấu làm cho NPV của dự án bằng 0. Giả định mọi dòng tiền trung gian tái đầu tư tại chính mức IRR.', en: 'Discount rate that forces project NPV to zero, implicitly assuming interim cash flows reinvest at the IRR itself.' },
    formula: '\\sum_{t=0}^{n} \\frac{CF_t}{(1 + IRR)^t} = 0',
    example: { vi: 'Nếu $IRR = 14.33\\% > WACC = 10\\%$, dự án độc lập nên được chấp nhận.', en: 'If $IRR = 14.33\\% > WACC = 10\\%$, accept an independent project.' }
  },
  {
    id: 'gl-geomean',
    term: { vi: 'Trung bình Nhân (Geometric Mean)', en: 'Geometric Mean Return' },
    code: 'QM', level: 'L1',
    def: { vi: 'Lợi suất kép bình quân hàng năm của một khoản đầu tư qua nhiều kỳ; luôn nhỏ hơn hoặc bằng trung bình cộng.', en: 'Compound average annual return earned across multiple periods; always less than or equal to the arithmetic mean.' },
    formula: 'R_G = \\left[\\prod_{t=1}^{n} (1 + R_t)\\right]^{1/n} - 1',
    example: { vi: 'Lợi suất $+20\\%, -10\\%, +15\\%$ cho $R_G = 7.49\\%$.', en: 'Returns of $+20\\%, -10\\%, +15\\%$ yield $R_G = 7.49\\%$.' }
  },
  {
    id: 'gl-chebyshev',
    term: { vi: 'Bất đẳng thức Chebyshev', en: 'Chebyshev’s Inequality' },
    code: 'QM', level: 'L1',
    def: { vi: 'Khẳng định với mọi phân phối dữ liệu, ít nhất $1 - 1/k^2$ quan sát nằm trong khoảng $\\pm k$ độ lệch chuẩn quanh trung bình ($k > 1$).', en: 'States that for any distribution, at least $1 - 1/k^2$ of observations fall within $\\pm k$ standard deviations of the mean ($k > 1$).' },
    formula: 'P(|X - \\mu| < k\\sigma) \\ge 1 - \\frac{1}{k^2}',
    example: { vi: 'Với $k = 2$, ít nhất $75\\%$ dữ liệu nằm trong $\\mu \\pm 2\\sigma$.', en: 'At $k = 2$, at least $75\\%$ of observations lie within $\\mu \\pm 2\\sigma$.' }
  },
  {
    id: 'gl-type12',
    term: { vi: 'Sai lầm Loại I & Loại II', en: 'Type I and Type II Errors' },
    code: 'QM', level: 'L1',
    def: { vi: 'Type I ($\\alpha$) là bác bỏ giả thuyết không $H_0$ khi nó đúng; Type II ($\\beta$) là không bác bỏ $H_0$ khi nó sai. Power $= 1 - \\beta$.', en: 'Type I ($\\alpha$) rejects a true null hypothesis; Type II ($\\beta$) fails to reject a false null. Power $= 1 - \\beta$.' },
    formula: '\\text{Power} = 1 - \\beta',
    example: { vi: 'Giảm $\\alpha$ từ $5\\%$ xuống $1\\%$ giảm rủi ro báo động giả nhưng tăng rủi ro bỏ sót.', en: 'Lowering $\\alpha$ from $5\\%$ to $1\\%$ cuts false alarms but raises missed-detection risk.' }
  },
  {
    id: 'gl-pvalue',
    term: { vi: 'Giá trị p (p-Value)', en: 'p-Value' },
    code: 'QM', level: 'L1',
    def: { vi: 'Mức ý nghĩa $\\alpha$ nhỏ nhất mà tại đó ta có thể bác bỏ giả thuyết không $H_0$. Bác bỏ $H_0$ khi $p < \\alpha$.', en: 'Smallest significance level at which the null hypothesis can be rejected. Reject $H_0$ whenever $p < \\alpha$.' },
    formula: null,
    example: { vi: 'Với $p = 0.018$ và $\\alpha = 0.05$, kết quả có ý nghĩa thống kê — bác bỏ $H_0$.', en: 'At $p = 0.018 < \\alpha = 0.05$, reject $H_0$.' }
  },
  {
    id: 'gl-heterosked',
    term: { vi: 'Phương sai Sai số Thay đổi', en: 'Heteroskedasticity' },
    code: 'QM', level: 'L2',
    def: { vi: 'Hiện tượng phương sai của phần dư hồi quy không không đổi qua các quan sát, làm sai lệch sai số chuẩn và thống kê kiểm định $t/F$.', en: 'Non-constant variance of regression residuals across observations, distorting standard errors and $t/F$ tests.' },
    formula: null,
    example: { vi: 'Khắc phục bằng sai số chuẩn vững White (robust standard errors) hoặc biến đổi log.', en: 'Remedy using White-corrected robust standard errors.' }
  },
  {
    id: 'gl-multicollin',
    term: { vi: 'Đa cộng tuyến (Multicollinearity)', en: 'Multicollinearity' },
    code: 'QM', level: 'L2',
    def: { vi: 'Xảy ra khi hai hay nhiều biến độc lập trong hồi quy bội tương quan quá mạnh với nhau, làm sai số chuẩn tăng vọt và khó tách tác động riêng lẻ.', en: 'High linear correlation among two or more independent variables in multiple regression, inflating standard errors and obscuring individual $t$-stats.' },
    formula: 'VIF_j = \\frac{1}{1 - R_j^2}',
    example: { vi: 'Cảnh báo kinh điển: $R^2$ rất cao, $F$-stat có ý nghĩa nhưng hầu hết $t$-stat từng biến đều không ý nghĩa.', en: 'Classic sign: high $R^2$ and significant $F$-test yet insignificant individual $t$-stats.' }
  },
  {
    id: 'gl-r2',
    term: { vi: 'Hệ số Xác định ($R^2$)', en: 'Coefficient of Determination ($R^2$)' },
    code: 'QM', level: 'L1',
    def: { vi: 'Tỷ lệ phần trăm biến thiên của biến phụ thuộc $Y$ được giải thích bởi mô hình hồi quy.', en: 'Proportion of total variation in the dependent variable $Y$ explained by the regression model.' },
    formula: 'R^2 = \\frac{RSS}{SST} = 1 - \\frac{SSE}{SST}',
    example: { vi: '$R^2 = 0.64$ nghĩa là $64\\%$ biến động lợi suất cổ phiếu được giải thích bởi thị trường.', en: '$R^2 = 0.64$ means $64\\%$ of return variance is explained by the regressor.' }
  },

  // ==================== ECONOMICS (EC) ====================
  {
    id: 'gl-hhi',
    term: { vi: 'Chỉ số Tập trung HHI', en: 'Herfindahl–Hirschman Index (HHI)' },
    code: 'EC', level: 'L1',
    def: { vi: 'Thước đo mức độ tập trung thị trường bằng tổng bình phương thị phần phần trăm của các doanh nghiệp trong ngành.', en: 'Concentration metric summing squared percentage market shares of all firms in an industry.' },
    formula: 'HHI = \\sum_{i=1}^{N} s_i^2',
    example: { vi: 'Ngành 4 công ty $40/30/20/10\\%$ có $HHI = 3{,}000$ (tập trung cao).', en: 'Shares of $40/30/20/10\\%$ yield $HHI = 3{,}000$.' }
  },
  {
    id: 'gl-irp',
    term: { vi: 'Ngang giá Lãi suất Có Phòng ngừa (IRP)', en: 'Covered Interest Rate Parity (IRP)' },
    code: 'EC', level: 'L1',
    def: { vi: 'Điều kiện không arbitrage gắn kết tỷ giá kỳ hạn với tỷ giá giao ngay thông qua chênh lệch lãi suất hai đồng tiền.', en: 'No-arbitrage relationship linking forward and spot FX rates via the nominal interest-rate differential.' },
    formula: 'F_{d/f} = S_{d/f} \\frac{1 + r_d T}{1 + r_f T}',
    example: { vi: 'Nếu $r_{USD} > r_{EUR}$, đồng EUR giao dịch ở mức forward premium.', en: 'When $r_{USD} > r_{EUR}$, EUR trades at a forward premium.' }
  },
  {
    id: 'gl-ppp',
    term: { vi: 'Ngang giá Sức mua (PPP)', en: 'Purchasing Power Parity (PPP)' },
    code: 'EC', level: 'L1',
    def: { vi: 'Lý thuyết cho rằng trong dài hạn tỷ giá điều chỉnh sao cho cùng một rổ hàng hóa có chi phí tương đương giữa các quốc gia.', en: 'Theory stating exchange rates adjust over the long run to offset inflation differentials and equalize purchasing power.' },
    formula: '\\%\\Delta S_{d/f} \\approx \\pi_d - \\pi_f',
    example: { vi: 'Lạm phát Mỹ $2\\%$, Eurozone $4\\%$ $\\Rightarrow$ EUR mất giá khoảng $2\\%$/năm.', en: 'US $2\\%$ vs. Eurozone $4\\%$ inflation implies ~2% annual EUR depreciation.' }
  },
  {
    id: 'gl-real-fx',
    term: { vi: 'Tỷ giá Thực tế (Real Exchange Rate)', en: 'Real Exchange Rate' },
    code: 'EC', level: 'L1',
    def: { vi: 'Tỷ giá danh nghĩa đã điều chỉnh theo tỷ lệ mức giá giữa hai nước, phản ánh sức cạnh tranh thương mại thực sự.', en: 'Inflation-adjusted exchange rate reflecting relative purchasing power and international trade competitiveness.' },
    formula: 'R_{d/f} = S_{d/f} \\times \\frac{P_f}{P_d}',
    example: { vi: '$R_{d/f}$ tăng giúp hàng xuất khẩu nội địa rẻ tương đối trên thị trường quốc tế.', en: 'Rising $R_{d/f}$ makes domestic exports relatively cheaper abroad.' }
  },
  {
    id: 'gl-crowding-out',
    term: { vi: 'Hiệu ứng Chèn ép (Crowding Out)', en: 'Crowding Out Effect' },
    code: 'EC', level: 'L1',
    def: { vi: 'Hiện tượng chính phủ vay mượn lớn để chi tiêu tài khóa đẩy lãi suất thực tăng lên, làm suy giảm đầu tư khu vực tư nhân.', en: 'Reduction in private-sector investment caused by higher real interest rates from expansionary government deficit borrowing.' },
    formula: null,
    example: { vi: 'Tài khóa mở rộng kết hợp tiền tệ thắt chặt làm crowding out rõ rệt nhất.', en: 'Most pronounced under expansionary fiscal paired with tight monetary policy.' }
  },
  {
    id: 'gl-solow',
    term: { vi: 'Hạch toán Tăng trưởng Solow', en: 'Solow Growth Accounting Equation' },
    code: 'EC', level: 'L2',
    def: { vi: 'Phân tách tăng trưởng GDP tiềm năng thành đóng góp của năng suất nhân tố tổng hợp (TFP), vốn và lao động.', en: 'Decomposes potential GDP growth into total factor productivity (TFP), capital deepening, and labor-force growth.' },
    formula: '\\frac{\\Delta Y}{Y} = \\frac{\\Delta A}{A} + \\alpha \\frac{\\Delta K}{K} + (1-\\alpha) \\frac{\\Delta L}{L}',
    example: { vi: 'Tiến bộ công nghệ (TFP) là động lực duy nhất thúc đẩy tăng trưởng bình quân bền vững dài hạn.', en: 'TFP innovation is the sole driver of sustained long-run growth in output per worker.' }
  },
  {
    id: 'gl-money-mult',
    term: { vi: 'Số nhân Tiền (Money Multiplier)', en: 'Money Multiplier' },
    code: 'EC', level: 'L1',
    def: { vi: 'Mức tăng cung tiền tối đa trên lý thuyết từ mỗi đồng tiền cơ sở bổ sung thông qua hệ thống ngân hàng dự trữ một phần.', en: 'Maximum theoretical expansion in money supply per dollar of new monetary base under fractional-reserve banking.' },
    formula: 'MM = \\frac{1}{rr}',
    example: { vi: 'Với dự trữ bắt buộc $10\\%$, số nhân tiền đơn giản là $10\\times$.', en: 'A $10\\%$ reserve requirement yields a simple multiplier of $10\\times$.' }
  },
  {
    id: 'gl-taylor',
    term: { vi: 'Quy tắc Taylor (Taylor Rule)', en: 'Taylor Rule' },
    code: 'EC', level: 'L2',
    def: { vi: 'Công thức xác định lãi suất chính sách mục tiêu của ngân hàng trung ương dựa trên chênh lệch lạm phát và khoảng cách sản lượng (GDP gap).', en: 'Monetary policy guideline setting the target policy rate from inflation and real GDP output gaps.' },
    formula: 'r_{target} = r_{neutral} + \\pi + 0.5(\\pi - \\pi^*) + 0.5(Y - Y^*)',
    example: { vi: 'Khi lạm phát vượt mục tiêu $2\\%$, NHTW tăng lãi suất mạnh hơn mức tăng lạm phát.', en: 'Above-target inflation pushes the nominal policy rate up more than one-for-one.' }
  },

  // ==================== FINANCIAL STATEMENT ANALYSIS (FSA) ====================
  {
    id: 'gl-dupont',
    term: { vi: 'Mô hình DuPont (ROE)', en: 'DuPont Analysis' },
    code: 'FSA', level: 'L1',
    def: { vi: 'Phân tách ROE thành 3 động lực: biên lợi nhuận ròng, vòng quay tài sản và đòn bẩy tài chính (hoặc 5 bước tách thuế và lãi vay).', en: 'Breaks ROE into net profit margin, asset turnover, and financial leverage (5-step further isolates tax and interest burden).' },
    formula: 'ROE = \\frac{NI}{Rev} \\times \\frac{Rev}{Avg\\ A} \\times \\frac{Avg\\ A}{Avg\\ E}',
    example: { vi: 'Hai công ty cùng $ROE=18\\%$ nhưng một bên nhờ biên cao, một bên nhờ vay nợ nặng.', en: 'Distinguishes high-margin compounders from heavily leveraged peers sharing identical ROE.' }
  },
  {
    id: 'gl-lifo-reserve',
    term: { vi: 'Dự trữ LIFO (LIFO Reserve)', en: 'LIFO Reserve' },
    code: 'FSA', level: 'L1',
    def: { vi: 'Phần chênh lệch giữa giá trị hàng tồn kho tính theo FIFO và theo LIFO; dùng để chuẩn hóa báo cáo công ty Mỹ (US GAAP) sang FIFO.', en: 'Difference between FIFO and LIFO ending inventory balances; used to convert US GAAP LIFO reporters to FIFO comparability.' },
    formula: 'Inv_{FIFO} = Inv_{LIFO} + LR',
    example: { vi: 'Nếu tồn kho LIFO $= \\$800$ và $LR = \\$310$, tồn kho FIFO là $\\$1{,}110$.', en: 'LIFO inventory of $\\$800$ plus $LR = \\$310$ gives FIFO inventory of $\\$1{,}110$.' }
  },
  {
    id: 'gl-dtl',
    term: { vi: 'Nợ Thuế Hoãn lại (DTL)', en: 'Deferred Tax Liability (DTL)' },
    code: 'FSA', level: 'L1',
    def: { vi: 'Nghĩa vụ thuế thu nhập phải nộp trong tương lai khi giá trị ghi sổ kế toán của tài sản lớn hơn cơ sở tính thuế (ví dụ khấu hao thuế nhanh).', en: 'Future tax obligation arising when an asset’s carrying value exceeds its tax base (e.g., accelerated tax depreciation).' },
    formula: '\\Delta DTL = (CV - TB) \\times T',
    example: { vi: 'Chênh lệch tạm thời $\\$50$ với thuế $25\\%$ tạo DTL tăng $\\$12.50$.', en: 'A $\\$50$ timing difference at $25\\%$ tax adds $\\$12.50$ to DTL.' }
  },
  {
    id: 'gl-diluted-eps',
    term: { vi: 'EPS Pha loãng (Diluted EPS)', en: 'Diluted EPS' },
    code: 'FSA', level: 'L1',
    def: { vi: 'Lợi nhuận trên mỗi cổ phiếu giả định toàn bộ công cụ chuyển đổi và quyền chọn pha loãng (dilutive) đều được thực hiện.', en: 'Earnings per share assuming all dilutive options, warrants, and convertibles are exercised or converted.' },
    formula: 'DEPS = \\frac{NI - Div_p + I_{conv}(1-T)}{WACS + \\Delta S_{opt} + \\Delta S_{conv}}',
    example: { vi: 'Bỏ qua mọi chứng khoán làm EPS tăng lên (antidilutive).', en: 'Exclude any instrument that would raise EPS (antidilutive).' }
  },
  {
    id: 'gl-quick-ratio',
    term: { vi: 'Tỷ số Thanh toán Nhanh (Quick Ratio)', en: 'Quick Ratio (Acid-Test)' },
    code: 'FSA', level: 'L1',
    def: { vi: 'Đo khả năng chi trả nợ ngắn hạn bằng các tài sản có thanh khoản tức thời, loại trừ hàng tồn kho và chi phí trả trước.', en: 'Short-term liquidity ratio measuring immediate cash-like assets over current liabilities, excluding inventory.' },
    formula: 'QR = \\frac{Cash + MktSec + AR}{Current\\ Liabilities}',
    example: { vi: 'Mức $QR < 1.0\\times$ cảnh báo rủi ro thanh khoản nếu bán hàng chậm.', en: '$QR < 1.0\\times$ flags reliance on inventory liquidation to meet near-term bills.' }
  },
  {
    id: 'gl-rou-asset',
    term: { vi: 'Tài sản Quyền Sử dụng (ROU Asset)', en: 'Right-of-Use (ROU) Asset' },
    code: 'FSA', level: 'L1',
    def: { vi: 'Tài sản ghi nhận trên bảng cân đối kế toán của bên thuê theo IFRS 16/ASC 842 cho hầu hết hợp đồng thuê dài hạn trên 12 tháng.', en: 'Capitalized balance-sheet asset recognized by lessees under IFRS 16/ASC 842 representing the right to use a leased asset.' },
    formula: null,
    example: { vi: 'Ghi nhận ban đầu bằng hiện giá các khoản tiền thuê tối thiểu.', en: 'Initially measured at the present value of future lease payments.' }
  },
  {
    id: 'gl-temporal-fx',
    term: { vi: 'Phương pháp Quy đổi Temporal vs. Current Rate', en: 'Temporal vs. Current Rate FX Method' },
    code: 'FSA', level: 'L2',
    def: { vi: 'Trong hợp nhất đa quốc gia: **Current Rate** áp dụng khi đồng tiền chức năng là ngoại tệ (chênh lệch vào OCI); **Temporal** áp dụng khi là đồng tiền công ty mẹ (vào Net Income).', en: 'Multinational translation: **Current Rate** applies to foreign functional currencies (CTA in OCI); **Temporal** applies when parent currency is functional (remeasurement gain/loss in Net Income).' },
    formula: null,
    example: { vi: 'Hàng tồn kho dưới Temporal dùng tỷ giá lịch sử, dưới Current Rate dùng tỷ giá cuối kỳ.', en: 'Inventory translates at historical FX under Temporal vs. current FX under Current Rate.' }
  },
  {
    id: 'gl-beneish',
    term: { vi: 'Chỉ số Beneish M-Score', en: 'Beneish M-Score' },
    code: 'FSA', level: 'L2',
    def: { vi: 'Mô hình xác suất 8 biến dùng để phát hiện dấu hiệu thao túng lợi nhuận trên báo cáo tài chính.', en: 'Eight-variable statistical model designed to flag potential earnings manipulation.' },
    formula: null,
    example: { vi: 'Giá trị $M\\text{-score} > -1.78$ cảnh báo nguy cơ gian lận kế toán cao.', en: 'Scores exceeding $-1.78$ indicate elevated earnings-manipulation risk.' }
  },
  {
    id: 'gl-goodwill',
    term: { vi: 'Lợi thế Thương mại (Goodwill)', en: 'Goodwill' },
    code: 'FSA', level: 'L2',
    def: { vi: 'Phần giá mua vượt quá giá trị hợp lý của tài sản thuần có thể xác định được trong giao dịch M&A. Không khấu hao mà kiểm tra suy giảm hàng năm.', en: 'Excess purchase price above fair value of identifiable net assets acquired in M&A. Tested annually for impairment, never amortized.' },
    formula: 'Goodwill = Purchase\\ Price - FV(Net\\ Assets)',
    example: { vi: 'Full goodwill (IFRS & US GAAP) khác Partial goodwill (chỉ IFRS cho phép).', en: 'Full goodwill is permitted under both; partial goodwill only under IFRS.' }
  },

  // ==================== CORPORATE ISSUERS (CI) ====================
  {
    id: 'gl-wacc',
    term: { vi: 'Chi phí Vốn Bình quân Gia quyền (WACC)', en: 'Weighted Average Cost of Capital (WACC)' },
    code: 'CI', level: 'L1',
    def: { vi: 'Chi phí cơ hội bình quân theo giá trị thị trường của nợ sau thuế, cổ phiếu ưu đãi và vốn cổ phần thường; dùng làm hurdle rate cho dự án rủi ro trung bình.', en: 'Market-value-weighted marginal cost of after-tax debt, preferred stock, and common equity; serves as the firm’s baseline hurdle rate.' },
    formula: 'WACC = w_d r_d(1-T) + w_p r_p + w_e r_e',
    example: { vi: 'Chỉ chi phí nợ mới nhận lá chắn thuế $(1-T)$.', en: 'Only debt interest enjoys the corporate tax shield $(1-T)$.' }
  },
  {
    id: 'gl-ccc',
    term: { vi: 'Chu kỳ Chuyển đổi Tiền mặt (CCC)', en: 'Cash Conversion Cycle (CCC)' },
    code: 'CI', level: 'L1',
    def: { vi: 'Số ngày tiền mặt bị giam giữ giữa thời điểm trả nhà cung cấp và thời điểm thu được tiền từ khách hàng.', en: 'Number of days cash stays tied up between paying suppliers and collecting receivables from customers.' },
    formula: 'CCC = DIO + DSO - DPO',
    example: { vi: '$DIO=45, DSO=38, DPO=30 \\Rightarrow CCC = 53$ ngày.', en: '$45 + 38 - 30 = 53$ days.' }
  },
  {
    id: 'gl-hamada',
    term: { vi: 'Phương trình Hamada (Pure-Play Beta)', en: 'Hamada Equation' },
    code: 'CI', level: 'L1',
    def: { vi: 'Công cụ tách đòn bẩy tài chính khỏi beta cổ phiếu để tìm beta tài sản thuần ($\\beta_U$), sau đó áp lại đòn bẩy mục tiêu.', en: 'Removes financial leverage from equity beta to isolate pure asset beta ($\\beta_U$), then relevers to a target capital structure.' },
    formula: '\\beta_U = \\frac{\\beta_L}{1 + (1-T)(D/E)}',
    example: { vi: 'Dùng để định chi phí vốn cho dự án lấn sân sang ngành mới.', en: 'Essential for valuing expansion into a new line of business.' }
  },
  {
    id: 'gl-dol',
    term: { vi: 'Đòn bẩy Hoạt động (DOL)', en: 'Degree of Operating Leverage (DOL)' },
    code: 'CI', level: 'L1',
    def: { vi: 'Đo độ nhạy phần trăm của EBIT trước $1\\%$ thay đổi doanh số, bắt nguồn từ tỷ trọng chi phí cố định hoạt động.', en: 'Measures percent change in EBIT per $1\\%$ change in sales, driven by fixed operating costs.' },
    formula: 'DOL = \\frac{CM}{EBIT}',
    example: { vi: '$DOL = 2.5\\times$ nghĩa là doanh thu giảm $10\\%$ làm EBIT sụt $25\\%$.', en: '$DOL = 2.5\\times$ means a $10\\%$ revenue drop slices EBIT by $25\\%$.' }
  },
  {
    id: 'gl-dfl',
    term: { vi: 'Đòn bẩy Tài chính (DFL)', en: 'Degree of Financial Leverage (DFL)' },
    code: 'CI', level: 'L1',
    def: { vi: 'Đo độ nhạy phần trăm của EPS trước $1\\%$ thay đổi của EBIT, phát sinh từ chi phí lãi vay cố định.', en: 'Measures percent change in EPS per $1\\%$ change in EBIT, arising from fixed financing charges.' },
    formula: 'DFL = \\frac{EBIT}{EBIT - I}',
    example: { vi: 'Công ty không vay nợ có $DFL = 1.0\\times$.', en: 'An all-equity firm has $DFL = 1.0\\times$.' }
  },
  {
    id: 'gl-agency',
    term: { vi: 'Xung đột Đại diện (Agency Conflict)', en: 'Principal–Agent Conflict' },
    code: 'CI', level: 'L1',
    def: { vi: 'Mâu thuẫn lợi ích giữa cổ đông (chủ sở hữu) và ban điều hành (người đại diện) hoặc giữa cổ đông lớn và nhỏ lẻ.', en: 'Divergence of interests between shareholders (principals) and managers (agents), or controlling vs. minority holders.' },
    formula: null,
    example: { vi: 'Ban lãnh đạo thâu tóm công ty kém hiệu quả chỉ để phình to quy mô (empire building).', en: 'Management pursuing low-NPV acquisitions for empire building.' }
  },
  {
    id: 'gl-mm',
    term: { vi: 'Định lý Modigliani–Miller (MM)', en: 'Modigliani–Miller Propositions' },
    code: 'CI', level: 'L2',
    def: { vi: 'Khung lý thuyết về cấu trúc vốn: không có thuế, nợ không đổi giá trị doanh nghiệp; có thuế TNDN, $V_L = V_U + T\\cdot D$.', en: 'Foundational capital-structure theorem: irrelevant without taxes; with corporate taxes alone, $V_L = V_U + T\\cdot D$.' },
    formula: 'V_L = V_U + T \\cdot D',
    example: { vi: 'Thực tế kết hợp chi phí kiệt quệ tài chính tạo ra tỷ lệ nợ tối ưu (Static Trade-Off).', en: 'Adding financial distress costs produces optimal leverage under Static Trade-Off.' }
  },

  // ==================== EQUITY INVESTMENTS (EQ) ====================
  {
    id: 'gl-ggm',
    term: { vi: 'Mô hình Tăng trưởng Gordon (GGM)', en: 'Gordon Growth Model (GGM)' },
    code: 'EQ', level: 'L1',
    def: { vi: 'Định giá cổ phiếu trả cổ tức tăng trưởng ổn định vĩnh viễn với điều kiện bắt buộc $r > g$.', en: 'Constant-growth dividend discount model requiring perpetual stability and strictly $r > g$.' },
    formula: 'V_0 = \\frac{D_1}{r - g}',
    example: { vi: '$D_1 = \\$2.10, r = 10\\%, g = 5\\% \\Rightarrow V_0 = \\$42.00$.', en: '$\\$2.10 / (0.10 - 0.05) = \\$42.00$.' }
  },
  {
    id: 'gl-emh',
    term: { vi: 'Giả thuyết Thị trường Hiệu quả (EMH)', en: 'Efficient Market Hypothesis (EMH)' },
    code: 'EQ', level: 'L1',
    def: { vi: 'Phân loại mức độ giá phản ánh thông tin: Weak (giá quá khứ), Semi-strong (mọi tin công khai), Strong (cả tin nội bộ).', en: 'Three tiers of price informativeness: Weak (past prices), Semi-strong (all public info), Strong (all public and private info).' },
    formula: null,
    example: { vi: 'Thị trường Semi-strong khiến việc đọc báo cáo công khai khó sinh alpha bền vững.', en: 'Under semi-strong EMH, public filings alone cannot consistently yield abnormal returns.' }
  },
  {
    id: 'gl-margin-call',
    term: { vi: 'Giá Gọi Ký quỹ (Margin Call Price)', en: 'Margin Call Price' },
    code: 'EQ', level: 'L1',
    def: { vi: 'Ngưỡng giá cổ phiếu khiến tỷ lệ vốn chủ trong tài khoản ký quỹ rơi xuống đúng mức duy trì (MM), buộc nhà đầu tư nộp thêm tiền.', en: 'Threshold stock price at which investor equity falls to the maintenance margin, triggering a demand for additional collateral.' },
    formula: 'P_{call} = P_0 \\frac{1 - IM}{1 - MM}',
    example: { vi: 'Mua $\\$40$, $IM=50\\%, MM=30\\% \\Rightarrow P_{call} = \\$28.57$.', en: '$\\$40 \\times 0.50 / 0.70 = \\$28.57$.' }
  },
  {
    id: 'gl-ev',
    term: { vi: 'Giá trị Doanh nghiệp (EV)', en: 'Enterprise Value (EV)' },
    code: 'EQ', level: 'L1',
    def: { vi: 'Tổng giá trị thị trường của toàn bộ hoạt động kinh doanh cốt lõi sau khi trừ tiền mặt — trung tính với cấu trúc vốn.', en: 'Capital-structure-neutral takeover price of operating business assets, net of cash and marketable securities.' },
    formula: 'EV = MV_E + MV_D + MV_P - Cash',
    example: { vi: 'Dùng trong bội số **EV/EBITDA** để so sánh hai công ty khác đòn bẩy nợ.', en: 'Pairs cleanly with EBITDA to compare peers with differing debt loads.' }
  },
  {
    id: 'gl-fcff',
    term: { vi: 'Dòng tiền Tự do cho Doanh nghiệp (FCFF)', en: 'Free Cash Flow to the Firm (FCFF)' },
    code: 'EQ', level: 'L2',
    def: { vi: 'Dòng tiền mặt sẵn có cho cả chủ nợ và cổ đông sau khi đã đáp ứng chi phí vốn lưu động và CapEx. Chiết khấu bằng **WACC**.', en: 'Cash flow available to all capital providers after working capital and CapEx; discounted at **WACC**.' },
    formula: 'FCFF = CFO + Int(1-T) - FCInv',
    example: { vi: 'Để tìm giá trị vốn cổ phần, lấy giá trị doanh nghiệp trừ giá trị thị trường của nợ.', en: 'Subtract market value of debt from firm value to obtain equity value.' }
  },
  {
    id: 'gl-fcfe',
    term: { vi: 'Dòng tiền Tự do cho Cổ đông (FCFE)', en: 'Free Cash Flow to Equity (FCFE)' },
    code: 'EQ', level: 'L2',
    def: { vi: 'Dòng tiền mặt ròng thực sự thuộc về cổ đông sau cả nợ vay ròng (Net Borrowing). Chiết khấu bằng **chi phí vốn cổ phần ($r_e$)**.', en: 'Cash flow available solely to common shareholders after net debt issuance/repayment; discounted at **$r_e$**.' },
    formula: 'FCFE = CFO - FCInv + Net\\ Borrowing',
    example: { vi: 'Phù hợp định giá công ty kiểm soát khi chính sách cổ tức không phản ánh khả năng chi trả.', en: 'Ideal when dividends diverge from underlying cash-generation capacity.' }
  },
  {
    id: 'gl-ri',
    term: { vi: 'Thu nhập Thặng dư (Residual Income)', en: 'Residual Income (RI)' },
    code: 'EQ', level: 'L2',
    def: { vi: 'Lợi nhuận kinh tế còn lại sau khi trừ chi phí cơ hội của vốn chủ sở hữu ($r_e \\times B_{t-1}$).', en: 'Economic profit earned above the dollar cost of equity capital ($r_e \\times B_{t-1}$).' },
    formula: 'RI_t = E_t - r_e \\cdot B_{t-1}',
    example: { vi: 'Khi $ROE > r_e$, $RI > 0$ và Justified $P/B > 1.0$.', en: 'Positive RI implies justified $P/B > 1.0$.' }
  },
  {
    id: 'gl-sgr',
    term: { vi: 'Tăng trưởng Bền vững ($g$)', en: 'Sustainable Growth Rate ($g$)' },
    code: 'EQ', level: 'L1',
    def: { vi: 'Tốc độ tăng trưởng cổ tức và lợi nhuận tối đa doanh nghiệp đạt được mà không cần phát hành thêm vốn cổ phần ngoài.', en: 'Maximum growth rate achievable internally without external equity issuance.' },
    formula: 'g = (1 - Payout) \\times ROE',
    example: { vi: '$ROE = 18\\%$, payout $= 35\\% \\Rightarrow g = 11.70\\%$.', en: '$0.65 \\times 18\\% = 11.70\\%$.' }
  },
  {
    id: 'gl-hmodel',
    term: { vi: 'Mô hình H-Model (Định giá Cổ phiếu)', en: 'H-Model (DDM)' },
    code: 'EQ', level: 'L2',
    def: { vi: 'Mô hình định giá cổ tức 2 giai đoạn giả định tốc độ tăng trưởng giảm **tuyến tính** từ $g_S$ về $g_L$ trong $2H$ năm.', en: 'Two-stage DDM assuming dividend growth decays linearly from $g_S$ to $g_L$ over $2H$ years.' },
    formula: 'V_0 = \\frac{D_0(1+g_L) + D_0 H(g_S - g_L)}{r - g_L}',
    example: { vi: 'Thuận tiện định giá nhanh doanh nghiệp trưởng thành dần theo đường thẳng.', en: 'Provides a closed-form shortcut for linear growth fade.' }
  },

  // ==================== FIXED INCOME (FI) ====================
  {
    id: 'gl-ytm',
    term: { vi: 'Lợi suất Đến Đáo hạn (YTM)', en: 'Yield to Maturity (YTM)' },
    code: 'FI', level: 'L1',
    def: { vi: 'Tỷ suất hoàn vốn nội bộ (IRR) của trái phiếu nếu giữ đến đáo hạn và mọi coupon được tái đầu tư tại đúng mức YTM.', en: 'Internal rate of return of a bond assuming held to maturity and all interim coupons reinvest at the YTM.' },
    formula: null,
    example: { vi: 'Trái phiếu discount luôn có $Coupon < Current\\ Yield < YTM$.', en: 'For discount bonds, $Coupon < CY < YTM$.' }
  },
  {
    id: 'gl-macd',
    term: { vi: 'Macaulay Duration', en: 'Macaulay Duration' },
    code: 'FI', level: 'L1',
    def: { vi: 'Thời gian thu hồi vốn bình quân gia quyền theo hiện giá của các dòng tiền trái phiếu (đơn vị: năm).', en: 'Present-value-weighted average time until receipt of a bond’s promised cash flows (in years).' },
    formula: 'MacD = \\sum_{t=1}^{N} t \\cdot \\frac{PV(CF_t)}{P}',
    example: { vi: 'Trái phiếu zero-coupon 10 năm luôn có $MacD = 10$ năm.', en: 'A 10-year zero-coupon bond always has $MacD = 10$.' }
  },
  {
    id: 'gl-modd',
    term: { vi: 'Modified Duration', en: 'Modified Duration' },
    code: 'FI', level: 'L1',
    def: { vi: 'Độ nhạy phần trăm xấp xỉ của giá trái phiếu khi YTM thay đổi $1\\%$ (dành cho trái phiếu không có quyền chọn).', en: 'Approximate percentage price sensitivity of an option-free bond to a $100\\text{ bps}$ change in YTM.' },
    formula: 'ModD = \\frac{MacD}{1 + y}',
    example: { vi: '$ModD = 5$ nghĩa là YTM tăng $1\\%$ làm giá giảm xấp xỉ $5\\%$.', en: '$ModD = 5$ implies a ~5% price drop for a $+100\\text{ bps}$ yield rise.' }
  },
  {
    id: 'gl-effd',
    term: { vi: 'Effective Duration', en: 'Effective Duration' },
    code: 'FI', level: 'L1',
    def: { vi: 'Thước đo độ nhạy lãi suất **bắt buộc** dùng cho trái phiếu có quyền chọn kèm theo (callable, putable, MBS) bằng cách dịch chuyển đường cong chuẩn.', en: 'Curve-shift duration **required** for bonds with embedded options (callable, putable, MBS) whose cash flows vary with rates.' },
    formula: 'EffDur = \\frac{V_- - V_+}{2 V_0 \\Delta y}',
    example: { vi: 'Càng gần giá mua lại (call price), Effective Duration của trái phiếu callable càng thu ngắn.', en: 'Near call moneyness, callable bond Effective Duration compresses sharply.' }
  },
  {
    id: 'gl-convexity',
    term: { vi: 'Độ lồi (Convexity)', en: 'Convexity' },
    code: 'FI', level: 'L1',
    def: { vi: 'Đạo hàm bậc hai đo độ cong của đường giá–lợi suất. Convexity dương luôn có lợi vì làm tăng biên độ tăng giá và giảm mức sụt giá.', en: 'Second-order curvature term of the price–yield curve; positive convexity benefits bondholders in large yield moves either way.' },
    formula: '\\%\\Delta P \\approx -ModD(\\Delta y) + \\frac{1}{2}\\text{Conv}(\\Delta y)^2',
    example: { vi: 'Trái phiếu callable có thể xuất hiện **negative convexity** khi lãi suất rơi thấp.', en: 'Callable bonds turn **negatively convex** when yields drop below the coupon.' }
  },
  {
    id: 'gl-pvbp',
    term: { vi: 'PVBP / DV01', en: 'Price Value of a Basis Point (PVBP)' },
    code: 'FI', level: 'L1',
    def: { vi: 'Số tiền thay đổi của giá trái phiếu khi lợi suất nhích đúng $1$ điểm cơ bản ($0.01\\% = 0.0001$).', en: 'Dollar price change in a bond for a $1$ basis point ($0.0001$) shift in yield.' },
    formula: 'PVBP = ModD \\times P \\times 0.0001',
    example: { vi: 'Trái phiếu $\\$1{,}000$ với $ModD = 2.673$ có $PVBP = \\$0.2673$.', en: 'At $P=1{,}000, ModD=2.673$, $PVBP = \\$0.2673$.' }
  },
  {
    id: 'gl-oas',
    term: { vi: 'Chênh lệch Điều chỉnh Quyền chọn (OAS)', en: 'Option-Adjusted Spread (OAS)' },
    code: 'FI', level: 'L2',
    def: { vi: 'Phần chênh lợi suất phẳng cộng thêm vào đường cong chuẩn sau khi đã **tách bỏ** giá trị quyền chọn kèm theo. Dùng so sánh trái phiếu callable vs. thẳng.', en: 'Constant spread over benchmark rates **after removing** embedded option value; isolates pure credit and liquidity compensation.' },
    formula: 'Z\\text{-spread} = OAS + \\text{Option Cost}',
    example: { vi: 'Với callable bond, $OAS < Z\\text{-spread}$ vì nhà đầu tư đã bán quyền chọn mua lại cho tổ chức phát hành.', en: 'For callable bonds, $OAS < Z\\text{-spread}$ because option cost is positive.' }
  },
  {
    id: 'gl-cva',
    term: { vi: 'Điều chỉnh Định giá Tín dụng (CVA)', en: 'Credit Valuation Adjustment (CVA)' },
    code: 'FI', level: 'L2',
    def: { vi: 'Tổng hiện giá các khoản tổn thất tín dụng kỳ vọng ($EL_t = EE_t \\times LGD \\times POD_t$) trừ đi khỏi giá trị trái phiếu phi rủi ro.', en: 'Sum of discounted expected credit losses subtracted from a bond’s risk-free value to reflect default risk.' },
    formula: 'V_{risky} = V_{RF} - CVA',
    example: { vi: 'Tăng xác suất vỡ nợ hoặc giảm recovery rate làm CVA tăng và giá trái phiếu giảm.', en: 'Rising POD or lower recovery boosts CVA and lowers risky bond price.' }
  },
  {
    id: 'gl-el',
    term: { vi: 'Tổn thất Tín dụng Kỳ vọng (EL)', en: 'Expected Loss (EL)' },
    code: 'FI', level: 'L1',
    def: { vi: 'Tích của xác suất vỡ nợ (POD) và tỷ lệ tổn thất khi vỡ nợ ($LGD = 1 - RR$).', en: 'Product of probability of default (POD) and loss given default ($LGD = 1 - RR$).' },
    formula: 'EL = POD \\times (1 - RR)',
    example: { vi: '$POD = 2.5\\%$, $RR = 40\\% \\Rightarrow EL = 1.50\\%$.', en: '$2.5\\% \\times 0.60 = 1.50\\%$.' }
  },
  {
    id: 'gl-dirty-price',
    term: { vi: 'Giá Bẩn (Full / Dirty Price)', en: 'Dirty (Full) Bond Price' },
    code: 'FI', level: 'L1',
    def: { vi: 'Tổng số tiền thực tế người mua trái phiếu thanh toán, bằng giá niêm yết (Clean/Flat Price) cộng lãi tích lũy (Accrued Interest).', en: 'Total invoice price paid on settlement: quoted flat (clean) price plus accrued interest.' },
    formula: 'P_{dirty} = P_{clean} + AI',
    example: { vi: 'Ngay ngày trả coupon ($AI = 0$), giá bẩn bằng đúng giá sạch.', en: 'On coupon payment dates, dirty price equals clean price.' }
  },
  {
    id: 'gl-immunization',
    term: { vi: 'Miễn nhiễm Danh mục Trái phiếu', en: 'Classical Immunization' },
    code: 'FI', level: 'L3',
    def: { vi: 'Kỹ thuật khóa chặt giá trị nghĩa vụ nợ tương lai bằng cách đặt Macaulay Duration tài sản đúng bằng kỳ hạn nghĩa vụ và tối thiểu hóa độ phân tán.', en: 'Structuring bond assets so duration matches liability horizon, minimizing reinvestment vs. price risk on parallel shifts.' },
    formula: 'MacD_{asset} = MacD_{liab}, \\quad PV_A \\ge PV_L',
    example: { vi: 'Khi lãi tăng, giá giảm nhưng tái đầu tư coupon lãi cao bù đắp vừa khít.', en: 'Price losses offset higher coupon reinvestment gains seamlessly.' }
  },
  {
    id: 'gl-key-rate',
    term: { vi: 'Duration Lãi suất Chủ chốt (KRD)', en: 'Key Rate Duration (KRD)' },
    code: 'FI', level: 'L3',
    def: { vi: 'Độ nhạy giá trái phiếu khi chỉ **một điểm kỳ hạn** trên đường lợi suất dịch chuyển — dùng quản trị rủi ro dịch chuyển không song song (steepening/twist).', en: 'Price sensitivity to a shift at a single maturity point along the yield curve, quantifying non-parallel curve risk.' },
    formula: null,
    example: { vi: 'Tổng các KRD dọc đường cong xấp xỉ bằng Effective Duration.', en: 'Summing KRDs across all key maturities approximates Effective Duration.' }
  },

  // ==================== DERIVATIVES (DER) ====================
  {
    id: 'gl-pcp',
    term: { vi: 'Ngang giá Quyền chọn Mua–Bán (Put-Call Parity)', en: 'Put-Call Parity' },
    code: 'DER', level: 'L1',
    def: { vi: 'Quan hệ không arbitrage giữa call, put kiểu Âu (cùng $X, T$), cổ phiếu và trái phiếu phi rủi ro.', en: 'No-arbitrage identity equating a fiduciary call to a protective put for European options sharing $X$ and $T$.' },
    formula: 'c_0 + \\frac{X}{(1+r)^T} = p_0 + S_0',
    example: { vi: 'Tạo synthetic put: $p = c + PV(X) - S$.', en: 'Synthetic put $= c + PV(X) - S$.' }
  },
  {
    id: 'gl-delta',
    term: { vi: 'Delta ($\\Delta$) — Độ nhạy Quyền chọn', en: 'Option Delta ($\\Delta$)' },
    code: 'DER', level: 'L2',
    def: { vi: 'Mức thay đổi giá quyền chọn khi giá tài sản cơ sở đổi $\\$1$. Call: $0$ đến $+1$; Put: $-1$ đến $0$.', en: 'First derivative of option price with respect to underlying price. Call $\\in [0, 1]$; Put $\\in [-1, 0]$.' },
    formula: '\\Delta_{call} = N(d_1), \\quad \\Delta_{put} = N(d_1) - 1',
    example: { vi: 'Quyền chọn mua at-the-money thường có Delta xấp xỉ $+0.50$.', en: 'ATM calls typically hover slightly above $+0.50$ delta.' }
  },
  {
    id: 'gl-gamma',
    term: { vi: 'Gamma ($\\Gamma$)', en: 'Option Gamma ($\\Gamma$)' },
    code: 'DER', level: 'L2',
    def: { vi: 'Tốc độ thay đổi của Delta khi giá tài sản cơ sở biến động. Lớn nhất khi quyền chọn ở trạng thái **at-the-money** sát đáo hạn.', en: 'Curvature measuring the rate of change of delta; peaks for at-the-money options approaching expiration.' },
    formula: null,
    example: { vi: 'Gamma cao buộc trader tái cân bằng vị thế delta-hedge thường xuyên hơn.', en: 'High gamma demands frequent delta-hedging adjustments.' }
  },
  {
    id: 'gl-vega',
    term: { vi: 'Vega ($\\nu$)', en: 'Option Vega ($\\nu$)' },
    code: 'DER', level: 'L2',
    def: { vi: 'Độ nhạy giá quyền chọn trước thay đổi độ biến động ngụ ý (implied volatility) của tài sản cơ sở; dương cho cả **long call và long put**.', en: 'Sensitivity of option value to implied volatility; positive for both long calls and long puts.' },
    formula: null,
    example: { vi: 'Trước ngày công bố báo cáo quý, biến động tăng đẩy giá cả call lẫn put lên cao.', en: 'Rising uncertainty before earnings inflates both call and put premiums.' }
  },
  {
    id: 'gl-theta',
    term: { vi: 'Theta ($\\Theta$ — Hao mòn Thời gian)', en: 'Option Theta ($\\Theta$)' },
    code: 'DER', level: 'L2',
    def: { vi: 'Mức sụt giảm giá trị thời gian của quyền chọn mỗi ngày trôi qua (time decay). Thường âm đối với người mua quyền chọn.', en: 'Rate of option value erosion as expiration approaches (time decay); typically negative for long options.' },
    formula: null,
    example: { vi: 'Time decay tăng tốc mạnh nhất trong tháng cuối trước ngày đáo hạn.', en: 'Time decay accelerates steeply in the final 30 days.' }
  },
  {
    id: 'gl-bsm',
    term: { vi: 'Mô hình Black–Scholes–Merton (BSM)', en: 'Black–Scholes–Merton (BSM) Model' },
    code: 'DER', level: 'L2',
    def: { vi: 'Mô hình định giá quyền chọn kiểu Âu liên tục theo thời gian dựa trên giả định phân phối lognormal và độ biến động không đổi.', en: 'Continuous-time European option pricing model assuming lognormal asset prices and constant volatility.' },
    formula: 'c = S_0 N(d_1) - Xe^{-rT} N(d_2)',
    example: { vi: '$N(d_2)$ đại diện xác suất trung hòa rủi ro quyền chọn mua được thực hiện.', en: '$N(d_2)$ equals the risk-neutral probability of call exercise.' }
  },
  {
    id: 'gl-binomial',
    term: { vi: 'Mô hình Nhị phân (Binomial Model)', en: 'Binomial Option Pricing Model' },
    code: 'DER', level: 'L1',
    def: { vi: 'Phương pháp cây rời rạc định giá quyền chọn bằng xác suất trung hòa rủi ro $\\pi_u$, xử lý được cả quyền chọn kiểu Mỹ.', en: 'Discrete-time lattice using risk-neutral probabilities $\\pi_u$; handles early exercise in American options.' },
    formula: '\\pi_u = \\frac{1 + r - d}{u - d}',
    example: { vi: 'Xác suất tăng thực tế ngoài đời KHÔNG tham gia vào công thức định giá.', en: 'Real-world up probabilities are completely irrelevant to pricing.' }
  },
  {
    id: 'gl-swap',
    term: { vi: 'Hoán đổi Lãi suất (Interest Rate Swap)', en: 'Interest Rate Swap (IRS)' },
    code: 'DER', level: 'L1',
    def: { vi: 'Hợp đồng OTC trao đổi dòng tiền lãi cố định lấy lãi thả nổi (ví dụ SOFR) trên cùng mệnh giá danh nghĩa.', en: 'OTC agreement exchanging fixed-rate payments for floating-rate payments on a notional principal.' },
    formula: null,
    example: { vi: 'Bên trả cố định (pay-fixed) có lợi khi lãi suất thị trường tăng vượt kỳ vọng.', en: 'Pay-fixed swap holders gain when market rates jump higher.' }
  },
  {
    id: 'gl-collar',
    term: { vi: 'Chiến lược Collar Quyền chọn', en: 'Option Collar Strategy' },
    code: 'DER', level: 'L3',
    def: { vi: 'Nắm cổ phiếu + Mua Put (sàn bảo vệ) + Bán Call (trần lợi nhuận) nhằm giảm chi phí bảo hiểm rủi ro giảm giá — phổ biến khi quản lý cổ phiếu tập trung.', en: 'Long stock + long OTM put (floor) + short OTM call (cap) to hedge downside risk cheaply—widely used for concentrated positions.' },
    formula: null,
    example: { vi: 'Zero-cost collar chọn strike sao cho phí thu từ bán call bằng đúng phí mua put.', en: 'Zero-cost collars equate call premium received to put premium paid.' }
  },

  // ==================== ALTERNATIVE INVESTMENTS (ALT) ====================
  {
    id: 'gl-hwm',
    term: { vi: 'Mốc Đỉnh Cao nhất (High-Water Mark)', en: 'High-Water Mark (HWM)' },
    code: 'ALT', level: 'L1',
    def: { vi: 'Giá trị tài sản ròng đỉnh cao nhất từng đạt được; hedge fund chỉ thu phí thưởng trên phần lợi nhuận vượt qua HWM.', en: 'Prior peak net asset value; hedge funds may earn incentive fees strictly on gains surpassing this mark.' },
    formula: null,
    example: { vi: 'Nếu quỹ giảm từ $\\$113.6\\text{M}$ xuống $\\$102\\text{M}$, năm sau hồi lên $\\$112\\text{M}$ vẫn chưa được thu carry.', en: 'Recovering from $\\$102\\text{M}$ to $\\$112\\text{M}$ below a $\\$113.6\\text{M}$ HWM triggers zero incentive fee.' }
  },
  {
    id: 'gl-hurdle',
    term: { vi: 'Soft Hurdle vs. Hard Hurdle', en: 'Soft vs. Hard Hurdle Rate' },
    code: 'ALT', level: 'L1',
    def: { vi: 'Ngưỡng lợi suất tối thiểu trước khi thu phí hiệu suất. Soft tính trên **toàn bộ** lợi nhuận sau khi vượt ngưỡng; Hard chỉ tính trên **phần vượt quá**.', en: 'Minimum return threshold for incentive fees. Soft charges on the entire gain once cleared; hard charges strictly on excess above hurdle.' },
    formula: null,
    example: { vi: 'Cùng lãi $15\\%$ với hurdle $5\\%$, Hard tiết kiệm phí cho nhà đầu tư hơn Soft.', en: 'At $15\\%$ gross and $5\\%$ hurdle, hard hurdle charges $20\\%$ on $10\\%$ vs. $15\\%$ for soft.' }
  },
  {
    id: 'gl-cap-rate',
    term: { vi: 'Tỷ suất Vốn hóa BĐS (Cap Rate)', en: 'Capitalization Rate (Cap Rate)' },
    code: 'ALT', level: 'L1',
    def: { vi: 'Tỷ lệ giữa thu nhập hoạt động ròng ($NOI$) và giá trị bất động sản — tương đương công thức định giá vĩnh cửu $r - g$.', en: 'Ratio of annual net operating income ($NOI$) to property value; conceptually mirrors $r - g$.' },
    formula: 'Cap\\ Rate = \\frac{NOI}{Value}',
    example: { vi: '$NOI = \\$600k$, $Cap = 7.5\\% \\Rightarrow Value = \\$8.0\\text{M}$.', en: '$\\$600k / 0.075 = \\$8.0\\text{M}$.' }
  },
  {
    id: 'gl-moic',
    term: { vi: 'Bội số Vốn Đầu tư PE (MOIC)', en: 'Multiple on Invested Capital (MOIC)' },
    code: 'ALT', level: 'L1',
    def: { vi: 'Tổng giá trị đã thực hiện và chưa thực hiện chia cho vốn đã đầu tư. Không tính đến yếu tố thời gian như IRR.', en: 'Sum of realized distributions and unrealized NAV divided by total invested capital (ignores timing).' },
    formula: 'MOIC = \\frac{Realized + Unrealized}{Invested}',
    example: { vi: 'Đầu tư $\\$60\\text{M}$ thu về $\\$80\\text{M}$ + còn $\\$40\\text{M}$ $\\Rightarrow MOIC = 2.0\\times$.', en: '$(80+40)/60 = 2.0\\times$.' }
  },
  {
    id: 'gl-dpi-tvpi',
    term: { vi: 'DPI, RVPI & TVPI (Private Equity)', en: 'DPI, RVPI & TVPI' },
    code: 'ALT', level: 'L2',
    def: { vi: '**DPI**: tiền mặt đã hoàn trả/vốn góp; **RVPI**: giá trị còn lại/vốn góp; **TVPI = DPI + RVPI** (tổng giá trị tạo ra cho LP).', en: '**DPI**: realized distributions to paid-in; **RVPI**: residual value to paid-in; **TVPI = DPI + RVPI**.' },
    formula: 'TVPI = DPI + RVPI',
    example: { vi: 'Giai đoạn cuối vòng đời quỹ, DPI tăng tiến về TVPI khi RVPI giảm về 0.', en: 'Late in fund life, DPI converges toward TVPI as exits liquidate.' }
  },
  {
    id: 'gl-contango',
    term: { vi: 'Contango & Backwardation', en: 'Contango vs. Backwardation' },
    code: 'ALT', level: 'L1',
    def: { vi: '**Contango** ($F > S$): đường cong dốc lên gây roll yield **âm**. **Backwardation** ($F < S$): đường cong dốc xuống tạo roll yield **dương**.', en: '**Contango** ($F > S$) creates **negative** roll yield; **Backwardation** ($F < S$) creates **positive** roll yield.' },
    formula: null,
    example: { vi: 'Thiếu hụt dầu ngắn hạn đẩy convenience yield tăng mạnh, đưa thị trường về Backwardation.', en: 'Tight oil inventories spike convenience yield, flipping crude into backwardation.' }
  },
  {
    id: 'gl-jcurve',
    term: { vi: 'Hiệu ứng Đường cong Chữ J (J-Curve)', en: 'Private Equity J-Curve' },
    code: 'ALT', level: 'L1',
    def: { vi: 'IRR quỹ PE âm trong những năm đầu (do phí và chưa thoái vốn) rồi tăng vọt thành dương mạnh khi bán tài sản.', en: 'Early negative PE IRRs driven by upfront fees and capital calls before mature exits propel returns positive.' },
    formula: null,
    example: { vi: 'Nhà đầu tư mới vào quỹ PE nên chuẩn bị dòng tiền cho 3–5 năm đầu.', en: 'LPs must plan liquidity for years 1–4 of capital calls.' }
  },
  {
    id: 'gl-clawback',
    term: { vi: 'Điều khoản Thu hồi (Clawback)', en: 'Clawback Provision' },
    code: 'ALT', level: 'L1',
    def: { vi: 'Điều khoản bảo vệ LP buộc GP hoàn trả lại phí thưởng (carried interest) đã nhận sớm nếu các thương vụ sau thua lỗ.', en: 'LP protection requiring GPs to return excess early carried interest if later investments lose money.' },
    formula: null,
    example: { vi: 'Thường đi kèm cấu trúc phân phối American deal-by-deal waterfall.', en: 'Paired with American deal-by-deal waterfalls.' }
  },

  // ==================== PORTFOLIO MANAGEMENT (PM) ====================
  {
    id: 'gl-capm',
    term: { vi: 'Mô hình Định giá Tài sản Vốn (CAPM)', en: 'Capital Asset Pricing Model (CAPM)' },
    code: 'PM', level: 'L1',
    def: { vi: 'Xác định lợi suất kỳ vọng công bằng của mọi tài sản dựa trên lãi suất phi rủi ro và rủi ro hệ thống Beta.', en: 'Equilibrium pricing model tying expected asset return linearly to beta and the market risk premium.' },
    formula: 'E(R_i) = R_f + \\beta_i[E(R_M) - R_f]',
    example: { vi: 'Tài sản nằm phía trên đường CAPM/SML đang bị định giá thấp.', en: 'Assets plotting above the SML are undervalued.' }
  },
  {
    id: 'gl-beta',
    term: { vi: 'Hệ số Beta ($\\beta$)', en: 'Beta ($\\beta$)' },
    code: 'PM', level: 'L1',
    def: { vi: 'Thước đo rủi ro hệ thống: độ nhạy lợi suất của tài sản trước biến động của danh mục thị trường.', en: 'Measure of systematic risk quantifying asset sensitivity to overall market movements.' },
    formula: '\\beta_i = \\frac{Cov(R_i, R_M)}{Var(R_M)} = \\rho_{i,M}\\frac{\\sigma_i}{\\sigma_M}',
    example: { vi: 'Cổ phiếu phòng thủ có $\\beta < 1$; cổ phiếu tăng trưởng nhạy cảm có $\\beta > 1$.', en: 'Defensive utilities hold $\\beta < 1$; cyclical tech often exceeds $1$.' }
  },
  {
    id: 'gl-sharpe',
    term: { vi: 'Tỷ số Sharpe (Sharpe Ratio)', en: 'Sharpe Ratio' },
    code: 'PM', level: 'L1',
    def: { vi: 'Lợi suất vượt trội trên mỗi đơn vị tổng rủi ro ($\\sigma_p$). Dùng xếp hạng **danh mục tổng thể (standalone)**.', en: 'Excess return per unit of total volatility ($\\sigma_p$); ranks standalone total portfolios.' },
    formula: 'SR_p = \\frac{R_p - R_f}{\\sigma_p}',
    example: { vi: 'Danh mục đạt $12.6\\%$, $R_f=3\\%$, $\\sigma=16\\%$ có $SR = 0.60$.', en: '$(12.6 - 3)/16 = 0.60$.' }
  },
  {
    id: 'gl-treynor',
    term: { vi: 'Tỷ số Treynor (Treynor Ratio)', en: 'Treynor Ratio' },
    code: 'PM', level: 'L1',
    def: { vi: 'Lợi suất vượt trội trên mỗi đơn vị rủi ro hệ thống ($\\beta_p$). Dùng cho **danh mục con** đã đa dạng hóa.', en: 'Excess return per unit of systematic risk ($\\beta_p$); ranks sub-portfolios inside diversified portfolios.' },
    formula: 'T_p = \\frac{R_p - R_f}{\\beta_p}',
    example: { vi: 'Không phụ thuộc vào rủi ro phi hệ thống của quỹ.', en: 'Ignores diversifiable idiosyncratic volatility.' }
  },
  {
    id: 'gl-jensen',
    term: { vi: 'Alpha của Jensen ($\\alpha_J$)', en: 'Jensen’s Alpha' },
    code: 'PM', level: 'L1',
    def: { vi: 'Lợi suất vượt trội thực tế trừ đi mức lợi suất yêu cầu theo mô hình CAPM. Dương nghĩa là vượt đường SML.', en: 'Realized return minus CAPM required return; positive alpha plots above the SML.' },
    formula: '\\alpha_p = R_p - [R_f + \\beta_p(R_M - R_f)]',
    example: { vi: 'Đo trực tiếp kỹ năng chọn cổ phiếu sau khi chỉnh theo beta.', en: 'Measures beta-adjusted active outperformance.' }
  },
  {
    id: 'gl-m2',
    term: { vi: 'Chỉ số M-Squared ($M^2$)', en: 'Modigliani–Modigliani ($M^2$)' },
    code: 'PM', level: 'L1',
    def: { vi: 'Điều chỉnh đòn bẩy danh mục để có cùng độ lệch chuẩn với thị trường, biểu diễn Sharpe ratio thành đơn vị phần trăm trực quan.', en: 'Leverages/de-leverages a portfolio to match market volatility, expressing Sharpe rankings cleanly in percentage points.' },
    formula: 'M^2 = R_f + SR_p \\cdot \\sigma_M',
    example: { vi: '$M^2$ và Sharpe luôn cho cùng thứ tự xếp hạng danh mục.', en: 'Always preserves identical rankings with the Sharpe ratio.' }
  },
  {
    id: 'gl-cml-sml',
    term: { vi: 'Đường CML vs. Đường SML', en: 'CML vs. SML' },
    code: 'PM', level: 'L1',
    def: { vi: '**CML** vẽ $E(R)$ theo **$\\sigma_p$** (chỉ cho danh mục hiệu quả); **SML** vẽ $E(R)$ theo **$\\beta_i$** (cho mọi tài sản đơn lẻ).', en: '**CML** plots $E(R)$ vs. **$\\sigma_p$** (efficient portfolios only); **SML** plots $E(R)$ vs. **$\\beta_i$** (all individual assets).' },
    formula: null,
    example: { vi: 'Độ dốc CML chính là Sharpe ratio của danh mục thị trường.', en: 'CML slope equals the market portfolio’s Sharpe ratio.' }
  },
  {
    id: 'gl-ir',
    term: { vi: 'Tỷ số Thông tin (Information Ratio)', en: 'Information Ratio (IR)' },
    code: 'PM', level: 'L2',
    def: { vi: 'Lợi suất chủ động (active return) chia cho rủi ro chủ động (tracking error). Thước đo hiệu quả cốt lõi của quỹ chủ động.', en: 'Active return divided by active risk (tracking error); core metric for active-manager skill.' },
    formula: 'IR = \\frac{R_P - R_B}{\\sigma(R_P - R_B)}',
    example: { vi: 'Quỹ có $IR > 0.50$ được đánh giá có kỹ năng tạo alpha tốt.', en: '$IR > 0.50$ is widely considered strong active performance.' }
  },
  {
    id: 'gl-active-share',
    term: { vi: 'Active Share', en: 'Active Share' },
    code: 'PM', level: 'L3',
    def: { vi: 'Tỷ lệ phần trăm danh mục khác biệt so với chỉ số chuẩn (benchmark). Giúp phát hiện quỹ thu phí chủ động nhưng bám sát chỉ số (closet indexing).', en: 'Percentage of portfolio holdings differing from the benchmark; exposes closet indexers.' },
    formula: 'AS = \\frac{1}{2} \\sum_{i=1}^{N} |w_{P,i} - w_{B,i}|',
    example: { vi: 'Quỹ chỉ số thuần có $AS \\approx 0\\%$; quỹ tập trung cao có $AS > 80\\%$.', en: 'Index funds sit near $0\\%$; high-conviction active funds often exceed $80\\%$.' }
  },
  {
    id: 'gl-grinold',
    term: { vi: 'Định luật Cơ bản Quản lý Chủ động (Grinold–Kroner)', en: 'Fundamental Law of Active Management' },
    code: 'PM', level: 'L3',
    def: { vi: 'Liên kết Information Ratio với kỹ năng dự báo (**IC**), số lượng cược độc lập (**BR**) và hệ số chuyển giao hạn chế (**TC**).', en: 'Relates achievable IR to forecasting skill (**IC**), independent breadth (**BR**), and transfer coefficient (**TC**).' },
    formula: 'IR \\approx TC \\times IC \\times \\sqrt{BR}',
    example: { vi: 'Ràng buộc cấm bán khống làm giảm $TC < 1$, kìm hãm IR thực tế.', en: 'Long-only constraints push $TC < 1$, trimming realized IR.' }
  },
  {
    id: 'gl-brinson',
    term: { vi: 'Phân bổ Hiệu suất Brinson', en: 'Brinson Performance Attribution' },
    code: 'PM', level: 'L3',
    def: { vi: 'Tách lợi suất vượt trội so với benchmark thành 3 hiệu ứng: **Allocation** (phân bổ ngành), **Selection** (chọn cổ phiếu) và **Interaction**.', en: 'Decomposes active return into **Allocation**, **Selection**, and **Interaction** effects.' },
    formula: 'R_{active} = A + S + I',
    example: { vi: 'Giúp hội đồng đầu tư biết quỹ thắng nhờ đoán đúng ngành hay chọn đúng cổ phiếu.', en: 'Separates macro sector-timing skill from bottom-up stock picking.' }
  },

  // ==================== WEALTH, IPS & ASSET ALLOCATION (PWM / IPS) ====================
  {
    id: 'gl-ips',
    term: { vi: 'Tuyên bố Chính sách Đầu tư (IPS)', en: 'Investment Policy Statement (IPS)' },
    code: 'IPS', level: 'L1',
    def: { vi: 'Văn kiện cốt lõi xác định mục tiêu (Return & Risk) và 5 ràng buộc (TTLLU) chi phối mọi quyết định phân bổ tài sản của khách hàng.', en: 'Governing blueprint documenting objectives (Return/Risk) and 5 constraints (TTLLU) guiding portfolio decisions.' },
    formula: null,
    example: { vi: 'Phải rà soát IPS ít nhất mỗi năm hoặc khi có biến cố đời sống lớn.', en: 'Reviewed annually or upon major life/liquidity events.' }
  },
  {
    id: 'gl-rrttllu',
    term: { vi: 'Khung Ràng buộc RRTTLLU', en: 'RRTTLLU Framework' },
    code: 'IPS', level: 'L3',
    def: { vi: 'Return, Risk | Time horizon, Taxes, Liquidity, Legal/regulatory, Unique circumstances — khung chuẩn xây dựng IPS cho khách hàng cá nhân.', en: 'Canonical IPS checklist: Return, Risk, Time horizon, Taxes, Liquidity, Legal, and Unique circumstances.' },
    formula: null,
    example: { vi: 'Ràng buộc ESG hay cấm đầu tư vào ngành thuốc lá nằm trong mục **Unique**.', en: 'Ethical/ESG exclusions belong under **Unique** circumstances.' }
  },
  {
    id: 'gl-ability-will',
    term: { vi: 'Khả năng vs. Sẵn lòng Chịu Rủi ro', en: 'Ability vs. Willingness to Take Risk' },
    code: 'IPS', level: 'L1',
    def: { vi: '**Ability** là năng lực tài chính khách quan; **Willingness** là tâm lý chủ quan. Khi mâu thuẫn, luôn giới hạn theo yếu tố **thấp hơn**.', en: '**Ability** is objective financial capacity; **Willingness** is subjective comfort. Conflicts default to the **lower** bound.' },
    formula: null,
    example: { vi: 'Tỷ phú sợ biến động thị trường vẫn cần hồ sơ thận trọng để tránh bán tháo.', en: 'Wealthy yet risk-averse clients require conservative allocations to prevent panic selling.' }
  },
  {
    id: 'gl-bl',
    term: { vi: 'Mô hình Black–Litterman', en: 'Black–Litterman Model' },
    code: 'PWM', level: 'L3',
    def: { vi: 'Phương pháp tối ưu ngược (reverse optimization) lấy trọng số cân bằng thị trường làm điểm xuất phát rồi kết hợp quan điểm chủ quan của nhà quản lý để ổn định MVO.', en: 'Reverse-optimization framework blending market-equilibrium implied returns with manager views to tame MVO corner solutions.' },
    formula: null,
    example: { vi: 'Khắc phục hiện tượng "error maximization" của Markowitz MVO truyền thống.', en: 'Eliminates extreme, unstable weights common in raw MVO.' }
  },
  {
    id: 'gl-rebalance',
    term: { vi: 'Tái cân bằng: Calendar vs. Corridor', en: 'Calendar vs. Percentage-Range Rebalancing' },
    code: 'PWM', level: 'L3',
    def: { vi: '**Calendar** cân bằng theo định kỳ (tháng/quý); **Corridor/Percent-range** kích hoạt khi tỷ trọng lệch vượt biên độ mục tiêu.', en: '**Calendar** rebalances on fixed dates; **Corridor** triggers whenever weights breach tolerance bands.' },
    formula: null,
    example: { vi: 'Tài sản biến động cao và chi phí giao dịch thấp → ưu tiên corridor hẹp hơn.', en: 'Higher volatility and low trading costs favor tighter corridors.' }
  },
  {
    id: 'gl-endowment',
    term: { vi: 'Nguyên tắc Duy trì Sức mua (Endowment)', en: 'Intergenerational Equity (Endowment)' },
    code: 'PWM', level: 'L3',
    def: { vi: 'Quỹ hiến tặng đại học hướng tới mục tiêu cân bằng chi tiêu hiện tại và tương lai: Lợi suất mục tiêu $\\ge \\text{Spending Rate} + \\text{Inflation} + \\text{Fees}$.', en: 'Balancing current vs. future spending power: required nominal return $\\ge \\text{Spending Rate} + \\text{Inflation} + \\text{Expenses}$.' },
    formula: 'R_{req} = S + \\pi + E',
    example: { vi: 'Chi tiêu $4.5\\%$, lạm phát giáo dục $3\\%$, phí $0.5\\%$ $\\Rightarrow$ mục tiêu $8.0\\%$/năm.', en: '$4.5\\% + 3.0\\% + 0.5\\% = 8.0\\%$ nominal return target.' }
  },
  {
    id: 'gl-human-cap',
    term: { vi: 'Vốn Nhân lực (Human Capital)', en: 'Human Capital' },
    code: 'PWM', level: 'L3',
    def: { vi: 'Hiện giá toàn bộ thu nhập lao động tương lai của cá nhân. Với người trẻ, vốn nhân lực giống tài sản giống **trái phiếu** nên danh mục tài chính có thể tăng tỷ trọng cổ phiếu.', en: 'Present value of expected future labor earnings. Bond-like salaries let young investors hold higher financial-asset equity weights.' },
    formula: null,
    example: { vi: 'Nghề môi giới chứng khoán có vốn nhân lực giống *cổ phiếu*, nên cần giảm tỷ trọng cổ phiếu trong danh mục.', en: 'Equity-like bonuses (e.g., investment bankers) demand more conservative financial portfolios.' }
  },
  {
    id: 'gl-glidepath',
    term: { vi: 'Đường Trượt Phân bổ Tài sản (Glide Path)', en: 'Asset Allocation Glide Path' },
    code: 'PWM', level: 'L3',
    def: { vi: 'Lộ trình giảm dần tỷ trọng tài sản rủi ro khi nhà đầu tư tiến gần tuổi nghỉ hưu (như quỹ Target-Date Fund).', en: 'Scheduled reduction in risky asset exposure as an investor approaches retirement.' },
    formula: null,
    example: { vi: 'Từ $80\\%$ cổ phiếu ở tuổi 30 giảm xuống $40\\%$ ở tuổi 65.', en: 'Shifting gradually from $80\\%$ equity at age 30 toward $40\\%$ at 65.' }
  },

  // ==================== RISK MANAGEMENT (Risk) ====================
  {
    id: 'gl-var',
    term: { vi: 'Giá trị Có Rủi ro (VaR)', en: 'Value at Risk (VaR)' },
    code: 'Risk', level: 'L2',
    def: { vi: 'Mức lỗ tối thiểu kỳ vọng ở một **độ tin cậy** (ví dụ $95\\%$ hoặc $99\\%$) trong một **khung thời gian** xác định (ví dụ 1 ngày hoặc 1 tháng).', en: 'Minimum expected loss over a specified horizon at a given tail probability/confidence level (e.g., $95\\%$ 1-day VaR).' },
    formula: 'VaR_{\\alpha} = -(E(R) - z_{\\alpha}\\sigma) \\cdot V_0',
    example: { vi: 'VaR 1 ngày $95\\% = \\$2\\text{M}$ nghĩa là chỉ $5\\%$ khả năng lỗ $\\ge \\$2\\text{M}$ trong ngày.', en: 'A $5\\%$ chance of losing at least $\\$2\\text{M}$ in a single trading day.' }
  },
  {
    id: 'gl-cvar',
    term: { vi: 'VaR Có Điều kiện (CVaR / Expected Shortfall)', en: 'Conditional VaR (Expected Shortfall)' },
    code: 'Risk', level: 'L2',
    def: { vi: 'Mức lỗ **trung bình** trong kịch bản đuôi xấu nhất (khi khoản lỗ thực sự vượt quá ngưỡng VaR). Khắc phục nhược điểm không biết lỗ sâu bao nhiêu của VaR.', en: 'Average loss **given** that losses breach the VaR threshold; captures tail severity ignored by raw VaR.' },
    formula: null,
    example: { vi: 'CVaR luôn lớn hơn hoặc bằng VaR ở cùng mức tin cậy.', en: 'CVaR always equals or exceeds VaR at the same confidence level.' }
  },
  {
    id: 'gl-mvh',
    term: { vi: 'Tỷ lệ Phòng ngừa Phương sai Tối thiểu', en: 'Minimum-Variance Hedge Ratio ($h^*$)' },
    code: 'Risk', level: 'L3',
    def: { vi: 'Tỷ lệ hợp đồng phái sinh tối ưu nhằm tối thiểu hóa độ biến động của danh mục đã được phòng ngừa.', en: 'Optimal futures hedge ratio minimizing total variance of a hedged portfolio.' },
    formula: 'h^* = \\rho_{S,F} \\frac{\\sigma_S}{\\sigma_F}',
    example: { vi: 'Nếu $\\rho_{S,F} = 0.85, \\sigma_S = 18\\%, \\sigma_F = 15\\%$, $h^* = 1.02$.', en: '$0.85 \\times (18/15) = 1.02$.' }
  },
  {
    id: 'gl-sortino',
    term: { vi: 'Tỷ số Sortino', en: 'Sortino Ratio' },
    code: 'Risk', level: 'L3',
    def: { vi: 'Biến thể của Sharpe ratio chỉ phạt **độ lệch giảm (downside deviation)** dưới mức lợi suất tối thiểu chấp nhận được (MAR).', en: 'Downside-risk variant of Sharpe dividing excess return above MAR strictly by downside deviation.' },
    formula: 'Sortino = \\frac{R_p - MAR}{\\sigma_d}',
    example: { vi: 'Công bằng hơn Sharpe đối với các chiến lược quyền chọn bất đối xứng.', en: 'Better suited than Sharpe for skewed option-overlay returns.' }
  },
  {
    id: 'gl-impl-shortfall',
    term: { vi: 'Implementation Shortfall (IS)', en: 'Implementation Shortfall' },
    code: 'Risk', level: 'L2',
    def: { vi: 'Chênh lệch giữa lợi suất danh mục trên giấy (tại thời điểm ra quyết định) và danh mục thực khớp — đo trọn chi phí giao dịch và chi phí cơ hội.', en: 'Total gap between paper-portfolio return (decision price) and actual net executed return, capturing explicit, impact, delay, and opportunity costs.' },
    formula: null,
    example: { vi: 'Gồm 4 phần: Explicit costs, Delay cost, Market impact và Opportunity cost.', en: 'Decomposes into explicit fees, delay cost, market impact, and opportunity cost.' }
  },
  {
    id: 'gl-duration-gap',
    term: { vi: 'Khe hở Duration (Duration Gap)', en: 'Duration Gap' },
    code: 'Risk', level: 'L3',
    def: { vi: 'Chênh lệch giữa độ nhạy lãi suất của tài sản và nợ phải trả. Bằng 0 khi danh mục được miễn nhiễm lãi suất.', en: 'Difference between asset and liability money durations; zero gap neutralizes parallel yield-curve risk.' },
    formula: 'DG = MacD_A - \\frac{L}{A} MacD_L',
    example: { vi: 'Quỹ hưu trí DB thường có $MacD_L > MacD_A$ nên chịu rủi ro khi lãi suất giảm.', en: 'DB pension plans with $MacD_L > MacD_A$ lose surplus when yields fall.' }
  },
  {
    id: 'gl-tracking-err',
    term: { vi: 'Sai số Bám sát (Tracking Error / Active Risk)', en: 'Tracking Error (Active Risk)' },
    code: 'Risk', level: 'L2',
    def: { vi: 'Độ lệch chuẩn của chuỗi lợi suất chênh lệch giữa danh mục và chỉ số chuẩn ($R_P - R_B$).', en: 'Standard deviation of active return differences ($R_P - R_B$) relative to a benchmark.' },
    formula: 'TE = \\sigma(R_P - R_B)',
    example: { vi: 'ETF chỉ số có $TE < 0.2\\%$; quỹ chủ động tập trung có thể đạt $TE = 4\\%\\text{–}8\\%$.', en: 'Index ETFs keep $TE < 0.2\\%$; active funds often run $4\\%\\text{–}8\\%$.' }
  },
  {
    id: 'gl-stress-test',
    term: { vi: 'Kiểm thử Sức chịu đựng (Stress Testing)', en: 'Stress Testing & Scenario Analysis' },
    code: 'Risk', level: 'L2',
    def: { vi: 'Đánh giá mức tổn thất cực đoan của danh mục dưới các kịch bản khủng hoảng lịch sử (2008, COVID-19) hoặc giả định sốc vĩ mô.', en: 'Evaluating extreme portfolio losses under historical crises (2008, 2020) or hypothetical macro-shock scenarios.' },
    formula: null,
    example: { vi: 'Bổ sung thiết yếu cho VaR vốn dựa vào phân phối chuẩn bình thường.', en: 'Essential complement to parametric VaR under fat-tailed shocks.' }
  },
  {
    id: 'gl-fx-hedge',
    term: { vi: 'Tỷ lệ Phòng ngừa Ngoại hối Tối ưu', en: 'Optimal FX Hedge Ratio' },
    code: 'Risk', level: 'L3',
    def: { vi: 'Tỷ trọng danh mục ngoại tệ được bán kỳ hạn nhằm tối ưu hóa sự đánh đổi giữa rủi ro FX và chi phí lãi suất/tương quan nội tệ.', en: 'Proportion of foreign-asset currency exposure hedged forward to balance volatility reduction against carry and correlation.' },
    formula: 'R_{DC} = (1+R_{FC})(1+R_{FX}) - 1',
    example: { vi: 'Khi đồng USD tương quan âm với cổ phiếu (tài sản trú ẩn), tỷ lệ hedge tối ưu thường thấp hơn $100\\%$.', en: 'Safe-haven currencies negatively correlated with equities warrant hedge ratios below $100\\%$.' }
  },
  {
    id: 'gl-behavioral-loss',
    term: { vi: 'Ác cảm Thua lỗ (Loss Aversion)', en: 'Loss Aversion Bias' },
    code: 'ETH', level: 'L3',
    def: { vi: 'Thiên lệch tâm lý trong Lý thuyết Triển vọng: nỗi đau khi mất $\\$1$ mạnh gấp khoảng $2\\times$ niềm vui khi lãi $\\$1$, khiến nhà đầu tư giữ cổ phiếu lỗ quá lâu.', en: 'Prospect-theory bias where the pain of losing $\\$1$ feels roughly twice as intense as gaining $\\$1$, causing winners to be sold early and losers held too long.' },
    formula: null,
    example: { vi: 'Gây ra hiệu ứng disposition effect trên tài khoản nhà đầu tư cá nhân.', en: 'Directly drives the disposition effect in retail accounts.' }
  },
  {
    id: 'gl-confirmation',
    term: { vi: 'Thiên lệch Xác nhận (Confirmation Bias)', en: 'Confirmation Bias' },
    code: 'ETH', level: 'L3',
    def: { vi: 'Xu hướng chỉ tìm kiếm và ghi nhớ thông tin củng cố quan điểm ban đầu, đồng thời phớt lờ bằng chứng ngược lại.', en: 'Cognitive bias of selectively seeking data that validates existing beliefs while dismissing contradictory evidence.' },
    formula: null,
    example: { vi: 'Chống lại bằng quy trình "red team" phản biện bắt buộc trước mỗi quyết định đầu tư lớn.', en: 'Counter with mandatory devil’s-advocate investment memos.' }
  },
  {
    id: 'gl-anchoring',
    term: { vi: 'Hiệu ứng Mỏ neo (Anchoring & Adjustment)', en: 'Anchoring & Adjustment Bias' },
    code: 'ETH', level: 'L3',
    def: { vi: 'Bám chặt vào một con số quá khứ (như giá mua hoặc đỉnh 52 tuần) và điều chỉnh dự báo không đủ khi thông tin cơ bản thay đổi.', en: 'Fixating on an arbitrary initial reference point (e.g., purchase price) and under-adjusting forecasts to new facts.' },
    formula: null,
    example: { vi: '"Tôi sẽ chờ cổ phiếu hòa vốn giá mua cũ mới bán" là biểu hiện kinh điển.', en: '"Waiting to get back to even" at the original purchase price.' }
  },
  {
    id: 'gl-convexity-risk',
    term: { vi: 'Rủi ro Tái đầu tư (Reinvestment Risk)', en: 'Reinvestment Risk' },
    code: 'FI', level: 'L1',
    def: { vi: 'Rủi ro các khoản coupon nhận được phải tái đầu tư ở mức lãi suất thấp hơn khi đường cong lợi suất sụt giảm. Lớn hơn khi kỳ hạn đầu tư dài hơn $MacD$.', en: 'Risk that interim cash flows must be reinvested at lower yields; dominates price risk whenever horizon exceeds $MacD$.' },
    formula: null,
    example: { vi: 'Trái phiếu zero-coupon không có rủi ro tái đầu tư nếu nắm đúng tới đáo hạn.', en: 'Zero-coupon bonds carry zero reinvestment risk when matched to horizon.' }
  },
  {
    id: 'gl-dividend-irrel',
    term: { vi: 'Lý thuyết Cổ tức MM', en: 'MM Dividend Irrelevance' },
    code: 'CI', level: 'L2',
    def: { vi: 'Trong thị trường hoàn hảo không thuế và không phí giao dịch, chính sách cổ tức không ảnh hưởng tới giá trị doanh nghiệp vì cổ đông có thể tự tạo cổ tức nhân tạo.', en: 'In frictionless tax-free markets, dividend policy does not affect firm value since investors can create homemade dividends.' },
    formula: null,
    example: { vi: 'Trong thực tế, thuế cổ tức và tín hiệu thông tin (signaling) phá vỡ giả định trung tính này.', en: 'Taxes, transaction costs, and signaling break pure irrelevance in practice.' }
  },
  {
    id: 'gl-factor-tilt',
    term: { vi: 'Nghiêng Yếu tố (Factor Tilting / Smart Beta)', en: 'Factor Tilting (Smart Beta)' },
    code: 'PM', level: 'L3',
    def: { vi: 'Chiến lược danh mục quy tắc nhằm khai thác các phần bù rủi ro dài hạn đã được kiểm chứng như Value, Size, Momentum, Quality và Low Volatility.', en: 'Systematic portfolio tilt harvesting persistent risk premia such as Value, Size, Momentum, Quality, and Low Volatility.' },
    formula: null,
    example: { vi: 'Mô hình Fama–French 5 yếu tố là nền tảng định lượng phổ biến cho đầu tư yếu tố.', en: 'Anchored empirically in Fama–French multifactor models.' }
  },
  {
    id: 'gl-apt',
    term: { vi: 'Lý thuyết Định giá Chênh lệch (APT)', en: 'Arbitrage Pricing Theory (APT)' },
    code: 'PM', level: 'L2',
    def: { vi: 'Mô hình đa nhân tố không đòi hỏi giả định phân phối chuẩn hay danh mục thị trường duy nhất như CAPM, chỉ cần điều kiện không có arbitrage.', en: 'Multifactor equilibrium model relying solely on no-arbitrage rather than CAPM’s single market factor.' },
    formula: 'E(R_p) = R_f + \\sum_{k=1}^{K} \\beta_{p,k} \\lambda_k',
    example: { vi: 'Giải thích lợi suất bằng nhạy cảm lạm phát, tăng trưởng GDP và spread tín dụng.', en: 'Models returns via macro shocks like inflation, GDP, and credit spreads.' }
  },
  {
    id: 'gl-roll-yield',
    term: { vi: 'Lợi suất Đảo kỳ hạn (Roll Yield)', en: 'Commodity Roll Yield' },
    code: 'ALT', level: 'L1',
    def: { vi: 'Lợi nhuận hoặc thua lỗ phát sinh khi nhà đầu tư đóng hợp đồng futures sắp đáo hạn để chuyển sang hợp đồng kỳ hạn xa hơn.', en: 'Return generated from rolling maturing futures contracts into deferred maturities along the forward curve.' },
    formula: '\\text{Roll Yield} \\approx \\frac{F_{near} - F_{far}}{F_{near}}',
    example: { vi: 'Hợp đồng gần $\\$80$, xa $\\$76$ (backwardation) tạo roll yield dương $+5\\%$.', en: 'Selling $\\$80$ near and buying $\\$76$ far produces positive roll yield.' }
  },
  {
    id: 'gl-butterfly',
    term: { vi: 'Chiến lược Cánh bướm Đường cong Lợi suất (Butterfly)', en: 'Yield Curve Butterfly Strategy' },
    code: 'FI', level: 'L3',
    def: { vi: 'Kết hợp mua/bán hai cánh (ngắn + dài hạn) đối ứng với phần bụng (trung hạn) để giao dịch độ cong (curvature) trung tính duration.', en: 'Duration-neutral curve trade pairing wings (short + long maturities) against the belly (intermediate) to bet on curvature.' },
    formula: null,
    example: { vi: 'Dương butterfly (long belly, short wings) thắng khi độ cong đường lợi suất giảm (bụng phẳng ra).', en: 'Long-belly butterfly profits if intermediate yields drop relative to wings.' }
  },
  {
    id: 'gl-spot-forward',
    term: { vi: 'Đường cong Lãi suất Spot vs. Forward', en: 'Spot vs. Forward Rate Curve' },
    code: 'FI', level: 'L1',
    def: { vi: '**Spot rate ($z_t$)** là lợi suất trái phiếu zero-coupon từ hôm nay tới $t$; **Forward rate ($f$)** là lãi suất bắt đầu ở tương lai ngụ ý từ spot curve.', en: '**Spot ($z_t$)** is the zero-coupon yield starting today; **Forward ($f$)** is the future-starting rate implied by no-arbitrage.' },
    formula: 'f(1,1) = \\frac{(1+z_2)^2}{1+z_1} - 1',
    example: { vi: '$z_1 = 4\\%, z_2 = 5\\% \\Rightarrow f(1,1) = 6.01\\%$.', en: '$1.05^2 / 1.04 - 1 = 6.01\\%$.' }
  },
  {
    id: 'gl-tax-loss',
    term: { vi: 'Thu hoạch Lỗ Thuế (Tax-Loss Harvesting)', en: 'Tax-Loss Harvesting' },
    code: 'PWM', level: 'L3',
    def: { vi: 'Bán các khoản đầu tư đang lỗ để bù trừ thuế lãi vốn (capital gains tax), sau đó tái đầu tư vào tài sản tương tự nhưng không vi phạm wash-sale rule.', en: 'Realizing capital losses to offset taxable gains while maintaining market exposure via non-substantially-identical substitutes.' },
    formula: null,
    example: { vi: 'Gia tăng đáng kể lợi suất ròng sau thuế (**tax alpha**) cho khách hàng cá nhân.', en: 'Generates measurable after-tax **tax alpha** for HNW clients.' }
  },
  {
    id: 'gl-conc-pos',
    term: { vi: 'Vị thế Cổ phiếu Tập trung (Concentrated Position)', en: 'Concentrated Single-Stock Position' },
    code: 'PWM', level: 'L3',
    def: { vi: 'Khi một cổ phiếu chiếm tỷ trọng áp đảo tài sản khách hàng (thường do nhà sáng lập nắm giữ) kèm chi phí gốc rất thấp (low tax basis) gây rủi ro phi hệ thống lớn.', en: 'Single-asset wealth dominance with low tax basis and high idiosyncratic risk—often solved via collars, exchange funds, or staged sales.' },
    formula: null,
    example: { vi: 'Cân bằng giữa giảm rủi ro tập trung và hoãn thuế lãi vốn.', en: 'Balances diversification against deferred capital-gains tax triggers.' }
  },
  {
    id: 'gl-ld-asset',
    term: { vi: 'Quản lý Đầu tư theo Nợ phải trả (LDI)', en: 'Liability-Driven Investing (LDI)' },
    code: 'IPS', level: 'L3',
    def: { vi: 'Phương pháp phân bổ ưu tiên phòng ngừa giá trị hiện tại của dòng nghĩa vụ nợ tương lai (như quỹ hưu trí DB hoặc công ty bảo hiểm) hơn là chạy theo benchmark thị trường.', en: 'Allocation paradigm optimizing portfolio surplus relative to future liabilities rather than standalone asset-only benchmarks.' },
    formula: 'Surplus = Assets - PV(Liabilities)',
    example: { vi: 'Quỹ DB đã đủ vốn (overfunded) thường tăng tỷ trọng trái phiếu dài hạn để khóa chặt thặng dư.', en: 'Overfunded DB pensions lock in surplus via longer-duration bonds.' }
  }
];
