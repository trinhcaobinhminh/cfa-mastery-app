window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

window.CFAMastery.DATA.exams = {
  // ===========================================================================
  // CFA LEVEL I MOCK EXAM — 24 MCQs across all 10 topics (45 min, MPS 70%)
  // ===========================================================================
  L1: {
    id: 'mock-l1',
    title: { vi: 'Đề Thi Thử CFA Cấp độ I (CBT Mini-Mock)', en: 'CFA Level I Mini-Mock Exam (CBT)' },
    durationMin: 45,
    passScorePct: 70,
    description: {
      vi: '24 câu trắc nghiệm chuẩn kỳ thi phân bổ đúng tỷ trọng chính thức của cả 10 chủ đề Level I (ETH, QM, EC, FSA, CI, EQ, FI, DER, ALT, PM).',
      en: '24 exam-grade MCQs weighted across all 10 official Level I topics (ETH, QM, EC, FSA, CI, EQ, FI, DER, ALT, PM).'
    },
    questions: [
      // --- ETH (4 Qs) ---
      {
        id: 'ml1-eth-1', topicId: 'l1-ethics', topicCode: 'ETH', weight: '15–20%', type: 'mcq',
        prompt: { vi: 'Một nhà phân tích nhận được email gửi nhầm từ CFO công ty niêm yết tiết lộ lợi nhuận quý tới thấp hơn dự báo 28%. Theo Standard II(A), nhà phân tích phải làm gì?', en: 'An analyst receives a misdirected email from a CFO disclosing next quarter’s earnings are 28% below consensus. Under Standard II(A), what must the analyst do?' },
        options: [
          { id: 'a', text: { vi: 'Không giao dịch và không phát hành khuyến nghị dựa trên thông tin này.', en: 'Refrain from trading or acting on the information.' }, wrong: null },
          { id: 'b', text: { vi: 'Chỉ khuyến nghị cho khách hàng lớn để giảm thiệt hại.', en: 'Alert only largest clients to limit their losses.' }, wrong: { vi: 'Tiết lộ MNPI cho bất kỳ khách hàng nào đều cấu thành hành vi giao dịch nội gián (tipping).', en: 'Tipping MNPI to select clients violates both II(A) and III(B).' } },
          { id: 'c', text: { vi: 'Sử dụng bình thường vì mình không chủ động đánh cắp email.', en: 'Use it freely since it arrived unsolicited.' }, wrong: { vi: 'Cách thức tiếp nhận thông tin không làm mất hiệu lực lệnh cấm sử dụng MNPI.', en: 'How MNPI is acquired does not override the trading ban.' } }
        ],
        answer: 'a',
        why: { vi: 'Bất kể tiếp nhận vô tình hay cố ý, thông tin trọng yếu chưa công bố (MNPI) cấm mọi giao dịch và khuyến nghị.', en: 'Regardless of how received, MNPI prohibits any trading or tipping.' }
      },
      {
        id: 'ml1-eth-2', topicId: 'l1-ethics', topicCode: 'ETH', weight: '15–20%', type: 'mcq',
        prompt: { vi: 'Thành viên CFA rời công ty cũ muốn mang danh sách liên hệ khách hàng theo mình. Theo Standard IV(A) (Loyalty), điều kiện hợp lệ là gì?', en: 'A CFA member leaving an employer wants to take the client contact list. Under Standard IV(A) (Loyalty), when is this permissible?' },
        options: [
          { id: 'a', text: { vi: 'Khi đã sao chép toàn bộ vào USB cá nhân trước khi nộp đơn.', en: 'If copied onto a personal drive before resigning.' }, wrong: { vi: 'Sao chép dữ liệu nội bộ khi chưa xin phép là vi phạm nghiêm trọng Standard IV(A).', en: 'Taking employer records without permission violates Standard IV(A).' } },
          { id: 'b', text: { vi: 'Chỉ khi được công ty cũ chấp thuận rõ ràng hoặc tự tái tạo từ trí nhớ và nguồn công khai sau khi nghỉ.', en: 'Only with explicit employer consent, or reconstructed from memory/public sources after departure.' }, wrong: null },
          { id: 'c', text: { vi: 'Được phép lấy thoải mái vì mình là người trực tiếp chăm sóc khách hàng.', en: 'Permissible because the member personally serviced those clients.' }, wrong: { vi: 'Hồ sơ và dữ liệu khách hàng thuộc quyền sở hữu của công ty sử dụng lao động.', en: 'Client records belong to the employer, not the departing employee.' } }
        ],
        answer: 'b',
        why: { vi: 'Dữ liệu khách hàng là tài sản của công ty; sau khi nghỉ việc, ứng viên chỉ được liên hệ từ trí nhớ hoặc thông tin công khai (nếu không bị thỏa thuận cấm cạnh tranh ràng buộc).', en: 'Client lists belong to the employer; absent consent, only memory or public sources may be used post-departure.' }
      },
      {
        id: 'ml1-eth-3', topicId: 'l1-ethics', topicCode: 'ETH', weight: '15–20%', type: 'mcq',
        prompt: { vi: 'Theo Standard I(C) (Misrepresentation), hành động nào sau đây **được phép**?', en: 'Under Standard I(C) (Misrepresentation), which action is **permissible**?' },
        options: [
          { id: 'a', text: { vi: 'Cam kết lợi suất tối thiểu 12%/năm cho danh mục cổ phiếu.', en: 'Guaranteeing at least 12% annual return on an equity portfolio.' }, wrong: { vi: 'Cấm cam kết lợi suất chắc chắn đối với tài sản có rủi ro.', en: 'Guaranteeing returns on risky securities is strictly prohibited.' } },
          { id: 'b', text: { vi: 'Trích dẫn biểu đồ từ Bloomberg/báo cáo ngành có ghi rõ nguồn tác giả.', en: 'Citing charts from a published industry report with proper attribution.' }, wrong: null },
          { id: 'c', text: { vi: 'Sao chép phân tích của đồng nghiệp và bỏ tên tác giả gốc.', en: 'Copying a peer’s research while omitting attribution.' }, wrong: { vi: 'Đây là hành vi đạo văn (plagiarism), vi phạm Standard I(C).', en: 'Omitting attribution is plagiarism violating Standard I(C).' } }
        ],
        answer: 'b',
        why: { vi: 'Ghi rõ nguồn trích dẫn khi dùng nghiên cứu hoặc biểu đồ của bên thứ ba hoàn toàn hợp lệ theo Standard I(C).', en: 'Proper attribution avoids plagiarism and complies with Standard I(C).' }
      },
      {
        id: 'ml1-eth-4', topicId: 'l1-ethics', topicCode: 'ETH', weight: '15–20%', type: 'mcq',
        prompt: { vi: 'Theo chuẩn GIPS, công ty mới thành lập được 3 năm có thể tuyên bố tuân thủ GIPS như thế nào?', en: 'Under GIPS, how may a newly formed firm with only 3 years of history claim compliance?' },
        options: [
          { id: 'a', text: { vi: 'Trình bày đầy đủ lịch sử 3 năm từ khi thành lập trên phạm vi toàn công ty.', en: 'Present all 3 years since inception on a firm-wide basis.' }, wrong: null },
          { id: 'b', text: { vi: 'Bắt buộc chờ đủ 5 năm mới được tuyên bố tuân thủ.', en: 'Must wait a full 5 years before claiming compliance.' }, wrong: { vi: 'Công ty dưới 5 năm vẫn được tuyên bố tuân thủ nếu báo cáo toàn bộ dữ liệu từ ngày thành lập.', en: 'Firms younger than 5 years may claim compliance by showing full history since inception.' } },
          { id: 'c', text: { vi: 'Chỉ báo cáo 1 năm tốt nhất để thu hút nhà đầu tư.', en: 'Present only the best single year to attract assets.' }, wrong: { vi: 'Chọn lọc giai đoạn đẹp nhất vi phạm nguyên tắc minh bạch GIPS.', en: 'Cherry-picking periods violates GIPS.' } }
        ],
        answer: 'a',
        why: { vi: 'GIPS yêu cầu tối thiểu 5 năm lịch sử hoặc **từ khi thành lập (since inception)** nếu công ty trẻ hơn 5 năm, trên phạm vi toàn công ty.', en: 'GIPS requires 5 years of history or since inception if younger, applied firm-wide.' }
      },

      // --- QM (2 Qs) ---
      {
        id: 'ml1-qm-1', topicId: 'l1-quant', topicCode: 'QM', weight: '6–9%', type: 'mcq',
        prompt: { vi: 'Tính hiện giá (PV) của dòng tiền đều cuối kỳ $1,000/năm trong 5 năm tại lãi suất 6%/năm.', en: 'Calculate the present value of a 5-year ordinary annuity paying $1,000/year at 6%.' },
        options: [
          { id: 'a', text: { vi: '$4,212.36', en: '$4,212.36' }, wrong: null },
          { id: 'b', text: { vi: '$4,465.11', en: '$4,465.11' }, wrong: { vi: 'Đây là giá trị của annuity due (đầu kỳ), cao hơn đúng (1.06) lần.', en: 'This is the annuity due PV (multiplied by 1.06).' } },
          { id: 'c', text: { vi: '$5,637.09', en: '$5,637.09' }, wrong: { vi: 'Đây là giá trị tương lai (FV), không phải PV.', en: 'This is the future value, not present value.' } }
        ],
        answer: 'a',
        why: { vi: '$\\text{PV} = 1{,}000 \\times \\frac{1 - 1.06^{-5}}{0.06} = \\$4{,}212.36$.', en: '$\\text{PV} = 1{,}000 \\times (1 - 1.06^{-5})/0.06 = \\$4{,}212.36$.' }
      },
      {
        id: 'ml1-qm-2', topicId: 'l1-quant', topicCode: 'QM', weight: '6–9%', type: 'mcq',
        prompt: { vi: 'Sai lầm loại I (Type I Error) trong kiểm định giả thuyết là gì?', en: 'In hypothesis testing, what is a Type I error?' },
        options: [
          { id: 'a', text: { vi: 'Bác bỏ $H_0$ khi $H_0$ thực sự đúng.', en: 'Rejecting a true null hypothesis ($H_0$).' }, wrong: null },
          { id: 'b', text: { vi: 'Không bác bỏ $H_0$ khi $H_0$ thực sự sai.', en: 'Failing to reject a false null hypothesis.' }, wrong: { vi: 'Đây là Sai lầm loại II (Type II Error, xác suất $\\beta$).', en: 'That defines a Type II error.' } },
          { id: 'c', text: { vi: 'Chọn mức ý nghĩa $\\alpha$ quá lớn làm giảm bậc tự do.', en: 'Choosing a large $\\alpha$ that reduces degrees of freedom.' }, wrong: { vi: 'Mức $\\alpha$ không ảnh hưởng bậc tự do.', en: 'Significance level does not alter degrees of freedom.' } }
        ],
        answer: 'a',
        why: { vi: 'Type I Error ("false positive") xảy ra khi bác bỏ nhầm giả thuyết gốc đúng, với xác suất đúng bằng mức ý nghĩa $\\alpha$.', en: 'Type I error (probability $\\alpha$) falsely rejects a true null hypothesis.' }
      },

      // --- EC (2 Qs) ---
      {
        id: 'ml1-ec-1', topicId: 'l1-econ', topicCode: 'EC', weight: '6–9%', type: 'mcq',
        prompt: { vi: 'Trong cấu trúc thị trường độc quyền nhóm (oligopoly), doanh nghiệp luôn đặt giá và sản lượng tại điểm nào?', en: 'Which feature best defines an oligopoly market structure?' },
        options: [
          { id: 'a', text: { vi: 'Rất ít doanh nghiệp lớn có sự phụ thuộc chiến lược lẫn nhau (strategic interdependence).', en: 'Few large firms exhibiting strategic interdependence.' }, wrong: null },
          { id: 'b', text: { vi: 'Vô số doanh nghiệp nhỏ bán sản phẩm hoàn toàn giống hệt nhau.', en: 'Many small firms selling identical products.' }, wrong: { vi: 'Đây là cạnh tranh hoàn hảo (perfect competition).', en: 'That describes perfect competition.' } },
          { id: 'c', text: { vi: 'Hoàn toàn không có rào cản gia nhập ngành.', en: 'Zero barriers to entry.' }, wrong: { vi: 'Độc quyền nhóm có rào cản gia nhập rất cao.', en: 'Oligopolies feature high barriers to entry.' } }
        ],
        answer: 'a',
        why: { vi: 'Đặc trưng cốt lõi của oligopoly là ít đối thủ cạnh tranh và mọi quyết định giá/sản lượng đều phải tính đến phản ứng của đối thủ.', en: 'Few firms and strategic interdependence define oligopoly.' }
      },
      {
        id: 'ml1-ec-2', topicId: 'l1-econ', topicCode: 'EC', weight: '6–9%', type: 'mcq',
        prompt: { vi: 'Nền kinh tế đang trải qua **lạm phát đình trệ (stagflation)** thường do nguyên nhân nào gây ra?', en: 'What most directly causes **stagflation** (falling GDP alongside rising inflation)?' },
        options: [
          { id: 'a', text: { vi: 'Tổng cầu (AD) tăng mạnh vượt quá công suất.', en: 'Strong aggregate demand expansion.' }, wrong: { vi: 'Cầu kéo làm cả sản lượng và giá đều tăng (expansionary boom).', en: 'AD booms raise both output and prices.' } },
          { id: 'b', text: { vi: 'Cú sốc cung ngắn hạn tiêu cực (đường SRAS dịch chuyển sang trái).', en: 'Negative short-run aggregate supply shock (SRAS shifts left).' }, wrong: null },
          { id: 'c', text: { vi: 'Ngân hàng trung ương tăng lãi suất nhẹ khi thất nghiệp thấp.', en: 'Mild rate hikes at low unemployment.' }, wrong: { vi: 'Chính sách thắt chặt kéo tổng cầu giảm, làm hạ lạm phát thay vì đẩy lạm phát lên.', en: 'Tightening lowers inflation rather than causing stagflation.' } }
        ],
        answer: 'b',
        why: { vi: 'Chi phí đầu vào tăng vọt (ví dụ giá dầu) đẩy SRAS sang trái, làm sản lượng giảm và mặt bằng giá tăng cùng lúc.', en: 'A leftward SRAS shift simultaneously cuts real GDP and raises the price level.' }
      },

      // --- FSA (3 Qs) ---
      {
        id: 'ml1-fsa-1', topicId: 'l1-fsa', topicCode: 'FSA', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Một công ty có Net Profit Margin = 8%, Asset Turnover = 1.5×, và Equity Multiplier (Assets/Equity) = 2.0×. Tính ROE theo DuPont 3 nhân tố.', en: 'A firm has Net Margin = 8%, Asset Turnover = 1.5×, and Leverage = 2.0×. Compute ROE via 3-part DuPont.' },
        options: [
          { id: 'a', text: { vi: '12.0%', en: '12.0%' }, wrong: { vi: 'Đây là ROA (8% × 1.5×), chưa nhân đòn bẩy tài chính.', en: 'This omits the financial leverage multiplier (ROA only).' } },
          { id: 'b', text: { vi: '24.0%', en: '24.0%' }, wrong: null },
          { id: 'c', text: { vi: '16.0%', en: '16.0%' }, wrong: { vi: 'Thiếu hệ số vòng quay tài sản 1.5×.', en: 'This omits asset turnover.' } }
        ],
        answer: 'b',
        why: { vi: '$\\text{ROE} = 8\\% \\times 1.5 \\times 2.0 = 24.0\\%$.', en: '$\\text{ROE} = 0.08 \\times 1.5 \\times 2.0 = 24.0\\%$.' }
      },
      {
        id: 'ml1-fsa-2', topicId: 'l1-fsa', topicCode: 'FSA', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Trong môi trường **giá hàng tồn kho tăng liên tục**, so với FIFO, phương pháp LIFO (theo US GAAP) dẫn đến điều gì?', en: 'During **rising inventory prices**, relative to FIFO, LIFO (US GAAP) results in:' },
        options: [
          { id: 'a', text: { vi: 'Giá vốn hàng bán (COGS) cao hơn, lợi nhuận ròng thấp hơn và tồn kho cuối kỳ thấp hơn.', en: 'Higher COGS, lower net income, and lower ending inventory.' }, wrong: null },
          { id: 'b', text: { vi: 'COGS thấp hơn và lợi nhuận ròng cao hơn.', en: 'Lower COGS and higher net income.' }, wrong: { vi: 'Đây là kết quả của FIFO trong thời kỳ lạm phát giá.', en: 'That describes FIFO during rising prices.' } },
          { id: 'c', text: { vi: 'Thuế thu nhập doanh nghiệp phải nộp cao hơn.', en: 'Higher cash income taxes paid.' }, wrong: { vi: 'LIFO tạo lợi nhuận chịu thuế thấp hơn nên tiết kiệm thuế tiền mặt.', en: 'LIFO lowers taxable income and cash taxes.' } }
        ],
        answer: 'a',
        why: { vi: 'LIFO xuất lô mới nhất (đắt nhất) vào COGS trước, làm giảm lợi nhuận ròng và để lại tồn kho giá cũ thấp hơn trên bảng cân đối.', en: 'LIFO expenses newer, pricier inventory first, raising COGS and reducing net income and ending inventory.' }
      },
      {
        id: 'ml1-fsa-3', topicId: 'l1-fsa', topicCode: 'FSA', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Công ty có NI = $1,000,000, cổ tức cổ phiếu ưu đãi = $100,000, và bình quân gia quyền cổ phiếu thường lưu hành = 300,000. Tính Basic EPS.', en: 'A firm earns NI = $1,000,000, pays preferred dividends = $100,000, and has 300,000 weighted average common shares. Compute Basic EPS.' },
        options: [
          { id: 'a', text: { vi: '$3.33', en: '$3.33' }, wrong: { vi: 'Quên trừ cổ tức cổ phiếu ưu đãi khỏi Net Income.', en: 'Forgets to deduct preferred dividends.' } },
          { id: 'b', text: { vi: '$3.00', en: '$3.00' }, wrong: null },
          { id: 'c', text: { vi: '$3.67', en: '$3.67' }, wrong: { vi: 'Cộng nhầm thay vì trừ cổ tức ưu đãi.', en: 'Adds preferred dividends instead of subtracting.' } }
        ],
        answer: 'b',
        why: { vi: '$\\text{EPS} = (1{,}000{,}000 - 100{,}000) / 300{,}000 = \\$3.00$.', en: '$\\text{EPS} = (1{,}000{,}000 - 100{,}000)/300{,}000 = \\$3.00$.' }
      },

      // --- CI (2 Qs) ---
      {
        id: 'ml1-ci-1', topicId: 'l1-corp', topicCode: 'CI', weight: '6–9%', type: 'mcq',
        prompt: { vi: 'Tính WACC của công ty có 60% vốn chủ ($r_e = 11\\%$), 40% nợ ($r_d = 6\\%$ trước thuế), thuế suất 25%.', en: 'Compute WACC for a firm with 60% equity ($r_e = 11\\%$), 40% debt ($r_d = 6\\%$ pre-tax), and 25% tax rate.' },
        options: [
          { id: 'a', text: { vi: '8.40%', en: '8.40%' }, wrong: null },
          { id: 'b', text: { vi: '9.00%', en: '9.00%' }, wrong: { vi: 'Quên nhân lá chắn thuế $(1 - 0.25)$ vào chi phí nợ.', en: 'Omits the tax shield on debt.' } },
          { id: 'c', text: { vi: '7.50%', en: '7.50%' }, wrong: { vi: 'Trừ nhầm lá chắn thuế cho cả vốn chủ sở hữu.', en: 'Applies tax shield mistakenly to equity.' } }
        ],
        answer: 'a',
        why: { vi: '$\\text{WACC} = 0.60(11\\%) + 0.40(6\\%)(0.75) = 6.60\\% + 1.80\\% = 8.40\\%$.', en: '$0.60(11\\%) + 0.40(6\\%)(0.75) = 8.40\\%$.' }
      },
      {
        id: 'ml1-ci-2', topicId: 'l1-corp', topicCode: 'CI', weight: '6–9%', type: 'mcq',
        prompt: { vi: 'Khi xếp hạng hai dự án **loại trừ lẫn nhau (mutually exclusive)** có quy mô hoặc thời điểm dòng tiền khác nhau và NPV mâu thuẫn với IRR, tiêu chuẩn nào luôn ưu tiên?', en: 'When ranking two **mutually exclusive** projects where NPV and IRR conflict, which criterion should always prevail?' },
        options: [
          { id: 'a', text: { vi: 'NPV cao nhất', en: 'Highest NPV' }, wrong: null },
          { id: 'b', text: { vi: 'IRR cao nhất', en: 'Highest IRR' }, wrong: { vi: 'IRR giả định tái đầu tư ở chính mức IRR nên có thể phóng đại giá trị dự án nhỏ.', en: 'IRR assumes reinvestment at IRR and favors smaller scale over total wealth added.' } },
          { id: 'c', text: { vi: 'Thời gian hoàn vốn (Payback) ngắn nhất', en: 'Shortest payback period' }, wrong: { vi: 'Payback bỏ qua giá trị thời gian của tiền và dòng tiền sau điểm hoàn vốn.', en: 'Payback ignores TVM and post-payback cash flows.' } }
        ],
        answer: 'a',
        why: { vi: 'NPV đo trực tiếp mức gia tăng giá trị tài sản cho cổ đông bằng USD và giả định tái đầu tư hợp lý hơn ở mức chi phí vốn.', en: 'NPV directly measures dollar wealth creation and assumes realistic reinvestment at WACC.' }
      },

      // --- EQ (3 Qs) ---
      {
        id: 'ml1-eq-1', topicId: 'l1-eq', topicCode: 'EQ', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Cổ phiếu có $D_0 = \\$2.00$, tăng trưởng đều $g = 5\\%$, tỷ suất yêu cầu $r = 10\\%$. Tính giá trị nội tại theo Gordon Growth Model.', en: 'A stock paid $D_0 = \\$2.00$ growing forever at $g = 5\\%$, required return $r = 10\\%$. Compute intrinsic value via GGM.' },
        options: [
          { id: 'a', text: { vi: '$40.00', en: '$40.00' }, wrong: { vi: 'Quên nhân $(1 + g)$ lên tử số để lấy $D_1$.', en: 'Uses $D_0$ instead of $D_1 = D_0(1+g)$.' } },
          { id: 'b', text: { vi: '$42.00', en: '$42.00' }, wrong: null },
          { id: 'c', text: { vi: '$21.00', en: '$21.00' }, wrong: { vi: 'Chia nhầm cho $r$ thay vì $r - g$.', en: 'Divides by $r$ instead of $r - g$.' } }
        ],
        answer: 'b',
        why: { vi: '$V_0 = \\frac{2.00(1.05)}{0.10 - 0.05} = \\frac{2.10}{0.05} = \\$42.00$.', en: '$V_0 = 2.10 / 0.05 = \\$42.00$.' }
      },
      {
        id: 'ml1-eq-2', topicId: 'l1-eq', topicCode: 'EQ', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Tính Justified Leading P/E của công ty có tỷ lệ chi trả cổ tức 40%, $r = 10\\%$, $g = 4\\%$.', en: 'Calculate Justified Leading P/E given payout ratio = 40%, $r = 10\\%$, and $g = 4\\%$.' },
        options: [
          { id: 'a', text: { vi: '6.67×', en: '6.67×' }, wrong: null },
          { id: 'b', text: { vi: '4.00×', en: '4.00×' }, wrong: { vi: 'Chia nhầm cho $r$ thay vì $r - g$.', en: 'Divides payout by $r$ instead of $r - g$.' } },
          { id: 'c', text: { vi: '10.00×', en: '10.00×' }, wrong: { vi: 'Dùng tỷ lệ giữ lại 60% thay vì tỷ lệ chi trả 40%.', en: 'Uses retention ratio (60%) instead of payout (40%).' } }
        ],
        answer: 'a',
        why: { vi: '$\\frac{P_0}{E_1} = \\frac{0.40}{0.10 - 0.04} = 6.67\\times$.', en: '$0.40 / 0.06 = 6.67\\times$.' }
      },
      {
        id: 'ml1-eq-3', topicId: 'l1-eq', topicCode: 'EQ', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Nếu thị trường đạt hiệu quả **dạng yếu (weak-form efficient)**, chiến lược nào KHÔNG thể kiếm lợi suất vượt trội bền vững?', en: 'In a **weak-form efficient** market, which approach cannot consistently generate excess risk-adjusted returns?' },
        options: [
          { id: 'a', text: { vi: 'Phân tích kỹ thuật (biểu đồ giá và khối lượng quá khứ).', en: 'Technical analysis (past price and volume patterns).' }, wrong: null },
          { id: 'b', text: { vi: 'Giao dịch bằng thông tin nội gián chưa công bố.', en: 'Trading on nonpublic insider information.' }, wrong: { vi: 'Ngay cả bán mạnh (semi-strong) cũng chưa phản ánh thông tin nội bộ.', en: 'Insider info is not yet reflected in weak-form prices.' } },
          { id: 'c', text: { vi: 'Phân tích cơ bản đọc báo cáo tài chính vừa công bố.', en: 'Fundamental analysis of newly released financials.' }, wrong: { vi: 'Báo cáo tài chính là thông tin công khai — dạng yếu chưa phản ánh hết.', en: 'Weak-form only reflects past trading data, not fundamental filings.' } }
        ],
        answer: 'a',
        why: { vi: 'Thị trường hiệu quả dạng yếu đã phản ánh toàn bộ dữ liệu giá và khối lượng lịch sử nên phân tích kỹ thuật hết tác dụng.', en: 'Weak-form efficiency already prices in all historical market data, rendering technical analysis ineffective.' }
      },

      // --- FI (3 Qs) ---
      {
        id: 'ml1-fi-1', topicId: 'l1-fi', topicCode: 'FI', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Định giá trái phiếu 3 năm coupon 6%/năm, mệnh giá $1,000, YTM = 5%/năm.', en: 'Price a 3-year 6% annual coupon bond ($1,000 par) yielding 5%.' },
        options: [
          { id: 'a', text: { vi: '$1,000.00', en: '$1,000.00' }, wrong: { vi: 'Coupon (6%) > YTM (5%) nên trái phiếu phải giao dịch ở mức phụ trội (premium).', en: 'Coupon > YTM implies a premium price above par.' } },
          { id: 'b', text: { vi: '$1,027.23', en: '$1,027.23' }, wrong: null },
          { id: 'c', text: { vi: '$973.27', en: '$973.27' }, wrong: { vi: 'Đây là mức giá chiết khấu (discount) khi YTM > coupon.', en: 'Discount price occurs only if YTM exceeds coupon.' } }
        ],
        answer: 'b',
        why: { vi: '$60 \\times \\frac{1-1.05^{-3}}{0.05} + \\frac{1{,}000}{1.05^3} = 163.39 + 863.84 = \\$1{,}027.23$.', en: '$\\text{PV} = 163.39 + 863.84 = \\$1{,}027.23$.' }
      },
      {
        id: 'ml1-fi-2', topicId: 'l1-fi', topicCode: 'FI', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'Trái phiếu trả lãi hàng năm có Macaulay Duration = 4.62 năm và YTM = 6%. Tính Modified Duration.', en: 'An annual-pay bond has Macaulay Duration = 4.62 yrs and YTM = 6%. Compute Modified Duration.' },
        options: [
          { id: 'a', text: { vi: '4.36', en: '4.36' }, wrong: null },
          { id: 'b', text: { vi: '4.90', en: '4.90' }, wrong: { vi: 'Nhân thay vì chia cho $(1 + y)$.', en: 'Multiplies instead of dividing by $(1 + y)$.' } },
          { id: 'c', text: { vi: '4.62', en: '4.62' }, wrong: { vi: 'Chưa chia cho $(1 + y)$.', en: 'Leaves Macaulay Duration unadjusted.' } }
        ],
        answer: 'a',
        why: { vi: '$\\text{ModDur} = 4.62 / 1.06 = 4.3585 \\approx 4.36$.', en: '$\\text{ModDur} = 4.62 / 1.06 = 4.36$.' }
      },
      {
        id: 'ml1-fi-3', topicId: 'l1-fi', topicCode: 'FI', weight: '11–14%', type: 'mcq',
        prompt: { vi: 'So với trái phiếu thẳng, trái phiếu có quyền chọn mua (callable bond) có hiện tượng nào khi lãi suất giảm sâu?', en: 'Compared with an option-free bond, what happens to a callable bond when yields fall sharply?' },
        options: [
          { id: 'a', text: { vi: 'Độ lồi âm (negative convexity) vì giá bị chặn trần bởi giá gọi lại.', en: 'Negative convexity as upside price appreciation is capped at the call price.' }, wrong: null },
          { id: 'b', text: { vi: 'Giá tăng vọt không giới hạn.', en: 'Unlimited upside price appreciation.' }, wrong: { vi: 'Tổ chức phát hành sẽ gọi mua lại trái phiếu để tái tài trợ rẻ hơn.', en: 'Issuer calls the bond to refinance at lower rates.' } },
          { id: 'c', text: { vi: 'Lợi suất thấp hơn trái phiếu chính phủ cùng kỳ hạn.', en: 'Lower yield than matching Treasuries.' }, wrong: { vi: 'Nhà đầu tư đòi hỏi lợi suất cao hơn để bù rủi ro bị gọi lại.', en: 'Investors demand higher yield for call risk.' } }
        ],
        answer: 'a',
        why: { vi: 'Khi lãi suất giảm mạnh, tổ chức phát hành có khả năng gọi lại trái phiếu → giá chững lại tạo vùng độ lồi âm.', en: 'Price upside compresses toward the call price as yields drop, creating negative convexity.' }
      },

      // --- DER (1 Q) ---
      {
        id: 'ml1-der-1', topicId: 'l1-deriv', topicCode: 'DER', weight: '5–8%', type: 'mcq',
        prompt: { vi: 'Theo Put-Call Parity ($S = \\$52, K = \\$50, T = 0.5, r = 4\\%$ hiệu dụng năm, Call $= \\$8.00$), tính giá Put châu Âu tương ứng.', en: 'Using Put-Call Parity ($S = \\$52, K = \\$50, T = 0.5, r = 4\\%$ eff. annual, Call $= \\$8.00$), compute the European Put price.' },
        options: [
          { id: 'a', text: { vi: '$5.03', en: '$5.03' }, wrong: null },
          { id: 'b', text: { vi: '$6.00', en: '$6.00' }, wrong: { vi: 'Quên chiết khấu $K = 50$ về hiện tại.', en: 'Fails to discount strike $K$.' } },
          { id: 'c', text: { vi: '$10.97', en: '$10.97' }, wrong: { vi: 'Cộng sai chiều chênh lệch $S$ và $K$.', en: 'Reverses signs of $S$ and $K$.' } }
        ],
        answer: 'a',
        why: { vi: '$P = C + \\frac{K}{(1+r)^T} - S = 8 + \\frac{50}{1.04^{0.5}} - 52 = 8 + 49.03 - 52 = \\$5.03$.', en: '$P = 8 + 49.03 - 52 = \\$5.03$.' }
      },

      // --- ALT (2 Qs) ---
      {
        id: 'ml1-alt-1', topicId: 'l1-alt', topicCode: 'ALT', weight: '7–10%', type: 'mcq',
        prompt: { vi: 'Quỹ đầu cơ áp dụng phí "2 and 20" (tính độc lập, phí thưởng sau phí quản lý, không hurdle rate). Nếu lợi suất gộp cả năm đạt 12%, lợi suất ròng nhà đầu tư nhận được là bao nhiêu?', en: 'A hedge fund charges "2 and 20" (incentive fee net of management fee, no hurdle). With a 12% gross return, what is the investor’s net return?' },
        options: [
          { id: 'a', text: { vi: '8.00%', en: '8.00%' }, wrong: null },
          { id: 'b', text: { vi: '7.60%', en: '7.60%' }, wrong: { vi: 'Tính phí thưởng 20% trên lợi suất gộp thay vì sau khi trừ 2% phí quản lý.', en: 'Applies 20% fee to gross return instead of net-of-management-fee return.' } },
          { id: 'c', text: { vi: '9.60%', en: '9.60%' }, wrong: { vi: 'Bỏ sót phí quản lý 2%.', en: 'Omits the 2% management fee.' } }
        ],
        answer: 'a',
        why: { vi: 'Sau phí quản lý còn $12\\% - 2\\% = 10\\%$. Phí thưởng $= 20\\% \\times 10\\% = 2\\%$. Ròng $= 12\\% - 4\\% = 8.00\\%$.', en: 'Mgmt fee = 2%; incentive = 20% × (12% − 2%) = 2%; total fee = 4% → net = 8.00%.' }
      },
      {
        id: 'ml1-alt-2', topicId: 'l1-alt', topicCode: 'ALT', weight: '7–10%', type: 'mcq',
        prompt: { vi: 'Đặc điểm nào đúng về hiệu ứng "J-Curve" trong Private Equity?', en: 'Which statement accurately describes the Private Equity "J-curve"?' },
        options: [
          { id: 'a', text: { vi: 'Lợi suất âm trong những năm đầu do phí quản lý/chi phí đầu tư, sau đó bật tăng mạnh khi thoái vốn.', en: 'Negative early returns from fees and startup outlays followed by positive cash flows upon exits.' }, wrong: null },
          { id: 'b', text: { vi: 'Lợi suất rất cao ngay tháng đầu rồi giảm dần về 0.', en: 'High immediate returns decaying to zero.' }, wrong: { vi: 'Hoàn toàn ngược với thực tế vòng đời quỹ PE.', en: 'Opposite of the PE fund lifecycle.' } },
          { id: 'c', text: { vi: 'Quỹ PE có thanh khoản ngang cổ phiếu niêm yết.', en: 'PE matches public equity daily liquidity.' }, wrong: { vi: 'PE là tài sản kém thanh khoản với thời hạn khóa vốn 7–10+ năm.', en: 'PE capital is locked up for 7–10+ years.' } }
        ],
        answer: 'a',
        why: { vi: 'Những năm đầu chịu phí trên vốn cam kết trong khi các thương vụ chưa thoái vốn nên đồ thị lợi suất tạo hình chữ J.', en: 'Early fee drag before exits produces the signature J-shaped cumulative return profile.' }
      },

      // --- PM (2 Qs) ---
      {
        id: 'ml1-pm-1', topicId: 'l1-pm', topicCode: 'PM', weight: '8–12%', type: 'mcq',
        prompt: { vi: 'Tính lợi suất kỳ vọng theo CAPM biết $R_f = 3.5\\%$, $E(R_m) = 9.5\\%$, và $\\beta = 1.2$.', en: 'Compute CAPM expected return given $R_f = 3.5\\%$, $E(R_m) = 9.5\\%$, and $\\beta = 1.2$.' },
        options: [
          { id: 'a', text: { vi: '10.70%', en: '10.70%' }, wrong: null },
          { id: 'b', text: { vi: '11.40%', en: '11.40%' }, wrong: { vi: 'Nhân beta vào $E(R_m)$ trực tiếp thay vì phần bù $E(R_m) - R_f$.', en: 'Multiplies beta by $E(R_m)$ instead of the equity risk premium.' } },
          { id: 'c', text: { vi: '9.50%', en: '9.50%' }, wrong: { vi: 'Bỏ quên hệ số beta 1.2.', en: 'Ignores $\\beta = 1.2$.' } }
        ],
        answer: 'a',
        why: { vi: '$3.5\\% + 1.2(9.5\\% - 3.5\\%) = 3.5\\% + 7.2\\% = 10.70\\%$.', en: '$3.5\\% + 1.2(6.0\\%) = 10.70\\%$.' }
      },
      {
        id: 'ml1-pm-2', topicId: 'l1-pm', topicCode: 'PM', weight: '8–12%', type: 'mcq',
        prompt: { vi: 'Danh mục đạt lợi suất 11%, lãi suất phi rủi ro 3%, độ lệch chuẩn 16%. Tính Sharpe Ratio.', en: 'A portfolio earns 11% with RF = 3% and volatility = 16%. Compute its Sharpe Ratio.' },
        options: [
          { id: 'a', text: { vi: '0.50', en: '0.50' }, wrong: null },
          { id: 'b', text: { vi: '0.69', en: '0.69' }, wrong: { vi: 'Quên trừ lãi suất phi rủi ro trên tử số.', en: 'Fails to subtract RF in the numerator.' } },
          { id: 'c', text: { vi: '2.00', en: '2.00' }, wrong: { vi: 'Lấy nghịch đảo tỷ số.', en: 'Inverts numerator and denominator.' } }
        ],
        answer: 'a',
        why: { vi: '$\\text{Sharpe} = (11\\% - 3\\%) / 16\\% = 0.50$.', en: '$(11 - 3)/16 = 0.50$.' }
      }
    ]
  },

  // ===========================================================================
  // CFA LEVEL II MOCK EXAM — 4 Item-Set Vignettes × 4 Qs = 16 Qs (45 min, 70%)
  // ===========================================================================
  L2: {
    id: 'mock-l2',
    title: { vi: 'Đề Thi Thử CFA Cấp độ II (4 Vignettes Item-Set)', en: 'CFA Level II Mini-Mock (4 Item-Set Vignettes)' },
    durationMin: 45,
    passScorePct: 70,
    description: {
      vi: '4 tình huống hoàn chỉnh (FSA, EQ, FI, DER/PM) kèm bảng số liệu Exhibit, mỗi tình huống 4 câu hỏi (tổng 16 câu).',
      en: '4 complete item-set vignettes (FSA, EQ, FI, DER/PM) with exhibits and 4 questions each (16 Qs total).'
    },
    vignettes: [
      // --- Vignette 1: FSA ---
      {
        id: 'ml2-v1',
        topicId: 'l2-fsa',
        topicCode: 'FSA',
        title: { vi: 'Vignette 1: Thương vụ Hợp nhất & Beneish M-Score (Apex–Vega)', en: 'Vignette 1: Apex–Vega Acquisition & Quality' },
        context: {
          vi: 'Apex mua 80% cổ phần Vega với giá $800M bằng tiền mặt. Giá trị hợp lý tài sản thuần có thể xác định của Vega là $900M. Kiểm tra chất lượng lợi nhuận của Apex cho Beneish M-Score = $-1.52$. Công ty con khác ở châu Âu sử dụng đồng nội tệ làm đồng tiền chức năng (Current Rate Method).',
          en: 'Apex acquires 80% of Vega for $800M cash. Fair value of Vega’s identifiable net assets is $900M. Apex’s Beneish M-Score is $-1.52$. Another European subsidiary uses local currency as its functional currency (Current Rate Method).'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu Hợp nhất & Chất lượng', en: 'Exhibit 1: Acquisition Data' },
            headers: [{ vi: 'Khoản mục', en: 'Item' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Purchase Price (80% stake)', '$800M'],
              ['FV Identifiable Net Assets (100%)', '$900M'],
              ['Implied 100% Entity Value', '$1,000M'],
              ['Beneish M-Score', '-1.52']
            ]
          }
        ],
        questions: [
          {
            id: 'ml2-v1-q1', type: 'mcq', topicId: 'l2-fsa', topicCode: 'FSA',
            prompt: { vi: 'Tính **Goodwill** theo phương pháp **Partial Goodwill** (IFRS).', en: 'Calculate **Goodwill** under the **Partial Goodwill** method (IFRS).' },
            options: [
              { id: 'a', text: { vi: '$80M', en: '$80M' }, wrong: null },
              { id: 'b', text: { vi: '$100M', en: '$100M' }, wrong: { vi: 'Đây là Full Goodwill ($1,000M − $900M).', en: 'This is Full Goodwill ($1,000M − $900M).' } },
              { id: 'c', text: { vi: '$180M', en: '$180M' }, wrong: { vi: 'Đây là NCI theo Partial Goodwill (20% × $900M).', en: 'That is Partial Goodwill NCI.' } }
            ],
            answer: 'a',
            why: { vi: '$800 - 0.80 \\times 900 = \\$80M$.', en: 'Partial GW = Purchase Price − (% owned × FV net assets) = $80M.' }
          },
          {
            id: 'ml2-v1-q2', type: 'mcq', topicId: 'l2-fsa', topicCode: 'FSA',
            prompt: { vi: 'Tính **Non-Controlling Interest (NCI)** theo phương pháp **Full Goodwill** (bắt buộc dưới US GAAP).', en: 'Calculate **Non-Controlling Interest (NCI)** under **Full Goodwill** (US GAAP).' },
            options: [
              { id: 'a', text: { vi: '$180M', en: '$180M' }, wrong: { vi: 'Đây là NCI theo Partial Goodwill.', en: 'That uses FV net assets rather than implied 100% value.' } },
              { id: 'b', text: { vi: '$200M', en: '$200M' }, wrong: null },
              { id: 'c', text: { vi: '$100M', en: '$100M' }, wrong: { vi: 'Đây là giá trị Full Goodwill, không phải NCI.', en: 'That is Full Goodwill, not NCI.' } }
            ],
            answer: 'b',
            why: { vi: '$0.20 \\times (800 / 0.80) = 0.20 \\times 1{,}000 = \\$200M$.', en: 'Full Goodwill NCI = 20% × implied FV ($1,000M) = $200M.' }
          },
          {
            id: 'ml2-v1-q3', type: 'mcq', topicId: 'l2-fsa', topicCode: 'FSA',
            prompt: { vi: 'Chênh lệch chuyển đổi ngoại tệ (CTA) của công ty con châu Âu (Current Rate) được ghi nhận ở đâu?', en: 'Where is the European subsidiary’s translation adjustment (Current Rate) recorded?' },
            options: [
              { id: 'a', text: { vi: 'Trong Other Comprehensive Income (OCI) thuộc vốn chủ sở hữu.', en: 'In Other Comprehensive Income (OCI) within equity.' }, wrong: null },
              { id: 'b', text: { vi: 'Ghi thẳng vào Báo cáo Kết quả Kinh doanh (Net Income).', en: 'Directly on the Income Statement (Net Income).' }, wrong: { vi: 'Chỉ Temporal Method mới ghi thẳng vào Net Income.', en: 'Income Statement recognition applies to the Temporal Method.' } },
              { id: 'c', text: { vi: 'Vào phần Goodwill.', en: 'Adjusted against Goodwill.' }, wrong: { vi: 'Không ghi vào Goodwill.', en: 'Translation adjustments bypass Goodwill.' } }
            ],
            answer: 'a',
            why: { vi: 'Current Rate Method ghi nhận chênh lệch tỷ giá tích lũy (CTA) trong OCI.', en: 'Current Rate Method sends CTA to equity via OCI.' }
          },
          {
            id: 'ml2-v1-q4', type: 'mcq', topicId: 'l2-fsa', topicCode: 'FSA',
            prompt: { vi: 'Beneish M-Score = $-1.52$ hàm ý điều gì đối với Apex?', en: 'What does Apex’s Beneish M-Score of $-1.52$ signify?' },
            options: [
              { id: 'a', text: { vi: 'Vượt ngưỡng cảnh báo thao túng lợi nhuận ($-1.52 > -1.78$).', en: 'Flags elevated earnings manipulation risk ($-1.52 > -1.78$).' }, wrong: null },
              { id: 'b', text: { vi: 'Rất an toàn vì âm hơn $-1.00$.', en: 'Safe because it is below $-1.00$.' }, wrong: { vi: 'Ngưỡng chuẩn của mô hình Beneish là $-1.78$.', en: 'The Beneish threshold is $-1.78$.' } },
              { id: 'c', text: { vi: 'Bằng chứng chắc chắn 100% có gian lận.', en: '100% proof of accounting fraud.' }, wrong: { vi: 'M-Score chỉ là công cụ sàng lọc xác suất cảnh báo, không phải kết luận pháp lý.', en: 'M-Score is a probabilistic screen, not definitive proof.' } }
            ],
            answer: 'a',
            why: { vi: 'Điểm số lớn hơn $-1.78$ là cờ đỏ cảnh báo cần kiểm tra sâu chất lượng lợi nhuận.', en: 'Scores above $-1.78$ warrant deeper quality-of-earnings scrutiny.' }
          }
        ]
      },

      // --- Vignette 2: EQ ---
      {
        id: 'ml2-v2',
        topicId: 'l2-eq',
        topicCode: 'EQ',
        title: { vi: 'Vignette 2: Định giá Đa giai đoạn FCFF (NovaTech)', en: 'Vignette 2: NovaTech Multi-Stage FCFF' },
        context: {
          vi: 'NovaTech có $\\text{FCFF}_0 = \\$250M$, dự kiến tăng trưởng $6\\%$/năm trong 3 năm tới, sau đó tăng trưởng bền vững $3\\%$/năm vĩnh viễn. Biết WACC = 9.0%, tổng nợ = $1,200M, tiền mặt dư thừa = $200M, và 100M cổ phiếu.',
          en: 'NovaTech reports $\\text{FCFF}_0 = \\$250M$, growing 6%/yr for 3 years, then 3%/yr perpetually. WACC = 9.0%, debt = $1,200M, cash = $200M, and 100M shares.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dòng tiền Dự phóng NovaTech ($M)', en: 'Exhibit 1: Projected FCFF ($M)' },
            headers: [{ vi: 'Năm', en: 'Year' }, { vi: 'FCFF', en: 'FCFF ($M)' }],
            rows: [
              ['Year 1 (g=6%)', '$265.00M'],
              ['Year 2 (g=6%)', '$280.90M'],
              ['Year 3 (g=6%)', '$297.75M'],
              ['Year 4 (g=3%)', '$306.69M']
            ]
          }
        ],
        questions: [
          {
            id: 'ml2-v2-q1', type: 'mcq', topicId: 'l2-eq', topicCode: 'EQ',
            prompt: { vi: 'Giá trị kết thúc (Terminal Value tại $t=3$) là bao nhiêu?', en: 'What is NovaTech’s Terminal Value at $t=3$?' },
            options: [
              { id: 'a', text: { vi: '$5,111.45M', en: '$5,111.45M' }, wrong: null },
              { id: 'b', text: { vi: '$4,962.57M', en: '$4,962.57M' }, wrong: { vi: 'Dùng $\\text{FCFF}_3$ thay vì $\\text{FCFF}_4$ trên tử số.', en: 'Uses $\\text{FCFF}_3$ instead of $\\text{FCFF}_4$.' } },
              { id: 'c', text: { vi: '$3,407.63M', en: '$3,407.63M' }, wrong: { vi: 'Chia cho WACC thay vì WACC − g.', en: 'Divides by WACC instead of WACC − g.' } }
            ],
            answer: 'a',
            why: { vi: '$\\text{TV}_3 = 306.6867 / (0.09 - 0.03) = \\$5{,}111.45M$.', en: '$\\text{TV}_3 = 306.69 / 0.06 = \\$5{,}111.45M$.' }
          },
          {
            id: 'ml2-v2-q2', type: 'mcq', topicId: 'l2-eq', topicCode: 'EQ',
            prompt: { vi: 'Tổng giá trị doanh nghiệp (EV) của NovaTech tại $t=0$ xấp xỉ bao nhiêu?', en: 'What is NovaTech’s Enterprise Value (EV) at $t=0$?' },
            options: [
              { id: 'a', text: { vi: '$4,656.44M', en: '$4,656.44M' }, wrong: null },
              { id: 'b', text: { vi: '$5,955.20M', en: '$5,955.20M' }, wrong: { vi: 'Quên chiết khấu Terminal Value từ năm 3 về năm 0.', en: 'Forgets to discount $\\text{TV}_3$ back 3 years.' } },
              { id: 'c', text: { vi: '$3,656.44M', en: '$3,656.44M' }, wrong: { vi: 'Đây là Equity Value sau khi trừ nợ ròng, không phải EV.', en: 'That is Equity Value after subtracting net debt.' } }
            ],
            answer: 'a',
            why: { vi: '$\\text{EV} = \\frac{265}{1.09} + \\frac{280.90}{1.09^2} + \\frac{297.75 + 5{,}111.45}{1.09^3} = \\$4{,}656.44M$.', en: 'Discounting FCFF₁, FCFF₂, and (FCFF₃ + TV₃) at 9% gives $4,656.44M.' }
          },
          {
            id: 'ml2-v2-q3', type: 'mcq', topicId: 'l2-eq', topicCode: 'EQ',
            prompt: { vi: 'Giá trị nội tại mỗi cổ phiếu NovaTech là bao nhiêu?', en: 'What is NovaTech’s intrinsic equity value per share?' },
            options: [
              { id: 'a', text: { vi: '$36.56', en: '$36.56' }, wrong: null },
              { id: 'b', text: { vi: '$34.56', en: '$34.56' }, wrong: { vi: 'Quên cộng lại $200M tiền mặt dư thừa.', en: 'Forgets to add back $200M excess cash.' } },
              { id: 'c', text: { vi: '$46.56', en: '$46.56' }, wrong: { vi: 'Chưa trừ $1,200M nợ vay.', en: 'Forgets to subtract debt.' } }
            ],
            answer: 'a',
            why: { vi: '$\\text{Equity} = 4{,}656.44 - 1{,}200 + 200 = \\$3{,}656.44M \\Rightarrow \\$36.56/\\text{cp}$.', en: '$\\$3{,}656.44M / 100M = \\$36.56/\\text{sh}$.' }
          },
          {
            id: 'ml2-v2-q4', type: 'mcq', topicId: 'l2-eq', topicCode: 'EQ',
            prompt: { vi: 'Nếu NovaTech vay thêm nợ để mua lại cổ phiếu, tỷ lệ chiết khấu nào nên dùng cho **FCFF**?', en: 'If NovaTech shifts toward higher debt leverage, which discount rate applies to **FCFF**?' },
            options: [
              { id: 'a', text: { vi: 'WACC (mới phản ánh cấu trúc vốn mới)', en: 'Updated WACC reflecting the new capital mix' }, wrong: null },
              { id: 'b', text: { vi: 'Chi phí vốn chủ sở hữu ($r_e$)', en: 'Cost of equity ($r_e$)' }, wrong: { vi: '$r_e$ chỉ dùng chiết khấu FCFE và DDM.', en: '$r_e$ discounts FCFE and dividends, not FCFF.' } },
              { id: 'c', text: { vi: 'Lãi suất phi rủi ro ($R_f$)', en: 'Risk-free rate ($R_f$)' }, wrong: { vi: 'Quá thấp so với rủi ro kinh doanh của công ty.', en: 'Ignores operating and financial risk.' } }
            ],
            answer: 'a',
            why: { vi: 'FCFF là dòng tiền của toàn bộ nhà cung cấp vốn nên luôn chiết khấu bằng WACC.', en: 'FCFF belongs to both debt and equity holders, requiring WACC.' }
          }
        ]
      },

      // --- Vignette 3: FI ---
      {
        id: 'ml2-v3',
        topicId: 'l2-fi',
        topicCode: 'FI',
        title: { vi: 'Vignette 3: Đường cong Spot/Forward & Hợp đồng CDS', en: 'Vignette 3: Spot/Forward Curve & CDS Pricing' },
        context: {
          vi: 'Đường cong par yield chính phủ hàng năm ghi nhận 1 năm = 3.5%, 2 năm = 4.2%. Ngoài ra, một trái phiếu doanh nghiệp HY/crossover có hợp đồng CDS 5 năm giao dịch ở spread 320 bps với coupon cố định chuẩn IG 100 bps và EffSpreadDur = 4.0.',
          en: 'Annual Treasury par yields are 1-yr = 3.5% and 2-yr = 4.2%. A 5-year CDS on a crossover issuer trades at 320 bps vs 100 bps fixed coupon with EffSpreadDur = 4.0.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu Đường cong & CDS', en: 'Exhibit 1: Curve & CDS Inputs' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Metric' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['1-Yr / 2-Yr Par Yields', '3.5% / 4.2%'],
              ['5-Yr CDS Spread / Fixed Coupon', '320 bps / 100 bps'],
              ['Effective Spread Duration', '4.0']
            ]
          }
        ],
        questions: [
          {
            id: 'ml2-v3-q1', type: 'mcq', topicId: 'l2-fi', topicCode: 'FI',
            prompt: { vi: 'Tính lãi suất giao ngay 2 năm ($S_2$) từ bootstrapping.', en: 'Bootstrap the 2-year spot rate ($S_2$).' },
            options: [
              { id: 'a', text: { vi: '4.21%', en: '4.21%' }, wrong: null },
              { id: 'b', text: { vi: '3.85%', en: '3.85%' }, wrong: { vi: 'Trung bình đơn giản giữa 3.5% và 4.2% là sai về mặt chiết khấu.', en: 'Simple average ignores coupon reinvestment.' } },
              { id: 'c', text: { vi: '4.93%', en: '4.93%' }, wrong: { vi: 'Đây là lãi suất kỳ hạn $f_{1,1}$, không phải $S_2$.', en: 'That is the forward rate $f_{1,1}$.' } }
            ],
            answer: 'a',
            why: { vi: '$DF_1 = 1/1.035 = 0.96618$; $DF_2 = (1 - 0.042\\times0.96618)/1.042 = 0.92075 \\Rightarrow S_2 = 4.21\\%$.', en: 'Bootstrapping solves $S_2 = 4.21\\%$.' }
          },
          {
            id: 'ml2-v3-q2', type: 'mcq', topicId: 'l2-fi', topicCode: 'FI',
            prompt: { vi: 'Tính lãi suất kỳ hạn 1 năm bắt đầu sau 1 năm ($f_{1,1}$).', en: 'Calculate the 1-year forward rate starting in 1 year ($f_{1,1}$).' },
            options: [
              { id: 'a', text: { vi: '4.93%', en: '4.93%' }, wrong: null },
              { id: 'b', text: { vi: '4.21%', en: '4.21%' }, wrong: { vi: 'Với đường cong dốc lên, $f_{1,1}$ phải cao hơn $S_2$.', en: 'Upward curve forces $f_{1,1} > S_2$.' } },
              { id: 'c', text: { vi: '3.50%', en: '3.50%' }, wrong: { vi: 'Đây là $S_1$.', en: 'That is the 1-year spot rate.' } }
            ],
            answer: 'a',
            why: { vi: '$f_{1,1} = (1.0421)^2 / 1.035 - 1 = 4.93\\%$.', en: '$(1.0421)^2 / 1.035 - 1 = 4.93\\%$.' }
          },
          {
            id: 'ml2-v3-q3', type: 'mcq', topicId: 'l2-fi', topicCode: 'FI',
            prompt: { vi: 'Xấp xỉ phần trăm trả trước (upfront premium) của hợp đồng CDS 5 năm.', en: 'Approximate the 5-year CDS upfront premium (%).' },
            options: [
              { id: 'a', text: { vi: '8.80% (người mua bảo vệ trả)', en: '8.80% (paid by protection buyer)' }, wrong: null },
              { id: 'b', text: { vi: '8.80% (người bán bảo vệ trả)', en: '8.80% (paid by protection seller)' }, wrong: { vi: 'Spread 320 bps > fixed coupon 100 bps nên người mua phải trả trước.', en: 'Market spread exceeds fixed coupon, so the buyer pays upfront.' } },
              { id: 'c', text: { vi: '12.80%', en: '12.80%' }, wrong: { vi: 'Quên trừ coupon cố định 100 bps.', en: 'Forgets to subtract the 100 bps fixed coupon.' } }
            ],
            answer: 'a',
            why: { vi: '$(3.20\\% - 1.00\\%) \\times 4.0 = 8.80\\%$, do người mua bảo vệ thanh toán.', en: '$(320 - 100)\\text{ bps} \\times 4.0 = 8.80\\%$ paid by buyer.' }
          },
          {
            id: 'ml2-v3-q4', type: 'mcq', topicId: 'l2-fi', topicCode: 'FI',
            prompt: { vi: 'Đối với một trái phiếu **putable**, mối quan hệ giữa Z-spread và OAS là gì?', en: 'For a **putable** bond, how does Z-spread compare with OAS?' },
            options: [
              { id: 'a', text: { vi: 'Z-spread < OAS', en: 'Z-spread < OAS' }, wrong: null },
              { id: 'b', text: { vi: 'Z-spread > OAS', en: 'Z-spread > OAS' }, wrong: { vi: 'Đây là đặc điểm của trái phiếu callable.', en: 'Z-spread > OAS holds for callable bonds.' } },
              { id: 'c', text: { vi: 'Luôn bằng nhau.', en: 'Always equal.' }, wrong: { vi: 'Chỉ bằng nhau khi không có quyền chọn kèm theo.', en: 'Equal only for option-free bonds.' } }
            ],
            answer: 'a',
            why: { vi: 'Quyền chọn put có lợi cho nhà đầu tư nên giá putable cao hơn trái phiếu thẳng → Z-spread nhỏ hơn OAS.', en: 'The investor’s put option raises price, compressing Z-spread below OAS.' }
          }
        ]
      },

      // --- Vignette 4: DER/PM ---
      {
        id: 'ml2-v4',
        topicId: 'l2-pm',
        topicCode: 'PM',
        title: { vi: 'Vignette 4: Rủi ro Chủ động, VaR & Delta–Gamma (Quantum Fund)', en: 'Vignette 4: Quantum Fund Active Risk, VaR & Greeks' },
        context: {
          vi: 'Quỹ Quantum ($20M) có lợi suất chủ động 1.8% với rủi ro chủ động 3.0% (benchmark Sharpe = 0.40). Quản lý rủi ro theo dõi lợi suất hàng ngày $\\mu = 0.04\\%, \\sigma = 1.5\\%$ ($z_{1\\%} = 2.326$). Ngoài ra bàn phái sinh giữ quyền chọn mua có $\\Delta = 0.55$, $\\Gamma = 0.04$, cổ phiếu cơ sở vừa tăng $+\\$3.00$.',
          en: 'Quantum Fund ($20M) delivers 1.8% active return at 3.0% active risk (benchmark Sharpe = 0.40). Daily parameters: $\\mu = 0.04\\%, \\sigma = 1.5\\%$ ($z_{1\\%} = 2.326$). Options desk tracks a call with $\\Delta = 0.55, \\Gamma = 0.04$ after a $+\\$3.00$ stock jump.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Thông số Danh mục & Quyền chọn', en: 'Exhibit 1: Portfolio & Option Inputs' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Metric' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Active Return / Active Risk / SR_b', '1.8% / 3.0% / 0.40'],
              ['Daily VaR Inputs ($20M)', 'μ = 0.04% | σ = 1.5% | z₁% = 2.326'],
              ['Call Option Greeks', 'Δ = 0.55 | Γ = 0.04 | ΔS = +$3.00']
            ]
          }
        ],
        questions: [
          {
            id: 'ml2-v4-q1', type: 'mcq', topicId: 'l2-pm', topicCode: 'PM',
            prompt: { vi: 'Tính Sharpe Ratio tối ưu khi kết hợp quỹ Quantum với benchmark.', en: 'Compute the optimal combined Sharpe Ratio of Quantum Fund and its benchmark.' },
            options: [
              { id: 'a', text: { vi: '0.721', en: '0.721' }, wrong: null },
              { id: 'b', text: { vi: '0.600', en: '0.600' }, wrong: { vi: 'Đây là Information Ratio riêng lẻ của Quantum.', en: 'That is Quantum’s standalone IR.' } },
              { id: 'c', text: { vi: '1.000', en: '1.000' }, wrong: { vi: 'Cộng trực tiếp SR_b + IR là sai; phải cộng bình phương rồi lấy căn.', en: 'Must add squares and take the square root.' } }
            ],
            answer: 'a',
            why: { vi: '$\\text{IR} = 1.8/3.0 = 0.60$. $\\text{SR}_p = \\sqrt{0.40^2 + 0.60^2} = \\sqrt{0.52} = 0.7211$.', en: '$\\sqrt{0.16 + 0.36} = 0.7211$.' }
          },
          {
            id: 'ml2-v4-q2', type: 'mcq', topicId: 'l2-pm', topicCode: 'PM',
            prompt: { vi: 'Tính VaR 1% hàng ngày (mức tin cậy 99%) cho danh mục $20M.', en: 'Compute daily 1% parametric VaR (99% confidence) for the $20M portfolio.' },
            options: [
              { id: 'a', text: { vi: '$689,800', en: '$689,800' }, wrong: null },
              { id: 'b', text: { vi: '$485,500', en: '$485,500' }, wrong: { vi: 'Dùng nhầm $z = 1.645$ (mức 5%) thay vì $2.326$.', en: 'Uses 5% $z=1.645$ instead of 1% $z=2.326$.' } },
              { id: 'c', text: { vi: '$705,800', en: '$705,800' }, wrong: { vi: 'Cộng nhầm kỳ vọng dương vào phần lỗ.', en: 'Adds $\\mu$ instead of subtracting it from loss.' } }
            ],
            answer: 'a',
            why: { vi: '$-(0.0004 - 2.326 \\times 0.015) \\times 20{,}000{,}000 = 0.03449 \\times 20M = \\$689{,}800$.', en: '$0.03449 \\times \\$20M = \\$689{,}800$.' }
          },
          {
            id: 'ml2-v4-q3', type: 'mcq', topicId: 'l2-deriv', topicCode: 'DER',
            prompt: { vi: 'Xấp xỉ mức tăng giá quyền chọn mua $\\Delta C$ khi cổ phiếu tăng $+\\$3.00$.', en: 'Approximate the call price change $\\Delta C$ for a $+\\$3.00$ stock jump.' },
            options: [
              { id: 'a', text: { vi: '+$1.83', en: '+$1.83' }, wrong: null },
              { id: 'b', text: { vi: '+$1.65', en: '+$1.65' }, wrong: { vi: 'Chỉ tính phần Delta, bỏ sót độ lồi Gamma.', en: 'Ignores the positive Gamma term.' } },
              { id: 'c', text: { vi: '+$2.01', en: '+$2.01' }, wrong: { vi: 'Quên nhân hệ số $1/2$ trước $\\Gamma(\\Delta S)^2$.', en: 'Omits the $0.5$ factor on Gamma.' } }
            ],
            answer: 'a',
            why: { vi: '$0.55(3) + 0.5(0.04)(9) = 1.65 + 0.18 = +\\$1.83$.', en: '$1.65 + 0.18 = +\\$1.83$.' }
          },
          {
            id: 'ml2-v4-q4', type: 'mcq', topicId: 'l2-deriv', topicCode: 'DER',
            prompt: { vi: 'Nếu cổ phiếu tăng thêm, hệ số **Theta** của vị thế mua quyền chọn mua thường mang dấu gì?', en: 'All else equal, what sign does **Theta** typically carry for a long call option?' },
            options: [
              { id: 'a', text: { vi: 'Âm (bào mòn giá trị theo thời gian).', en: 'Negative (time decay erodes value).' }, wrong: null },
              { id: 'b', text: { vi: 'Dương (luôn tăng giá khi gần đáo hạn).', en: 'Positive (gains value as expiry approaches).' }, wrong: { vi: 'Chỉ người bán quyền chọn (short option) mới hưởng Theta dương.', en: 'Option sellers enjoy positive Theta; long calls decay.' } },
              { id: 'c', text: { vi: 'Luôn bằng 0.', en: 'Always zero.' }, wrong: { vi: 'Thời gian là nguồn tạo giá trị thời gian chính của quyền chọn.', en: 'Time value decays steadily toward expiration.' } }
            ],
            answer: 'a',
            why: { vi: 'Mỗi ngày trôi qua, xác suất cổ phiếu bứt phá giảm xuống nên quyền chọn mua mất dần giá trị thời gian (Theta < 0).', en: 'Time decay erodes long option time value, yielding negative Theta.' }
          }
        ]
      }
    ]
  },

  // ===========================================================================
  // CFA LEVEL III MOCK EXAM — 3 Realistic IPS Cases × 4 Qs = 12 Qs (50 min)
  // ===========================================================================
  L3: {
    id: 'mock-l3',
    title: { vi: 'Đề Thi Thử CFA Cấp độ III (3 Tình huống Tự luận & MCQ)', en: 'CFA Level III Mini-Mock (3 Portfolio Cases)' },
    durationMin: 50,
    passScorePct: 70,
    description: {
      vi: '3 tình huống thực chiến (Private Wealth IPS, Institutional DB/Endowment, FI Immunization & FX Hedge), mỗi tình huống gồm 2 câu Tự luận có Rubric chấm điểm + 2 câu MCQ (tổng 12 câu).',
      en: '3 realistic cases (Private Wealth IPS, Institutional Endowment/DB, FI Immunization & FX Hedge), each with 2 rubric-scored Constructed Response essays + 2 MCQs (12 Qs total).'
    },
    cases: [
      // --- Case 1: Private Wealth IPS ---
      {
        id: 'ml3-c1',
        topicId: 'l3-pwm',
        topicCode: 'PWM',
        title: { vi: 'Case 1: IPS Cá nhân — Gia đình Ông Minh', en: 'Case 1: Private Wealth IPS — The Minh Family' },
        context: {
          vi: 'Ông Minh (61 tuổi) mới nghỉ hưu, danh mục đầu tư trị giá $5.0M (không còn thu nhập lao động). Nhu cầu chi tiêu sau thuế là $200k/năm, lạm phát dự kiến 2.5%/năm, phí quản lý danh mục 0.5%/năm. Ông tuyên bố "tôi quen biến động cổ phiếu nên muốn giữ 85% cổ phiếu".',
          en: 'Mr. Minh (age 61) just retired with $5.0M investable assets (no wage income). After-tax spending need is $200k/yr, inflation 2.5%/yr, and investment fees 0.5%/yr. He states "I am comfortable with volatility and want 85% equities."'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Hồ sơ IPS Gia đình Ông Minh', en: 'Exhibit 1: Minh Family Summary' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Metric' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Investable Assets', '$5.0M (no earned income)'],
              ['Annual After-Tax Spending', '$200k (4.00%)'],
              ['Inflation / Advisory Fee', '2.50% / 0.50%'],
              ['Stated Preference', '85% Equities (high willingness)']
            ]
          }
        ],
        questions: [
          {
            id: 'ml3-c1-q1', type: 'constructed', topicId: 'l3-pwm', topicCode: 'PWM',
            prompt: { vi: '**Calculate** Mr. Minh’s geometric after-tax nominal required return (including spending, inflation, and fees).', en: '**Calculate** Mr. Minh’s geometric after-tax nominal required return (including spending, inflation, and fees).' },
            rubric: [
              { point: { vi: 'Tính đúng tỷ lệ chi tiêu = $200k / $5.0M = 4.00%', en: 'Spending rate = 4.00%' }, marks: 1 },
              { point: { vi: 'Tính đúng $(1.04)(1.025)(1.005) - 1 = 7.13\\%$', en: 'Geometric formula = 7.13%' }, marks: 2 }
            ],
            modelAnswer: {
              vi: '- **Spending rate:** $200{,}000 / 5{,}000{,}000 = 4.00\\%$.\n- **Required return:** $(1.04)(1.025)(1.005) - 1 = \\mathbf{7.13\\%}$ danh nghĩa sau thuế.',
              en: '- **Spending rate:** $4.00\\%$.\n- **Required return:** $(1.04)(1.025)(1.005) - 1 = \\mathbf{7.13\\%}$.'
            },
            answer: '7.13%',
            why: { vi: 'Ghép lãi nhân đồng thời cả chi tiêu, lạm phát và phí.', en: 'Multiplicative compounding of spending, inflation, and fees.' }
          },
          {
            id: 'ml3-c1-q2', type: 'constructed', topicId: 'l3-pwm', topicCode: 'PWM',
            prompt: { vi: '**Determine** Mr. Minh’s overall risk tolerance and **evaluate** whether an 85% equity allocation is appropriate.', en: '**Determine** Mr. Minh’s overall risk tolerance and **evaluate** whether 85% equities is appropriate.' },
            rubric: [
              { point: { vi: 'Tách rõ Willingness: Cao vs Ability: Thấp/Dưới trung bình', en: 'Separates High Willingness vs Below-Average Ability' }, marks: 2 },
              { point: { vi: 'Kết luận Overall: Below Average (ưu tiên Ability thấp hơn)', en: 'Overall: Below Average (Ability governs)' }, marks: 1 },
              { point: { vi: 'Bác bỏ mức 85% cổ phiếu do rủi ro suy giảm danh mục (sequence-of-returns risk)', en: 'Rejects 85% equities due to sequence-of-returns/withdrawal risk' }, marks: 1 }
            ],
            modelAnswer: {
              vi: '- **Willingness:** Above Average.\n- **Ability:** Below Average (đã nghỉ hưu, không còn nguồn thu nhập bù đắp, rút 4%/năm liên tục).\n- **Overall Risk Tolerance:** **Below Average** → **85% cổ phiếu KHÔNG phù hợp** do rủi ro sụt giảm đầu kỳ nghỉ hưu quá cao.',
              en: '- **Willingness:** Above Average.\n- **Ability:** Below Average (retired, zero wage income, ongoing 4% withdrawals).\n- **Overall:** **Below Average** → **85% equities is inappropriate**.'
            },
            answer: 'Below Average; 85% equities inappropriate',
            why: { vi: 'Không bao giờ đặt mục tiêu theo Willingness khi Ability thấp.', en: 'Low Ability overrides high Willingness.' }
          },
          {
            id: 'ml3-c1-q3', type: 'mcq', topicId: 'l3-pwm', topicCode: 'PWM',
            prompt: { vi: 'Thuế hoãn trên thặng dư vốn (deferred capital gains) luôn vượt trội thuế accrual hàng năm nhờ yếu tố nào?', en: 'Why does deferred capital gains taxation outperform annual accrual taxation?' },
            options: [
              { id: 'a', text: { vi: 'Giữ nguyên trọn vẹn tốc độ lãi kép trước thuế trong suốt thời gian nắm giữ.', en: 'Preserves uninterrupted pre-tax compounding over the holding period.' }, wrong: null },
              { id: 'b', text: { vi: 'Miễn 100% thuế khi rút tiền.', en: 'Completely tax-free at withdrawal.' }, wrong: { vi: 'Vẫn bị đánh thuế lúc bán, chỉ là hoãn lại.', en: 'Still taxed at liquidation, just deferred.' } },
              { id: 'c', text: { vi: 'Loại bỏ hoàn toàn rủi ro thị trường.', en: 'Eliminates market risk.' }, wrong: { vi: 'Thuế không triệt tiêu biến động giá tài sản.', en: 'Tax deferral does not alter underlying volatility.' } }
            ],
            answer: 'a',
            why: { vi: 'Tiền thuế chưa phải nộp tiếp tục sinh lãi kép cho nhà đầu tư.', en: 'Unrealized tax liability keeps compounding for the investor.' }
          },
          {
            id: 'ml3-c1-q4', type: 'mcq', topicId: 'l3-aa', topicCode: 'AA',
            prompt: { vi: 'Nếu ông Minh giữ cổ phiếu có thuế suất bán rất cao, dải biên tái cân bằng (corridor) nên thiết kế thế nào?', en: 'Because selling equities triggers heavy capital gains tax, Mr. Minh’s rebalancing corridor should be:' },
            options: [
              { id: 'a', text: { vi: 'Rộng hơn (wider) để hạn chế giao dịch phát sinh thuế.', en: 'Wider to minimize taxable turnover.' }, wrong: null },
              { id: 'b', text: { vi: 'Hẹp hơn (narrower) để giao dịch hàng tuần.', en: 'Narrower for weekly trading.' }, wrong: { vi: 'Giao dịch thường xuyên tối đa hóa thiệt hại thuế.', en: 'Frequent trading maximizes tax drag.' } },
              { id: 'c', text: { vi: 'Bằng 0% (không cho lệch).', en: 'Zero width.' }, wrong: { vi: 'Không thực tế vì chi phí thuế cực lớn.', en: 'Impractical due to severe tax costs.' } }
            ],
            answer: 'a',
            why: { vi: 'Thuế và chi phí giao dịch cao luôn đòi hỏi nới rộng corridor.', en: 'High tax drag favors wider rebalancing bands.' }
          }
        ]
      },

      // --- Case 2: Institutional Endowment & DB ---
      {
        id: 'ml3-c2',
        topicId: 'l3-inst',
        topicCode: 'INST',
        title: { vi: 'Case 2: Quỹ Hiến tặng Đại học Pinecrest', en: 'Case 2: Pinecrest University Endowment' },
        context: {
          vi: 'Quỹ hiến tặng Pinecrest hoạt động vĩnh viễn với tỷ lệ chi tiêu 4.5%/năm, lạm phát ngành đại học HEPI = 3.0%/năm và phí quản lý = 0.5%/năm. Ủy ban đầu tư đang xem xét phân bổ 35% vào Private Equity & Real Assets.',
          en: 'Pinecrest Endowment (perpetual) targets 4.5%/yr spending, 3.0%/yr HEPI inflation, and 0.5%/yr management fees. The board evaluates allocating 35% to Private Equity & Real Assets.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Tham số Quỹ Pinecrest', en: 'Exhibit 1: Pinecrest Parameters' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Metric' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Horizon', 'Perpetual'],
              ['Spending / HEPI / Fees', '4.5% / 3.0% / 0.5%'],
              ['Proposed Illiquid Alts', '35% (PE + Real Assets)']
            ]
          }
        ],
        questions: [
          {
            id: 'ml3-c2-q1', type: 'constructed', topicId: 'l3-inst', topicCode: 'INST',
            prompt: { vi: '**Calculate** Pinecrest’s geometric nominal required return.', en: '**Calculate** Pinecrest’s geometric nominal required return.' },
            rubric: [
              { point: { vi: 'Công thức đúng $(1.045)(1.030)(1.005) - 1$', en: 'Correct multiplicative setup' }, marks: 2 },
              { point: { vi: 'Kết quả chính xác $8.17\\%$', en: 'Exact result $8.17\\%$' }, marks: 1 }
            ],
            modelAnswer: {
              vi: '- **Calculate:** $(1.045)(1.030)(1.005) - 1 = 1.08173 - 1 = \\mathbf{8.17\\%}$.',
              en: '- **Calculate:** $(1.045)(1.030)(1.005) - 1 = \\mathbf{8.17\\%}$.'
            },
            answer: '8.17%',
            why: { vi: 'Ghép lãi đủ 3 thành phần bảo toàn sức mua thực vĩnh viễn.', en: 'Multiplicative compounding preserves real perpetual value.' }
          },
          {
            id: 'ml3-c2-q2', type: 'constructed', topicId: 'l3-inst', topicCode: 'INST',
            prompt: { vi: '**Justify** why a 35% allocation to illiquid alternatives fits Pinecrest’s IPS (cite two reasons).', en: '**Justify** why a 35% illiquid alternatives allocation suits Pinecrest’s IPS (cite two reasons).' },
            rubric: [
              { point: { vi: 'Chân trời đầu tư vĩnh viễn giúp khai thác illiquidity premium', en: 'Perpetual horizon allows harvesting illiquidity premia' }, marks: 2 },
              { point: { vi: 'Nhu cầu thanh khoản hàng năm thấp & dễ dự đoán (4.5%)', en: 'Low, predictable annual liquidity need (4.5%)' }, marks: 2 }
            ],
            modelAnswer: {
              vi: '- **Justify:**\n  1. **Chân trời vĩnh viễn (Perpetual horizon):** cho phép khóa vốn dài hạn để thu **illiquidity premium** từ PE/Real Assets.\n  2. **Thanh khoản dự đoán được:** mức chi 4.5%/năm dễ lập kế hoạch từ cổ phiếu/trái phiếu niêm yết còn lại (65%).',
              en: '- **Justify:**\n  1. **Perpetual horizon** enables capturing long-term illiquidity premia.\n  2. **Low, predictable 4.5% spending** leaves ample liquidity in the 65% public sleeve.'
            },
            answer: 'Perpetual horizon & predictable liquidity',
            why: { vi: 'Đúng tinh thần Endowment/Yale Model.', en: 'Core rationale of the Endowment (Yale) Model.' }
          },
          {
            id: 'ml3-c2-q3', type: 'mcq', topicId: 'l3-inst', topicCode: 'INST',
            prompt: { vi: 'Nếu so sánh với **Quỹ Bình ổn Ngân sách (Stabilization SWF)**, Pinecrest Endowment có khả năng chịu rủi ro:', en: 'Compared with a **Budget Stabilization SWF**, Pinecrest Endowment’s risk ability is:' },
            options: [
              { id: 'a', text: { vi: 'Cao hơn rõ rệt.', en: 'Significantly higher.' }, wrong: null },
              { id: 'b', text: { vi: 'Thấp hơn do rút tiền liên tục.', en: 'Lower due to ongoing spending.' }, wrong: { vi: 'Stabilization SWF có thể bị rút đột biến khi khủng hoảng ngân sách.', en: 'Stabilization SWFs face sudden crisis withdrawals.' } },
              { id: 'c', text: { vi: 'Hoàn toàn giống nhau.', en: 'Identical.' }, wrong: { vi: 'Hai định chế có chân trời và thanh khoản trái ngược.', en: 'Very different horizons and liquidity needs.' } }
            ],
            answer: 'a',
            why: { vi: 'Chân trời vĩnh viễn vs quỹ dự phòng ngắn hạn.', en: 'Perpetual vs short-term fiscal buffer.' }
          },
          {
            id: 'ml3-c2-q4', type: 'mcq', topicId: 'l3-behav', topicCode: 'ETH',
            prompt: { vi: 'Nếu ban giám đốc quỹ chỉ chọn 1 nhà quản lý chủ động có Active Share = 15%, Active Risk = 1.0%, phí 0.80%, đó là dấu hiệu của:', en: 'An equity manager with 15% Active Share, 1.0% Active Risk, and an 0.80% fee is best labeled a:' },
            options: [
              { id: 'a', text: { vi: 'Closet Indexer', en: 'Closet Indexer' }, wrong: null },
              { id: 'b', text: { vi: 'Concentrated Stock Picker', en: 'Concentrated Stock Picker' }, wrong: { vi: 'Concentrated stock picker có Active Share và Active Risk rất cao.', en: 'High-conviction pickers carry high Active Share.' } },
              { id: 'c', text: { vi: 'Pure Passive ETF', en: 'Pure Passive ETF' }, wrong: { vi: 'ETF thụ động thu phí cực thấp (0.03%–0.10%), không phải 0.80%.', en: 'Passive ETFs charge far less than 0.80%.' } }
            ],
            answer: 'a',
            why: { vi: 'Phí cao nhưng gần như sao chép benchmark = Closet Indexer.', en: 'High fees paired with low active deviations signify closet indexing.' }
          }
        ]
      },

      // --- Case 3: FI Immunization & FX Hedge ---
      {
        id: 'ml3-c3',
        topicId: 'l3-pm-fi',
        topicCode: 'FIPM',
        title: { vi: 'Case 3: Miễn dịch hóa Trái phiếu & Phòng vệ FX (Delta Life)', en: 'Case 3: FI Immunization & FX Hedge (Delta Life)' },
        context: {
          vi: 'Delta Life cần miễn dịch hóa một nghĩa vụ nợ đơn lẻ $200M có Macaulay Duration = 8.0 năm bằng hai trái phiếu zero-coupon: Trái phiếu 1 (MacDur = 5.0) và Trái phiếu 2 (MacDur = 10.0). Ngoài ra công ty giữ tài sản ngoại tệ có $\\sigma_{FC} = 9\\%$, $\\sigma_{FX} = 6\\%$ (yết DC/FC) và tương quan $\\rho = -0.20$.',
          en: 'Delta Life must immunize a single $200M liability (MacDur = 8.0 yrs) using Bond 1 (MacDur = 5.0) and Bond 2 (MacDur = 10.0). It also holds foreign assets with $\\sigma_{FC} = 9\\%, \\sigma_{FX} = 6\\%$ (DC/FC), and $\\rho = -0.20$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu Trái phiếu & FX Delta Life', en: 'Exhibit 1: Liability & FX Inputs' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Parameter' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Single Liability', '$200M | MacDur = 8.0 yrs'],
              ['Bond 1 / Bond 2 MacDur', '5.0 yrs / 10.0 yrs'],
              ['Foreign Asset / FX', 'σFC = 9% | σFX = 6% | ρ = −0.20']
            ]
          }
        ],
        questions: [
          {
            id: 'ml3-c3-q1', type: 'constructed', topicId: 'l3-pm-fi', topicCode: 'FIPM',
            prompt: { vi: '**Calculate** the exact portfolio weights and dollar allocations to Bond 1 and Bond 2 to immunize the liability.', en: '**Calculate** the weights and dollar allocations in Bond 1 and Bond 2 to match the 8.0-year liability duration.' },
            rubric: [
              { point: { vi: 'Lập đúng phương trình $5 w_1 + 10(1 - w_1) = 8$', en: 'Sets up $5w_1 + 10(1-w_1) = 8$' }, marks: 1 },
              { point: { vi: 'Bond 1 = 40% ($80M), Bond 2 = 60% ($120M)', en: 'Bond 1 = 40% ($80M), Bond 2 = 60% ($120M)' }, marks: 2 }
            ],
            modelAnswer: {
              vi: '- **Equation:** $5 w_1 + 10(1 - w_1) = 8 \\Rightarrow 5 w_1 = 2 \\Rightarrow w_1 = 40\\%$, $w_2 = 60\\%$.\n- **Dollar Allocation:** Bond 1 = **$80M**; Bond 2 = **$120M**.',
              en: '- **Weights:** $w_1 = 40\\%$, $w_2 = 60\\%$.\n- **Dollars:** Bond 1 = **$80M**, Bond 2 = **$120M**.'
            },
            answer: '40% ($80M) / 60% ($120M)',
            why: { vi: 'Kiểm tra chéo: $0.40(5) + 0.60(10) = 2 + 6 = 8.0$ năm.', en: 'Check: $0.4(5) + 0.6(10) = 8.0$ yrs.' }
          },
          {
            id: 'ml3-c3-q2', type: 'constructed', topicId: 'l3-risk', topicCode: 'RISK',
            prompt: { vi: '**Calculate** Delta Life’s optimal minimum-variance FX hedge ratio ($h^*$) and **state** whether it is an over-hedge or under-hedge.', en: '**Calculate** Delta Life’s minimum-variance FX hedge ratio ($h^*$) and **state** over-hedge vs under-hedge.' },
            rubric: [
              { point: { vi: 'Tính đúng $h^* = 1 + (-0.20)(9/6) = 0.70$ (70%)', en: 'Computes $h^* = 70\\%$' }, marks: 2 },
              { point: { vi: 'Nêu đúng **Under-hedge** vì $\\rho < 0$', en: 'States **under-hedge** due to negative correlation' }, marks: 1 }
            ],
            modelAnswer: {
              vi: '- **Calculate:** $h^* = 1 + (-0.20) \\times (0.09 / 0.06) = 1 - 0.30 = \\mathbf{0.70}$ (**70%**).\n- **Determine:** **Under-hedge** (ngoại tệ tương quan âm tự bù trừ rủi ro cho tài sản ngoại).',
              en: '- **Calculate:** $h^* = 1 + (-0.20)(0.09/0.06) = \\mathbf{70\\%}$.\n- **Determine:** **Under-hedge** because negative correlation cushions downside.'
            },
            answer: '70% (under-hedge)',
            why: { vi: 'Tương quan âm giảm nhu cầu phòng vệ xuống dưới 100%.', en: 'Negative correlation cuts optimal hedge below 100%.' }
          },
          {
            id: 'ml3-c3-q3', type: 'mcq', topicId: 'l3-pm-fi', topicCode: 'FIPM',
            prompt: { vi: 'Điều kiện thứ 3 quan trọng khi miễn dịch hóa một nghĩa vụ nợ đơn lẻ là gì?', en: 'What is the third critical requirement for single-liability immunization?' },
            options: [
              { id: 'a', text: { vi: 'Tối thiểu hóa độ lồi / phân tán dòng tiền (minimize convexity/dispersion).', en: 'Minimize convexity / cash-flow dispersion.' }, wrong: null },
              { id: 'b', text: { vi: 'Tối đa hóa độ lồi để tối ưu twist risk.', en: 'Maximize convexity to minimize twist risk.' }, wrong: { vi: 'Độ lồi lớn làm tăng rủi ro cấu trúc (twist risk) cho nghĩa vụ đơn lẻ.', en: 'Excess convexity increases structural twist risk.' } },
              { id: 'c', text: { vi: 'Chỉ mua trái phiếu callable.', en: 'Hold only callable bonds.' }, wrong: { vi: 'Trái phiếu callable có rủi ro tái đầu tư rất khó kiểm soát.', en: 'Callable bonds undermine immunization.' } }
            ],
            answer: 'a',
            why: { vi: 'Giảm dispersion quanh ngày đáo hạn bảo vệ danh mục trước dịch chuyển không song song.', en: 'Minimizing dispersion guards against non-parallel yield curve twists.' }
          },
          {
            id: 'ml3-c3-q4', type: 'mcq', topicId: 'l3-behav', topicCode: 'ETH',
            prompt: { vi: 'Trong phân rã Brinson-Fachler, nếu bạn **tăng tỷ trọng (overweight)** một ngành có lợi suất benchmark *thấp hơn* lợi suất benchmark chung, hiệu ứng Allocation của ngành đó mang dấu gì?', en: 'Under Brinson-Fachler, **overweighting** a sector whose benchmark return is *below* the overall benchmark return yields what Allocation effect?' },
            options: [
              { id: 'a', text: { vi: 'Âm (negative).', en: 'Negative.' }, wrong: null },
              { id: 'b', text: { vi: 'Dương (positive).', en: 'Positive.' }, wrong: { vi: '$(w_p - w_b) > 0$ nhân $(R_{b,i} - R_B) < 0$ luôn cho kết quả âm.', en: 'Positive weight bet × negative relative sector return = negative.' } },
              { id: 'c', text: { vi: 'Luôn bằng 0.', en: 'Zero.' }, wrong: { vi: 'Chỉ bằng 0 khi $w_p = w_b$ hoặc $R_{b,i} = R_B$.', en: 'Zero only if weight diff or relative return is zero.' } }
            ],
            answer: 'a',
            why: { vi: 'Phân bổ nhiều hơn vào ngành tụt hậu so với thị trường chung tạo Allocation âm.', en: 'Overweighting an underperforming sector subtracts value.' }
          }
        ]
      }
    ]
  }
};
