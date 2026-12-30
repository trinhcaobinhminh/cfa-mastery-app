window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

window.CFAMastery.DATA.levels.L1 = {
  id: 'L1',
  name: { vi: 'CFA Cấp độ I — Nền tảng & Công cụ Đầu tư', en: 'CFA Level I — Investment Tools & Foundations' },
  subtitle: {
    vi: 'Nắm vững 10 chủ đề cốt lõi, công thức định lượng, đạo đức nghề nghiệp và thực hành máy tính BA II Plus.',
    en: 'Master all 10 core topics, quantitative formulas, ethical standards, and BA II Plus calculator execution.'
  },
  examFormat: {
    vi: '180 câu hỏi trắc nghiệm độc lập (2 phiên × 135 phút; 3 lựa chọn A/B/C mỗi câu).',
    en: '180 standalone multiple-choice questions (2 sessions × 135 min; 3 choices per question).'
  },
  topics: [
    // =========================================================================
    // 1. ETHICAL AND PROFESSIONAL STANDARDS (ETH) — 15–20%
    // =========================================================================
    {
      id: 'l1-ethics',
      level: 'L1',
      code: 'ETH',
      order: 1,
      weight: '15–20%',
      studyMinutes: 120,
      prerequisites: [],
      labId: null,
      title: { vi: 'Đạo đức & Chuẩn mực Nghề nghiệp', en: 'Ethical and Professional Standards' },
      summary: {
        vi: 'Trụ cột lớn nhất của CFA Cấp độ I: Bộ Quy tắc Đạo đức, 7 Chuẩn mực Hành xử Chuyên nghiệp và nền tảng GIPS.',
        en: 'The single largest L1 weight: Code of Ethics, the 7 Standards of Professional Conduct, and GIPS fundamentals.'
      },
      los: [
        { vi: 'Phân biệt rõ vai trò của Code of Ethics (nguyên tắc chung) và 7 Standards of Professional Conduct (quy tắc hành động cụ thể).', en: 'Distinguish the Code of Ethics (overarching principles) from the 7 Standards of Professional Conduct (actionable rules).' },
        { vi: 'Áp dụng Standard I–VII để nhận diện vi phạm về thông tin trọng yếu chưa công bố (MNPI), xung đột lợi ích và nghĩa vụ với khách hàng.', en: 'Apply Standards I–VII to evaluate material nonpublic information (MNPI), conflicts of interest, and duties to clients.' },
        { vi: 'Phân biệt học thuyết Mosaic Theory hợp lệ với giao dịch nội gián bất hợp pháp theo Standard II(A).', en: 'Differentiate permissible Mosaic Theory research from prohibited insider trading under Standard II(A).' },
        { vi: 'Giải thích mục đích cốt lõi, cách tính TWR và quy tắc xây dựng composite của chuẩn mực GIPS.', en: 'Explain the core purpose, time-weighted return (TWR) calculation, and composite construction rules under GIPS.' }
      ],
      sections: [
        {
          id: 'l1-ethics-s1',
          title: { vi: 'Bộ Quy tắc & 7 Chuẩn mực Hành xử (I–VII)', en: 'The Code & 7 Standards of Professional Conduct (I–VII)' },
          intuition: {
            vi: 'Đạo đức trong tài chính không phải danh sách cấm đoán khô khan mà là "hạ tầng niềm tin": khi nhà đầu tư tin rằng bạn đặt lợi ích của họ lên trên, cả thị trường vốn mới vận hành hiệu quả và chi phí vốn mới giảm xuống.',
            en: 'Ethics in finance is not a bureaucratic checklist—it is trust infrastructure. When investors trust that their interests come first, capital flows more freely and the cost of capital falls across the entire market.'
          },
          eli5: {
            vi: 'Hãy tưởng tượng bạn là trọng tài giữ tiền tiết kiệm cho cả lớp. Luật rất đơn giản: (1) không gian lận, (2) không xem bài trộm, (3) luôn cho lớp ăn trước rồi mới đến phần mình, (4) nói thật cả khi bị điểm kém, và (5) không khoe khoang quá sự thật về huy hiệu của mình.',
            en: 'Imagine being the class treasurer holding everyone’s lunch money. The rules are simple: play fair, never peek at secret test answers, let the class eat before you do, tell the truth even about mistakes, and never brag unfairly about your badge.'
          },
          standard: {
            vi: 'CFA Institute quy định **Code of Ethics** (6 cam kết bao quát) và **7 Standards of Professional Conduct**: I. Professionalism (Chuyên nghiệp: Luật nghiêm ngặt hơn áp dụng; Độc lập & Khách quan; Cấm trình bày sai; Hành vi sai trái), II. Integrity of Capital Markets (MNPI & Thao túng thị trường), III. Duties to Clients (Trung thành, Giao dịch công bằng, Phù hợp, Trình bày hiệu suất, Bảo mật), IV. Duties to Employers (Trung thành, Thỏa thuận bồi thường bổ sung, Trách nhiệm giám sát), V. Investment Analysis, Recommendations, and Actions (Thận trọng & Cơ sở hợp lý, Giao tiếp với khách hàng, Lưu giữ hồ sơ), VI. Conflicts of Interest (Công bố xung đột, Thứ tự ưu tiên giao dịch, Phí giới thiệu), VII. Responsibilities as a CFA Institute Member or CFA Candidate (Hành xử kỳ thi & Cách viện dẫn danh hiệu CFA).',
            en: 'CFA Institute establishes the **Code of Ethics** (6 overarching commitments) and **7 Standards of Professional Conduct**: I. Professionalism (stricter law rule, independence & objectivity, misrepresentation, misconduct), II. Integrity of Capital Markets (MNPI & market manipulation), III. Duties to Clients (loyalty, fair dealing, suitability, performance presentation, preservation of confidentiality), IV. Duties to Employers (loyalty, additional compensation arrangements, responsibilities of supervisors), V. Investment Analysis, Recommendations & Actions (diligence & reasonable basis, communication with clients, record retention), VI. Conflicts of Interest (avoid/disclose conflicts, priority of transactions, referral fees), and VII. Responsibilities as a Member/Candidate (conduct in CFA Program, reference to CFA designation).'
          },
          expert: {
            vi: 'Trong bài thi, hãy luôn kiểm tra 3 nguyên tắc phân định ranh giới: (a) **Stricter Law Rule** — tuân thủ tiêu chuẩn nghiêm ngặt hơn giữa luật địa phương và CFA Code/Standards; (b) **Mosaic Theory** theo Standard II(A) — hợp pháp khi kết hợp thông tin *công khai trọng yếu* với thông tin *không công khai KHÔNG trọng yếu*; (c) **Disclosure vs. Consent** — quà tặng/lợi ích có thể ảnh hưởng đến độc lập từ *bên ngoài* cần **chấp thuận bằng văn bản** của chủ lao động (IV(B) nếu cạnh tranh, I(B) nếu đe dọa độc lập), trong khi xung đột VI(A) yêu cầu công bố rõ ràng, đầy đủ, nổi bật và **bằng ngôn ngữ dễ hiểu**. Ngoài ra, theo VII(B), "CFA" luôn dùng như **tính từ**, không bao giờ là danh từ hay đảm bảo kết quả vượt trội.',
            en: 'On exam day, test three sharp boundary rules: (a) **Stricter Law Rule** — follow whichever is stricter between local law and the CFA Code/Standards; (b) **Mosaic Theory** under II(A) — permissible only when combining *material public* info with *nonmaterial nonpublic* info; (c) **Disclosure vs. Written Consent** — additional compensation from outside parties that may create a conflict with the employer requires **written consent from all parties** (IV(B)), while I(B) discourages gifts that threaten objectivity (modest client gifts after the fact may be acceptable with disclosure). Under VII(B), "CFA" is strictly an **adjective**, never a noun, and never implies superior returns.'
          },
          keyPoints: [
            { vi: 'Thứ tự ưu tiên giao dịch (VI(B)): Khách hàng → Chủ lao động → Tài khoản cá nhân của chính bạn.', en: 'Priority of transactions (VI(B)): Clients first → Employer second → Personal accounts last.' },
            { vi: 'Thời gian lưu hồ sơ khuyến nghị mặc định theo V(C) là 7 năm nếu luật địa phương không quy định.', en: 'Default record retention period under V(C) is 7 years unless local regulation requires otherwise.' },
            { vi: 'Standard VII(A) cấm chia sẻ bất kỳ thông tin cụ thể nào về đề thi CFA, kể cả sau khi thi xong.', en: 'Standard VII(A) prohibits disclosing specific CFA exam content even after the exam concludes.' },
            { vi: 'Cấm hành vi đạo văn (plagiarism) theo I(C), trừ trường hợp sử dụng dữ liệu thống kê chuẩn của tổ chức uy tín đã được công nhận.', en: 'Plagiarism violates I(C); recognized statistical agencies’ raw data generally need not be cited individually, though source acknowledgment is best practice.' }
          ]
        },
        {
          id: 'l1-ethics-s2',
          title: { vi: 'Giới thiệu GIPS (Global Investment Performance Standards)', en: 'Introduction to Global Investment Performance Standards (GIPS)' },
          intuition: {
            vi: 'Nếu không có luật chơi chung khi báo cáo lợi suất, công ty quản lý quỹ có thể chỉ khoe tài khoản lời cao nhất (cherry-picking) và xóa bỏ quỹ lỗ (survivorship bias). GIPS ép mọi công ty báo cáo trên cùng một "sân phẳng".',
            en: 'Without uniform reporting rules, asset managers could cherry-pick winning accounts and drop dead losers (survivorship bias). GIPS puts every firm on the same apples-to-apples playing field.'
          },
          eli5: {
            vi: 'Giống như dán nhãn dinh dưỡng trên mọi hộp sữa: mọi công ty quỹ đều phải tính lợi suất theo cùng một cách, gộp tất cả các tài khoản giống nhau vào chung một rổ (composite) — kể cả tài khoản vừa bị đóng.',
            en: 'Like nutrition labels on cereal boxes, GIPS forces every investment firm to compute returns the same way and put all similar accounts—including closed ones—into one basket (composite).'
          },
          standard: {
            vi: 'GIPS là bộ chuẩn mực đạo đức **tự nguyện** do CFA Institute phát triển dựa trên hai nguyên tắc: **biểu diễn công bằng (fair representation)** và **công bố đầy đủ (full disclosure)**. Công ty phải tuân thủ ở cấp độ **toàn công ty (firm-wide)** — không thể chỉ chọn một quỹ hoặc một bộ phận để tuyên bố tuân thủ. Mọi tài khoản **thực tế, trả phí và có quyền tự quyết (actual, fee-paying, discretionary portfolios)** phải được đưa vào ít nhất một **composite** xác định trước (pre-defined). Các tài khoản không trả phí có thể đưa vào nhưng phải công bố tỷ trọng. Tài khoản đã chấm dứt vẫn nằm lại trong lịch sử composite ít nhất cho đến kỳ báo cáo cuối cùng còn hoạt động.',
            en: 'GIPS is a **voluntary** set of ethical standards based on **fair representation** and **full disclosure**. Compliance must be claimed on a **firm-wide** basis—firms cannot cherry-pick a single fund or division. Every **actual, fee-paying, discretionary** portfolio must be included in at least one pre-defined **composite**. Non-fee-paying discretionary portfolios may be included if disclosed. Terminated portfolios remain in historical composite records through their last full measurement period.'
          },
          expert: {
            vi: 'GIPS yêu cầu dùng **Time-Weighted Rate of Return (TWR)** cho phần lớn danh mục (thay vì MWR/IRR) để loại bỏ tác động của dòng tiền nạp/rút vốn do khách hàng kiểm soát. Lợi suất danh mục con được nhân ghép chuỗi (chain-linked) sau mỗi **dòng tiền lớn bên ngoài (large external cash flow)**. Khi gộp lợi suất composite, các tài khoản phải được tính trọng số theo **giá trị thị trường đầu kỳ** (asset-weighted return, bắt đầu hoặc điều chỉnh theo dòng tiền) chứ không phải trung bình cộng đơn giản (equal-weighted). Khi mới tuyên bố tuân thủ, công ty cần tối thiểu **5 năm lịch sử** (hoặc toàn bộ lịch sử nếu hoạt động chưa đủ 5 năm), sau đó xây dựng thêm mỗi năm cho tới tối thiểu **10 năm**. Việc xác minh độc lập (**verification**) là tự nguyện nhưng nếu thực hiện phải áp dụng cho **toàn bộ công ty**, không phải riêng một composite.',
            en: 'GIPS generally requires **Time-Weighted Rates of Return (TWR)** rather than money-weighted returns (MWR) to remove distortion from client-driven external cash flows. Sub-period returns are chain-linked whenever a **large external cash flow** occurs. Composite returns are **asset-weighted** (using beginning-of-period market values adjusted for cash flows), never equal-weighted. Initial compliance requires at least **5 years** of GIPS-compliant history (or since inception if shorter), building up to **10 years**. Independent third-party **verification** is voluntary, and when performed must cover the **entire firm**, never an individual composite.'
          },
          keyPoints: [
            { vi: 'Tuân thủ GIPS áp dụng cho toàn công ty (firm-wide), không bao giờ cho từng sản phẩm đơn lẻ.', en: 'GIPS compliance is firm-wide, never product-by-product or composite-by-composite.' },
            { vi: 'Chỉ tài khoản actual, fee-paying, discretionary mới bắt buộc nằm trong composite (không dùng danh mục mô phỏng/simulated).', en: 'Only actual, fee-paying, discretionary portfolios must be placed in composites (never simulated/model portfolios).' },
            { vi: 'Xác minh độc lập (verification) là tùy chọn và cũng phải kiểm toán trên phạm vi toàn công ty.', en: 'Independent verification is optional, and if done must be conducted firm-wide.' },
            { vi: 'TWR loại bỏ nhiễu từ dòng tiền nạp/rút để đánh giá đúng kỹ năng chọn tài sản của người quản lý quỹ.', en: 'TWR strips out client cash-flow timing so managers are judged strictly on investment decisions.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Lợi suất Tiểu kỳ (GIPS Sub-period Return)', en: 'GIPS Sub-period Holding Return' },
          tex: 'R_t = \\frac{V_1 - V_0 - CF}{V_0 + CF_{adj}}',
          say: { vi: 'R sub t bằng giá trị cuối kỳ trừ giá trị đầu kỳ trừ dòng tiền nạp vào, chia cho giá trị đầu kỳ cộng dòng tiền đã điều chỉnh theo thời gian.', en: 'R sub t equals ending value minus beginning value minus cash flow, divided by beginning value plus time-adjusted cash flow.' },
          variables: {
            vi: '$V_0$: giá trị đầu kỳ; $V_1$: giá trị cuối kỳ; $CF$: dòng tiền ròng nạp vào (dương là nạp, âm là rút); $CF_{adj}$: dòng tiền điều chỉnh trọng số thời gian (nếu nạp đầu kỳ thì cộng đủ $CF$).',
            en: '$V_0$: beginning value; $V_1$: ending value; $CF$: net external cash flow (positive = inflow); $CF_{adj}$: time-weighted cash flow (full $CF$ if contributed at start of period).'
          }
        },
        {
          name: { vi: 'Lợi suất Gia quyền Thời gian (TWR — Ghép chuỗi)', en: 'Time-Weighted Rate of Return (TWR)' },
          tex: 'TWR = \\prod_{t=1}^{n} (1 + R_t) - 1',
          say: { vi: 'TWR bằng tích của một cộng lợi suất từng tiểu kỳ từ t bằng 1 đến n, rồi trừ đi 1.', en: 'TWR equals the product of one plus each sub-period return from t equals 1 to n, minus 1.' },
          variables: {
            vi: '$R_t$: lợi suất tiểu kỳ thứ $t$ giữa hai sự kiện định giá/dòng tiền lớn; $n$: số tiểu kỳ.',
            en: '$R_t$: holding-period return for sub-period $t$ between valuation/cash-flow events; $n$: number of sub-periods.'
          }
        },
        {
          name: { vi: 'Lợi suất Composite Gia quyền Tài sản', en: 'Asset-Weighted Composite Return' },
          tex: 'R_C = \\frac{\\sum_{i=1}^{k} V_{i,0} \\cdot R_i}{\\sum_{i=1}^{k} V_{i,0}}',
          say: { vi: 'Lợi suất composite bằng tổng tích giá trị thị trường đầu kỳ nhân lợi suất từng danh mục, chia cho tổng giá trị thị trường đầu kỳ.', en: 'Composite return equals the sum of beginning market value times return across portfolios, divided by total beginning market value.' },
          variables: {
            vi: '$V_{i,0}$: giá trị thị trường đầu kỳ của danh mục $i$; $R_i$: lợi suất của danh mục $i$; $k$: số danh mục trong composite.',
            en: '$V_{i,0}$: beginning market value of portfolio $i$; $R_i$: return of portfolio $i$; $k$: number of portfolios in the composite.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tình huống Đạo đức: Mosaic Theory & MNPI', en: 'Ethics Scenario: Mosaic Theory vs. MNPI' },
          problem: {
            vi: 'Minh, chuyên viên phân tích cổ phiếu, đọc báo cáo ngành công khai về nhu cầu bán dẫn tăng mạnh, sau đó trò chuyện ngắn với quản đốc nhà máy của công ty X. Quản đốc chia sẻ rằng dây chuyền đang hoạt động 2 ca như bình thường (chi tiết không trọng yếu). Không ai tiết lộ doanh thu quý. Minh kết hợp hai dữ liệu và đưa ra khuyến nghị Mua. Hành động của Minh có vi phạm Standard II(A) không?',
            en: 'Minh, an equity analyst, reads a public industry report showing rising chip demand, then visits Company X where a plant supervisor casually mentions lines are running standard two shifts (nonmaterial). No quarterly revenue figure is disclosed. Combining both, Minh issues a Buy rating. Does Minh violate Standard II(A)?'
          },
          steps: [
            { text: { vi: 'Kiểm tra nguồn thứ nhất: báo cáo ngành là thông tin công khai (public).', en: 'Classify source 1: the industry report is public information.' }, why: { vi: 'Standard II(A) chỉ cấm hành động trên thông tin vừa trọng yếu vừa chưa công bố (MNPI).', en: 'Standard II(A) only restricts acting on info that is BOTH material AND nonpublic.' } },
            { text: { vi: 'Kiểm tra nguồn thứ hai: nhận xét về 2 ca vận hành thông thường là thông tin chưa công bố nhưng KHÔNG trọng yếu (nonmaterial).', en: 'Classify source 2: normal two-shift operations are nonpublic but NONMATERIAL.' }, why: { vi: 'Tự nó không đủ làm thay đổi giá cổ phiếu hay quyết định của nhà đầu tư hợp lý.', en: 'Standing alone, it would not alter a reasonable investor’s decision or move the stock price.' } },
            { text: { vi: 'Áp dụng Mosaic Theory: kết hợp public + nonmaterial nonpublic là hoàn toàn hợp pháp.', en: 'Apply Mosaic Theory: combining public + nonmaterial nonpublic info is permissible.' }, why: { vi: 'Minh nên lưu lại hồ sơ nghiên cứu đầy đủ theo Standard V(C).', en: 'Minh should retain supporting research records under Standard V(C).' } }
          ],
          answer: { vi: 'Không vi phạm — Minh đang áp dụng hợp pháp học thuyết Mosaic Theory.', en: 'No violation — Minh is validly applying the Mosaic Theory.' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính TWR Chuẩn GIPS Có Dòng Tiền Lớn', en: 'GIPS Time-Weighted Return with External Cash Flow' },
          problem: {
            vi: 'Một danh mục bắt đầu năm với $100\\text{M}$. Cuối tháng 4, giá trị đạt $105\\text{M}$. Đầu tháng 5, khách hàng nạp thêm $20\\text{M}$ (dòng tiền lớn bên ngoài). Cuối tháng 8, giá trị là $110\\text{M}$. Cuối năm, giá trị đạt $132\\text{M}$. Tính TWR cả năm.',
            en: 'A portfolio starts the year at $100\\text{M}$. At April end, it is $105\\text{M}$. At the start of May, the client contributes $20\\text{M}$ (a large external cash flow). At August end, value is $110\\text{M}$. At year end, value is $132\\text{M}$. Compute the annual TWR.'
          },
          steps: [
            { text: { vi: 'Tiểu kỳ 1 (tháng 1–4): $R_1 = (105 - 100) / 100 = +5.00\\%$.', en: 'Sub-period 1 (Jan–Apr): $R_1 = (105 - 100) / 100 = +5.00\\%$.' }, why: { vi: 'Không có dòng tiền nạp/rút trong giai đoạn này.', en: 'No external cash flows occur during sub-period 1.' } },
            { text: { vi: 'Tiểu kỳ 2 (tháng 5–8): Vốn đầu kỳ mới sau khi nạp $20\\text{M}$ là $105 + 20 = 125\\text{M}$. $R_2 = (110 - 125) / 125 = -12.00\\%$.', en: 'Sub-period 2 (May–Aug): New beginning base is $105 + 20 = 125\\text{M}$. $R_2 = (110 - 125) / 125 = -12.00\\%$.' }, why: { vi: 'Dòng tiền nạp đầu kỳ phải cộng vào mẫu số trước khi tính lợi suất tiểu kỳ.', en: 'A beginning-of-period contribution enters the denominator immediately.' } },
            { text: { vi: 'Tiểu kỳ 3 (tháng 9–12): $R_3 = (132 - 110) / 110 = +20.00\\%$.', en: 'Sub-period 3 (Sep–Dec): $R_3 = (132 - 110) / 110 = +20.00\\%$.' }, why: { vi: 'Cần tách riêng tiểu kỳ để loại nhiễu dòng tiền.', en: 'Isolating sub-periods neutralizes client cash-flow timing.' } },
            { text: { vi: 'Ghép chuỗi: $TWR = (1.05)(0.88)(1.20) - 1 = 1.1088 - 1 = 10.88\\%$.', en: 'Chain-link: $TWR = (1.05)(0.88)(1.20) - 1 = 1.1088 - 1 = 10.88\\%$.' }, why: { vi: 'Tích các hệ số tăng trưởng từng tiểu kỳ cho ra TWR chính xác theo GIPS.', en: 'Geometric linking yields the exact GIPS-compliant TWR.' } }
          ],
          answer: { vi: '$10.88\\%$', en: '$10.88\\%$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Lợi suất Composite Gia quyền Tài sản (Bẫy Trung bình Cộng)', en: 'Asset-Weighted Composite Return (Equal-Weight Trap)' },
          problem: {
            vi: 'Một composite cổ phiếu gồm 3 tài khoản trả phí, tự quyết: Quỹ A ($10\\text{M}$ đầu kỳ, lợi suất $8\\%$), Quỹ B ($30\\text{M}$ đầu kỳ, lợi suất $10\\%$), Quỹ C ($60\\text{M}$ đầu kỳ, lợi suất $12\\%$). Tính lợi suất composite chuẩn GIPS và so sánh với cách tính sai equal-weighted.',
            en: 'An equity composite holds 3 fee-paying discretionary portfolios: Fund A ($10\\text{M}$ beginning MV, $8\\%$ return), Fund B ($30\\text{M}$, $10\\%$), and Fund C ($60\\text{M}$, $12\\%$). Compute the GIPS asset-weighted return and compare it with the equal-weighted average.'
          },
          steps: [
            { text: { vi: 'Tổng giá trị đầu kỳ: $10 + 30 + 60 = 100\\text{M}$.', en: 'Total beginning market value: $10 + 30 + 60 = 100\\text{M}$.' }, why: { vi: 'Xác định mẫu số trọng số vốn.', en: 'Establishes the weight denominator.' } },
            { text: { vi: 'Lợi suất gia quyền tài sản: $R_C = 0.10(8\\%) + 0.30(10\\%) + 0.60(12\\%) = 0.80\\% + 3.00\\% + 7.20\\% = 11.00\\%$.', en: 'Asset-weighted return: $R_C = 0.10(8\\%) + 0.30(10\\%) + 0.60(12\\%) = 0.80\\% + 3.00\\% + 7.20\\% = 11.00\\%$.' }, why: { vi: 'GIPS bắt buộc phản ánh đúng quy mô vốn thực tế chịu lợi suất đó.', en: 'GIPS requires weighting by actual capital exposed to each return.' } },
            { text: { vi: 'So sánh equal-weighted (SAI): $(8 + 10 + 12)/3 = 10.00\\%$, thấp hơn thực tế $1.00\\%$.', en: 'Compare equal-weighted (incorrect): $(8 + 10 + 12)/3 = 10.00\\%$, understating performance by $1.00\\%$.' }, why: { vi: 'Dùng equal-weighted có thể che giấu hoặc phóng đại hiệu suất khi các tài khoản chênh lệch quy mô lớn.', en: 'Equal weighting distorts composite performance whenever account sizes vary widely.' } }
          ],
          answer: { vi: '$11.00\\%$ (so với $10.00\\%$ nếu dùng equal-weighted sai chuẩn)', en: '$11.00\\%$ (vs. $10.00\\%$ equal-weighted)' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy phổ biến: "CFA" dùng như danh từ', en: 'Classic Trap: Using "CFA" as a Noun' },
          body: { vi: 'Viết "Tôi là một CFA" (I am a CFA) hoặc "CFA giúp tăng gấp đôi lợi nhuận" đều vi phạm Standard VII(B). Cách đúng: "Tôi là CFA charterholder" hoặc "Nguyễn Văn A, CFA". Ứng viên đang học cũng KHÔNG được viết "Level I Candidate, CFA".', en: 'Saying "I am a CFA" or implying the charter guarantees superior returns violates Standard VII(B). Correct usage: "I am a CFA charterholder" or "Jane Doe, CFA." Candidates may never use "CFA" as a noun or partial designation.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Quy tắc Quà tặng: Chủ lao động vs. Khách hàng', en: 'Gift Rule Pattern: Client vs. Third Party' },
          body: { vi: 'Theo I(B), quà tặng từ **khách hàng** (thường để cảm ơn hiệu suất đã đạt được) có thể được nhận nếu được công bố cho chủ lao động; nhưng phần thưởng **phụ thuộc hiệu suất tương lai** phải có **chấp thuận bằng văn bản** của chủ lao động theo IV(B).', en: 'Under I(B), modest gifts from **clients** for past performance may be accepted with disclosure to the employer. However, compensation tied to **future performance** or competing services requires **written consent** from all parties under IV(B).' }
        },
        {
          type: 'exam',
          title: { vi: 'Mẹo Đọc Câu hỏi Đạo đức trên Phòng thi', en: 'Exam Execution Habit for Ethics' },
          body: { vi: 'Đọc câu hỏi cuối trước (Ai là chủ thể? Đang hỏi "least likely" hay "most likely"?). Luôn tìm phương án giải quyết **chủ động** (rời phòng họp, báo cáo compliance, từ chối giao dịch) hơn là im lặng hoặc chỉ "cố gắng khách quan".', en: 'Read the question stem first (whose conduct is tested? most vs. least likely?). Favor proactive remedies (escalate to compliance, obtain written consent, refuse trading) over vague promises to "stay objective."' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-eth-q1',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'trap',
          prompt: {
            vi: 'Một CFA charterholder đang chuẩn bị rời công ty để thành lập quỹ mới. Hành động nào sau đây **KHÔNG** vi phạm Standard IV(A) — Loyalty to Employers?',
            en: 'A CFA charterholder is preparing to leave her firm to launch a new fund. Which action does **NOT** violate Standard IV(A) — Loyalty to Employers?'
          },
          options: [
            { id: 'a', text: { vi: 'Sử dụng trí nhớ và kiến thức chung đã học để xây dựng lại danh sách khách hàng sau khi đã nghỉ việc chính thức.', en: 'Rebuilding a client list strictly from memory and public records after formally departing.' }, wrong: null },
            { id: 'b', text: { vi: 'Tải file Excel danh sách khách hàng của công ty hiện tại vào USB cá nhân trước ngày nghỉ việc cuối cùng.', en: 'Downloading the current employer’s client spreadsheet onto a personal USB drive before the last day.' }, wrong: { vi: 'Danh sách khách hàng thuộc sở hữu của công ty; sao chép trước khi nghỉ việc là hành vi chiếm đoạt tài sản và vi phạm IV(A).', en: 'Employer client lists are proprietary property; copying them prior to departure misappropriates employer assets under IV(A).' } },
            { id: 'c', text: { vi: 'Bí mật mời chào các khách hàng hiện tại chuyển vốn sang quỹ mới ngay khi vẫn còn làm việc tại công ty cũ.', en: 'Privately soliciting current clients to transfer assets to the new fund while still employed.' }, wrong: { vi: 'Gạ gẫm khách hàng (soliciting) trước khi nghỉ việc trực tiếp làm tổn hại lợi ích chủ lao động hiện tại.', en: 'Soliciting clients before resigning directly harms the current employer and violates Standard IV(A).' } }
          ],
          answer: 'a',
          why: { vi: 'Standard IV(A) cấm chiếm đoạt tài liệu hoặc lôi kéo khách hàng trước khi nghỉ việc. Sau khi nghỉ việc (và nếu không có điều khoản non-compete hợp pháp), dùng thông tin công khai và kỹ năng cá nhân là hợp lệ.', en: 'Standard IV(A) bars taking firm property or soliciting clients prior to departure. Post-departure contact using public sources and general memory (absent a valid non-compete) is permissible.' },
          hint: { vi: 'Phân biệt hành động diễn ra trước khi nghỉ việc (cấm) và sau khi rời đi (bằng công cụ hợp pháp).', en: 'Distinguish actions taken before resignation from those taken after using public/general knowledge.' }
        },
        {
          id: 'l1-eth-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Một danh mục bắt đầu quý với $100\\text{M}$, cuối tháng 1 đạt $108\\text{M}$. Đầu tháng 2 khách hàng nạp thêm $10\\text{M}$. Cuối tháng 3 danh mục đạt $120\\text{M}$. Tính lợi suất TWR cả quý theo phần trăm (làm tròn 2 chữ số thập phân).',
            en: 'A portfolio starts a quarter at $100\\text{M}$ and ends Month 1 at $108\\text{M}$. At the start of Month 2, the client deposits $10\\text{M}$. At quarter end, the portfolio is worth $120\\text{M}$. Compute the quarterly TWR in percent (round to 2 decimal places).'
          },
          answer: 9.83,
          tolerance: 0.05,
          unit: '%',
          why: { vi: '$R_1 = (108-100)/100 = 8.00\\%$; $R_2 = (120-(108+10))/(108+10) = 2/118 = 1.6949\\%$. Ghép chuỗi: $(1.08)(1.016949) - 1 = 9.83\\%$.', en: '$R_1 = 8/100 = 8.00\\%$; $R_2 = 2/118 = 1.6949\\%$. Chain-linked: $(1.08)(1.016949) - 1 = 9.83\\%$.' },
          hint: { vi: 'Tính riêng lợi suất tiểu kỳ 1 và tiểu kỳ 2 (cộng $10\\text{M}$ vào vốn đầu kỳ 2) rồi nhân ghép chuỗi.', en: 'Compute sub-period 1 and sub-period 2 returns (add $10\\text{M}$ to the base of sub-period 2), then chain-link.' }
        },
        {
          id: 'l1-eth-q3',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Một công ty quản lý quỹ có thể tuyên bố tuân thủ GIPS chỉ riêng cho quỹ cổ phiếu tăng trưởng có hiệu suất cao nhất của họ.',
            en: 'True or False: An asset manager may claim GIPS compliance solely for its best-performing growth equity fund.'
          },
          answer: false,
          why: { vi: 'Sai. GIPS bắt buộc tuyên bố tuân thủ trên phạm vi **toàn công ty (firm-wide)**. Tuyên bố tuân thủ cho riêng một quỹ là hành vi vi phạm GIPS và Standard III(D).', en: 'False. GIPS compliance must be claimed on a **firm-wide** basis; claiming compliance for a single fund violates GIPS and Standard III(D).' },
          hint: { vi: 'GIPS nhằm ngăn chặn hành vi chọn lọc có lợi (cherry-picking).', en: 'Recall that GIPS exists to eliminate cherry-picking.' }
        },
        {
          id: 'l1-eth-q4',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'trap',
          prompt: {
            vi: 'Theo Standard VI(B) — Priority of Transactions, thứ tự thực hiện lệnh đúng đối với một cổ phiếu vừa được chuyên viên nâng khuyến nghị lên Mua là gì?',
            en: 'Under Standard VI(B) — Priority of Transactions, what is the proper execution order for a stock upgraded to a Buy recommendation?'
          },
          options: [
            { id: 'a', text: { vi: 'Tài khoản cá nhân của chuyên viên → Chủ lao động → Khách hàng.', en: 'Analyst’s personal account → Employer → Clients.' }, wrong: { vi: 'Giao dịch cá nhân trước khách hàng là hành vi front-running nghiêm trọng, vi phạm trực tiếp VI(B).', en: 'Trading personally before clients is front-running, a severe breach of VI(B).' } },
            { id: 'b', text: { vi: 'Khách hàng → Chủ lao động → Tài khoản cá nhân của chuyên viên (kể cả tài khoản của vợ/chồng cùng lợi ích thụ hưởng).', en: 'Clients → Employer → Personal accounts (including beneficial-ownership accounts of family members).' }, wrong: null },
            { id: 'c', text: { vi: 'Thực hiện đồng thời khách hàng và tài khoản cá nhân để đảm bảo giá khớp giống nhau.', en: 'Execute client and personal trades simultaneously so both receive the same fill price.' }, wrong: { vi: 'Giao dịch đồng thời vẫn đặt lợi ích cá nhân ngang hàng với khách hàng; tài khoản cá nhân chỉ được giao dịch sau khi khách hàng và chủ lao động đã có cơ hội hợp lý.', en: 'Simultaneous execution puts personal interest alongside clients; personal accounts must wait until clients and the employer have had adequate opportunity to act.' } }
          ],
          answer: 'b',
          why: { vi: 'Standard VI(B) yêu cầu quyền lợi của khách hàng và chủ lao động luôn được ưu tiên tuyệt đối trước các giao dịch mang lại lợi ích trực tiếp hoặc gián tiếp cho hội viên/ứng viên.', en: 'Standard VI(B) dictates that clients’ and employers’ investment transactions always take priority over accounts in which a member or candidate has beneficial ownership.' },
          hint: { vi: 'Nhớ quy tắc: Ai trả lương và đặt niềm tin vào bạn thì đi trước.', en: 'Think of who bears fiduciary priority first.' }
        },
        {
          id: 'l1-eth-q5',
          type: 'multi',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Chọn TẤT CẢ các hành vi ĐÚNG khi đề cập đến danh hiệu CFA theo Standard VII(B):',
            en: 'Select ALL compliant references to the CFA designation under Standard VII(B):'
          },
          options: [
            { id: 'a', text: { vi: '"Lan Phạm, CFA" trên danh thiếp (khi đã là charterholder hợp lệ).', en: '"Lan Pham, CFA" on a business card (as an active charterholder).' }, wrong: null },
            { id: 'b', text: { vi: '"Tôi là ứng viên cấp độ I của chương trình CFA (CFA Level I candidate)".', en: '"I am a candidate in the CFA Program" / "CFA Level I candidate."' }, wrong: null },
            { id: 'c', text: { vi: '"Tôi là CFA đã thi đậu cả 3 cấp độ trong 18 tháng."', en: '"I am a CFA who passed all three levels in 18 months."' }, wrong: { vi: 'Dùng "CFA" như danh từ ("a CFA") là vi phạm VII(B). "CFA" chỉ được dùng làm tính từ.', en: 'Using "CFA" as a noun ("a CFA") violates VII(B); it must always be used as an adjective.' } },
            { id: 'd', text: { vi: '"Chuyên gia tư vấn đạt chuẩn CFA đảm bảo danh mục vượt trội chỉ số VN-Index."', en: '"CFA-credentialed advisors guarantee superior returns over the benchmark."' }, wrong: { vi: 'Vi phạm VII(B) vì phóng đại ý nghĩa danh hiệu và cam kết lợi nhuận vượt trội.', en: 'Exaggerating the meaning of the designation or guaranteeing superior returns breaches VII(B).' } }
          ],
          answer: ['a', 'b'],
          why: { vi: 'Dùng "CFA" như tính từ đi sau tên charterholder hợp lệ và tự nhận là ứng viên CFA Program (nếu đang đăng ký kỳ thi) đều hợp chuẩn. Dùng làm danh từ hoặc hứa hẹn hiệu suất vượt trội đều vi phạm.', en: 'Using "CFA" as an adjective after an active charterholder’s name and accurately stating candidacy are allowed. Using it as a noun or implying superior performance is prohibited.' },
          hint: { vi: 'Kiểm tra hai lỗi kinh điển: danh từ hóa "CFA" và cam kết hiệu suất.', en: 'Check for the two classic errors: noun usage and implied performance superiority.' }
        }
      ],
      flashcards: [
        { id: 'l1-eth-f1', front: { vi: 'Stricter Law Rule (Standard I(A))', en: 'Stricter Law Rule (Standard I(A))' }, back: { vi: 'Khi luật địa phương và CFA Code/Standards khác nhau, phải tuân theo chuẩn **nghiêm ngặt hơn**.', en: 'When local law and the CFA Code/Standards conflict, follow whichever is **more strict**.' }, tag: 'ETH' },
        { id: 'l1-eth-f2', front: { vi: 'Mosaic Theory (Standard II(A))', en: 'Mosaic Theory (Standard II(A))' }, back: { vi: 'Hợp pháp khi ghép thông tin **công khai trọng yếu** + **chưa công bố KHÔNG trọng yếu**.', en: 'Permissible combination of **material public** info + **nonmaterial nonpublic** info.' }, tag: 'ETH' },
        { id: 'l1-eth-f3', front: { vi: '3 điều kiện bắt buộc đưa danh mục vào GIPS Composite', en: '3 Mandatory GIPS Composite Criteria' }, back: { vi: '1. Actual (thực tế) • 2. Fee-paying (trả phí) • 3. Discretionary (có quyền tự quyết).', en: '1. Actual • 2. Fee-paying • 3. Discretionary.' }, tag: 'ETH' },
        { id: 'l1-eth-f4', front: { vi: 'Thời gian lưu giữ hồ sơ mặc định (Standard V(C))', en: 'Default Record Retention (Standard V(C))' }, back: { vi: '**7 năm** (trừ khi luật địa phương yêu cầu lâu hơn).', en: '**7 years** (unless local regulation mandates a different period).' }, tag: 'ETH' },
        { id: 'l1-eth-f5', front: { vi: 'Thứ tự ưu tiên giao dịch (Standard VI(B))', en: 'Priority of Transactions (Standard VI(B))' }, back: { vi: 'Khách hàng → Chủ lao động → Tài khoản cá nhân / người thụ hưởng.', en: 'Clients → Employer → Personal / beneficial-ownership accounts.' }, tag: 'ETH' }
      ]
    },

    // =========================================================================
    // 2. QUANTITATIVE METHODS (QM) — 6–9%
    // =========================================================================
    {
      id: 'l1-quant',
      level: 'L1',
      code: 'QM',
      order: 2,
      weight: '6–9%',
      studyMinutes: 100,
      prerequisites: [],
      labId: 'tvm',
      title: { vi: 'Phương pháp Định lượng', en: 'Quantitative Methods' },
      summary: {
        vi: 'Giá trị thời gian của tiền (TVM), NPV/IRR, thống kê mô tả, xác suất, kiểm định giả thuyết và hồi quy tuyến tính đơn.',
        en: 'Time value of money (TVM), NPV/IRR, descriptive statistics, probability, hypothesis testing, and simple linear regression.'
      },
      los: [
        { vi: 'Tính toán PV, FV, PMT, EAR và định giá chuỗi tiền đều (ordinary annuity vs. annuity due) bằng công thức và BA II Plus.', en: 'Compute PV, FV, PMT, EAR, and ordinary vs. annuity due cash flows using formulas and the BA II Plus.' },
        { vi: 'So sánh quyết định đầu tư bằng NPV và IRR khi có xung đột giữa hai dự án loại trừ nhau.', en: 'Evaluate mutually exclusive projects using NPV and IRR and explain why NPV dominates on conflicts.' },
        { vi: 'Phân biệt trung bình cộng, trung bình nhân (geometric mean) và áp dụng bất đẳng thức Chebyshev.', en: 'Distinguish arithmetic vs. geometric mean returns and apply Chebyshev’s inequality.' },
        { vi: 'Thực hiện kiểm định giả thuyết (t-stat, p-value, sai lầm loại I/II) và diễn giải hồi quy tuyến tính đơn.', en: 'Conduct hypothesis tests (t-stat, p-value, Type I/II errors) and interpret simple linear regression output.' }
      ],
      sections: [
        {
          id: 'l1-quant-s1',
          title: { vi: 'Giá trị Thời gian của Tiền (TVM), EAR & NPV/IRR', en: 'Time Value of Money (TVM), EAR & NPV/IRR' },
          intuition: {
            vi: 'Một đồng hôm nay luôn quý hơn một đồng năm sau vì ba lý do: bạn có thể gửi lãi ngay (chi phí cơ hội), lạm phát bào mòn sức mua và tương lai luôn có rủi ro.',
            en: 'A dollar today beats a dollar next year for three reasons: opportunity cost (it can earn interest now), inflation erodes purchasing power, and future promises carry risk.'
          },
          eli5: {
            vi: 'Lãi kép giống như quả cầu tuyết lăn xuống dốc: năm đầu chỉ lãi trên tiền gốc, nhưng năm sau tiền lãi lại sinh ra lãi mới. Chiết khấu (PV) chỉ là quay ngược thước phim quả cầu tuyết đó về điểm xuất phát.',
            en: 'Compounding is a snowball rolling downhill: interest earns interest on itself. Discounting (PV) simply plays that snowball movie in reverse to find today’s starting price.'
          },
          standard: {
            vi: 'Để so sánh các mức lãi suất có tần suất ghép lãi khác nhau, luôn quy đổi về **Effective Annual Rate (EAR)**. Với dòng tiền đều: **Ordinary Annuity** trả tiền vào cuối mỗi kỳ (mặc định `END` trên BA II Plus), còn **Annuity Due** trả ngay đầu kỳ (chế độ `BGN`) nên có giá trị bằng $(1 + r)$ lần ordinary annuity. Khi đánh giá dự án vốn, **NPV** đo lường trực tiếp phần giá trị hiện tại tăng thêm cho cổ đông (tính bằng tiền) và giả định dòng tiền được tái đầu tư tại chi phí vốn $r$; **IRR** là lãi suất chiết khấu làm $NPV = 0$ và giả định tái đầu tư tại chính $IRR$.',
            en: 'To compare nominal rates with different compounding frequencies, always convert to **Effective Annual Rate (EAR)**. An **Ordinary Annuity** pays at the end of each period (BA II Plus `END` mode), whereas an **Annuity Due** pays at the start (`BGN` mode), making both its PV and FV exactly $(1 + r)$ times larger. For capital projects, **NPV** directly measures wealth added in dollars assuming reinvestment at cost of capital $r$, while **IRR** sets $NPV = 0$ and assumes reinvestment at the IRR itself.'
          },
          expert: {
            vi: 'Khi hai dự án loại trừ nhau (mutually exclusive) có xung đột thứ hạng giữa NPV và IRR (do khác quy mô vốn ban đầu hoặc thời điểm dòng tiền), **luôn chọn dự án có NPV cao hơn** vì mục tiêu tối thượng là tối đa hóa giá trị tuyệt đối của cổ đông. Lưu ý hiện tượng **multiple IRRs** khi dòng tiền đổi dấu nhiều hơn một lần (như dự án khai khoáng có chi phí hoàn nguyên cuối kỳ). Với chuỗi vô hạn tăng trưởng đều (growing perpetuity), điều kiện hội tụ bắt buộc là $r > g$.',
            en: 'When two mutually exclusive projects yield conflicting NPV and IRR rankings (caused by scale differences or cash-flow timing), **always pick the higher NPV** because it directly maximizes shareholder wealth. Watch for **multiple IRRs** whenever cash flows flip sign more than once (e.g., environmental cleanup at project end). For a growing perpetuity, convergence strictly requires $r > g$.'
          },
          keyPoints: [
            { vi: 'Nhớ chuyển BA II Plus từ `BGN` về `END` ngay sau khi giải xong bài Annuity Due để tránh sai hàng loạt câu sau!', en: 'Immediately switch BA II Plus back from `BGN` to `END` after solving an annuity due!' },
            { vi: 'EAR luôn lớn hơn hoặc bằng APR (bằng nhau khi ghép lãi 1 lần/năm, $m=1$).', en: 'EAR is always $\\ge$ stated annual rate (equal only when compounded annually, $m=1$).' },
            { vi: 'Khi có xung đột NPV vs. IRR ở dự án loại trừ nhau, NPV luôn thắng.', en: 'When NPV and IRR conflict on mutually exclusive projects, NPV always rules.' }
          ]
        },
        {
          id: 'l1-quant-s2',
          title: { vi: 'Thống kê, Kiểm định Giả thuyết & Hồi quy Đơn', en: 'Statistics, Hypothesis Testing & Simple Linear Regression' },
          intuition: {
            vi: 'Trong đầu tư, trung bình đơn giản có thể lừa bạn (lãi $+50\\%$ rồi lỗ $-50\\%$ vẫn mất $25\\%$ tiền!). Kiểm định giả thuyết là "tòa án khoa học": chúng ta mặc định chiến lược vô tội (không có alpha, $H_0$) cho đến khi bằng chứng dữ liệu đủ mạnh để bác bỏ.',
            en: 'Simple averages deceive investors (+50% then −50% leaves you down 25%!). Hypothesis testing works like a courtroom: assume the strategy has no edge ($H_0$) until sample evidence is extreme enough to reject it beyond reasonable doubt.'
          },
          eli5: {
            vi: 'Nếu tung đồng xu 100 lần mà ra 52 mặt ngửa, có thể chỉ là may mắn. Nếu ra 85 mặt ngửa, gần như chắc chắn đồng xu bị lệch. Kiểm định giả thuyết chính là con số đo xem "may mắn khó tin tới mức nào" ($p$-value).',
            en: 'Flip a coin 100 times and get 52 heads—probably luck. Get 85 heads—the coin is almost certainly rigged. The $p$-value measures exactly how unlikely that outcome is by pure luck.'
          },
          standard: {
            vi: '**Geometric Mean** đo tốc độ tăng trưởng kép thực tế của tài sản qua nhiều kỳ, luôn $\\le$ Arithmetic Mean (bằng nhau khi lợi suất các kỳ giống hệt nhau). **Bất đẳng thức Chebyshev** áp dụng cho **mọi phân phối**: ít nhất $(1 - 1/k^2)$ dữ liệu nằm trong phạm vi $\\pm k$ độ lệch chuẩn quanh trung bình ($k > 1$). Trong kiểm định giả thuyết, **Sai lầm loại I (Type I error)** là bác bỏ $H_0$ đúng (xác suất $= \\alpha$); **Sai lầm loại II (Type II error)** là không bác bỏ $H_0$ sai (xác suất $= \\beta$). Sức mạnh kiểm định (**Power of test**) $= 1 - \\beta$.',
            en: '**Geometric Mean** captures the true compound growth rate and is always $\\le$ the Arithmetic Mean (equality only if all period returns are identical). **Chebyshev’s inequality** holds for **any distribution**: at least $(1 - 1/k^2)$ of observations lie within $\\pm k$ standard deviations ($k > 1$). A **Type I error** rejects a true $H_0$ (probability $= \\alpha$), while a **Type II error** fails to reject a false $H_0$ (probability $= \\beta$). **Power** $= 1 - \\beta$.'
          },
          expert: {
            vi: 'Với **Simple Linear Regression** ($Y_i = b_0 + b_1 X_i + \\varepsilon_i$), hệ số góc $\\hat{b}_1 = \\text{Cov}(X,Y) / \\text{Var}(X)$ và $R^2 = \\text{RSS} / \\text{SST}$ chính là bình phương hệ số tương quan $r^2$ trong hồi quy đơn. Quy tắc quyết định kiểm định: bác bỏ $H_0$ nếu $|t_{\\text{stat}}| > t_{\\text{critical}}$ hoặc tương đương $p\\text{-value} < \\alpha$. Nhớ rằng tăng kích thước mẫu $n$ giúp giảm đồng thời sai số chuẩn $s/\\sqrt{n}$ và thu hẹp khoảng tin cậy.',
            en: 'In **Simple Linear Regression** ($Y_i = b_0 + b_1 X_i + \\varepsilon_i$), the slope is $\\hat{b}_1 = \\text{Cov}(X,Y)/\\text{Var}(X)$ and $R^2 = \\text{RSS}/\\text{SST}$ equals the squared sample correlation $r^2$. Reject $H_0$ whenever $|t_{\\text{stat}}| > t_{\\text{critical}}$ or equivalently $p\\text{-value} < \\alpha$. Larger sample size $n$ shrinks standard error $s/\\sqrt{n}$ and tightens confidence intervals.'
          },
          keyPoints: [
            { vi: 'Quy tắc vàng: Nếu $p\\text{-value} < \\alpha$ thì Bác bỏ $H_0$ ("If $p$ is low, $H_0$ must go").', en: 'Decision rule: If $p\\text{-value} < \\alpha$, reject $H_0$ ("If $p$ is low, the null must go").' },
            { vi: 'Giảm mức ý nghĩa $\\alpha$ làm giảm xác suất Type I nhưng lại làm TĂNG xác suất Type II ($\\beta$).', en: 'Lowering $\\alpha$ reduces Type I error risk but increases Type II error risk ($\\beta$).' },
            { vi: 'Với phân phối bất kỳ và $k=2$, Chebyshev đảm bảo tối thiểu $75\\%$ dữ liệu trong khoảng $\\mu \\pm 2\\sigma$.', en: 'For any distribution at $k=2$, Chebyshev guarantees at least $75\\%$ of observations fall within $\\mu \\pm 2\\sigma$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Lãi suất Năm Hiệu quả (EAR)', en: 'Effective Annual Rate (EAR)' },
          tex: 'EAR = \\left(1 + \\frac{r_s}{m}\\right)^m - 1',
          say: { vi: 'EAR bằng mở ngoặc một cộng lãi suất danh nghĩa chia số kỳ ghép lãi m, tất cả mũ m, trừ 1.', en: 'EAR equals one plus stated annual rate divided by compounding periods m, raised to m, minus 1.' },
          variables: {
            vi: '$r_s$: lãi suất danh nghĩa theo năm (stated annual rate); $m$: số lần ghép lãi trong 1 năm.',
            en: '$r_s$: stated annual rate; $m$: compounding frequency per year.'
          },
          ba2plus: { vi: '2nd ICONV → NOM = 8, C/Y = 4 → EFF CPT → 8.2432%', en: '2nd ICONV → NOM = 8, C/Y = 4 → EFF CPT → 8.2432%' }
        },
        {
          name: { vi: 'Giá trị Hiện tại Dòng tiền Đều (Ordinary Annuity PV)', en: 'Present Value of Ordinary Annuity' },
          tex: 'PV = PMT \\times \\frac{1 - (1 + r)^{-n}}{r}',
          say: { vi: 'PV bằng PMT nhân phân số: tử số là một trừ một cộng r mũ trừ n, mẫu số là r.', en: 'PV equals PMT times one minus open parentheses one plus r close parentheses to the minus n, all divided by r.' },
          variables: {
            vi: '$PMT$: dòng tiền mỗi kỳ; $r$: lãi suất chiết khấu mỗi kỳ; $n$: tổng số kỳ.',
            en: '$PMT$: level payment per period; $r$: periodic discount rate; $n$: total periods.'
          },
          ba2plus: { vi: 'N = 5, I/Y = 6, PMT = -5000, FV = 0 → CPT PV', en: 'N = 5, I/Y = 6, PMT = -5000, FV = 0 → CPT PV' }
        },
        {
          name: { vi: 'Giá trị Hiện tại Ròng (NPV)', en: 'Net Present Value (NPV)' },
          tex: 'NPV = \\sum_{t=0}^{n} \\frac{CF_t}{(1 + r)^t}',
          say: { vi: 'NPV bằng tổng các dòng tiền CF sub t chia cho một cộng r mũ t từ t bằng 0 đến n.', en: 'NPV equals the sum of cash flow CF sub t divided by one plus r to the power t, from t equals 0 to n.' },
          variables: {
            vi: '$CF_t$: dòng tiền tại thời điểm $t$ ($CF_0$ thường âm); $r$: chi phí vốn phù hợp rủi ro.',
            en: '$CF_t$: cash flow at time $t$ ($CF_0$ typically negative); $r$: risk-adjusted required return.'
          },
          ba2plus: { vi: 'CF → CF0 = -1000, C01 = 400, C02 = 500, C03 = 400 → NPV I = 10 → CPT', en: 'CF → CF0 = -1000, C01 = 400, C02 = 500, C03 = 400 → NPV I = 10 → CPT' }
        },
        {
          name: { vi: 'Thống kê Kiểm định t (Single Mean)', en: 'One-Sample t-Test Statistic' },
          tex: 't = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}}',
          say: { vi: 't bằng trung bình mẫu trừ giá trị giả thuyết mu 0, chia cho độ lệch chuẩn mẫu s chia căn bậc hai của n.', en: 't equals sample mean minus hypothesized mean mu zero, divided by sample standard deviation divided by square root of n.' },
          variables: {
            vi: '$\\bar{X}$: trung bình mẫu; $\\mu_0$: giá trị giả thuyết không; $s$: độ lệch chuẩn mẫu; $n$: cỡ mẫu ($df = n - 1$).',
            en: '$\\bar{X}$: sample mean; $\\mu_0$: hypothesized population mean; $s$: sample standard deviation; $n$: sample size ($df = n - 1$).'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Quy đổi Lãi suất Năm Hiệu quả (EAR)', en: 'Computing Effective Annual Rate (EAR)' },
          problem: {
            vi: 'Một trái phiếu trả lãi danh nghĩa $8\\%$/năm ghép lãi theo quý ($m = 4$). Tính lãi suất năm hiệu quả (EAR).',
            en: 'An account offers a stated annual rate of $8\\%$ compounded quarterly ($m = 4$). Find the effective annual rate (EAR).'
          },
          steps: [
            { text: { vi: 'Lãi suất mỗi quý: $8\\% / 4 = 2\\% = 0.02$.', en: 'Periodic quarterly rate: $8\\% / 4 = 2\\% = 0.02$.' }, why: { vi: 'Chia lãi suất năm danh nghĩa cho số lần ghép lãi trong năm.', en: 'Convert annual stated rate to the periodic compounding rate.' } },
            { text: { vi: 'Áp dụng công thức: $EAR = (1 + 0.02)^4 - 1 = 1.082432 - 1 = 8.24\\%$.', en: 'Apply formula: $EAR = (1 + 0.02)^4 - 1 = 1.082432 - 1 = 8.24\\%$.' }, why: { vi: 'Nhân kép 4 quý cho ra lợi suất thực tế sau 1 năm.', en: 'Compounding across 4 quarters yields the true annual return.' } }
          ],
          answer: { vi: '$8.24\\%$', en: '$8.24\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'So sánh Ordinary Annuity PV & Annuity Due FV', en: 'Ordinary Annuity PV & Annuity Due FV' },
          problem: {
            vi: 'Cho chuỗi tiền $PMT = \\$5{,}000$/năm trong $5$ năm với lãi suất $6\\%$/năm. (a) Tính PV nếu là ordinary annuity; (b) Tính FV nếu là annuity due.',
            en: 'For a 5-year annuity paying $PMT = \\$5{,}000$ at $6\\%$ per year: (a) find the PV of an ordinary annuity; (b) find the FV of an annuity due.'
          },
          steps: [
            { text: { vi: '(a) $PV_{ord} = 5{,}000 \\times \\frac{1 - (1.06)^{-5}}{0.06} = 5{,}000 \\times 4.212364 = \\$21{,}061.82$.', en: '(a) $PV_{ord} = 5{,}000 \\times \\frac{1 - (1.06)^{-5}}{0.06} = 5{,}000 \\times 4.212364 = \\$21{,}061.82$.' }, why: { vi: 'BA II Plus chế độ END: N=5, I/Y=6, PMT=-5000, FV=0, CPT PV.', en: 'BA II Plus END mode: N=5, I/Y=6, PMT=-5000, FV=0, CPT PV.' } },
            { text: { vi: '(b) $FV_{ord} = 5{,}000 \\times \\frac{(1.06)^5 - 1}{0.06} = \\$28{,}185.46$.', en: '(b) $FV_{ord} = 5{,}000 \\times \\frac{(1.06)^5 - 1}{0.06} = \\$28{,}185.46$.' }, why: { vi: 'Bước trung gian tính FV của dòng tiền cuối kỳ.', en: 'Compute ordinary annuity FV first.' } },
            { text: { vi: 'Nhân thêm $(1 + r)$: $FV_{due} = 28{,}185.46 \\times 1.06 = \\$29{,}876.59$.', en: 'Multiply by $(1 + r)$: $FV_{due} = 28{,}185.46 \\times 1.06 = \\$29{,}876.59$.' }, why: { vi: 'Mỗi khoản tiền trong annuity due được sinh lãi thêm đúng 1 kỳ.', en: 'Every annuity due payment compounds for one extra period.' } }
          ],
          answer: { vi: '$PV_{ord} = \\$21{,}061.82$; $FV_{due} = \\$29{,}876.59$', en: '$PV_{ord} = \\$21{,}061.82$; $FV_{due} = \\$29{,}876.59$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Tính NPV, IRR & Kiểm định t-stat cho Chiến lược', en: 'Project NPV/IRR & Strategy t-Test' },
          problem: {
            vi: 'Dự án có $CF_0 = -\\$1{,}000$, $CF_1 = \\$400$, $CF_2 = \\$500$, $CF_3 = \\$400$ với chi phí vốn $10\\%$. (a) Tính NPV và kiểm tra xem IRR có lớn hơn $10\\%$ không. (b) Một chiến lược khác có lợi suất mẫu trung bình $\\bar{X} = 1.8\\%$/tháng, $s = 2.5\\%$, $n = 25$. Tính $t$-stat kiểm định $H_0: \\mu = 1.0\\%$.',
            en: 'A project has $CF_0 = -\\$1{,}000$, $CF_1 = \\$400$, $CF_2 = \\$500$, $CF_3 = \\$400$ at a $10\\%$ discount rate. (a) Find NPV and IRR. (b) A strategy posts monthly $\\bar{X} = 1.8\\%$, $s = 2.5\\%$, $n = 25$. Compute the $t$-stat for $H_0: \\mu = 1.0\\%$.'
          },
          steps: [
            { text: { vi: '(a) $NPV = -1{,}000 + \\frac{400}{1.10} + \\frac{500}{1.10^2} + \\frac{400}{1.10^3} = -1{,}000 + 363.64 + 413.22 + 300.53 = +\\$77.39$.', en: '(a) $NPV = -1{,}000 + 363.64 + 413.22 + 300.53 = +\\$77.39$.' }, why: { vi: 'Vì $NPV > 0$, dự án được chấp nhận và chắc chắn $IRR > 10\\%$ (chính xác: $IRR = 14.33\\%$).', en: 'Because $NPV > 0$, accept the project and note $IRR > 10\\%$ (exact $IRR = 14.33\\%$).' } },
            { text: { vi: '(b) Sai số chuẩn: $SE = 2.5\\% / \\sqrt{25} = 0.5\\%$.', en: '(b) Standard error: $SE = 2.5\\% / \\sqrt{25} = 0.5\\%$.' }, why: { vi: 'Căn bậc hai của 25 là 5.', en: 'Square root of sample size 25 is 5.' } },
            { text: { vi: 'Thống kê kiểm định: $t = (1.8\\% - 1.0\\%) / 0.5\\% = 1.60$ ($df = 24$).', en: 'Test statistic: $t = (1.8\\% - 1.0\\%) / 0.5\\% = 1.60$ ($df = 24$).' }, why: { vi: 'Với kiểm định 2 phía $\\alpha = 5\\%$ ($t_{crit} \\approx 2.064$), $1.60 < 2.064$ nên chưa đủ bằng chứng bác bỏ $H_0$.', en: 'At two-tailed $\\alpha = 5\\%$ ($t_{crit} \\approx 2.064$), $1.60 < 2.064$, so fail to reject $H_0$.' } }
          ],
          answer: { vi: '$NPV = +\\$77.39$ ($IRR = 14.33\\%$); $t = 1.60$', en: '$NPV = +\\$77.39$ ($IRR = 14.33\\%$); $t = 1.60$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy Chế độ BGN trên BA II Plus', en: 'BA II Plus BGN Mode Hangover' },
          body: { vi: 'Quên tắt chế độ `BGN` sau một bài annuity due sẽ làm lệch đúng một thừa số $(1+r)$ ở TẤT CẢ các bài TVM và định giá trái phiếu kế tiếp. Luôn liếc góc trên bên phải màn hình máy tính!', en: 'Forgetting to exit `BGN` mode silently multiplies every subsequent TVM or bond valuation answer by $(1+r)$. Always glance at the top-right corner of the calculator display.' }
        },
        {
          type: 'trick',
          title: { vi: 'Mẹo Kiểm tra Trung bình Nhân (Geometric vs Arithmetic)', en: 'Quick Check: Geometric vs. Arithmetic Mean' },
          body: { vi: 'Gần đúng: $R_G \\approx R_A - \\frac{\\sigma^2}{2}$. Chênh lệch càng lớn khi độ biến động $\\sigma$ càng cao. Nếu đáp án trắc nghiệm có số lớn hơn $R_A$, loại ngay lập tức!', en: 'Useful rule of thumb: $R_G \\approx R_A - \\sigma^2 / 2$. Volatility always drags geometric mean downward; eliminate any option greater than $R_A$ immediately.' }
        },
        {
          type: 'exam',
          title: { vi: 'Khi Nào Dùng NPV vs. IRR?', en: 'NPV vs. IRR Conflict Resolution' },
          body: { vi: 'IRR hấp dẫn vì là số phần trăm dễ đọc, nhưng khi **hai dự án loại trừ nhau** cho kết quả ngược nhau, **NPV luôn là lựa chọn duy nhất đúng** theo lý thuyết tối đa hóa giá trị doanh nghiệp.', en: 'IRR is intuitive as a percentage, yet whenever two **mutually exclusive** projects disagree, **NPV is the sole reliable tie-breaker** because it measures dollar value creation.' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-qm-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Bạn gửi $\\$10{,}000$ với lãi suất danh nghĩa $7\\%$/năm ghép lãi **nửa năm một lần** trong $4$ năm. Giá trị tương lai (FV) nhận được là bao nhiêu USD (làm tròn 2 chữ số thập phân)?',
            en: 'You invest $\\$10{,}000$ at a stated annual rate of $7\\%$ compounded **semiannually** for $4$ years. What is the future value (FV) in USD (round to 2 decimal places)?'
          },
          answer: 13168.09,
          tolerance: 1.0,
          unit: '$',
          why: { vi: 'Số kỳ $n = 4 \\times 2 = 8$, lãi suất mỗi kỳ $r = 7\\%/2 = 3.5\\%$. $FV = 10{,}000 \\times (1.035)^8 = \\$13{,}168.09$.', en: 'Total periods $n = 4 \\times 2 = 8$, periodic rate $r = 3.5\\%$. $FV = 10{,}000 \\times (1.035)^8 = \\$13{,}168.09$.' },
          hint: { vi: 'Nhớ nhân đôi số năm và chia đôi lãi suất năm cho ghép lãi bán niên.', en: 'Double the number of years and halve the stated annual rate.' }
        },
        {
          id: 'l1-qm-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: {
            vi: 'Một danh mục đạt lợi suất $+20\\%$, $-10\\%$ và $+15\\%$ trong 3 năm liên tiếp. Tính lợi suất trung bình nhân (geometric mean) theo phần trăm (làm tròn 2 chữ số thập phân).',
            en: 'A portfolio earns $+20\\%$, $-10\\%$, and $+15\\%$ over 3 consecutive years. Compute the geometric mean annual return in percent (round to 2 decimal places).'
          },
          answer: 7.49,
          tolerance: 0.05,
          unit: '%',
          why: { vi: '$R_G = [(1.20)(0.90)(1.15)]^{1/3} - 1 = (1.242)^{1/3} - 1 = 7.49\\%$. Trung bình cộng là $8.33\\%$, cao hơn do phương sai làm kéo tụt tốc độ tăng trưởng kép.', en: '$R_G = [(1.20)(0.90)(1.15)]^{1/3} - 1 = (1.242)^{1/3} - 1 = 7.49\\%$. Note it sits below the $8.33\\%$ arithmetic mean.' },
          hint: { vi: 'Nhân các hệ số $(1 + R_t)$ lại rồi lấy căn bậc 3, sau đó trừ 1.', en: 'Multiply $(1 + R_t)$ factors, take the cube root, and subtract 1.' }
        },
        {
          id: 'l1-qm-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Nếu nhà phân tích giảm mức ý nghĩa $\\alpha$ từ $5\\%$ xuống $1\\%$ (giữ nguyên cỡ mẫu $n$), điều gì sẽ xảy ra với xác suất sai lầm loại I và loại II?',
            en: 'If an analyst lowers the significance level $\\alpha$ from $5\\%$ to $1\\%$ (holding sample size $n$ constant), what happens to the probabilities of Type I and Type II errors?'
          },
          options: [
            { id: 'a', text: { vi: 'Giảm xác suất Type I, tăng xác suất Type II.', en: 'Lower probability of Type I error, higher probability of Type II error.' }, wrong: null },
            { id: 'b', text: { vi: 'Giảm cả xác suất Type I lẫn Type II.', en: 'Lower probability of both Type I and Type II errors.' }, wrong: { vi: 'Không thể giảm đồng thời cả hai loại sai lầm nếu không tăng kích thước mẫu $n$.', en: 'Both error probabilities cannot fall simultaneously without increasing the sample size $n$.' } },
            { id: 'c', text: { vi: 'Tăng xác suất Type I, giảm xác suất Type II.', en: 'Higher probability of Type I error, lower probability of Type II error.' }, wrong: { vi: 'Mức ý nghĩa $\\alpha$ chính là xác suất sai lầm loại I nên giảm $\\alpha$ sẽ trực tiếp giảm Type I.', en: 'Significance level $\\alpha$ IS the probability of a Type I error, so reducing $\\alpha$ lowers Type I risk.' } }
          ],
          answer: 'a',
          why: { vi: 'Siết chặt chuẩn bác bỏ $H_0$ ($\\alpha$ nhỏ hơn) làm khó bác bỏ $H_0$ đúng (giảm Type I), nhưng đồng thời làm dễ bỏ sót khi $H_0$ thực sự sai (tăng Type II và giảm Power $= 1-\\beta$).', en: 'Stricter rejection thresholds reduce false alarms (Type I) but increase missed detections when $H_0$ is genuinely false (Type II), lowering test power.' },
          hint: { vi: 'Hãy nghĩ về tòa án: chuẩn kết tội càng nghiêm ngặt thì càng ít kết tội oan nhưng càng dễ thả lọt tội phạm.', en: 'Think of a courtroom: stricter standards convict fewer innocents but let more guilty parties go free.' }
        },
        {
          id: 'l1-qm-q4',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Theo bất đẳng thức Chebyshev, với mọi phân phối dữ liệu có phương sai hữu hạn, ít nhất $75\\%$ số quan sát nằm trong phạm vi $\\pm 2$ độ lệch chuẩn quanh trung bình.',
            en: 'True or False: By Chebyshev’s inequality, for any distribution with finite variance, at least $75\\%$ of observations lie within $\\pm 2$ standard deviations of the mean.'
          },
          answer: true,
          why: { vi: 'Đúng. $1 - 1/k^2 = 1 - 1/2^2 = 1 - 0.25 = 75\\%$, áp dụng cho bất kỳ hình dạng phân phối nào (không yêu cầu phân phối chuẩn).', en: 'True. $1 - 1/k^2 = 1 - 1/4 = 75\\%$, valid regardless of distribution shape.' },
          hint: { vi: 'Thay $k = 2$ vào công thức $1 - 1/k^2$.', en: 'Plug $k = 2$ into $1 - 1/k^2$.' }
        },
        {
          id: 'l1-qm-q5',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'trap',
          prompt: {
            vi: 'Hai dự án loại trừ nhau X và Y có $NPV_X > NPV_Y > 0$ nhưng $IRR_Y > IRR_X > WACC$. Doanh nghiệp nên chọn dự án nào và vì sao?',
            en: 'Two mutually exclusive projects X and Y show $NPV_X > NPV_Y > 0$ while $IRR_Y > IRR_X > WACC$. Which project should the firm choose and why?'
          },
          options: [
            { id: 'a', text: { vi: 'Chọn X vì NPV đo lường trực tiếp giá trị tăng thêm bằng tiền cho cổ đông với giả định tái đầu tư thực tế hơn tại WACC.', en: 'Choose X because NPV directly measures dollar wealth added under the more realistic WACC reinvestment assumption.' }, wrong: null },
            { id: 'b', text: { vi: 'Chọn Y vì IRR cao hơn chứng tỏ hiệu suất đồng vốn vượt trội.', en: 'Choose Y because a higher IRR indicates superior percentage return.' }, wrong: { vi: 'IRR có thể phóng đại dự án quy mô nhỏ hoặc dòng tiền về sớm và giả định tái đầu tư không thực tế tại chính IRR.', en: 'IRR favors smaller or faster-payback projects and unrealistically assumes reinvestment at the IRR itself.' } },
            { id: 'c', text: { vi: 'Chọn cả X và Y vì cả hai đều có NPV dương.', en: 'Accept both X and Y because both have positive NPVs.' }, wrong: { vi: 'Đề bài nêu rõ hai dự án **loại trừ nhau (mutually exclusive)** nên chỉ được chọn tối đa một.', en: 'The projects are **mutually exclusive**, meaning the firm can select only one.' } }
          ],
          answer: 'a',
          why: { vi: 'Quy tắc vàng tài chính doanh nghiệp: với dự án loại trừ nhau, NPV luôn chiến thắng vì nó phản ánh trực tiếp mức tăng giá trị thị trường của doanh nghiệp.', en: 'Corporate finance axiom: for mutually exclusive projects, NPV always governs because it directly captures shareholder wealth creation.' },
          hint: { vi: 'Để ý cụm từ "loại trừ nhau" và giả định lãi suất tái đầu tư.', en: 'Notice "mutually exclusive" and compare the reinvestment rate assumptions.' }
        }
      ],
      flashcards: [
        { id: 'l1-qm-f1', front: { vi: 'Công thức EAR từ lãi suất danh nghĩa $r_s$', en: 'EAR Formula from Stated Rate $r_s$' }, back: { vi: '$EAR = (1 + r_s/m)^m - 1$', en: '$EAR = (1 + r_s/m)^m - 1$' }, tag: 'QM' },
        { id: 'l1-qm-f2', front: { vi: 'Sai lầm loại I (Type I) vs Loại II (Type II)', en: 'Type I vs. Type II Error' }, back: { vi: 'Type I ($\\alpha$): bác bỏ $H_0$ đúng. Type II ($\\beta$): không bác bỏ $H_0$ sai. Power $= 1-\\beta$.', en: 'Type I ($\\alpha$): reject true $H_0$. Type II ($\\beta$): fail to reject false $H_0$. Power $= 1-\\beta$.' }, tag: 'QM' },
        { id: 'l1-qm-f3', front: { vi: 'Bất đẳng thức Chebyshev ($k > 1$)', en: 'Chebyshev’s Inequality ($k > 1$)' }, back: { vi: 'Tối thiểu $1 - 1/k^2$ dữ liệu nằm trong $\\mu \\pm k\\sigma$ ($k=2 \\Rightarrow 75\\%$, $k=3 \\Rightarrow 88.9\\%$).', en: 'At least $1 - 1/k^2$ lies within $\\mu \\pm k\\sigma$ ($k=2 \\Rightarrow 75\\%$, $k=3 \\Rightarrow 88.9\\%$).' }, tag: 'QM' },
        { id: 'l1-qm-f4', front: { vi: 'Giả định tái đầu tư của NPV vs. IRR', en: 'NPV vs. IRR Reinvestment Assumption' }, back: { vi: 'NPV tái đầu tư tại chi phí vốn ($r$/WACC). IRR giả định tái đầu tư tại chính $IRR$.', en: 'NPV assumes reinvestment at cost of capital ($r$). IRR assumes reinvestment at the IRR.' }, tag: 'QM' },
        { id: 'l1-qm-f5', front: { vi: 'Hệ số góc hồi quy đơn $b_1$', en: 'Simple Regression Slope $b_1$' }, back: { vi: '$\\hat{b}_1 = \\text{Cov}(X,Y)/\\text{Var}(X)$; $R^2 = r^2$ (với hồi quy 1 biến).', en: '$\\hat{b}_1 = \\text{Cov}(X,Y)/\\text{Var}(X)$; $R^2 = r^2$ (in simple regression).' }, tag: 'QM' }
      ]
    },

    // =========================================================================
    // 3. ECONOMICS (EC) — 6–9%
    // =========================================================================
    {
      id: 'l1-econ',
      level: 'L1',
      code: 'EC',
      order: 3,
      weight: '6–9%',
      studyMinutes: 85,
      prerequisites: ['l1-quant'],
      labId: null,
      title: { vi: 'Kinh tế học', en: 'Economics' },
      summary: {
        vi: 'Cấu trúc thị trường (HHI), chu kỳ kinh doanh, chính sách tiền tệ & tài khóa, và tỷ giá hối đoái (IRP/PPP).',
        en: 'Market structures (HHI), business cycles, monetary & fiscal policy, and FX parity (IRP/PPP).'
      },
      los: [
        { vi: 'Phân biệt 4 cấu trúc thị trường và đo mức độ tập trung ngành bằng chỉ số HHI.', en: 'Compare the four market structures and measure industry concentration using HHI.' },
        { vi: 'Phân tích tác động của chính sách tiền tệ (công cụ ngân hàng trung ương) và tài khóa lên tổng cầu.', en: 'Analyze how monetary policy tools and fiscal policy shift aggregate demand.' },
        { vi: 'Tính toán tỷ giá chéo (cross rate), tỷ giá kỳ hạn theo Covered IRP và điểm kỳ hạn (forward points).', en: 'Calculate cross rates, forward FX rates under covered interest rate parity, and forward points.' },
        { vi: 'Phân biệt tỷ giá danh nghĩa và tỷ giá thực tế (real exchange rate) cùng ngụ ý sức cạnh tranh thương mại.', en: 'Distinguish nominal vs. real exchange rates and explain trade competitiveness effects.' }
      ],
      sections: [
        {
          id: 'l1-econ-s1',
          title: { vi: 'Cấu trúc Thị trường, Chu kỳ Kinh tế & Chính sách Vĩ mô', en: 'Market Structures, Business Cycles & Macro Policy' },
          intuition: {
            vi: 'Càng ít đối thủ và sản phẩm càng khó thay thế, doanh nghiệp càng nắm quyền định giá (pricing power) và bảo vệ biên lợi nhuận. Ở tầm vĩ mô, ngân hàng trung ương điều khiển "chân ga/chân phanh" bằng lãi suất và lượng tiền để giữ kinh tế không quá nóng (lạm phát) hay quá lạnh (suy thoái).',
            en: 'Fewer rivals and unique products grant stronger pricing power and fatter margins. At the macro level, central banks tap the monetary gas pedal or brake to keep growth from overheating (inflation) or stalling (recession).'
          },
          eli5: {
            vi: 'Bán gạo giống hệt nhau ở chợ có 100 sạp thì ai tăng giá 1 đồng cũng mất khách (cạnh tranh hoàn hảo). Nhưng cả thành phố chỉ có một công ty cấp điện thì họ quyết định giá (độc quyền).',
            en: 'Selling identical lemonade at a block party with 100 stands means nobody can raise prices by a penny (perfect competition). Being the only power company in town means you control pricing (monopoly).'
          },
          standard: {
            vi: 'Bốn cấu trúc thị trường chính: **Perfect Competition** ($P = MR = MC$, lợi nhuận kinh tế dài hạn $= 0$), **Monopolistic Competition** (sản phẩm khác biệt hóa, cạnh tranh bằng thương hiệu), **Oligopoly** (ít hãng lớn, phụ thuộc lẫn nhau chiến lược — ví dụ mô hình đường cầu gãy kinked demand hoặc cartel), và **Monopoly** (một người bán, rào cản gia nhập rất cao). Mức độ tập trung đo bằng **HHI** ($\\sum s_i^2$). Ngân hàng trung ương dùng 3 công cụ: lãi suất chính sách (policy rate), nghiệp vụ thị trường mở (open market operations), và tỷ lệ dự trữ bắt buộc (reserve requirements). Số nhân tiền đơn giản $= 1 / rr$.',
            en: 'Four market structures: **Perfect Competition** ($P = MR = MC$, zero long-run economic profit), **Monopolistic Competition** (differentiated products, branding power), **Oligopoly** (few interdependent giants—kinked demand or Nash equilibrium), and **Monopoly** (single seller, high barriers). Concentration is quantified via **HHI** ($\\sum s_i^2$). Central banks deploy three tools: policy rates, open market operations, and reserve requirements. The simple money multiplier is $1 / rr$.'
          },
          expert: {
            vi: 'Cần nắm rõ **chính sách kết hợp (policy mix)**: tài khóa mở rộng + tiền tệ thắt chặt đẩy lãi suất thực tăng và chèn ép đầu tư tư nhân (**crowding out**), đồng thời thường khiến đồng nội tệ tăng giá. Khi phân tích chỉ báo chu kỳ kinh doanh, phân biệt rõ **leading indicators** (lợi suất trái phiếu chênh lệch spread, số đơn hàng mới, giấy phép xây dựng), **coincident** (GDP thực, sản xuất công nghiệp), và **lagging** (tỷ lệ thất nghiệp trung bình, chi phí lao động đơn vị, tồn kho/doanh thu).',
            en: 'Watch **policy mix** interactions: expansionary fiscal + tight monetary policy pushes real rates higher, triggering **crowding out** of private investment and tending to appreciate the domestic currency. Classify business-cycle indicators accurately: **leading** (yield curve slope, new orders, building permits), **coincident** (real GDP, industrial production), and **lagging** (duration of unemployment, unit labor costs, inventory-to-sales ratio).'
          },
          keyPoints: [
            { vi: 'Trong ngắn hạn, mọi doanh nghiệp tối đa hóa lợi nhuận tại mức sản lượng $MR = MC$.', en: 'In the short run, profit maximization always occurs where $MR = MC$.' },
            { vi: 'Ngưỡng đóng cửa ngắn hạn (shutdown point): $P < AVC$; dài hạn rời ngành khi $P < ATC$.', en: 'Short-run shutdown occurs if $P < AVC$; long-run exit occurs if $P < ATC$.' },
            { vi: 'HHI tối đa là $10{,}000$ (độc quyền hoàn toàn $100^2$); $> 2{,}500$ thường coi là ngành tập trung cao.', en: 'Maximum HHI is $10{,}000$ ($100^2$ pure monopoly); $> 2{,}500$ denotes high concentration.' }
          ]
        },
        {
          id: 'l1-econ-s2',
          title: { vi: 'Thị trường Ngoại hối (FX) & Điều kiện Ngang giá', en: 'Foreign Exchange (FX) & Parity Conditions' },
          intuition: {
            vi: 'Một đồng tiền có lãi suất cao hơn không phải "món hời miễn phí" — nếu không có rào cản vốn, tỷ giá kỳ hạn (forward rate) sẽ tự động chiết khấu đồng tiền lãi cao để xóa sạch cơ hội kiếm lời phi rủi ro (arbitrage).',
            en: 'A higher-yielding currency is never a free lunch. In frictionless markets, the forward exchange rate automatically trades at a discount on the high-rate currency to eliminate risk-free arbitrage.'
          },
          eli5: {
            vi: 'Gửi tiết kiệm USD được $5\\%$, gửi EUR chỉ được $3\\%$. Để không ai vay EUR đổi sang USD ngồi không ăn chênh lệch $2\\%$, hợp đồng đổi ngược lại sau 1 năm sẽ bán USD rẻ hơn khoảng $2\\%$.',
            en: 'If USD pays $5\\%$ and EUR pays $3\\%$, the 1-year forward contract must make USD roughly $2\\%$ weaker so nobody can earn risk-free money by borrowing EUR to hold USD.'
          },
          standard: {
            vi: 'Trong quy ước CFA, tỷ giá niêm yết $P/B$ (Price currency / Base currency) nghĩa là số đơn vị đồng tiền định giá $P$ đổi lấy **1 đơn vị** đồng tiền cơ sở $B$. Ví dụ $USD/EUR = 1.10$ nghĩa là $1\\text{ EUR} = 1.10\\text{ USD}$. **Covered Interest Rate Parity (IRP)** liên kết chặt chẽ tỷ giá giao ngay $S_{d/f}$, tỷ giá kỳ hạn $F_{d/f}$ và lãi suất hai đồng tiền (nhớ điều chỉnh số ngày theo quy ước $T = \\text{days}/360$ hoặc $365$ tùy đề bài). Điểm kỳ hạn (**Forward points**) $= (F - S) \\times 10{,}000$ (với cặp tiền niêm yết 4 chữ số thập phân).',
            en: 'In CFA notation, quote $P/B$ (Price currency / Base currency) means units of price currency $P$ per **1 unit** of base currency $B$. So $USD/EUR = 1.10$ means $1\\text{ EUR} = 1.10\\text{ USD}$. **Covered Interest Rate Parity (IRP)** locks the forward rate $F_{d/f}$ to spot $S_{d/f}$ and the two interest rates (adjusting for day count). **Forward points** equal $(F - S) \\times 10{,}000$ for 4-decimal quotes.'
          },
          expert: {
            vi: '**Tỷ giá thực tế (Real Exchange Rate)** điều chỉnh chênh lệch lạm phát giữa hai nước: nếu tỷ giá thực $R_{d/f} = S_{d/f} \\times (P_f / P_d)$ **tăng**, hàng hóa nước ngoài trở nên đắt hơn tương đối → nội tệ mất giá thực → xuất khẩu ròng của nước nội địa có xu hướng cải thiện (nếu thỏa điều kiện Marshall–Lerner). Theo **Purchasing Power Parity (PPP)**, đồng tiền có lạm phát cao hơn được kỳ vọng sẽ giảm giá danh nghĩa tương ứng.',
            en: 'The **Real Exchange Rate** adjusts nominal FX for relative price levels: $R_{d/f} = S_{d/f} \\times (P_f / P_d)$. When $R_{d/f}$ **rises**, foreign goods become relatively more expensive (real domestic depreciation), improving domestic competitiveness and net exports (assuming the Marshall–Lerner condition holds). Under **PPP**, the higher-inflation currency is expected to depreciate.'
          },
          keyPoints: [
            { vi: 'Quy tắc nhớ nhanh: đồng tiền ở **tử số** có lãi suất nằm ở **tử số** của công thức IRP!', en: 'Memory anchor: the **numerator (price)** currency’s interest rate sits in the **numerator** of the IRP formula!' },
            { vi: 'Lãi suất nội địa ($r_d$) > nước ngoài ($r_f$) $\\Rightarrow F_{d/f} > S_{d/f}$ (ngoại tệ giao dịch ở mức **forward premium**, nội tệ **forward discount**).', en: 'If $r_d > r_f$, then $F_{d/f} > S_{d/f}$: foreign (base) currency trades at a **forward premium**.' },
            { vi: 'Tỷ giá chéo triệt tiêu đơn vị y hệt phân số: $(JPY/USD) \\times (USD/EUR) = JPY/EUR$.', en: 'Cross rates cancel like fractions: $(JPY/USD) \\times (USD/EUR) = JPY/EUR$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Chỉ số Tập trung Ngành HHI', en: 'Herfindahl–Hirschman Index (HHI)' },
          tex: 'HHI = \\sum_{i=1}^{N} s_i^2',
          say: { vi: 'HHI bằng tổng bình phương thị phần phần trăm của từng doanh nghiệp trong ngành.', en: 'HHI equals the sum of squared percentage market shares of all firms in the industry.' },
          variables: {
            vi: '$s_i$: thị phần của công ty $i$ (tính theo điểm phần trăm, ví dụ $40\\%$ nhập là $40$).',
            en: '$s_i$: market share of firm $i$ entered in percentage points (e.g., $40$ for $40\\%$).'
          }
        },
        {
          name: { vi: 'Ngang giá Lãi suất Có Phòng ngừa (Covered IRP)', en: 'Covered Interest Rate Parity (IRP)' },
          tex: 'F_{d/f} = S_{d/f} \\times \\frac{1 + r_d \\cdot T}{1 + r_f \\cdot T}',
          say: { vi: 'Tỷ giá kỳ hạn bằng tỷ giá giao ngay nhân một cộng lãi suất nội địa nhân T, chia cho một cộng lãi suất nước ngoài nhân T.', en: 'Forward rate equals spot rate times one plus domestic rate times T, divided by one plus foreign rate times T.' },
          variables: {
            vi: '$S_{d/f}, F_{d/f}$: tỷ giá giao ngay/kỳ hạn theo dạng price/base; $r_d$: lãi suất đồng định giá (price); $r_f$: lãi suất đồng cơ sở (base); $T$: tỷ lệ năm ($\\text{days}/360$).',
            en: '$S_{d/f}, F_{d/f}$: spot and forward price/base quotes; $r_d$: price-currency rate; $r_f$: base-currency rate; $T$: year fraction ($\\text{days}/360$).'
          }
        },
        {
          name: { vi: 'Tỷ giá Thực tế (Real Exchange Rate)', en: 'Real Exchange Rate' },
          tex: 'R_{d/f} = S_{d/f} \\times \\frac{P_f}{P_d}',
          say: { vi: 'Tỷ giá thực tế bằng tỷ giá danh nghĩa nhân tỷ số mức giá nước ngoài chia mức giá trong nước.', en: 'Real exchange rate equals the nominal spot rate times the foreign price level divided by the domestic price level.' },
          variables: {
            vi: '$P_f$: chỉ số giá nước ngoài (base); $P_d$: chỉ số giá nội địa (price).',
            en: '$P_f$: foreign (base) price index; $P_d$: domestic (price) price index.'
          }
        },
        {
          name: { vi: 'Số nhân Tiền Đơn giản', en: 'Simple Money Multiplier' },
          tex: 'MM = \\frac{1}{rr}',
          say: { vi: 'Số nhân tiền bằng một chia tỷ lệ dự trữ bắt buộc rr.', en: 'Money multiplier equals one divided by the reserve requirement ratio rr.' },
          variables: {
            vi: '$rr$: tỷ lệ dự trữ bắt buộc (reserve requirement ratio, dạng thập phân).',
            en: '$rr$: required reserve ratio in decimal form.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Chỉ số Tập trung HHI', en: 'Measuring Industry Concentration with HHI' },
          problem: {
            vi: 'Một ngành có 4 doanh nghiệp với thị phần lần lượt là $40\\%$, $30\\%$, $20\\%$ và $10\\%$. Tính HHI và đánh giá cấu trúc ngành.',
            en: 'An industry consists of 4 firms holding market shares of $40\\%$, $30\\%$, $20\\%$, and $10\\%$. Calculate HHI and classify concentration.'
          },
          steps: [
            { text: { vi: 'Bình phương từng thị phần: $40^2 + 30^2 + 20^2 + 10^2 = 1{,}600 + 900 + 400 + 100$.', en: 'Square each market share: $1{,}600 + 900 + 400 + 100$.' }, why: { vi: 'HHI bình phương thị phần để đặt trọng số nặng hơn lên các công ty đầu ngành.', en: 'Squaring amplifies dominance of larger market leaders.' } },
            { text: { vi: 'Cộng tổng: $HHI = 3{,}000$.', en: 'Sum: $HHI = 3{,}000$.' }, why: { vi: 'Mức $3{,}000 > 2{,}500$ cho thấy ngành tập trung cao (đặc trưng oligopoly).', en: 'Above $2{,}500$ signals high concentration typical of an oligopoly.' } }
          ],
          answer: { vi: '$HHI = 3{,}000$ (ngành tập trung cao / oligopoly)', en: '$HHI = 3{,}000$ (highly concentrated / oligopoly)' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính Tỷ giá Kỳ hạn 180 ngày theo Covered IRP', en: '180-Day Forward Rate via Covered IRP' },
          problem: {
            vi: 'Cho $S(USD/EUR) = 1.1000$, lãi suất tiền gửi $r_{USD} = 5.0\\%$/năm và $r_{EUR} = 3.0\\%$/năm (quy ước 360 ngày). Tính tỷ giá kỳ hạn 180 ngày và forward points.',
            en: 'Given $S(USD/EUR) = 1.1000$, $r_{USD} = 5.0\\%$, and $r_{EUR} = 3.0\\%$ (360-day count), compute the 180-day forward rate and forward points.'
          },
          steps: [
            { text: { vi: 'Hệ số kỳ hạn: $T = 180 / 360 = 0.5$. Lãi suất nửa năm: $r_d \\cdot T = 2.5\\%$, $r_f \\cdot T = 1.5\\%$.', en: 'Year fraction $T = 0.5$. Periodic rates: $r_d \\cdot T = 2.5\\%$, $r_f \\cdot T = 1.5\\%$.' }, why: { vi: 'Thị trường tiền tệ dùng lãi suất đơn theo tỷ lệ số ngày.', en: 'Money-market quotes use simple interest scaled by day count.' } },
            { text: { vi: '$F(USD/EUR) = 1.1000 \\times \\frac{1.025}{1.015} = 1.110837 \\approx 1.1108$.', en: '$F(USD/EUR) = 1.1000 \\times \\frac{1.025}{1.015} = 1.110837 \\approx 1.1108$.' }, why: { vi: 'USD là đồng tử số nên lãi suất USD nằm trên tử số.', en: 'USD is the price (numerator) currency, so its rate goes in the numerator.' } },
            { text: { vi: 'Forward points: $(1.110837 - 1.1000) \\times 10{,}000 = +108.4$ points.', en: 'Forward points: $(1.110837 - 1.1000) \\times 10{,}000 = +108.4$ points.' }, why: { vi: 'EUR (đồng cơ sở) có lãi suất thấp hơn nên giao dịch ở mức **forward premium**.', en: 'EUR (base) carries the lower rate and therefore trades at a **forward premium**.' } }
          ],
          answer: { vi: '$F = 1.1108$ ($+108.4$ forward points)', en: '$F = 1.1108$ ($+108.4$ forward points)' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Tỷ giá Chéo & Biến động Tỷ giá Thực tế', en: 'Cross Rate & Real FX Change' },
          problem: {
            vi: '(a) Cho $USD/EUR = 1.0800$ và $JPY/USD = 150.00$, tính $JPY/EUR$. (b) Nếu tỷ giá danh nghĩa $USD/EUR$ tăng từ $1.10$ lên $1.155$ ($+5\\%$), lạm phát Eurozone là $+4\\%$ và Mỹ là $+2\\%$, tính phần trăm thay đổi của tỷ giá thực tế $R(USD/EUR)$.',
            en: '(a) Given $USD/EUR = 1.0800$ and $JPY/USD = 150.00$, find $JPY/EUR$. (b) If nominal $USD/EUR$ rises from $1.10$ to $1.155$ ($+5\\%$), Eurozone inflation is $+4\\%$, and US inflation is $+2\\%$, compute the percentage change in real $USD/EUR$.'
          },
          steps: [
            { text: { vi: '(a) $JPY/EUR = (JPY/USD) \\times (USD/EUR) = 150.00 \\times 1.0800 = 162.00$.', en: '(a) $JPY/EUR = (JPY/USD) \\times (USD/EUR) = 150.00 \\times 1.0800 = 162.00$.' }, why: { vi: 'Đơn vị USD ở mẫu số và tử số tự động triệt tiêu.', en: 'USD units cancel cleanly across the multiplication.' } },
            { text: { vi: '(b) $\\frac{R_1}{R_0} - 1 = \\frac{1.155}{1.10} \\times \\frac{1.04}{1.02} - 1 = 1.05 \\times 1.019608 - 1 = +7.06\\%$.', en: '(b) $\\frac{R_1}{R_0} - 1 = \\frac{1.155}{1.10} \\times \\frac{1.04}{1.02} - 1 = 1.05 \\times 1.019608 - 1 = +7.06\\%$.' }, why: { vi: 'Hàng hóa châu Âu vừa tăng giá nội địa cao hơn Mỹ, vừa quy đổi sang USD đắt hơn nên USD mất giá thực $7.06\\%$ so với EUR.', en: 'European goods both inflated faster and got pricier in USD, driving a $+7.06\\%$ real USD depreciation vs. EUR.' } }
          ],
          answer: { vi: '$JPY/EUR = 162.00$; $\\%\\Delta R(USD/EUR) = +7.06\\%$', en: '$JPY/EUR = 162.00$; $\\%\\Delta R(USD/EUR) = +7.06\\%$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Đảo Ngược Tử Số / Mẫu Số trong Tỷ giá FX', en: 'Numerator/Denominator Swap in FX' },
          body: { vi: 'Quy ước CFA luôn đọc **$P/B$ = số đồng $P$ mua được 1 đồng $B$** (trái ngược hoàn toàn cách viết quen thuộc ngoài đời "EURUSD"!). Hãy luôn kiểm tra đâu là đồng cơ sở (base currency) trước khi nhân hoặc chia.', en: 'CFA notation writes **$P/B$ = units of price currency per 1 base currency**—always check which currency sits in the denominator before multiplying or dividing!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Bẫy Thanh khoản (Liquidity Trap)', en: 'Monetary Policy at the Zero Lower Bound' },
          body: { vi: 'Khi lãi suất sát $0\\%$, tăng cung tiền không còn kéo lãi suất xuống được nữa — chính sách tiền tệ truyền thống mất tác dụng và **chính sách tài khóa (fiscal stimulus)** trở thành công cụ chính.', en: 'Near zero interest rates, pushing more cash into banks fails to stimulate borrowing; traditional monetary policy stalls and **fiscal policy** carries the load.' }
        },
        {
          type: 'trick',
          title: { vi: 'Xấp xỉ Nhanh PPP', en: 'Fast PPP Mental Check' },
          body: { vi: '$\\%\\Delta S_{d/f} \\approx \\pi_d - \\pi_f$. Nước có lạm phát cao hơn $2\\%$ sẽ mất giá đồng tiền xấp xỉ $2\\%$ (chính xác: $(1+0.02)/(1+0.04)-1 = -1.92\\%$).', en: '$\\%\\Delta S_{d/f} \\approx \\pi_d - \\pi_f$. A currency running $2\\%$ lower inflation is expected to appreciate roughly $2\\%$ (exact: $1.02/1.04 - 1 = -1.92\\%$).' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-ec-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Cho $GBP/USD = 0.8000$ và $USD/EUR = 1.0800$. Tính tỷ giá chéo $GBP/EUR$ (làm tròn 4 chữ số thập phân).',
            en: 'Given $GBP/USD = 0.8000$ and $USD/EUR = 1.0800$, compute the cross rate $GBP/EUR$ (round to 4 decimal places).'
          },
          answer: 0.8640,
          tolerance: 0.001,
          unit: 'GBP/EUR',
          why: { vi: '$(GBP/USD) \\times (USD/EUR) = 0.8000 \\times 1.0800 = 0.8640$. Đơn vị USD tự triệt tiêu.', en: '$(GBP/USD) \\times (USD/EUR) = 0.8000 \\times 1.0800 = 0.8640$ as USD cancels out.' },
          hint: { vi: 'Nhân trực tiếp hai tỷ giá để triệt tiêu USD.', en: 'Multiply the two quotes directly so USD cancels.' }
        },
        {
          id: 'l1-ec-q2',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Nếu tỷ giá giao ngay là $S(USD/EUR) = 1.10$ và lãi suất $r_{USD} > r_{EUR}$, thì đồng EUR trên thị trường kỳ hạn 1 năm sẽ giao dịch ở trạng thái nào?',
            en: 'If $S(USD/EUR) = 1.10$ and $r_{USD} > r_{EUR}$, how does the EUR trade in the 1-year forward market?'
          },
          options: [
            { id: 'a', text: { vi: 'Forward premium ($F_{USD/EUR} > S_{USD/EUR}$).', en: 'At a forward premium ($F_{USD/EUR} > S_{USD/EUR}$).' }, wrong: null },
            { id: 'b', text: { vi: 'Forward discount ($F_{USD/EUR} < S_{USD/EUR}$).', en: 'At a forward discount ($F_{USD/EUR} < S_{USD/EUR}$).' }, wrong: { vi: 'Đồng có lãi suất cao hơn (USD) mới giao dịch ở forward discount; EUR lãi suất thấp hơn phải giao dịch ở forward premium để bù đắp.', en: 'The higher-rate currency (USD) trades at a forward discount; the lower-rate currency (EUR) must trade at a forward premium.' } },
            { id: 'c', text: { vi: 'Bằng đúng tỷ giá giao ngay vì không có lạm phát.', en: 'Equal to spot because inflation is not given.' }, wrong: { vi: 'Covered IRP phụ thuộc trực tiếp vào lãi suất danh nghĩa hai đồng tiền, không cần biết lạm phát.', en: 'Covered IRP links spot and forward solely via nominal interest rates, without requiring inflation data.' } }
          ],
          answer: 'a',
          why: { vi: 'Theo Covered IRP, $(1 + r_{USD}) / (1 + r_{EUR}) > 1$ nên $F_{USD/EUR} > S_{USD/EUR}$ — EUR lên giá trên thị trường kỳ hạn để triệt tiêu lợi thế lãi suất của USD.', en: 'Because $(1 + r_{USD})/(1 + r_{EUR}) > 1$, $F_{USD/EUR} > S_{USD/EUR}$, placing the EUR at a forward premium.' },
          hint: { vi: 'Đồng tiền lãi suất thấp luôn có giá kỳ hạn cao hơn.', en: 'Lower-yielding currencies always trade at a forward premium.' }
        },
        {
          id: 'l1-ec-q3',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Đường lợi suất trái phiếu dốc lên (yield curve slope) và số giấy phép xây dựng mới là các chỉ báo **đồng pha (coincident indicators)** của chu kỳ kinh tế.',
            en: 'True or False: The yield curve slope and new building permits are classified as **coincident indicators** of the business cycle.'
          },
          answer: false,
          why: { vi: 'Sai. Cả hai đều là chỉ báo **dẫn dắt (leading indicators)** vì chúng thường đổi chiều trước khi nền kinh tế thực sự bước vào giai đoạn mở rộng hoặc suy thoái.', en: 'False. Both are **leading indicators** that turn ahead of broader economic expansions and contractions.' },
          hint: { vi: 'Chúng phản ứng trước hay sau GDP thực tế?', en: 'Do these move ahead of or alongside real GDP?' }
        },
        {
          id: 'l1-ec-q4',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Nếu ngân hàng trung ương quy định tỷ lệ dự trữ bắt buộc là $10\\%$ ($0.10$), số nhân tiền đơn giản (simple money multiplier) là bao nhiêu?',
            en: 'If the central bank sets a reserve requirement ratio of $10\\%$ ($0.10$), what is the simple money multiplier?'
          },
          answer: 10,
          tolerance: 0.1,
          unit: 'x',
          why: { vi: '$MM = 1 / rr = 1 / 0.10 = 10.0$.', en: '$MM = 1 / rr = 1 / 0.10 = 10.0$.' },
          hint: { vi: 'Lấy nghịch đảo của tỷ lệ dự trữ bắt buộc.', en: 'Take the reciprocal of the reserve requirement.' }
        },
        {
          id: 'l1-ec-q5',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: {
            vi: 'Theo lý thuyết Purchasing Power Parity (PPP), nếu lạm phát kỳ vọng của Mỹ là $2\\%$ và Eurozone là $4\\%$, tỷ giá $USD/EUR$ dự kiến thay đổi xấp xỉ thế nào?',
            en: 'Under Purchasing Power Parity (PPP), if expected US inflation is $2\\%$ and Eurozone inflation is $4\\%$, how should $USD/EUR$ change approximately?'
          },
          options: [
            { id: 'a', text: { vi: 'Giảm khoảng $1.92\\%$ (EUR mất giá khoảng $2\\%$).', en: 'Fall by roughly $1.92\\%$ (EUR depreciates ~2%).' }, wrong: null },
            { id: 'b', text: { vi: 'Tăng khoảng $2.00\\%$ (EUR tăng giá khoảng $2\\%$).', en: 'Rise by roughly $2.00\\%$ (EUR appreciates ~2%).' }, wrong: { vi: 'Eurozone có lạm phát cao hơn nên sức mua của EUR giảm nhanh hơn, khiến EUR phải mất giá so với USD.', en: 'Higher Eurozone inflation erodes EUR purchasing power faster, so EUR must depreciate against USD.' } },
            { id: 'c', text: { vi: 'Không thay đổi vì chênh lệch lạm phát không ảnh hưởng đến FX dài hạn.', en: 'Unchanged because inflation differentials do not affect FX.' }, wrong: { vi: 'Lạm phát tương đối là nhân tố cốt lõi quyết định xu hướng tỷ giá dài hạn theo PPP.', en: 'Relative inflation drives long-run nominal exchange rates under PPP.' } }
          ],
          answer: 'a',
          why: { vi: 'Chính xác: $(1 + 0.02) / (1 + 0.04) - 1 = -1.92\\%$. Xấp xỉ nhanh: $2\\% - 4\\% = -2\\%$.', en: 'Exact formula: $(1.02 / 1.04) - 1 = -1.92\\%$, close to the $2\\% - 4\\% = -2\\%$ approximation.' },
          hint: { vi: 'Đồng tiền ở quốc gia lạm phát cao hơn sẽ mất giá.', en: 'The higher-inflation currency always weakens under PPP.' }
        }
      ],
      flashcards: [
        { id: 'l1-ec-f1', front: { vi: 'Điều kiện tối đa hóa lợi nhuận & điểm đóng cửa ngắn hạn', en: 'Profit Max & Short-Run Shutdown Point' }, back: { vi: 'Tối đa hóa khi $MR = MC$. Đóng cửa ngắn hạn khi $P < AVC$.', en: 'Max profit at $MR = MC$. Shut down in short run when $P < AVC$.' }, tag: 'EC' },
        { id: 'l1-ec-f2', front: { vi: 'HHI ngưỡng tập trung cao', en: 'High-Concentration HHI Threshold' }, back: { vi: '$HHI = \\sum s_i^2$. Tối đa $10{,}000$; $> 2{,}500$ = tập trung cao.', en: '$HHI = \\sum s_i^2$. Max $10{,}000$; $> 2{,}500$ = highly concentrated.' }, tag: 'EC' },
        { id: 'l1-ec-f3', front: { vi: 'Tác động Policy Mix: Tài khóa mở rộng + Tiền tệ thắt chặt', en: 'Expansionary Fiscal + Tight Monetary Mix' }, back: { vi: 'Lãi suất thực tăng, crowding out đầu tư tư nhân, nội tệ có xu hướng **tăng giá**.', en: 'Higher real rates, private investment crowding out, domestic currency **appreciates**.' }, tag: 'EC' },
        { id: 'l1-ec-f4', front: { vi: 'Quy tắc Forward Premium theo Covered IRP', en: 'Covered IRP Forward Premium Rule' }, back: { vi: 'Đồng tiền có lãi suất **thấp hơn** giao dịch ở mức **forward premium**.', en: 'The **lower-interest-rate** currency trades at a **forward premium**.' }, tag: 'EC' },
        { id: 'l1-ec-f5', front: { vi: 'Xấp xỉ PPP cho tỷ giá $S_{d/f}$', en: 'PPP Approximation for $S_{d/f}$' }, back: { vi: '$\\%\\Delta S_{d/f} \\approx \\pi_d - \\pi_f$', en: '$\\%\\Delta S_{d/f} \\approx \\pi_d - \\pi_f$' }, tag: 'EC' }
      ]
    },

    // =========================================================================
    // 4. FINANCIAL STATEMENT ANALYSIS (FSA) — 11–14%
    // =========================================================================
    {
      id: 'l1-fsa',
      level: 'L1',
      code: 'FSA',
      order: 4,
      weight: '11–14%',
      studyMinutes: 115,
      prerequisites: ['l1-quant'],
      labId: 'equity',
      title: { vi: 'Phân tích Báo cáo Tài chính', en: 'Financial Statement Analysis' },
      summary: {
        vi: 'Liên kết IS/BS/CF, phân tách DuPont ROE, FIFO vs. LIFO, EPS cơ bản/pha loãng, tỷ số tài chính, thuế hoãn lại và thuê tài sản.',
        en: 'Linking IS/BS/CF, DuPont ROE decomposition, FIFO vs. LIFO, basic/diluted EPS, ratios, deferred taxes, and leases.'
      },
      los: [
        { vi: 'Phân tích ROE qua mô hình DuPont 3 bước (và hiểu bản chất 5 bước) để tách động lực sinh lời, hiệu quả và đòn bẩy.', en: 'Decompose ROE via the 3-step (and 5-step) DuPont identity to separate profitability, efficiency, and leverage.' },
        { vi: 'So sánh tác động của FIFO và LIFO lên COGS, hàng tồn kho, thuế và dòng tiền khi giá đầu vào tăng.', en: 'Compare FIFO vs. LIFO effects on COGS, ending inventory, taxes, and cash flow under rising prices.' },
        { vi: 'Tính toán dòng tiền hoạt động (CFO) theo phương pháp gián tiếp và EPS pha loãng (Treasury Stock & If-Converted).', en: 'Compute indirect-method CFO and diluted EPS (treasury stock & if-converted methods).' },
        { vi: 'Giải thích cơ chế hình thành tài sản/nợ thuế hoãn lại (DTA/DTL) và ghi nhận thuê tài sản trên bảng cân đối kế toán.', en: 'Explain deferred tax assets/liabilities (DTA/DTL) and balance-sheet lease recognition.' }
      ],
      sections: [
        {
          id: 'l1-fsa-s1',
          title: { vi: 'IS/BS/CF, DuPont & EPS Pha loãng', en: 'IS/BS/CF Links, DuPont & Diluted EPS' },
          intuition: {
            vi: 'Ba báo cáo tài chính giống như ba góc quay của cùng một doanh nghiệp: **IS** là đoạn phim lợi nhuận, **BS** là bức ảnh tài sản/nợ tại một khoảnh khắc, và **CF** là sao kê tiền mặt thật trong két — lợi nhuận giấy có thể đẹp nhưng hết tiền mặt vẫn phá sản.',
            en: 'The three statements are three cameras on one business: the **IS** is a profit video, the **BS** is a balance-sheet snapshot, and the **CF** is the real cash register—paper profits never prevent a cash crunch.'
          },
          eli5: {
            vi: 'DuPont giống như trả lời 3 câu hỏi vì sao quán trà sữa giàu: (1) mỗi ly lãi bao nhiêu? (biên lợi nhuận), (2) bán được nhiều vòng nhanh không? (vòng quay tài sản), (3) mượn tiền ngân hàng mở thêm chi nhánh nhiều không? (đòn bẩy).',
            en: 'DuPont asks three simple questions about why a coffee shop gets rich: (1) profit per cup (margin), (2) how fast cups move through the store (turnover), and (3) how much borrowed money fuels expansion (leverage).'
          },
          standard: {
            vi: 'Mô hình **DuPont 3 bước** tách $ROE$ thành Net Profit Margin $\\times$ Asset Turnover $\\times$ Financial Leverage (Equity Multiplier). Khi kết hợp chỉ tiêu IS (lưu lượng) với BS (thời điểm), luôn lấy giá trị **bình quân** của BS (Average Assets, Average Equity). Với **CFO gián tiếp**: bắt đầu từ Net Income, **cộng lại** chi phí không bằng tiền (khấu hao, suy giảm), **trừ** lãi bán tài sản, **trừ** mức tăng tài sản hoạt động (AR, Inventory), và **cộng** mức tăng nợ phải trả hoạt động (AP).',
            en: 'The **3-step DuPont** identity splits $ROE$ into Net Profit Margin $\\times$ Asset Turnover $\\times$ Financial Leverage. Whenever mixing a flow (IS) with a stock (BS), use **average** balance-sheet balances. Under the **indirect CFO method**, start with Net Income, add back non-cash charges (depreciation), subtract gains on asset sales, subtract increases in operating assets (AR, Inventory), and add increases in operating liabilities (AP).'
          },
          expert: {
            vi: 'Trong **Diluted EPS**, mỗi công cụ có khả năng pha loãng chỉ được tính nếu **làm giảm EPS** (dilutive): (a) **Quyền chọn/warrant** dùng *Treasury Stock Method* — pha loãng khi $P_{\\text{avg}} > X_{\\text{strike}}$; (b) **Trái phiếu chuyển đổi** dùng *If-Converted Method* — cộng lại chi phí lãi sau thuế $I(1-T)$ vào tử số và cộng số cổ phiếu chuyển đổi vào mẫu số; so sánh tác động $\\frac{I(1-T)}{\\Delta \\text{Shares}}$ với Basic EPS để quyết định dilutive hay antidilutive. Lưu ý **IFRS** linh hoạt phân loại lãi vay/cổ tức chi trả vào CFO hoặc CFF, còn **US GAAP** bắt buộc lãi vay chi trả nằm trong **CFO**.',
            en: 'For **Diluted EPS**, include potential common shares only if they lower EPS (dilutive): (a) **Options/warrants** use the *Treasury Stock Method* (dilutive when $P_{\\text{avg}} > X$); (b) **Convertible debt** uses the *If-Converted Method*—add back after-tax interest $I(1-T)$ to the numerator and incremental shares to the denominator. Remember the **IFRS vs. US GAAP** cash-flow split: US GAAP classifies interest paid strictly as **CFO**, whereas IFRS permits **CFO or CFF**.'
          },
          keyPoints: [
            { vi: 'Tài sản tăng $\\Rightarrow$ tiền giảm ($-$); Nợ phải trả tăng $\\Rightarrow$ tiền tăng ($+$).', en: 'Operating asset increases consume cash ($-$); operating liability increases supply cash ($+$).' },
            { vi: 'Antidilutive securities (làm EPS tăng) LUÔN bị loại khỏi tính toán Diluted EPS.', en: 'Antidilutive securities are ALWAYS excluded from Diluted EPS.' },
            { vi: 'Quick Ratio loại bỏ Inventory và Prepaid Expenses khỏi Current Assets để đo thanh khoản tức thời.', en: 'Quick Ratio strips Inventory and Prepaid Expenses from Current Assets to test immediate liquidity.' }
          ]
        },
        {
          id: 'l1-fsa-s2',
          title: { vi: 'Hàng tồn kho (FIFO vs. LIFO), Thuế hoãn lại & Thuê tài sản', en: 'Inventory (FIFO vs. LIFO), Deferred Taxes & Leases' },
          intuition: {
            vi: 'Khi giá hàng nhập liên tục tăng, cách chọn "rổ hàng xuất kho trước" sẽ bóp méo toàn bộ biên lợi nhuận, thuế phải nộp và tồn kho trên bảng cân đối kế toán — dù không hề thay đổi một viên gạch vật lý nào trong kho!',
            en: 'When input prices rise, accounting rules for which unit leaves the warehouse first alter profit, taxes, and balance-sheet inventory—without moving a single physical box differently!'
          },
          eli5: {
            vi: 'Bạn mua lô 1 giá rẻ ($10) và lô 2 giá đắt ($15). **FIFO** bán lô rẻ trước nên lãi sổ sách nhìn to hơn nhưng phải nộp thuế nhiều hơn. **LIFO** bán lô đắt trước nên lãi nhỏ hơn nhưng giữ lại được nhiều tiền mặt hơn.',
            en: 'Buy batch 1 cheap ($10) and batch 2 pricey ($15). **FIFO** sells the cheap batch first—bigger paper profit, bigger tax bill. **LIFO** sells the pricey batch first—smaller paper profit, more cash saved from taxes.'
          },
          standard: {
            vi: 'Nhớ quy tắc **LIFO Reserve**: $\\text{Inv}_{FIFO} = \\text{Inv}_{LIFO} + \\text{LIFO Reserve}$. **Chú ý: IFRS CẤM LIFO**, chỉ US GAAP cho phép. Khi giá tăng và lượng tồn kho ổn định, so sánh với LIFO: **FIFO** cho COGS thấp hơn, Gross Profit & Net Income cao hơn, Ending Inventory cao hơn, thuế cao hơn và **CFO thấp hơn** (do nộp thuế tiền mặt nhiều hơn). Trong thuế thu nhập doanh nghiệp, nếu khấu hao thuế (tax base) nhanh hơn khấu hao kế toán (carrying value) tạo chênh lệch tạm thời chịu thuế → phát sinh **Deferred Tax Liability (DTL)**.',
            en: 'Key conversion identity: $\\text{Inv}_{FIFO} = \\text{Inv}_{LIFO} + \\text{LIFO Reserve}$. **IFRS prohibits LIFO**; only US GAAP allows it. Under rising prices and stable inventory quantities, **FIFO** yields lower COGS, higher Gross Profit/NI, higher ending inventory, higher taxes, and **lower CFO**. When tax depreciation outpaces accounting depreciation, the carrying amount exceeds the tax base, creating a **Deferred Tax Liability (DTL)**.'
          },
          expert: {
            vi: 'Theo chuẩn **IFRS 16** và **ASC 842** hiện hành, hầu hết hợp đồng thuê dài hạn (>12 tháng) phải vốn hóa lên bảng cân đối kế toán dưới dạng **Right-of-Use (ROU) Asset** và **Lease Liability** (bằng PV các khoản thanh toán thuê). Với **Finance Lease** (IFRS & US GAAP), chi phí đầu kỳ cao hơn (*front-loaded*: khấu hao đường thẳng + lãi vay giảm dần) và tiền gốc trả nợ nằm ở **CFF**, giúp **CFO cao hơn** so với Operating Lease dưới US GAAP.',
            en: 'Under **IFRS 16** and **ASC 842**, lessees capitalize most long-term leases onto the balance sheet as a **Right-of-Use (ROU) Asset** and **Lease Liability** (PV of lease payments). Under **Finance Leases**, total expense is front-loaded (straight-line amortization + declining interest) and principal repayments sit in **CFF**, making **CFO higher** than under US GAAP operating leases.'
          },
          keyPoints: [
            { vi: 'FIFO = LIFO + LIFO Reserve (chỉ US GAAP cho dùng LIFO; IFRS cấm hoàn toàn).', en: '$\\text{Inv}_{FIFO} = \\text{Inv}_{LIFO} + \\text{LIFO Reserve}$ (LIFO banned under IFRS).' },
            { vi: 'Mẹo nhớ LIFO khi giá tăng: **L**IFO → **L**owest Income, **L**owest Inventory, **L**owest Taxes (tiền mặt CFO cao hơn).', en: 'Rising-price mnemonic: **L**IFO gives **L**ower income, **L**ower inventory, **L**ower taxes (higher CFO).' },
            { vi: 'Thuế hoãn lại: $DTL$ phát sinh khi Carrying Value Tài sản $>$ Tax Base (tạm nộp thuế ít hơn bây giờ, trả thêm sau).', en: '$DTL$ arises when Asset Carrying Value $>$ Tax Base (pay less tax today, more later).' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Mô hình DuPont 3 Bước (ROE)', en: '3-Step DuPont Identity (ROE)' },
          tex: 'ROE = \\frac{NI}{Rev} \\times \\frac{Rev}{Avg\\ Assets} \\times \\frac{Avg\\ Assets}{Avg\\ Equity}',
          say: { vi: 'ROE bằng biên lợi nhuận ròng nhân vòng quay tổng tài sản nhân đòn bẩy tài chính.', en: 'ROE equals net profit margin times asset turnover times financial leverage.' },
          variables: {
            vi: '$NI/Rev$: biên lợi nhuận ròng; $Rev/Avg\\ Assets$: hiệu quả sử dụng tài sản; $Avg\\ Assets/Avg\\ Equity$: hệ số nhân vốn chủ.',
            en: '$NI/Rev$: net profit margin; $Rev/Avg\\ Assets$: asset turnover; $Avg\\ Assets/Avg\\ Equity$: equity multiplier.'
          }
        },
        {
          name: { vi: 'Chuyển đổi Hàng tồn kho & Giá vốn (LIFO Reserve)', en: 'FIFO Conversion via LIFO Reserve' },
          tex: 'Inv_{FIFO} = Inv_{LIFO} + LR, \\quad COGS_{FIFO} = COGS_{LIFO} - \\Delta LR',
          say: { vi: 'Hàng tồn kho FIFO bằng LIFO cộng dự trữ LIFO; giá vốn FIFO bằng giá vốn LIFO trừ mức thay đổi dự trữ LIFO.', en: 'FIFO inventory equals LIFO inventory plus the LIFO reserve; FIFO COGS equals LIFO COGS minus the change in the LIFO reserve.' },
          variables: {
            vi: '$LR$: dự trữ LIFO (LIFO Reserve); $\\Delta LR = LR_{\\text{end}} - LR_{\\text{beg}}$.',
            en: '$LR$: LIFO Reserve; $\\Delta LR = LR_{\\text{end}} - LR_{\\text{beg}}$.'
          }
        },
        {
          name: { vi: 'EPS Pha loãng (Diluted EPS — Tổng quát)', en: 'Diluted EPS Formula' },
          tex: 'DEPS = \\frac{NI - Div_{pref} + I_{conv}(1 - T)}{WACS + \\Delta S_{opt} + \\Delta S_{conv}}',
          say: { vi: 'EPS pha loãng bằng lợi nhuận ròng trừ cổ tức ưu đãi cộng lãi trái phiếu chuyển đổi sau thuế, chia tổng số cổ phiếu bình quân gia quyền cộng cổ phiếu tăng thêm từ quyền chọn và chuyển đổi.', en: 'Diluted EPS equals net income minus preferred dividends plus after-tax convertible interest, divided by weighted average shares plus incremental option and convertible shares.' },
          variables: {
            vi: '$I_{conv}(1-T)$: lãi trái phiếu chuyển đổi sau thuế; $WACS$: cổ phiếu phổ thông bình quân gia quyền; $\\Delta S_{opt}$: cổ phiếu tăng thêm theo Treasury Stock.',
            en: '$I_{conv}(1-T)$: after-tax convertible debt interest; $WACS$: weighted-average common shares; $\\Delta S_{opt}$: treasury-stock option shares.'
          }
        },
        {
          name: { vi: 'Số ngày Tồn kho (DIO)', en: 'Days of Inventory on Hand (DIO)' },
          tex: 'DIO = \\frac{365}{COGS / Avg\\ Inventory}',
          say: { vi: 'DIO bằng 365 chia cho vòng quay hàng tồn kho.', en: 'DIO equals 365 divided by inventory turnover.' },
          variables: {
            vi: '$COGS$: giá vốn hàng bán trong kỳ; $Avg\\ Inventory$: tồn kho bình quân.',
            en: '$COGS$: cost of goods sold; $Avg\\ Inventory$: average inventory balance.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Phân tách ROE theo DuPont 3 Bước', en: '3-Step DuPont ROE Decomposition' },
          problem: {
            vi: 'Công ty có $NI = \\$180\\text{M}$, $Revenue = \\$2{,}400\\text{M}$, $Avg\\ Assets = \\$2{,}000\\text{M}$, $Avg\\ Equity = \\$1{,}000\\text{M}$. Tính 3 thành phần DuPont và ROE.',
            en: 'A firm reports $NI = \\$180\\text{M}$, $Revenue = \\$2{,}400\\text{M}$, $Avg\\ Assets = \\$2{,}000\\text{M}$, and $Avg\\ Equity = \\$1{,}000\\text{M}$. Compute the 3 DuPont drivers and ROE.'
          },
          steps: [
            { text: { vi: 'Biên lợi nhuận ròng: $180 / 2{,}400 = 7.50\\%$.', en: 'Net Profit Margin: $180 / 2{,}400 = 7.50\\%$.' }, why: { vi: 'Đo lường khả năng giữ lợi nhuận trên mỗi đồng doanh thu.', en: 'Profit retained per dollar of revenue.' } },
            { text: { vi: 'Vòng quay tài sản: $2{,}400 / 2{,}000 = 1.20\\times$.', en: 'Asset Turnover: $2{,}400 / 2{,}000 = 1.20\\times$.' }, why: { vi: 'Mỗi đồng tài sản tạo ra 1.20 đồng doanh thu.', en: 'Revenue generated per dollar of assets.' } },
            { text: { vi: 'Đòn bẩy tài chính: $2{,}000 / 1{,}000 = 2.00\\times$. Suy ra $ROE = 7.50\\% \\times 1.20 \\times 2.00 = 18.00\\%$.', en: 'Financial Leverage: $2{,}000 / 1{,}000 = 2.00\\times$. Thus $ROE = 7.50\\% \\times 1.20 \\times 2.00 = 18.00\\%$.' }, why: { vi: 'Kiểm tra chéo: $180 / 1{,}000 = 18.00\\%$ — khớp tuyệt đối.', en: 'Cross-check: $180 / 1{,}000 = 18.00\\%$.' } }
          ],
          answer: { vi: 'NPM $= 7.50\\%$, ATO $= 1.20\\times$, EM $= 2.00\\times$, $ROE = 18.00\\%$', en: 'NPM $= 7.50\\%$, ATO $= 1.20\\times$, EM $= 2.00\\times$, $ROE = 18.00\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'So sánh FIFO vs. LIFO Khi Giá Tăng', en: 'FIFO vs. LIFO Inventory & COGS Comparison' },
          problem: {
            vi: 'Đầu kỳ: $100$ sp @ $\\$10$. Mua lần 1: $150$ sp @ $\\$12$. Mua lần 2: $50$ sp @ $\\$15$. Bán được $220$ sp. Tính COGS, tồn kho cuối kỳ theo FIFO, LIFO và LIFO Reserve.',
            en: 'Beginning: $100$ units @ $\\$10$. Purchase 1: $150$ @ $\\$12$. Purchase 2: $50$ @ $\\$15$. Sold: $220$ units. Compute FIFO COGS, LIFO COGS, ending inventories, and the LIFO Reserve.'
          },
          steps: [
            { text: { vi: 'Tổng hàng sẵn sàng bán: $300$ sp, tổng giá trị $= 1{,}000 + 1{,}800 + 750 = \\$3{,}550$. Còn lại $80$ sp cuối kỳ.', en: 'Goods available: $300$ units, cost $= 1{,}000 + 1{,}800 + 750 = \\$3{,}550$. Ending count: $80$ units.' }, why: { vi: 'COGS + Ending Inventory luôn bằng $\\$3{,}550$.', en: 'Conservation law: COGS + Ending Inventory $= \\$3{,}550$.' } },
            { text: { vi: 'FIFO (bán cũ trước): $COGS_{FIFO} = 100(10) + 120(12) = \\$2{,}440$; Tồn kho cuối $= 3{,}550 - 2{,}440 = \\$1{,}110$.', en: 'FIFO: $COGS_{FIFO} = 100(10) + 120(12) = \\$2{,}440$; Ending $= 3{,}550 - 2{,}440 = \\$1{,}110$.' }, why: { vi: 'Lô giá thấp đi vào COGS trước, lô giá mới nằm lại trên BS.', en: 'Older cheaper layers hit COGS; newer layers stay on the balance sheet.' } },
            { text: { vi: 'LIFO (bán mới trước): $COGS_{LIFO} = 50(15) + 150(12) + 20(10) = \\$2{,}750$; Tồn kho cuối $= 3{,}550 - 2{,}750 = \\$800$. $LR = 1{,}110 - 800 = \\$310$.', en: 'LIFO: $COGS_{LIFO} = 50(15) + 150(12) + 20(10) = \\$2{,}750$; Ending $= \\$800$. $LR = 1{,}110 - 800 = \\$310$.' }, why: { vi: 'Bình quân gia quyền tham khảo: đơn giá $\\$11.8333$, COGS $= \\$2{,}603.33$.', en: 'For reference, weighted-average unit cost is $\\$11.8333$, COGS $= \\$2{,}603.33$.' } }
          ],
          answer: { vi: 'FIFO: COGS $\\$2{,}440$, End $\\$1{,}110$ | LIFO: COGS $\\$2{,}750$, End $\\$800$ | $LR = \\$310$', en: 'FIFO: COGS $\\$2{,}440$, End $\\$1{,}110$ | LIFO: COGS $\\$2{,}750$, End $\\$800$ | $LR = \\$310$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Tính Basic EPS & Diluted EPS (Quyền chọn + Trái phiếu Chuyển đổi)', en: 'Basic & Diluted EPS with Options and Convertibles' },
          problem: {
            vi: '$NI = \\$500{,}000$, cổ tức ưu đãi $= \\$50{,}000$, $WACS = 200{,}000$ cp, thuế suất $25\\%$. Có: (1) $20{,}000$ quyền chọn giá thực hiện $\\$15$ (giá cp trung bình $\\$25$); (2) Trái phiếu chuyển đổi mệnh giá $\\$100{,}000$, coupon $6\\%$, chuyển thành $10{,}000$ cp. Tính Basic EPS và Diluted EPS.',
            en: '$NI = \\$500{,}000$, preferred dividends $= \\$50{,}000$, $WACS = 200{,}000$ shares, tax rate $25\\%$. Potential shares: (1) $20{,}000$ options with strike $\\$15$ (avg stock price $\\$25$); (2) $\\$100{,}000$ face of $6\\%$ convertible bonds converting into $10{,}000$ shares. Find Basic and Diluted EPS.'
          },
          steps: [
            { text: { vi: 'Basic EPS: $(500{,}000 - 50{,}000) / 200{,}000 = \\$2.25$.', en: 'Basic EPS: $(500{,}000 - 50{,}000) / 200{,}000 = \\$2.25$.' }, why: { vi: 'Cổ tức ưu đãi luôn trừ khỏi Net Income trước khi chia cổ phiếu thường.', en: 'Preferred dividends belong to preferred holders, not common shareholders.' } },
            { text: { vi: 'Quyền chọn (Treasury Stock): $20{,}000 - (20{,}000 \\times 15 / 25) = 8{,}000$ cp tăng thêm (có pha loãng vì $P > X$).', en: 'Options (Treasury Stock): $20{,}000 - (20{,}000 \\times 15 / 25) = 8{,}000$ incremental shares (dilutive since $P > X$).' }, why: { vi: 'Số tiền thu được ($\\$300k$) đủ mua lại $12{,}000$ cp theo giá thị trường $\\$25$.', en: 'Proceeds of $\\$300k$ repurchase $12{,}000$ shares at $\\$25$.' } },
            { text: { vi: 'Trái phiếu chuyển đổi (If-Converted): lãi sau thuế $= 100{,}000(0.06)(1-0.25) = \\$4{,}500$. Tác động/cp $= \\$4{,}500 / 10{,}000 = \\$0.45 < \\$2.25$ → **dilutive**!', en: 'Convertible bond: after-tax interest $= \\$4{,}500$; incremental effect $= \\$0.45/\\text{share} < \\$2.25$ → **dilutive**!' }, why: { vi: 'Vì $\\$0.45 < \\$2.25$, trái phiếu làm giảm EPS nên phải đưa vào.', en: 'Any instrument whose marginal ratio sits below Basic EPS is dilutive.' } },
            { text: { vi: 'Diluted EPS $= (450{,}000 + 4{,}500) / (200{,}000 + 8{,}000 + 10{,}000) = 454{,}500 / 218{,}000 = \\$2.08$.', en: 'Diluted EPS $= 454{,}500 / 218{,}000 = \\$2.08$.' }, why: { vi: 'Chính xác: $\\$2.0849$. Luôn kiểm tra Diluted EPS $\\le$ Basic EPS!', en: 'Exact: $\\$2.0849$. Always verify Diluted EPS $\\le$ Basic EPS.' } }
          ],
          answer: { vi: 'Basic EPS $= \\$2.25$; Diluted EPS $= \\$2.08$', en: 'Basic EPS $= \\$2.25$; Diluted EPS $= \\$2.08$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Lỗi Phổ biến: Lấy Số Cuối kỳ thay vì Bình quân', en: 'Stock-vs-Flow Mismatch Trap' },
          body: { vi: 'Khi tính ROA, ROE, Asset Turnover hay Inventory Turnover, tử số là dòng chảy cả năm (IS) nên mẫu số bắt buộc dùng **trung bình** đầu kỳ và cuối kỳ của bảng cân đối kế toán (trừ khi đề ghi rõ dùng ending balance).', en: 'Pairing full-year IS flows with ending BS balances mismatches timing; always average beginning and ending BS items for turnover and ROE/ROA unless told otherwise.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Khác biệt IFRS vs. US GAAP Về Dòng tiền', en: 'IFRS vs. US GAAP Cash Flow Classification' },
          body: { vi: 'US GAAP cứng nhắc: **Interest Paid**, **Interest Received**, **Dividends Received** đều là **CFO**; **Dividends Paid** là **CFF**. IFRS linh hoạt: cho phép xếp Interest/Dividends Paid vào CFO hoặc CFF, và Received vào CFO hoặc CFI.', en: 'US GAAP is strict: interest paid/received and dividends received = **CFO**; dividends paid = **CFF**. IFRS offers choice: paid items can be CFO or CFF; received items can be CFO or CFI.' }
        },
        {
          type: 'trick',
          title: { vi: 'Mẹo Kiểm tra Nhanh Cổ phiếu Antidilutive', en: 'Quick Antidilution Gate' },
          body: { vi: 'Luôn xếp hạng công cụ chuyển đổi theo tỷ lệ $I(1-T)/\\Delta S$ từ thấp đến cao và cộng dần: dừng ngay trước bất kỳ công cụ nào có tỷ lệ cao hơn EPS hiện hành!', en: 'Rank convertibles from lowest to highest $I(1-T)/\\Delta S$ and test sequentially; stop as soon as the marginal ratio exceeds the running EPS.' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-fsa-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Tính CFO gián tiếp biết: $NI = 250$, Khấu hao $= 40$, Lãi bán thiết bị $= 10$, Khoản phải thu tăng $= 15$, Hàng tồn kho giảm $= 8$, Khoản phải trả tăng $= 12$.',
            en: 'Compute indirect-method CFO given: $NI = 250$, Depreciation $= 40$, Gain on sale of equipment $= 10$, AR increase $= 15$, Inventory decrease $= 8$, AP increase $= 12$.'
          },
          answer: 285,
          tolerance: 0.5,
          unit: '',
          why: { vi: '$CFO = 250 + 40 - 10 - 15 + 8 + 12 = 285$. Lãi bán thiết bị phải trừ đi vì dòng tiền bán tài sản thuộc CFI.', en: '$CFO = 250 + 40 - 10 - 15 + 8 + 12 = 285$. The gain on sale is deducted because sale proceeds appear in CFI.' },
          hint: { vi: 'Cộng khấu hao, trừ lãi bán tài sản, tài sản tăng dấu âm, nợ tăng dấu dương.', en: 'Add depreciation, subtract gains, treat asset increases as cash outflows, liability increases as inflows.' }
        },
        {
          id: 'l1-fsa-q2',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: {
            vi: 'Cho $Cash = 50$, $Marketable\\ Securities = 30$, $AR = 120$, $Inventory = 100$, và $Current\\ Liabilities = 160$. Tính **Quick Ratio** (làm tròn 2 chữ số thập phân).',
            en: 'Given $Cash = 50$, $Marketable\\ Securities = 30$, $AR = 120$, $Inventory = 100$, and $Current\\ Liabilities = 160$, compute the **Quick Ratio** (2 decimals).'
          },
          answer: 1.25,
          tolerance: 0.02,
          unit: 'x',
          why: { vi: 'Quick Ratio $= (50 + 30 + 120) / 160 = 200 / 160 = 1.25\\times$ (không gồm hàng tồn kho).', en: 'Quick Ratio $= (50 + 30 + 120) / 160 = 200 / 160 = 1.25\\times$ (excluding inventory).' },
          hint: { vi: 'Loại trừ hàng tồn kho khỏi tử số.', en: 'Exclude inventory from the numerator.' }
        },
        {
          id: 'l1-fsa-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'trap',
          prompt: {
            vi: 'Trong môi trường **giá hàng hóa đầu vào tăng** và lượng tồn kho ổn định, so với LIFO, công ty sử dụng **FIFO** sẽ báo cáo:',
            en: 'Under **rising input prices** and stable inventory quantities, compared to LIFO, a firm using **FIFO** will report:'
          },
          options: [
            { id: 'a', text: { vi: 'COGS thấp hơn, lợi nhuận ròng cao hơn và dòng tiền CFO thấp hơn.', en: 'Lower COGS, higher net income, and lower CFO.' }, wrong: null },
            { id: 'b', text: { vi: 'COGS cao hơn, tồn kho thấp hơn và dòng tiền CFO cao hơn.', en: 'Higher COGS, lower ending inventory, and higher CFO.' }, wrong: { vi: 'Đó là đặc điểm của **LIFO** khi giá tăng (bán lô đắt trước), không phải FIFO.', en: 'Those describe **LIFO** under rising prices, not FIFO.' } },
            { id: 'c', text: { vi: 'Lợi nhuận ròng cao hơn và dòng tiền CFO cũng cao hơn.', en: 'Higher net income AND higher CFO.' }, wrong: { vi: 'Lợi nhuận sổ sách cao hơn dẫn đến chi phí thuế tiền mặt cao hơn, kéo CFO **giảm xuống**.', en: 'Higher taxable income creates a larger cash tax outflow, which pushes CFO **lower**.' } }
          ],
          answer: 'a',
          why: { vi: 'FIFO đẩy lô giá cũ rẻ vào COGS → lợi nhuận ròng cao hơn → nộp thuế tiền mặt cao hơn → CFO thấp hơn LIFO.', en: 'FIFO expenses older cheaper units first, boosting net income and taxes while reducing CFO relative to LIFO.' },
          hint: { vi: 'Đừng quên tác động ngược chiều của thuế tiền mặt lên CFO!', en: 'Trace the cash-tax effect into CFO!' }
        },
        {
          id: 'l1-fsa-q4',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: {
            vi: 'Doanh nghiệp có $COGS = 1{,}460$ và hàng tồn kho bình quân $= 200$. Tính số ngày tồn kho bình quân **DIO** (dùng 365 ngày).',
            en: 'A retailer reports $COGS = 1{,}460$ and average inventory $= 200$. Compute **DIO** (using a 365-day year).'
          },
          answer: 50,
          tolerance: 0.5,
          unit: 'days',
          why: { vi: 'Inventory Turnover $= 1{,}460 / 200 = 7.3\\times$. $DIO = 365 / 7.3 = 50.0$ ngày.', en: 'Inventory Turnover $= 1{,}460 / 200 = 7.3\\times$. $DIO = 365 / 7.3 = 50.0$ days.' },
          hint: { vi: 'Tính vòng quay tồn kho trước rồi lấy 365 chia cho số đó.', en: 'Calculate inventory turnover first, then divide 365 by it.' }
        },
        {
          id: 'l1-fsa-q5',
          type: 'truefalse',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Khi khấu hao thuế nhanh hơn khấu hao kế toán làm giá trị ghi sổ (carrying value) của tài sản lớn hơn cơ sở thuế (tax base), doanh nghiệp ghi nhận một **Deferred Tax Liability (DTL)**.',
            en: 'True or False: When accelerated tax depreciation pushes an asset’s carrying value above its tax base, the firm recognizes a **Deferred Tax Liability (DTL)**.'
          },
          answer: true,
          why: { vi: 'Đúng. Công ty đang nộp ít thuế hơn bây giờ và sẽ phải nộp bù trong tương lai khi hết khấu hao thuế — nghĩa vụ thuế tương lai chính là DTL ($\\Delta DTL = \\Delta \\text{temp diff} \\times T$).', en: 'True. Lower current taxable income creates a future taxable obligation—a DTL equal to the temporary difference times the tax rate.' },
          hint: { vi: 'Nộp thuế ít hơn hôm nay = còn nợ nhà nước trong tương lai.', en: 'Paying less tax today creates a future tax obligation.' }
        }
      ],
      flashcards: [
        { id: 'l1-fsa-f1', front: { vi: '3 thành phần DuPont 3 bước', en: '3-Step DuPont Components' }, back: { vi: 'Net Profit Margin $\\times$ Asset Turnover $\\times$ Financial Leverage.', en: 'Net Profit Margin $\\times$ Asset Turnover $\\times$ Financial Leverage.' }, tag: 'FSA' },
        { id: 'l1-fsa-f2', front: { vi: 'Chuyển đổi tồn kho LIFO → FIFO', en: 'LIFO → FIFO Inventory Conversion' }, back: { vi: '$Inv_{FIFO} = Inv_{LIFO} + \\text{LIFO Reserve}$. (IFRS cấm LIFO).', en: '$Inv_{FIFO} = Inv_{LIFO} + \\text{LIFO Reserve}$. (LIFO banned under IFRS.)' }, tag: 'FSA' },
        { id: 'l1-fsa-f3', front: { vi: 'Điều kiện DTL phát sinh với Tài sản', en: 'Asset DTL Trigger' }, back: { vi: 'Carrying Value $>$ Tax Base $\\Rightarrow$ Deferred Tax Liability.', en: 'Carrying Value $>$ Tax Base $\\Rightarrow$ Deferred Tax Liability.' }, tag: 'FSA' },
        { id: 'l1-fsa-f4', front: { vi: 'Phân loại lãi vay chi trả: US GAAP vs IFRS', en: 'Interest Paid: US GAAP vs. IFRS' }, back: { vi: 'US GAAP: bắt buộc **CFO**. IFRS: **CFO hoặc CFF**.', en: 'US GAAP: strictly **CFO**. IFRS: **CFO or CFF**.' }, tag: 'FSA' },
        { id: 'l1-fsa-f5', front: { vi: 'Quick Ratio (Acid-Test)', en: 'Quick Ratio (Acid-Test)' }, back: { vi: '$(Cash + Marketable\\ Sec + AR) / Current\\ Liabilities$.', en: '$(Cash + Marketable\\ Sec + AR) / Current\\ Liabilities$.' }, tag: 'FSA' }
      ]
    },

    // =========================================================================
    // 5. CORPORATE ISSUERS (CI) — 6–9%
    // =========================================================================
    {
      id: 'l1-corp',
      level: 'L1',
      code: 'CI',
      order: 5,
      weight: '6–9%',
      studyMinutes: 85,
      prerequisites: ['l1-quant', 'l1-fsa'],
      labId: 'tvm',
      title: { vi: 'Tổ chức Phát hành Doanh nghiệp', en: 'Corporate Issuers' },
      summary: {
        vi: 'Quản trị công ty, chi phí vốn WACC, phương pháp pure-play (Hamada), đòn bẩy hoạt động/tài chính, và quản trị vốn lưu động (CCC).',
        en: 'Corporate governance, WACC, pure-play beta (Hamada), operating/financial leverage, and working capital (CCC).'
      },
      los: [
        { vi: 'Giải thích xung đột đại diện (agency conflict) và cấu trúc hội đồng quản trị một tầng vs. hai tầng.', en: 'Explain agency conflicts and compare one-tier vs. two-tier board structures.' },
        { vi: 'Tính toán chi phí vốn bình quân gia quyền (WACC) sử dụng trọng số giá trị thị trường và chi phí nợ sau thuế.', en: 'Compute WACC using target/market-value weights and after-tax cost of debt.' },
        { vi: 'Áp dụng phương pháp pure-play (unlever/relever beta) và ước lượng đòn bẩy DOL, DFL, DTL.', en: 'Apply the pure-play beta method (unlever/relever) and measure DOL, DFL, and DTL.' },
        { vi: 'Tính toán chu kỳ chuyển đổi tiền mặt (CCC) và đánh giá chính sách vốn lưu động.', en: 'Compute the cash conversion cycle (CCC) and evaluate working-capital liquidity.' }
      ],
      sections: [
        {
          id: 'l1-corp-s1',
          title: { vi: 'Quản trị Doanh nghiệp, Chi phí Vốn (WACC) & Pure-Play Beta', en: 'Corporate Governance, WACC & Pure-Play Beta' },
          intuition: {
            vi: 'WACC là "mức rào tối thiểu" (hurdle rate) mà mọi dự án của doanh nghiệp phải vượt qua. Nếu công ty vay nợ, lãi vay được khấu trừ thuế nên chính phủ gián tiếp "tài trợ" một phần chi phí nợ cho bạn — đó là lá chắn thuế (tax shield).',
            en: 'WACC is the minimum hurdle rate every corporate project must clear. Because interest is tax-deductible, governments effectively subsidize part of your borrowing cost—the interest tax shield.'
          },
          eli5: {
            vi: 'Bạn góp $60$ đồng tiền túi (yêu cầu lãi $11\\%$) và vay ngân hàng $40$ đồng (lãi $6\\%$, nhưng được giảm thuế $25\\%$ nên thực trả chỉ $4.5\\%$). Chi phí trung bình của "túi vốn $100$ đồng" là $8.4\\%$.',
            en: 'Put in $60$ of your own money (expecting $11\\%$) and borrow $40$ at $6\\%$ (only $4.5\\%$ after a $25\\%$ tax break). Your blended average cost of capital for the $100$ pool is $8.4\\%$.'
          },
          standard: {
            vi: 'Trong công thức **WACC**, luôn dùng **trọng số mục tiêu theo giá trị thị trường** ($w_d, w_p, w_e$), KHÔNG dùng giá trị sổ sách (book value). Chi phí nợ luôn nhân $(1 - T)$ nhờ lá chắn thuế; cổ phiếu ưu đãi và cổ phiếu thường **không** có lá chắn thuế. Chi phí vốn cổ phần thường được ước lượng qua CAPM ($R_e = R_f + \\beta \\cdot ERP$). Với dự án khác rủi ro kinh doanh cốt lõi, dùng **pure-play method**: unlever beta của công ty tương đồng để bỏ tác động đòn bẩy tài chính ($\\beta_U$), sau đó relever theo cấu trúc nợ $D/E$ và thuế suất mục tiêu của dự án ($\\beta_L$).',
            en: 'Always weight **WACC** using **target market-value weights** ($w_d, w_p, w_e$), never book values. Only debt receives the $(1 - T)$ interest tax shield. Cost of equity typically uses CAPM ($R_e = R_f + \\beta \\cdot ERP$). When evaluating a project in a different business line, apply the **pure-play method**: unlever a comparable firm’s beta to isolate pure asset risk ($\\beta_U$), then relever at the target’s $D/E$ and tax rate ($\\beta_L$).'
          },
          expert: {
            vi: 'Theo lý thuyết cấu trúc vốn **Modigliani–Miller (MM)**: không có thuế, giá trị doanh nghiệp không phụ thuộc tỷ lệ nợ (MM I) nhưng chi phí vốn cổ phần tăng tuyến tính theo $D/E$ (MM II). Khi có thuế TNDN (không chi phí kiệt quệ tài chính), lá chắn thuế nâng giá trị doanh nghiệp $V_L = V_U + T \\cdot D$. Trong thực tế (**Static Trade-Off Theory**), tỷ lệ nợ tối ưu cân bằng giữa lợi ích biên của lá chắn thuế và chi phí biên của kiệt quệ tài chính (financial distress).',
            en: 'Under **Modigliani–Miller (MM)**: without taxes, capital structure is irrelevant to firm value (MM I), while $r_e$ rises linearly with $D/E$ (MM II). With corporate taxes alone, $V_L = V_U + T \\cdot D$. The **Static Trade-Off Theory** sets optimal leverage where the marginal tax-shield benefit equals the marginal cost of financial distress.'
          },
          keyPoints: [
            { vi: 'Chi phí phát hành mới (flotation costs) điều chỉnh trực tiếp vào **dòng tiền ban đầu** $CF_0$, KHÔNG cộng vào WACC.', en: 'Flotation costs belong as an adjustment to initial cash outflow $CF_0$, NOT permanently added to WACC.' },
            { vi: 'Trong cấu trúc hội đồng 2 tầng (two-tier board), ban giám sát độc lập tách hẳn khỏi ban điều hành.', en: 'A two-tier board strictly separates the supervisory board from the management board.' },
            { vi: 'Chi phí nợ dùng **lãi suất biên hiện tại (YTM)**, KHÔNG dùng coupon rate quá khứ.', en: 'Cost of debt uses current marginal **YTM**, never the historical coupon rate.' }
          ]
        },
        {
          id: 'l1-corp-s2',
          title: { vi: 'Đòn bẩy (DOL/DFL/DTL) & Vốn Lưu động (CCC)', en: 'Leverage (DOL/DFL/DTL) & Working Capital (CCC)' },
          intuition: {
            vi: 'Đòn bẩy giống như kính lúp: nó phóng đại tốc độ tăng trưởng doanh thu thành tăng trưởng lợi nhuận khi kinh tế tốt, nhưng cũng khuếch đại thua lỗ y hệt khi doanh thu sụt giảm. **Cash Conversion Cycle (CCC)** đo số ngày tiền mặt của bạn bị "kẹt" giữa lúc trả tiền cho nhà cung cấp và lúc thu được tiền từ khách hàng.',
            en: 'Leverage is a magnifying glass: it amplifies revenue gains into booming EPS in good times, yet magnifies losses just as brutally in downturns. The **Cash Conversion Cycle (CCC)** tracks how many days your cash is trapped between paying suppliers and collecting from customers.'
          },
          eli5: {
            vi: 'Bạn mất 45 ngày để bán xong hàng tồn kho, chờ thêm 38 ngày khách mới trả tiền, nhưng nhà cung cấp cho nợ 30 ngày. Vậy bạn phải tự xoay tiền mặt nuôi hoạt động trong $45 + 38 - 30 = 53$ ngày.',
            en: 'Goods sit on shelves 45 days and customers take 38 days to pay, but suppliers let you wait 30 days. You must self-fund $45 + 38 - 30 = 53$ days of cash.'
          },
          standard: {
            vi: '**DOL** đo độ nhạy của EBIT trước thay đổi doanh số (phát sinh từ chi phí cố định hoạt động); **DFL** đo độ nhạy của EPS trước thay đổi EBIT (phát sinh từ chi phí lãi vay cố định); **DTL = DOL × DFL** đo tổng rủi ro từ doanh số tới EPS. Về quản trị vốn lưu động: **CCC = DIO + DSO − DPO**; CCC càng ngắn (thậm chí âm như Amazon/siêu thị lớn) chứng tỏ công ty càng xoay vòng tiền mặt xuất sắc.',
            en: '**DOL** captures EBIT sensitivity to sales (fixed operating costs); **DFL** captures EPS sensitivity to EBIT (fixed interest expense); **DTL = DOL × DFL** links sales straight to EPS. **CCC = DIO + DSO − DPO**; shorter (or even negative) CCC means superior cash efficiency.'
          },
          expert: {
            vi: 'Khi đánh giá nguồn vốn lưu động ngắn hạn, tránh lạm dụng **drag** (giảm nguồn tiền vào do thu nợ chậm, tồn kho ứ đọng) và **pull** (chảy tiền ra sớm do mất chiết khấu hoặc trả nợ trước hạn quá sớm). Luôn tính **cost of trade credit** nếu doanh nghiệp bỏ lỡ chiết khấu thanh toán sớm như "2/10 net 30": $\\text{EAR} = (1 + 2/98)^{365/20} - 1 = 44.59\\%$ — đắt hơn hầu hết khoản vay ngân hàng!',
            en: 'Monitor liquidity drags (slow collections, obsolete inventory) and pulls (paying vendors prematurely). Skipping standard trade-credit discounts like "2/10 net 30" costs an implied annualized rate of $(1 + 2/98)^{365/20} - 1 = 44.59\\%$—far costlier than bank credit lines!'
          },
          keyPoints: [
            { vi: '$DTL = DOL \\times DFL = \\%\\Delta EPS / \\%\\Delta Sales$.', en: '$DTL = DOL \\times DFL = \\%\\Delta EPS / \\%\\Delta Sales$.' },
            { vi: '$CCC = DIO + DSO - DPO$ (mục tiêu quản trị là rút ngắn CCC an toàn).', en: '$CCC = DIO + DSO - DPO$ (shorter CCC frees cash).' },
            { vi: 'Profitability Index $PI = PV(\\text{inflows}) / CF_0 = 1 + NPV / CF_0$.', en: 'Profitability Index $PI = PV(\\text{inflows}) / CF_0 = 1 + NPV / CF_0$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Chi phí Vốn Bình quân Gia quyền (WACC)', en: 'Weighted Average Cost of Capital (WACC)' },
          tex: 'WACC = w_d r_d (1 - T) + w_p r_p + w_e r_e',
          say: { vi: 'WACC bằng tỷ trọng nợ nhân chi phí nợ sau thuế, cộng tỷ trọng cổ phiếu ưu đãi nhân chi phí ưu đãi, cộng tỷ trọng vốn chủ nhân chi phí vốn cổ phần.', en: 'WACC equals debt weight times after-tax cost of debt, plus preferred weight times cost of preferred, plus equity weight times cost of equity.' },
          variables: {
            vi: '$w_d, w_p, w_e$: trọng số mục tiêu theo giá trị thị trường; $T$: thuế suất biên; $r_d$: YTM nợ; $r_p = D_p/P_p$.',
            en: '$w_d, w_p, w_e$: target market-value weights; $T$: marginal tax rate; $r_d$: pre-tax YTM; $r_p = D_p/P_p$.'
          }
        },
        {
          name: { vi: 'Công thức Hamada (Unlever & Relever Beta)', en: 'Hamada Equations (Pure-Play Beta)' },
          tex: '\\beta_U = \\frac{\\beta_L}{1 + (1 - T)(D/E)}, \\quad \\beta_{L,tgt} = \\beta_U \\left[1 + (1 - T_{tgt})(D/E)_{tgt}\\right]',
          say: { vi: 'Beta không đòn bẩy bằng beta có đòn bẩy chia một cộng một trừ T nhân tỷ số D trên E.', en: 'Unlevered beta equals levered beta divided by one plus one minus T times the debt-to-equity ratio.' },
          variables: {
            vi: '$\\beta_U$: beta tài sản (rủi ro kinh doanh thuần); $\\beta_L$: beta vốn cổ phần; $D/E$: tỷ lệ nợ/vốn chủ theo giá trị thị trường.',
            en: '$\\beta_U$: asset (pure-business) beta; $\\beta_L$: equity beta; $D/E$: market-value debt-to-equity ratio.'
          }
        },
        {
          name: { vi: 'Độ lớn Đòn bẩy (DOL, DFL, DTL)', en: 'Degree of Leverage (DOL, DFL, DTL)' },
          tex: 'DOL = \\frac{CM}{EBIT}, \\quad DFL = \\frac{EBIT}{EBIT - I}, \\quad DTL = DOL \\times DFL',
          say: { vi: 'DOL bằng số dư đảm phí chia EBIT; DFL bằng EBIT chia EBIT trừ lãi vay; DTL bằng DOL nhân DFL.', en: 'DOL equals contribution margin over EBIT; DFL equals EBIT over EBIT minus interest; DTL equals DOL times DFL.' },
          variables: {
            vi: '$CM = Q(P - V)$: số dư đảm phí (contribution margin); $EBIT = CM - F$; $I$: chi phí lãi vay.',
            en: '$CM = Q(P - V)$: contribution margin; $EBIT = CM - F$; $I$: interest expense.'
          }
        },
        {
          name: { vi: 'Chu kỳ Chuyển đổi Tiền mặt (CCC)', en: 'Cash Conversion Cycle (CCC)' },
          tex: 'CCC = DIO + DSO - DPO',
          say: { vi: 'CCC bằng số ngày tồn kho cộng số ngày phải thu trừ số ngày phải trả.', en: 'CCC equals days of inventory on hand plus days sales outstanding minus days payable outstanding.' },
          variables: {
            vi: '$DIO$: ngày tồn kho; $DSO$: ngày thu tiền; $DPO$: ngày trả tiền nhà cung cấp.',
            en: '$DIO$: days inventory; $DSO$: days receivables; $DPO$: days payables.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Chi phí Vốn WACC', en: 'Computing Corporate WACC' },
          problem: {
            vi: 'Cấu trúc vốn mục tiêu: Nợ $D = \\$400\\text{M}$, Vốn chủ $E = \\$600\\text{M}$. Chi phí nợ trước thuế $r_d = 6\\%$, thuế suất $T = 25\\%$, chi phí vốn chủ $r_e = 11\\%$. Tính WACC.',
            en: 'Target capital structure: Debt $D = \\$400\\text{M}$, Equity $E = \\$600\\text{M}$. Pre-tax cost of debt $r_d = 6\\%$, tax rate $T = 25\\%$, cost of equity $r_e = 11\\%$. Compute WACC.'
          },
          steps: [
            { text: { vi: 'Trọng số thị trường: $w_d = 400 / 1{,}000 = 0.40$; $w_e = 600 / 1{,}000 = 0.60$.', en: 'Market weights: $w_d = 0.40$; $w_e = 0.60$.' }, why: { vi: 'Tổng trọng số luôn bằng $1.00$.', en: 'Weights must sum to $1.00$.' } },
            { text: { vi: 'Chi phí nợ sau thuế: $r_d(1-T) = 6\\% \\times 0.75 = 4.50\\%$.', en: 'After-tax debt cost: $6\\% \\times 0.75 = 4.50\\%$.' }, why: { vi: 'Áp dụng lá chắn thuế cho chi phí lãi vay.', en: 'Interest tax shield lowers effective debt cost.' } },
            { text: { vi: '$WACC = 0.40(4.50\\%) + 0.60(11.00\\%) = 1.80\\% + 6.60\\% = 8.40\\%$.', en: '$WACC = 0.40(4.50\\%) + 0.60(11.00\\%) = 1.80\\% + 6.60\\% = 8.40\\%$.' }, why: { vi: 'Mọi dự án rủi ro trung bình cần có IRR $> 8.40\\%$.', en: 'Average-risk projects must clear $8.40\\%$.' } }
          ],
          answer: { vi: '$8.40\\%$', en: '$8.40\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính Chu kỳ Chuyển đổi Tiền mặt (CCC)', en: 'Cash Conversion Cycle Calculation' },
          problem: {
            vi: 'Một doanh nghiệp bán lẻ có $DIO = 45$ ngày, $DSO = 38$ ngày và $DPO = 30$ ngày. Tính CCC và nêu 1 giải pháp rút ngắn.',
            en: 'A retailer reports $DIO = 45$ days, $DSO = 38$ days, and $DPO = 30$ days. Find the CCC and name one way to shorten it.'
          },
          steps: [
            { text: { vi: '$CCC = 45 + 38 - 30 = 53$ ngày.', en: '$CCC = 45 + 38 - 30 = 53$ days.' }, why: { vi: 'Doanh nghiệp phải tự tài trợ vốn lưu động ròng trong 53 ngày cho mỗi vòng quay kinh doanh.', en: 'The firm must finance 53 days of cash tied up per operating cycle.' } }
          ],
          answer: { vi: '$53$ ngày (giảm bằng cách tăng vòng quay tồn kho, thu nợ sớm hơn hoặc thương lượng kéo dài DPO)', en: '$53$ days (shorten via faster inventory turns, quicker collections, or longer supplier terms)' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Phương pháp Pure-Play: Unlever & Relever Beta', en: 'Pure-Play Beta (Hamada) & Cost of Equity' },
          problem: {
            vi: 'Công ty tương đồng có $\\beta_L = 1.20$, $D/E = 0.50$, thuế $T = 20\\%$. Dự án mới đặt cấu trúc mục tiêu $D/E = 0.80$, thuế $T = 25\\%$. Với $R_f = 4\\%$ và $ERP = 5.5\\%$, tính chi phí vốn cổ phần $r_e$ của dự án.',
            en: 'A comparable firm has $\\beta_L = 1.20$, $D/E = 0.50$, and $T = 20\\%$. Your target project uses $D/E = 0.80$ and $T = 25\\%$. Given $R_f = 4\\%$ and $ERP = 5.5\\%$, compute the project’s cost of equity $r_e$.'
          },
          steps: [
            { text: { vi: 'Unlever beta: $\\beta_U = \\frac{1.20}{1 + (1-0.20)(0.50)} = \\frac{1.20}{1.40} = 0.8571$.', en: 'Unlever: $\\beta_U = \\frac{1.20}{1.40} = 0.8571$.' }, why: { vi: 'Tách riêng rủi ro kinh doanh thuần túy không có đòn bẩy tài chính.', en: 'Isolates pure business (asset) risk.' } },
            { text: { vi: 'Relever theo dự án: $\\beta_{L,tgt} = 0.8571 \\times [1 + (0.75)(0.80)] = 0.8571 \\times 1.60 = 1.3714$.', en: 'Relever: $\\beta_{L,tgt} = 0.8571 \\times 1.60 = 1.3714$.' }, why: { vi: 'Tỷ lệ nợ cao hơn đẩy rủi ro hệ thống của vốn cổ phần lên cao hơn.', en: 'Higher target leverage elevates equity systematic risk.' } },
            { text: { vi: 'CAPM: $r_e = 4.0\\% + 1.3714 \\times 5.5\\% = 11.54\\%$.', en: 'CAPM: $r_e = 4.0\\% + 1.3714 \\times 5.5\\% = 11.54\\%$.' }, why: { vi: 'Kiểm tra trực giác: $D/E$ mục tiêu lớn hơn công ty mẫu nên beta mới ($1.37$) phải $> 1.20$.', en: 'Sanity check: higher target $D/E$ correctly pushed beta above $1.20$.' } }
          ],
          answer: { vi: '$\\beta_U = 0.8571$, $\\beta_{L,tgt} = 1.3714$, $r_e = 11.54\\%$', en: '$\\beta_U = 0.8571$, $\\beta_{L,tgt} = 1.3714$, $r_e = 11.54\\%$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Đừng Dùng Book Value hay Coupon Rate trong WACC', en: 'Book-Value & Coupon-Rate Trap' },
          body: { vi: 'Thị trường luôn định giá trên **giá trị thị trường** và **chi phí vốn biên hiện tại**. Coupon rate trên trái phiếu cũ là quá khứ — phải dùng YTM hiện tại nhân $(1-T)$.', en: 'WACC measures **current marginal** opportunity cost: always use market-value weights (or targets) and current YTM for debt—never historical coupons.' }
        },
        {
          type: 'exam',
          title: { vi: 'Flotation Costs: Đặt ở Đâu?', en: 'Proper Handling of Flotation Costs' },
          body: { vi: 'Cách chuẩn của CFA Institute: coi flotation costs là **chi phí tiền mặt ban đầu** (cộng thêm vào $CF_0$), vì cộng vào WACC sẽ ngụ ý công ty phải trả phí phát hành lặp lại mỗi năm vĩnh viễn.', en: 'CFA Institute standard: deduct flotation costs from initial cash flows ($CF_0$) rather than permanently inflating WACC.' }
        },
        {
          type: 'trick',
          title: { vi: 'Mối Quan Hệ Giữa PI và NPV', en: 'PI vs. NPV Shortcut' },
          body: { vi: 'Khi dự án có $NPV > 0$, chắc chắn $PI > 1.0$. Dùng $PI$ cực hữu ích khi ngân sách vốn bị giới hạn (**capital rationing**).', en: '$NPV > 0 \\iff PI > 1.0$. Use PI to rank projects per dollar invested under **capital rationing**.' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-ci-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: {
            vi: 'Một doanh nghiệp bán $Q = 10{,}000$ sp, giá $P = \\$50$, biến phí $V = \\$30$, định phí hoạt động $F = \\$120{,}000$. Tính **DOL** (làm tròn 2 chữ số thập phân).',
            en: 'A firm sells $Q = 10{,}000$ units at $P = \\$50$, variable cost $V = \\$30$, and fixed operating cost $F = \\$120{,}000$. Compute **DOL** (2 decimals).'
          },
          answer: 2.50,
          tolerance: 0.05,
          unit: 'x',
          why: { vi: '$CM = 10{,}000 \\times (50-30) = \\$200{,}000$; $EBIT = 200{,}000 - 120{,}000 = \\$80{,}000$; $DOL = 200{,}000 / 80{,}000 = 2.50\\times$.', en: '$CM = \\$200{,}000$; $EBIT = \\$80{,}000$; $DOL = 200{,}000 / 80{,}000 = 2.50\\times$.' },
          hint: { vi: 'Tính Contribution Margin và EBIT trước khi chia.', en: 'Find contribution margin and EBIT first.' }
        },
        {
          id: 'l1-ci-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Tiếp nối dữ liệu câu trên ($EBIT = \\$80{,}000$, $DOL = 2.50\\times$), nếu chi phí lãi vay $I = \\$20{,}000$, tính **DTL** (làm tròn 2 chữ số thập phân).',
            en: 'Continuing from above ($EBIT = \\$80{,}000$, $DOL = 2.50\\times$), if interest expense $I = \\$20{,}000$, compute **DTL** (2 decimals).'
          },
          answer: 3.33,
          tolerance: 0.05,
          unit: 'x',
          why: { vi: '$DFL = 80{,}000 / (80{,}000 - 20{,}000) = 1.3333\\times$. $DTL = 2.50 \\times 1.3333 = 3.33\\times$ (doanh số tăng $1\\%$ thì EPS tăng $3.33\\%$).', en: '$DFL = 80{,}000 / 60{,}000 = 1.3333\\times$. $DTL = 2.50 \\times 1.3333 = 3.33\\times$.' },
          hint: { vi: 'Nhớ $DTL = DOL \\times DFL = CM / (EBIT - I)$.', en: 'Use $DTL = DOL \\times DFL = CM / (EBIT - I)$.' }
        },
        {
          id: 'l1-ci-q3',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: {
            vi: 'Dự án cần vốn đầu tư ban đầu $\\$1{,}000$ và tạo hiện giá dòng tiền vào bằng $\\$1{,}250$. Tính **Profitability Index (PI)**.',
            en: 'A project requires $\\$1{,}000$ upfront and generates $\\$1{,}250$ in present value of future inflows. Find the **Profitability Index (PI)**.'
          },
          answer: 1.25,
          tolerance: 0.02,
          unit: 'x',
          why: { vi: '$PI = 1{,}250 / 1{,}000 = 1.25\\times$ ($NPV = \\$250 > 0$).', en: '$PI = 1{,}250 / 1{,}000 = 1.25\\times$ ($NPV = \\$250 > 0$).' },
          hint: { vi: 'Lấy PV dòng tiền vào chia cho vốn đầu tư ban đầu.', en: 'Divide PV of future inflows by initial outlay.' }
        },
        {
          id: 'l1-ci-q4',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'trap',
          prompt: {
            vi: 'Đúng hay Sai: Khi tính WACC, chi phí phát hành cổ phiếu mới (flotation costs) nên được cộng trực tiếp vào chi phí vốn cổ phần $r_e$.',
            en: 'True or False: When evaluating a project using WACC, flotation costs should be added permanently to the cost of equity $r_e$.'
          },
          answer: false,
          why: { vi: 'Sai. Flotation costs là chi phí **một lần** ở thời điểm gọi vốn nên phải trừ/cộng vào dòng tiền ban đầu $CF_0$ để tránh thổi phồng chi phí vốn suốt đời dự án.', en: 'False. Flotation costs are a **one-time** outlay and should adjust $CF_0$, not inflate WACC indefinitely.' },
          hint: { vi: 'Phí phát hành chỉ phát sinh một lần hay mỗi năm?', en: 'Are flotation costs paid once or every single year?' }
        },
        {
          id: 'l1-ci-q5',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Trong công thức WACC, thành phần nào sau đây được hưởng lá chắn thuế thu nhập doanh nghiệp $(1 - T)$?',
            en: 'In the WACC formula, which capital component receives the corporate income tax shield $(1 - T)$?'
          },
          options: [
            { id: 'a', text: { vi: 'Chỉ chi phí nợ vay ($r_d$).', en: 'Debt ($r_d$) only.' }, wrong: null },
            { id: 'b', text: { vi: 'Cả nợ vay và cổ phiếu ưu đãi vì cả hai đều trả mức cố định.', en: 'Both debt and preferred stock because both pay fixed distributions.' }, wrong: { vi: 'Cổ tức ưu đãi được trả từ lợi nhuận **sau thuế**, không được khấu trừ thuế như lãi vay.', en: 'Preferred dividends are paid from **after-tax** earnings and create no tax deduction.' } },
            { id: 'c', text: { vi: 'Cả ba thành phần (nợ, ưu đãi, phổ thông).', en: 'All three components (debt, preferred, common equity).' }, wrong: { vi: 'Chỉ lãi vay là chi phí hợp lệ được trừ trước khi tính thuế TNDN.', en: 'Only interest expense is tax-deductible.' } }
          ],
          answer: 'a',
          why: { vi: 'Chỉ chi phí lãi vay được khấu trừ thuế thu nhập doanh nghiệp, do đó chỉ $r_d$ nhân $(1 - T)$ trong WACC.', en: 'Only interest expense is tax-deductible, so only $r_d$ is multiplied by $(1 - T)$.' },
          hint: { vi: 'Kiểm tra khoản chi nào nằm trên dòng thuế thu nhập doanh nghiệp ở Báo cáo Kết quả Kinh doanh.', en: 'Check which payment sits above the tax line on the income statement.' }
        }
      ],
      flashcards: [
        { id: 'l1-ci-f1', front: { vi: 'Công thức WACC chuẩn', en: 'Standard WACC Formula' }, back: { vi: '$WACC = w_d r_d(1-T) + w_p r_p + w_e r_e$ (trọng số thị trường).', en: '$WACC = w_d r_d(1-T) + w_p r_p + w_e r_e$ (market weights).' }, tag: 'CI' },
        { id: 'l1-ci-f2', front: { vi: 'Hamada: Chuyển Beta có đòn bẩy → không đòn bẩy', en: 'Hamada Unlever Formula' }, back: { vi: '$\\beta_U = \\beta_L / [1 + (1-T)(D/E)]$', en: '$\\beta_U = \\beta_L / [1 + (1-T)(D/E)]$' }, tag: 'CI' },
        { id: 'l1-ci-f3', front: { vi: 'Công thức CCC', en: 'CCC Formula' }, back: { vi: '$CCC = DIO + DSO - DPO$', en: '$CCC = DIO + DSO - DPO$' }, tag: 'CI' },
        { id: 'l1-ci-f4', front: { vi: 'Chi phí cổ phiếu ưu đãi $r_p$', en: 'Cost of Preferred Stock $r_p$' }, back: { vi: '$r_p = D_p / P_p$ (không có lá chắn thuế).', en: '$r_p = D_p / P_p$ (no tax shield).' }, tag: 'CI' },
        { id: 'l1-ci-f5', front: { vi: 'MM I & II không thuế', en: 'MM I & II (No Taxes)' }, back: { vi: 'Cơ cấu vốn không làm đổi $V_L$; nhưng $r_e$ tăng tuyến tính theo $D/E$.', en: 'Capital structure leaves $V_L$ unchanged; $r_e$ rises linearly with $D/E$.' }, tag: 'CI' }
      ]
    },

    // =========================================================================
    // 6. EQUITY INVESTMENTS (EQ) — 11–14%
    // =========================================================================
    {
      id: 'l1-eq',
      level: 'L1',
      code: 'EQ',
      order: 6,
      weight: '11–14%',
      studyMinutes: 110,
      prerequisites: ['l1-quant', 'l1-fsa'],
      labId: 'equity',
      title: { vi: 'Đầu tư Cổ phiếu', en: 'Equity Investments' },
      summary: {
        vi: 'Tổ chức thị trường, mua ký quỹ (margin call), chỉ số cổ phiếu, hiệu quả thị trường (EMH), mô hình DDM/Gordon Growth và định giá theo bội số.',
        en: 'Market organization, margin calls, equity indices, market efficiency (EMH), DDM/Gordon Growth, and valuation multiples.'
      },
      los: [
        { vi: 'Tính toán giá gọi ký quỹ (margin call price) và so sánh chỉ số price-weighted vs. market-cap-weighted.', en: 'Compute margin call prices and contrast price-weighted vs. market-cap-weighted indices.' },
        { vi: 'Phân biệt 3 dạng hiệu quả thị trường (Weak, Semi-strong, Strong EMH) và loại phân tích có thể tạo alpha.', en: 'Differentiate weak, semi-strong, and strong-form market efficiency (EMH).' },
        { vi: 'Định giá cổ phiếu bằng Gordon Growth Model (GGM), mô hình DDM 2 giai đoạn và tỷ lệ tăng trưởng bền vững $g$.', en: 'Value equity via the Gordon Growth Model (GGM), two-stage DDM, and sustainable growth $g$.' },
        { vi: 'Tính toán và giải thích Justified Leading P/E từ các nền tảng cơ bản (payout, $r$, $g$).', en: 'Derive and interpret justified leading P/E from fundamental drivers (payout, $r$, $g$).' }
      ],
      sections: [
        {
          id: 'l1-eq-s1',
          title: { vi: 'Tổ chức Thị trường, Chỉ số & Hiệu quả Thị trường (EMH)', en: 'Market Organization, Indices & EMH' },
          intuition: {
            vi: 'Một thị trường vận hành tốt là nơi người mua và người bán gặp nhau nhanh, rẻ và công bằng. Còn giả thuyết thị trường hiệu quả (EMH) đặt câu hỏi thực dụng: "Nếu ai cũng nhìn thấy cùng một thông tin, liệu bạn còn kiếm được lợi nhuận vượt trội dễ dàng không?"',
            en: 'Well-functioning markets connect buyers and sellers cheaply and transparently. Market efficiency (EMH) asks the blunt investor question: "If everyone already sees this information, can you still easily beat the market?"'
          },
          eli5: {
            vi: 'Giả sử bạn nhặt được tờ $100$ rơi giữa phố đi bộ: nếu thị trường **rất hiệu quả**, chắc hẳn không có tờ tiền thật nào còn nằm đó vì người khác đã nhặt mất từ lâu rồi!',
            en: 'If markets are **efficient**, a real $\\$100$ bill won’t stay lying on a crowded sidewalk—someone else already picked it up and priced it in!'
          },
          standard: {
            vi: 'Khi mua cổ phiếu ký quỹ (long margin), nhà đầu tư chỉ bỏ ra **initial margin ($IM$)**; nếu giá giảm khiến tỷ lệ vốn chủ rớt xuống dưới **maintenance margin ($MM$)**, công ty chứng khoán phát lệnh **margin call**. Ba cách tính trọng số chỉ số chính: **Price-weighted** (như Dow Jones — chịu ảnh hưởng mạnh bởi cổ phiếu thị giá cao và bị bóp méo bởi stock split nên phải chỉnh divisor), **Equal-weighted** (phải tái cân bằng định kỳ), và **Market-cap-weighted** (như S&P 500 — tự điều chỉnh theo split, thiên vị cổ phiếu định giá cao). Ba cấp độ EMH: **Weak** (giá phản ánh toàn bộ dữ liệu quá khứ → phân tích kỹ thuật vô dụng), **Semi-strong** (phản ánh mọi thông tin công khai → phân tích cơ bản công khai khó tạo alpha), **Strong** (phản ánh cả thông tin nội bộ).',
            en: 'Buying on margin requires an **initial margin ($IM$)**; falling below the **maintenance margin ($MM$)** triggers a **margin call**. Index weighting schemes: **Price-weighted** (e.g., DJIA — dominated by high-priced stocks, divisor adjusted on splits), **Equal-weighted** (requires periodic rebalancing), and **Float-adjusted market-cap-weighted** (e.g., S&P 500 — naturally handles splits, tilts toward overvalued giants). EMH forms: **Weak** (past prices/volume priced in), **Semi-strong** (all public info priced in), **Strong** (even private inside info priced in).'
          },
          expert: {
            vi: 'Chú ý phân biệt **market value** và **intrinsic value**: mục tiêu của chuyên viên phân tích chủ động là phát hiện khoảng cách giữa hai giá trị này trước khi thị trường nhận ra. Trong thực tế, ngay cả khi thị trường đạt Semi-strong EMH, **quản lý danh mục chủ động** vẫn hữu ích nhờ kiểm soát rủi ro, tối ưu thuế và phù hợp IPS — còn **giao dịch nội gián** bị cấm bởi pháp luật và Standard II(A) dù Strong-form EMH thường bị bác bỏ bởi bằng chứng thực nghiệm.',
            en: 'Distinguish **market value** from **intrinsic value**—active analysts hunt mispricings before convergence. Even under semi-strong efficiency, portfolio construction remains essential for tax optimization, risk budgeting, and IPS alignment. Empirical studies generally reject strong-form EMH because insiders consistently earn abnormal returns (illegally under Standard II(A)).'
          },
          keyPoints: [
            { vi: 'Giá margin call (lệnh long): $P_{call} = P_0 \\times \\frac{1 - IM}{1 - MM}$.', en: 'Long margin call price: $P_{call} = P_0 \\times \\frac{1 - IM}{1 - MM}$.' },
            { vi: 'Chỉ số price-weighted chịu tác động lớn nhất từ cổ phiếu có **thị giá cao nhất**, không phải vốn hóa lớn nhất.', en: 'Price-weighted indices are swayed most by the **highest-priced** stock, regardless of market cap.' },
            { vi: 'Weak EMH $\\subset$ Semi-strong EMH $\\subset$ Strong EMH (cấp sau bao hàm cấp trước).', en: 'Strong EMH implies Semi-strong, which implies Weak EMH.' }
          ]
        },
        {
          id: 'l1-eq-s2',
          title: { vi: 'Định giá Cổ phiếu: GGM, DDM 2 Giai đoạn & Justified P/E', en: 'Equity Valuation: GGM, Multi-Stage DDM & Justified P/E' },
          intuition: {
            vi: 'Một cổ phiếu đáng giá bao nhiêu? Theo lý thuyết chiết khấu dòng tiền, giá trị của nó bằng toàn bộ dòng cổ tức tiền mặt mà nó sẽ trả cho bạn từ nay đến vô cùng, quy về hiện tại. Chỉ cần chia kỳ vọng đó cho rủi ro đòi hỏi trừ tốc độ tăng trưởng ($r - g$).',
            en: 'A stock is fundamentally worth the present value of all future cash dividends it will ever deliver. Under steady growth, that entire infinite stream collapses cleanly into $D_1 / (r - g)$.'
          },
          eli5: {
            vi: 'Cây ăn quả năm sau cho $2.10$ kg táo và mỗi năm sản lượng tăng đều $5\\%$. Nếu bạn đòi hỏi mức sinh lời $10\\%$/năm, mức giá hợp lý cho cái cây là $2.10 / (0.10 - 0.05) = \\$42$.',
            en: 'An apple tree yields $\\$2.10$ next year and grows $5\\%$ forever. If you demand a $10\\%$ return, the tree is worth $\\$2.10 / (0.10 - 0.05) = \\$42$.'
          },
          standard: {
            vi: '**Gordon Growth Model (GGM)** ($V_0 = D_1 / (r - g)$) đòi hỏi ba giả định chặt: cổ tức ổn định, tăng trưởng $g$ không đổi vĩnh viễn, và **$r > g$**. Cực kỳ cẩn thận phân biệt **$D_0$** (cổ tức *vừa trả*) với **$D_1 = D_0(1+g)$** (cổ tức *kỳ tới*). Tốc độ tăng trưởng bền vững **$g = b \\times ROE$**, trong đó $b = 1 - \\text{payout ratio}$ là tỷ lệ lợi nhuận giữ lại (retention ratio). Khi doanh nghiệp tăng trưởng nhanh vài năm đầu rồi chậm lại, dùng **2-Stage DDM**: chiết khấu từng cổ tức giai đoạn 1 và chiết khấu **Terminal Value** ($TV_n = D_{n+1}/(r - g_L)$) về $t=0$.',
            en: 'The **Gordon Growth Model (GGM)** ($V_0 = D_1 / (r - g)$) demands steady dividends, constant perpetual growth $g$, and strictly **$r > g$**. Never mix up **$D_0$** (just paid) and **$D_1 = D_0(1+g)$** (next year). Sustainable growth is **$g = b \\times ROE$**, where retention ratio $b = 1 - \\text{payout ratio}$. For high-growth firms cooling to maturity, apply a **2-Stage DDM** with terminal value $TV_n = D_{n+1} / (r - g_L)$.'
          },
          expert: {
            vi: 'Chia cả hai vế của GGM cho lợi nhuận kỳ vọng $E_1$ ta thu được **Justified Leading P/E**: $\\frac{P_0}{E_1} = \\frac{D_1/E_1}{r - g}$. Công thức này giúp tách rõ P/E cao đến từ đâu: tỷ lệ chi trả cổ tức cao, tốc độ tăng trưởng $g$ mạnh, hay chi phí vốn $r$ thấp. Khi công ty không trả cổ tức hoặc trả thất thường, nhà phân tích chuyển sang định giá **P/B**, **P/S**, **EV/EBITDA** hoặc mô hình dòng tiền tự do (FCFE/FCFF — trọng tâm Level II). Lưu ý **Enterprise Value (EV)** = Vốn hóa thị trường + Giá trị thị trường Nợ + Cổ phiếu ưu đãi − Tiền & tương đương tiền.',
            en: 'Dividing GGM by forward earnings $E_1$ yields **Justified Leading P/E**: $P_0/E_1 = (D_1/E_1) / (r - g)$, connecting valuation multiples directly to payout, $r$, and $g$. For non-dividend payers, analysts use **EV/EBITDA**, **P/S**, or **P/B** (note: $EV = MV_{equity} + MV_{debt} + MV_{pref} - Cash$).'
          },
          keyPoints: [
            { vi: 'Luôn kiểm tra đề cho $D_0$ ("just paid") hay $D_1$ ("expected next year") trước khi chia cho $(r - g)$!', en: 'Always verify whether the problem gives $D_0$ ("just paid") or $D_1$ ("next year")!' },
            { vi: 'Độ nhạy cực lớn: chỉ cần $(r - g)$ thay đổi $1\\%$, giá cổ phiếu GGM có thể biến động hàng chục phần trăm.', en: 'GGM is hyper-sensitive to the spread $(r - g)$.' },
            { vi: 'Khi dùng Justified Trailing P/E, tử số phải nhân thêm $(1+g)$: $\\frac{P_0}{E_0} = \\frac{(D_0/E_0)(1+g)}{r - g}$.', en: 'Justified Trailing P/E adds $(1+g)$ in the numerator: $P_0/E_0 = [D_0(1+g)/E_0] / (r - g)$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Giá Gọi Ký quỹ (Long Margin Call Price)', en: 'Long Margin Call Price' },
          tex: 'P_{call} = P_0 \\times \\frac{1 - IM}{1 - MM}',
          say: { vi: 'Giá gọi ký quỹ bằng giá mua ban đầu nhân một trừ tỷ lệ ký quỹ ban đầu chia cho một trừ tỷ lệ ký quỹ duy trì.', en: 'Margin call price equals initial purchase price times one minus initial margin divided by one minus maintenance margin.' },
          variables: {
            vi: '$P_0$: giá mua ban đầu; $IM$: initial margin; $MM$: maintenance margin (dạng thập phân).',
            en: '$P_0$: initial price; $IM$: initial margin; $MM$: maintenance margin (decimals).'
          }
        },
        {
          name: { vi: 'Mô hình Tăng trưởng Gordon (GGM)', en: 'Gordon Growth Model (GGM)' },
          tex: 'V_0 = \\frac{D_0(1 + g)}{r - g} = \\frac{D_1}{r - g}',
          say: { vi: 'Giá trị nội tại bằng cổ tức kỳ tới D 1 chia cho hiệu chi phí vốn cổ phần r trừ tốc độ tăng trưởng g.', en: 'Intrinsic value equals next-period dividend D 1 divided by required return r minus growth rate g.' },
          variables: {
            vi: '$D_0$: cổ tức vừa chi trả; $D_1$: cổ tức kỳ tới; $r$: lợi suất yêu cầu vốn cổ phần; $g$: tốc độ tăng trưởng cổ tức bền vững ($r > g$).',
            en: '$D_0$: most recent dividend; $D_1$: next-year dividend; $r$: required return on equity; $g$: constant dividend growth rate ($r > g$).'
          }
        },
        {
          name: { vi: 'Tăng trưởng Bền vững (Sustainable Growth Rate)', en: 'Sustainable Growth Rate ($g$)' },
          tex: 'g = b \\times ROE = (1 - \\text{Payout Ratio}) \\times ROE',
          say: { vi: 'Tốc độ tăng trưởng bền vững bằng tỷ lệ lợi nhuận giữ lại b nhân ROE.', en: 'Sustainable growth equals retention ratio b times return on equity.' },
          variables: {
            vi: '$b$: tỷ lệ giữ lại lợi nhuận (retention ratio); $ROE$: tỷ suất sinh lời trên vốn chủ sở hữu.',
            en: '$b$: earnings retention ratio; $ROE$: return on equity.'
          }
        },
        {
          name: { vi: 'Justified Leading P/E', en: 'Justified Leading P/E' },
          tex: '\\frac{P_0}{E_1} = \\frac{D_1 / E_1}{r - g}',
          say: { vi: 'Hệ số P trên E dự phóng hợp lý bằng tỷ lệ chi trả cổ tức chia cho r trừ g.', en: 'Justified forward P/E equals the dividend payout ratio divided by r minus g.' },
          variables: {
            vi: '$D_1/E_1$: tỷ lệ chi trả cổ tức mục tiêu; $r$: chi phí vốn cổ phần; $g$: tăng trưởng dài hạn.',
            en: '$D_1/E_1$: dividend payout ratio; $r$: required equity return; $g$: perpetual growth rate.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Định giá Cổ phiếu bằng Gordon Growth Model', en: 'Valuing a Stock with Gordon Growth Model' },
          problem: {
            vi: 'Cổ phiếu vừa trả cổ tức $D_0 = \\$2.00$. Cổ tức dự kiến tăng đều $g = 5\\%$/năm vĩnh viễn và lợi suất yêu cầu là $r = 10\\%$. Tính giá trị nội tại $V_0$.',
            en: 'A stock just paid a dividend of $D_0 = \\$2.00$. Dividends are expected to grow $g = 5\\%$ forever, and required return is $r = 10\\%$. Find intrinsic value $V_0$.'
          },
          steps: [
            { text: { vi: 'Tính cổ tức kỳ tới: $D_1 = D_0(1+g) = 2.00 \\times 1.05 = \\$2.10$.', en: 'Find next dividend: $D_1 = 2.00 \\times 1.05 = \\$2.10$.' }, why: { vi: 'Tránh bẫy lấy nhầm $D_0 = 2.00$ đưa vào tử số.', en: 'Never put $D_0$ directly in the GGM numerator.' } },
            { text: { vi: '$V_0 = \\frac{2.10}{0.10 - 0.05} = \\frac{2.10}{0.05} = \\$42.00$.', en: '$V_0 = \\frac{2.10}{0.10 - 0.05} = \\$42.00$.' }, why: { vi: 'Kiểm tra điều kiện hội tụ: $r (10\\%) > g (5\\%)$ thỏa mãn.', en: 'Convergence condition $r > g$ is satisfied.' } }
          ],
          answer: { vi: '$\\$42.00$', en: '$\\$42.00$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Mô hình DDM 2 Giai đoạn', en: 'Two-Stage Dividend Discount Model' },
          problem: {
            vi: '$D_0 = \\$1.50$. Tăng trưởng nhanh $g_1 = 15\\%$ trong 2 năm tới, sau đó ổn định ở $g_2 = 4\\%$ mãi mãi. Với $r = 9\\%$, tính $V_0$.',
            en: '$D_0 = \\$1.50$. Dividends grow at $g_1 = 15\\%$ for 2 years, then $g_2 = 4\\%$ forever. With $r = 9\\%$, compute $V_0$.'
          },
          steps: [
            { text: { vi: '$D_1 = 1.50(1.15) = \\$1.7250$; $D_2 = 1.7250(1.15) = \\$1.9838$.', en: '$D_1 = \\$1.7250$; $D_2 = \\$1.9838$.' }, why: { vi: 'Dự phóng cổ tức từng năm trong giai đoạn tăng trưởng cao.', en: 'Project each cash dividend in the supernormal phase.' } },
            { text: { vi: '$D_3 = 1.9838(1.04) = \\$2.0631$. Terminal Value cuối năm 2: $TV_2 = \\frac{2.0631}{0.09 - 0.04} = \\$41.2620$.', en: '$D_3 = \\$2.0631$. Terminal Value at year 2: $TV_2 = 2.0631 / 0.05 = \\$41.2620$.' }, why: { vi: '$TV_2$ là giá trị toàn bộ cổ tức từ năm 3 trở đi quy về thời điểm $t=2$.', en: '$TV_2$ discounts all dividends from year 3 onward back to $t=2$.' } },
            { text: { vi: 'Chiết khấu về $t=0$: $V_0 = \\frac{1.7250}{1.09} + \\frac{1.9838 + 41.2620}{1.09^2} = 1.5826 + 36.3991 = \\$37.98$.', en: 'Discount to $t=0$: $V_0 = 1.5826 + 36.3991 = \\$37.98$.' }, why: { vi: 'Nhớ chiết khấu CẢ $D_2$ VÀ $TV_2$ về hiện tại bằng $1.09^2$.', en: 'Remember to discount both $D_2$ and $TV_2$ over 2 periods.' } }
          ],
          answer: { vi: '$\\$37.98$', en: '$\\$37.98$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Margin Call Price & Justified Leading P/E', en: 'Margin Call Trigger & Justified Leading P/E' },
          problem: {
            vi: '(a) Nhà đầu tư mua cổ phiếu giá $\\$40$ bằng margin với $IM = 50\\%$ và $MM = 30\\%$. Giá giảm tới đâu sẽ bị margin call? (b) Một công ty khác có payout ratio $40\\%$, $ROE = 15\\%$, và $r = 13\\%$. Tính Justified Leading P/E.',
            en: '(a) An investor buys a stock at $\\$40$ with $IM = 50\\%$ and $MM = 30\\%$. At what price does a margin call occur? (b) Another firm has a $40\\%$ payout ratio, $ROE = 15\\%$, and $r = 13\\%$. Compute its justified leading P/E.'
          },
          steps: [
            { text: { vi: '(a) $P_{call} = 40 \\times \\frac{1 - 0.50}{1 - 0.30} = 40 \\times \\frac{0.50}{0.70} = \\$28.57$.', en: '(a) $P_{call} = 40 \\times \\frac{0.50}{0.70} = \\$28.57$.' }, why: { vi: 'Tại mức giá $\\$28.57$, vốn chủ còn lại đúng bằng $\\$8.57$, tỷ lệ $8.57/28.57 = 30\\%$.', en: 'Check: equity $= 28.57 - 20 = 8.57$, and $8.57/28.57 = 30\\%$.' } },
            { text: { vi: '(b) $g = (1 - 0.40) \\times 15\\% = 9.0\\%$.', en: '(b) $g = 0.60 \\times 15\\% = 9.0\\%$.' }, why: { vi: 'Tỷ lệ giữ lại lợi nhuận là $b = 60\\%$.', en: 'Retention ratio $b = 60\\%$.' } },
            { text: { vi: 'Justified Leading P/E $= \\frac{0.40}{0.13 - 0.09} = \\frac{0.40}{0.04} = 10.00\\times$.', en: 'Justified Leading P/E $= 0.40 / 0.04 = 10.00\\times$.' }, why: { vi: 'Mức P/E này phản ánh chính xác mức sinh lời và tốc độ tăng trưởng cơ bản.', en: 'Links forward P/E cleanly to payout, growth, and discount rate.' } }
          ],
          answer: { vi: '$P_{call} = \\$28.57$; Justified Leading P/E $= 10.00\\times$', en: '$P_{call} = \\$28.57$; Justified Leading P/E $= 10.00\\times$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy $D_0$ vs. $D_1$ trong DDM', en: '$D_0$ vs. $D_1$ Dividend Trap' },
          body: { vi: 'Từ khóa "just paid" / "most recent" = $D_0$ (bắt buộc nhân $(1+g)$). Từ khóa "expected next year" = $D_1$ (dùng luôn, không nhân thêm!).', en: '"Just paid" means $D_0$ (multiply by $1+g$). "Expected next year" means $D_1$ (use as-is!).' }
        },
        {
          type: 'pattern',
          title: { vi: 'Khi Nào Price-Weighted Index Giảm Điểm Giả?', en: 'Price-Weighted Index Distortion' },
          body: { vi: 'Nếu cổ phiếu giá $\\$100$ chia tách 2-for-1 còn $\\$50$, chỉ số price-weighted **không được sụt giảm** — sở giao dịch điều chỉnh **mẫu số (divisor)** để giữ giá trị chỉ số liền mạch.', en: 'A stock split lowers a constituent’s price, so price-weighted indices adjust their **divisor** downward to preserve index continuity.' }
        },
        {
          type: 'exam',
          title: { vi: 'Phân tích Cổ tức vs. Lợi nhuận trong Bội số', en: 'Dividend Payout vs. Retention Trade-Off' },
          body: { vi: 'Tăng payout ratio giúp tăng tử số của Justified P/E nhưng lại làm **giảm $g$** (vì giữ lại ít lợi nhuận hơn). Nếu $ROE > r$, giữ lại tiền sẽ tạo giá trị cao hơn cho cổ đông!', en: 'Raising payout lifts the P/E numerator but cuts $g$. Whenever $ROE > r$, retaining earnings creates higher shareholder value!' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-eq-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: {
            vi: 'Một doanh nghiệp có $ROE = 18\\%$ và tỷ lệ chi trả cổ tức $35\\%$. Tính tốc độ tăng trưởng bền vững **$g$** theo phần trăm (làm tròn 2 chữ số thập phân).',
            en: 'A firm earns $ROE = 18\\%$ and pays out $35\\%$ of earnings as dividends. Compute its sustainable growth rate **$g$** in percent (2 decimals).'
          },
          answer: 11.70,
          tolerance: 0.05,
          unit: '%',
          why: { vi: '$b = 1 - 0.35 = 0.65$; $g = 0.65 \\times 18\\% = 11.70\\%$.', en: 'Retention $b = 0.65$; $g = 0.65 \\times 18\\% = 11.70\\%$.' },
          hint: { vi: 'Dùng tỷ lệ GIỮ LẠI $(1 - \\text{payout})$, không dùng tỷ lệ chi trả!', en: 'Multiply ROE by the RETENTION ratio $(1 - \\text{payout})$!' }
        },
        {
          id: 'l1-eq-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Chỉ số price-weighted gồm 3 cổ phiếu: A $\\$40$, B $\\$60$, C $\\$100$. Hôm sau A lên $\\$44$, B xuống $\\$54$, C lên $\\$110$. Tính lợi suất phần trăm của chỉ số.',
            en: 'A price-weighted index holds Stock A ($\\$40$), B ($\\$60$), and C ($\\$100$). Next day they close at $\\$44$, $\\$54$, and $\\$110$. Compute the index return in percent.'
          },
          answer: 4.00,
          tolerance: 0.05,
          unit: '%',
          why: { vi: 'Tổng giá đầu $= 200$ (chỉ số $66.67$); tổng giá cuối $= 208$ (chỉ số $69.33$). Lợi suất $= (208 - 200) / 200 = +4.00\\%$.', en: 'Sum moves from $200$ to $208$; return $= 8 / 200 = +4.00\\%$.' },
          hint: { vi: 'Chỉ số price-weighted biến động đúng bằng phần trăm thay đổi của tổng giá các cổ phiếu.', en: 'A price-weighted index return equals the percentage change in the sum of stock prices.' }
        },
        {
          id: 'l1-eq-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Nếu phân tích cơ bản dựa trên báo cáo tài chính công khai vẫn liên tục tạo được lợi nhuận điều chỉnh rủi ro vượt trội, giả thuyết nào sau đây bị **vi phạm**?',
            en: 'If fundamental analysis using public financial statements consistently generates abnormal risk-adjusted returns, which EMH form is **violated**?'
          },
          options: [
            { id: 'a', text: { vi: 'Semi-strong form (và đồng thời cả Strong form).', en: 'Semi-strong form (and therefore Strong form as well).' }, wrong: null },
            { id: 'b', text: { vi: 'Chỉ riêng Weak form.', en: 'Weak form only.' }, wrong: { vi: 'Weak form chỉ nói về dữ liệu giá/khối lượng quá khứ, không phải báo cáo tài chính công khai.', en: 'Weak form covers only historical price/volume data, not public financial statements.' } },
            { id: 'c', text: { vi: 'Không dạng EMH nào bị vi phạm vì lợi nhuận đó là do rủi ro thấp.', en: 'No form is violated because fundamental analysis uses low-risk data.' }, wrong: { vi: 'Đề bài nêu rõ lợi nhuận **đã điều chỉnh rủi ro** vượt trội dựa trên thông tin công khai.', en: 'The prompt specifies persistent *risk-adjusted* abnormal returns from public information.' } }
          ],
          answer: 'a',
          why: { vi: 'Semi-strong EMH khẳng định mọi thông tin công khai đã phản ánh vào giá. Nếu bạn vẫn thắng đều đặn bằng báo cáo công khai, Semi-strong (và đương nhiên Strong) đều bị bác bỏ.', en: 'Semi-strong efficiency implies public data cannot yield abnormal returns; violating it also violates strong-form efficiency.' },
          hint: { vi: 'Báo cáo tài chính đã công bố thuộc tập thông tin của cấp độ EMH nào?', en: 'Which EMH tier includes public financial statements?' }
        },
        {
          id: 'l1-eq-q4',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Một chỉ số vốn hóa thị trường (market-cap-weighted index) tự động đặt tỷ trọng lớn hơn vào các cổ phiếu đang được định giá cao quá mức (overvalued).',
            en: 'True or False: A market-cap-weighted index inherently allocates larger weights to overvalued stocks.'
          },
          answer: true,
          why: { vi: 'Đúng. Khi giá cổ phiếu bị đẩy lên cao hơn giá trị nội tại, vốn hóa của nó phình to và tỷ trọng trong chỉ số cũng tăng theo — đây là nhược điểm kinh điển của chỉ số market-cap.', en: 'True. Rising market prices inflate market cap, automatically increasing index weight in overvalued constituents.' },
          hint: { vi: 'Tỷ trọng phụ thuộc trực tiếp vào giá thị trường nhân số cổ phiếu.', en: 'Weight scales directly with market price × shares.' }
        },
        {
          id: 'l1-eq-q5',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'trap',
          prompt: {
            vi: 'Khi định giá một cổ phiếu không trả cổ tức bằng bội số **EV/EBITDA**, định nghĩa đúng của Enterprise Value (EV) là gì?',
            en: 'When valuing a non-dividend-paying firm via **EV/EBITDA**, what is the correct definition of Enterprise Value (EV)?'
          },
          options: [
            { id: 'a', text: { vi: 'Vốn hóa cổ phiếu thường + Giá trị thị trường nợ + Cổ phiếu ưu đãi − Tiền & tương đương tiền.', en: 'Market cap of common equity + Market value of debt + Preferred stock − Cash & equivalents.' }, wrong: null },
            { id: 'b', text: { vi: 'Vốn hóa cổ phiếu thường + Nợ ngắn hạn + Tiền mặt.', en: 'Market cap of common equity + Short-term debt + Cash.' }, wrong: { vi: 'Phải bao gồm cả nợ dài hạn và **trừ** tiền mặt (vì người mua lại doanh nghiệp sẽ nhận luôn lượng tiền đó).', en: 'Total debt must be included and cash must be **subtracted** (acquirers effectively get the cash back).' } },
            { id: 'c', text: { vi: 'Giá trị sổ sách tài sản trừ tổng nợ phải trả.', en: 'Book value of total assets minus total liabilities.' }, wrong: { vi: 'Đó là giá trị sổ sách của vốn chủ sở hữu, không phải Enterprise Value.', en: 'That is book equity, not enterprise value.' } }
          ],
          answer: 'a',
          why: { vi: 'EV phản ánh tổng chi phí thị trường thực sự để thâu tóm toàn bộ hoạt động kinh doanh cốt lõi của công ty sau khi lấy lại lượng tiền mặt sẵn có.', en: 'EV represents the net market price to acquire the entire operating enterprise after netting out cash and marketable securities.' },
          hint: { vi: 'Nếu bạn mua cả công ty, bạn trả tiền mua vốn chủ + gánh nợ, nhưng được giữ lại tiền mặt trong két.', en: 'When buying the whole firm, you pay equity + assume debt, but keep the cash inside.' }
        }
      ],
      flashcards: [
        { id: 'l1-eq-f1', front: { vi: 'Công thức giá Margin Call (vị thế Long)', en: 'Long Margin Call Price Formula' }, back: { vi: '$P_{call} = P_0 \\times (1 - IM)/(1 - MM)$', en: '$P_{call} = P_0 \\times (1 - IM)/(1 - MM)$' }, tag: 'EQ' },
        { id: 'l1-eq-f2', front: { vi: 'Gordon Growth Model (GGM)', en: 'Gordon Growth Model (GGM)' }, back: { vi: '$V_0 = D_1 / (r - g)$ với $D_1 = D_0(1+g)$ và $r > g$.', en: '$V_0 = D_1 / (r - g)$, where $D_1 = D_0(1+g)$ and $r > g$.' }, tag: 'EQ' },
        { id: 'l1-eq-f3', front: { vi: 'Tốc độ tăng trưởng bền vững $g$', en: 'Sustainable Growth Rate $g$' }, back: { vi: '$g = (1 - \\text{Payout}) \\times ROE = b \\times ROE$', en: '$g = (1 - \\text{Payout}) \\times ROE = b \\times ROE$' }, tag: 'EQ' },
        { id: 'l1-eq-f4', front: { vi: 'Justified Leading P/E', en: 'Justified Leading P/E' }, back: { vi: '$P_0 / E_1 = (D_1 / E_1) / (r - g)$', en: '$P_0 / E_1 = (D_1 / E_1) / (r - g)$' }, tag: 'EQ' },
        { id: 'l1-eq-f5', front: { vi: 'Enterprise Value (EV)', en: 'Enterprise Value (EV)' }, back: { vi: '$MV_{Equity} + MV_{Debt} + MV_{Pref} - Cash$', en: '$MV_{Equity} + MV_{Debt} + MV_{Pref} - Cash$' }, tag: 'EQ' }
      ]
    },

    // =========================================================================
    // 7. FIXED INCOME (FI) — 11–14%
    // =========================================================================
    {
      id: 'l1-fi',
      level: 'L1',
      code: 'FI',
      order: 7,
      weight: '11–14%',
      studyMinutes: 120,
      prerequisites: ['l1-quant'],
      labId: 'bonds',
      title: { vi: 'Chứng khoán Thu nhập Cố định', en: 'Fixed Income' },
      summary: {
        vi: 'Định giá trái phiếu, lãi suất spot/forward, Macaulay/Modified/Effective Duration, Convexity, PVBP và rủi ro tín dụng.',
        en: 'Bond pricing, spot/forward rates, Macaulay/Modified/Effective Duration, Convexity, PVBP, and credit risk.'
      },
      los: [
        { vi: 'Định giá trái phiếu trả coupon định kỳ và phân biệt trái phiếu chiết khấu (discount), ngang giá (par), phụ trội (premium).', en: 'Price fixed-rate bonds and relate coupon rate to YTM (discount, par, premium).' },
        { vi: 'Tính toán lãi suất kỳ hạn ngụ ý (implied forward rate) từ đường cong lãi suất giao ngay (spot curve).', en: 'Derive implied forward rates from spot rates using no-arbitrage compounding.' },
        { vi: 'Tính Macaulay Duration, Modified Duration, Effective Duration và xấp xỉ thay đổi giá kết hợp Convexity.', en: 'Compute Macaulay, Modified, and Effective Duration and estimate price changes with Convexity.' },
        { vi: 'Tính tổn thất kỳ vọng (Expected Loss = POD × LGD) và diễn giải lợi suất hiện hành (Current Yield).', en: 'Calculate expected credit loss (POD × LGD) and current yield.' }
      ],
      sections: [
        {
          id: 'l1-fi-s1',
          title: { vi: 'Định giá Trái phiếu, Lãi suất Spot & Forward', en: 'Bond Pricing, Spot & Implied Forward Rates' },
          intuition: {
            vi: 'Giá trái phiếu chuyển động ngược chiều lãi suất thị trường giống như hai đầu một chiếc bập bênh: khi lãi suất mới tăng cao, trái phiếu cũ trả coupon thấp trở nên kém hấp dẫn nên buộc phải giảm giá xuống mức discount để bù lợi suất.',
            en: 'Bond prices and market yields ride opposite ends of a seesaw: when market yields rise, older low-coupon bonds look stingy and must fall to a discount price so buyers still earn the market yield.'
          },
          eli5: {
            vi: 'Bạn cầm tờ giấy hứa trả lãi $6\\%$/năm. Bỗng ngân hàng ra sổ tiết kiệm lãi $8\\%$/năm. Nếu muốn bán lại tờ giấy đó ngay, bạn phải giảm giá nó xuống dưới mệnh giá ($\\$947.58$ thay vì $\\$1{,}000$) để người mua chịu lấy.',
            en: 'You hold an IOU paying $6\\%$ while banks suddenly offer $8\\%$. To sell your IOU today, you have to discount its price below face value ($\\$947.58$ instead of $\\$1{,}000$).'
          },
          standard: {
            vi: 'Mối quan hệ cơ bản: Coupon $>$ YTM $\\Rightarrow$ **Premium** ($P > 1{,}000$); Coupon $=$ YTM $\\Rightarrow$ **Par** ($P = 1{,}000$); Coupon $<$ YTM $\\Rightarrow$ **Discount** ($P < 1{,}000$). Giá trái phiếu có thể tính bằng **YTM** (một lãi suất duy nhất) hoặc chính xác không có arbitrage bằng chuỗi **Spot rates** ($z_1, z_2, \\dots, z_N$). **Implied Forward Rate** $f(1,1)$ là lãi suất 1 năm bắt đầu từ năm 1 sao cho đầu tư 2 năm theo $z_2$ cho đúng bằng đầu tư 1 năm theo $z_1$ rồi tái đầu tư theo $f(1,1)$.',
            en: 'Core relation: Coupon $>$ YTM $\\Rightarrow$ **Premium**; Coupon $=$ YTM $\\Rightarrow$ **Par**; Coupon $<$ YTM $\\Rightarrow$ **Discount**. Bonds can be priced with a single **YTM** or arbitrage-free with period-specific **spot rates** ($z_1, z_2, \\dots, z_N$). The **implied forward rate** $f(1,1)$ equates locking in $z_2$ for 2 years with rolling $z_1$ into $f(1,1)$.'
          },
          expert: {
            vi: 'Cần nắm rõ **Flat Price (Clean Price)** vs. **Full Price (Dirty Price)**: $Full = Flat + Accrued\\ Interest$. Thị trường niêm yết Clean Price để tránh cú nhảy răng cưa giả vào ngày trả coupon, nhưng người mua thực sự thanh toán **Full/Dirty Price**. Ngoài ra, trên bảng câu hỏi định giá trái phiếu bán niên (semiannual), luôn nhớ chia đôi coupon năm, chia đôi YTM, và nhân đôi số năm $N$!',
            en: 'Remember **Clean (Flat) Price** vs. **Dirty (Full) Price**: $Full = Flat + Accrued\\ Interest$. Quotes use Clean Price to avoid saw-tooth drops on coupon dates, yet buyers settle at the **Dirty Price**. For semiannual bonds, always halve the coupon and YTM and double the period count $N$!'
          },
          keyPoints: [
            { vi: 'Bập bênh giá trái phiếu: $YTM \\uparrow \\implies P \\downarrow$ (quan hệ lồi — convex).', en: 'Bond seesaw: $YTM \\uparrow \\implies P \\downarrow$ (strictly convex curve).' },
            { vi: 'Nếu đường cong spot rate dốc lên (normal curve), forward rate luôn nằm **phía trên** spot rate.', en: 'Under an upward-sloping spot curve, forward rates sit **above** spot rates.' },
            { vi: 'Khi thời gian trôi gần đáo hạn (pull to par), cả trái phiếu discount lẫn premium đều hội tụ về mệnh giá.', en: 'As maturity nears (**pull to par**), both discount and premium bonds converge toward face value.' }
          ]
        },
        {
          id: 'l1-fi-s2',
          title: { vi: 'Duration, Convexity & Rủi ro Tín dụng', en: 'Duration, Convexity & Credit Risk' },
          intuition: {
            vi: 'Duration là "cần gạt đo độ nhạy lãi suất": nó cho biết nếu lãi suất nhích $1\\%$, giá trái phiếu sẽ giật ngược bao nhiêu phần trăm. Nhưng đường cong giá–lợi suất bị uốn cong chứ không thẳng, nên **Convexity** chính là miếng đệm chỉnh lại sai số uốn cong đó — càng cao càng có lợi cho người cầm trái phiếu!',
            en: 'Duration is your interest-rate sensitivity gauge—the slope linking yield shifts to percentage price moves. Because the true price–yield curve bends upward, **Convexity** captures the curvature bonus that helps bondholders on BOTH big rallies and selloffs!'
          },
          eli5: {
            vi: 'Trái phiếu kỳ hạn dài (30 năm) giống chiếc cần câu dài — chỉ cần rung nhẹ lãi suất ở tay cầm là đầu cần giá dao động cực mạnh! Trái phiếu 1 năm giống chiếc đũa ngắn, hầu như không rung mấy.',
            en: 'A 30-year bond is like a long fishing pole—tiny yield wiggles make the tip whip wildly. A 1-year bond is a chopstick that barely moves.'
          },
          standard: {
            vi: '**Macaulay Duration** ($MacD$) là thời gian thu hồi dòng tiền bình quân gia quyền theo hiện giá (tính bằng năm); với trái phiếu zero-coupon, $MacD = T$. **Modified Duration** ($ModD = MacD / (1+y)$) đo độ nhạy phần trăm giá trái phiếu theo biến động YTM. Đối với trái phiếu **có quyền chọn kèm theo** (callable/putable) khiến dòng tiền thay đổi khi lãi suất đổi, BẮT BUỘC dùng **Effective Duration** ($EffDur = (V_- - V_+)/(2 V_0 \\Delta y)$). Kết hợp bậc hai: $\\%\\Delta P \\approx -ModD(\\Delta y) + \\frac{1}{2} \\text{Conv}(\\Delta y)^2$.',
            en: '**Macaulay Duration** ($MacD$) is the PV-weighted average time to receive cash flows (equals $T$ for zero-coupon bonds). **Modified Duration** ($ModD = MacD / (1+y)$) measures percent price sensitivity to yield changes. Whenever embedded options (callable/putable) alter cash flows, you MUST use **Effective Duration** ($EffDur = (V_- - V_+)/(2 V_0 \\Delta y)$). Second-order estimate: $\\%\\Delta P \\approx -ModD(\\Delta y) + \\frac{1}{2}\\text{Conv}(\\Delta y)^2$.'
          },
          expert: {
            vi: 'Để quản trị rủi ro đô-la của danh mục trái phiếu, dùng **Money Duration** ($= ModD \\times \\text{Full Price}$) và **Price Value of a Basis Point (PVBP/BPV)** $= ModD \\times P \\times 0.0001$. Lưu ý trái phiếu **callable** có thể xuất hiện **negative convexity** khi lãi suất rơi sát coupon (giá bị chặn trần bởi giá mua lại call price). Về rủi ro tín dụng: **Expected Loss (EL)** $= POD \\times LGD = POD \\times (1 - \\text{Recovery Rate})$.',
            en: 'Risk desks track **Money Duration** ($ModD \\times P_{full}$) and **PVBP/DV01** ($ModD \\times P \\times 0.0001$). Note that **callable bonds** exhibit **negative convexity** near the call trigger as upside price gains get capped. For credit risk, **Expected Loss** $= POD \\times LGD = POD \\times (1 - \\text{Recovery Rate})$.'
          },
          keyPoints: [
            { vi: 'Duration tăng khi: kỳ hạn $T$ dài hơn, coupon rate thấp hơn, hoặc YTM thấp hơn.', en: 'Duration rises with longer maturity, lower coupon rate, or lower YTM.' },
            { vi: 'Convexity dương luôn **có lợi** cho nhà đầu tư (giá tăng nhiều hơn khi lãi giảm, giảm ít hơn khi lãi tăng).', en: 'Positive convexity is ALWAYS beneficial (bigger gains when yields drop, smaller losses when yields rise).' },
            { vi: 'Bắt buộc dùng **Effective Duration** cho trái phiếu callable, putable và MBS.', en: 'Always use **Effective Duration** for callable bonds, putable bonds, and MBS.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Định giá Trái phiếu Trả Coupon Đều', en: 'Fixed-Rate Bond Price' },
          tex: 'P = \\sum_{t=1}^{N} \\frac{PMT}{(1 + y)^t} + \\frac{FV}{(1 + y)^N}',
          say: { vi: 'Giá trái phiếu bằng tổng hiện giá các khoản coupon cộng hiện giá mệnh giá đáo hạn.', en: 'Bond price equals the present value of all periodic coupons plus the present value of par at maturity.' },
          variables: {
            vi: '$PMT$: coupon mỗi kỳ; $FV$: mệnh giá ($1{,}000$); $y$: YTM mỗi kỳ; $N$: tổng số kỳ trả lãi.',
            en: '$PMT$: periodic coupon; $FV$: par value ($1{,}000$); $y$: periodic YTM; $N$: total periods.'
          },
          ba2plus: { vi: 'N = 6, I/Y = 4, PMT = 30, FV = 1000 → CPT PV → -947.58', en: 'N = 6, I/Y = 4, PMT = 30, FV = 1000 → CPT PV → -947.58' }
        },
        {
          name: { vi: 'Lãi suất Kỳ hạn Ngụ ý f(1,1)', en: 'Implied 1-Year Forward Rate f(1,1)' },
          tex: 'f(1,1) = \\frac{(1 + z_2)^2}{1 + z_1} - 1',
          say: { vi: 'f của 1 phẩy 1 bằng một cộng spot rate 2 năm bình phương, chia cho một cộng spot rate 1 năm, trừ 1.', en: 'f of 1 comma 1 equals one plus the 2-year spot rate squared, divided by one plus the 1-year spot rate, minus 1.' },
          variables: {
            vi: '$z_1, z_2$: lãi suất giao ngay (spot rates) kỳ hạn 1 năm và 2 năm.',
            en: '$z_1, z_2$: 1-year and 2-year zero-coupon spot rates.'
          }
        },
        {
          name: { vi: 'Xấp xỉ Thay đổi Giá với ModD & Convexity', en: 'Duration–Convexity Price Approximation' },
          tex: '\\%\\Delta P \\approx -ModD \\cdot (\\Delta y) + \\frac{1}{2} \\cdot \\text{Conv} \\cdot (\\Delta y)^2',
          say: { vi: 'Phần trăm thay đổi giá xấp xỉ bằng trừ Modified Duration nhân delta y, cộng một phần hai Convexity nhân delta y bình phương.', en: 'Percent price change approximates minus Modified Duration times delta y, plus one-half Convexity times delta y squared.' },
          variables: {
            vi: '$ModD = MacD / (1+y)$; $\\Delta y$: thay đổi lợi suất dạng thập phân (ví dụ $+100\\text{ bps} = +0.01$).',
            en: '$ModD = MacD / (1+y)$; $\\Delta y$: yield shift in decimals ($+100\\text{ bps} = +0.01$).'
          }
        },
        {
          name: { vi: 'Effective Duration & Expected Credit Loss', en: 'Effective Duration & Expected Loss' },
          tex: 'EffDur = \\frac{V_- - V_+}{2 V_0 \\Delta y}, \\qquad EL = POD \\times (1 - RR)',
          say: { vi: 'Effective Duration bằng V trừ trừ V cộng chia hai lần V 0 nhân delta y; tổn thất kỳ vọng bằng xác suất vỡ nợ nhân một trừ tỷ lệ thu hồi.', en: 'Effective duration equals V minus minus V plus divided by 2 times V zero times delta y; expected loss equals POD times one minus recovery rate.' },
          variables: {
            vi: '$V_-, V_+$: giá khi đường cong lợi suất dịch xuống/lên $\\Delta y$; $POD$: xác suất vỡ nợ; $RR$: tỷ lệ thu hồi (recovery rate).',
            en: '$V_-, V_+$: bond values after shifting benchmark curve down/up by $\\Delta y$; $POD$: default probability; $RR$: recovery rate.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Định giá Trái phiếu Coupon Bán niên (Discount Bond)', en: 'Pricing a Semiannual Coupon Bond' },
          problem: {
            vi: 'Trái phiếu mệnh giá $\\$1{,}000$, kỳ hạn $3$ năm, coupon $6\\%$/năm trả **bán niên**, đang giao dịch ở $YTM = 8\\%$/năm. Tính giá trái phiếu.',
            en: 'A 3-year $\\$1{,}000$ par bond pays a $6\\%$ **semiannual** coupon and yields $8\\%$ (APR). Find the bond price.'
          },
          steps: [
            { text: { vi: 'Quy đổi thông số bán niên: $N = 3 \\times 2 = 6$, $PMT = 60/2 = \\$30$, $y = 8\\%/2 = 4\\%$.', en: 'Semiannual inputs: $N = 6$, $PMT = \\$30$, $y = 4\\%$.' }, why: { vi: 'Mọi thông số phải cùng đơn vị kỳ trả lãi bán niên.', en: 'Align periods, coupon, and yield to semiannual frequency.' } },
            { text: { vi: '$P = 30 \\times \\frac{1 - (1.04)^{-6}}{0.04} + \\frac{1{,}000}{(1.04)^6} = 157.26 + 790.31 = \\$947.58$.', en: '$P = 157.26 + 790.31 = \\$947.58$.' }, why: { vi: 'Vì Coupon ($6\\%$) $<$ YTM ($8\\%$), trái phiếu giao dịch ở mức **discount** ($< \\$1{,}000$).', en: 'Coupon $<$ YTM confirms the bond trades at a discount.' } }
          ],
          answer: { vi: '$\\$947.58$ (discount bond)', en: '$\\$947.58$ (discount bond)' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính Macaulay Duration, Modified Duration & Xấp xỉ Convexity', en: 'Macaulay/Modified Duration & Convexity Check' },
          problem: {
            vi: 'Trái phiếu mệnh giá $\\$1{,}000$, kỳ hạn $3$ năm, coupon $6\\%$/năm trả **hàng năm**, đang giao dịch đúng mệnh giá ($YTM = 6\\%$). Tính $MacD$, $ModD$, Convexity ($=9.891$) và ước tính $\\%\\Delta P$ nếu YTM tăng $+100\\text{ bps}$ (so với giá chính xác).',
            en: 'A 3-year $\\$1{,}000$ par bond pays a $6\\%$ **annual** coupon at $YTM = 6\\%$ (par). Compute $MacD$, $ModD$, and estimate $\\%\\Delta P$ for a $+100\\text{ bps}$ jump using Convexity $= 9.891$ vs. the exact repriced change.'
          },
          steps: [
            { text: { vi: 'PV từng dòng tiền: $t=1: 56.60$; $t=2: 53.40$; $t=3: 890.00$ (Tổng $= 1{,}000.00$).', en: 'Cash-flow PVs: $t=1: 56.60$; $t=2: 53.40$; $t=3: 890.00$ (Sum $= 1{,}000$).' }, why: { vi: 'Kiểm tra par bond luôn có tổng PV $= 1{,}000$.', en: 'Confirms par pricing at $YTM = \\text{coupon}$.' } },
            { text: { vi: '$MacD = \\frac{1(56.60) + 2(53.40) + 3(890.00)}{1{,}000} = 2.8334$ năm; $ModD = \\frac{2.8334}{1.06} = 2.6730$.', en: '$MacD = 2.8334$ yrs; $ModD = 2.8334 / 1.06 = 2.6730$.' }, why: { vi: 'Vì trả coupon, $MacD < 3$ năm.', en: 'Interim coupons pull $MacD$ below maturity.' } },
            { text: { vi: 'Xấp xỉ $+100\\text{ bps}$: $-2.6730(0.01) + 0.5(9.891)(0.01)^2 = -2.6730\\% + 0.0495\\% = -2.6236\\%$.', en: 'Approx: $-2.6730\\% + 0.0495\\% = -2.6236\\%$.' }, why: { vi: 'Convexity làm giảm bớt mức lỗ dự báo so với dùng Duration đơn thuần.', en: 'Convexity cushions the estimated loss slightly.' } },
            { text: { vi: 'Định giá lại chính xác tại $7\\%$: $P = \\$973.76 \\implies \\%\\Delta P = -2.6243\\%$ (sai số chỉ $0.0007\\%$!).', en: 'Exact reprice at $7\\%$: $P = \\$973.76 \\implies -2.6243\\%$ (error $< 0.001\\%$!).' }, why: { vi: 'Xấp xỉ bậc 2 cực kỳ sát giá thực tế.', en: 'Second-order adjustment nails the true price change.' } }
          ],
          answer: { vi: '$MacD = 2.8334$, $ModD = 2.6730$, Approx $= -2.62\\%$ (Exact $= -2.62\\%$)', en: '$MacD = 2.8334$, $ModD = 2.6730$, Approx $= -2.62\\%$ (Exact $= -2.62\\%$)' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Implied Forward Rate & Effective Duration/Convexity', en: 'Implied Forward Rate & Effective Duration' },
          problem: {
            vi: '(a) Cho $z_1 = 4.0\\%$ và $z_2 = 5.0\\%$, tính $f(1,1)$. (b) Một trái phiếu có $V_0 = 100.00$; nếu lãi suất dịch xuống $50\\text{ bps}$ thì $V_- = 102.40$, nếu tăng $50\\text{ bps}$ thì $V_+ = 97.80$. Tính $EffDur$ và $EffConv$.',
            en: '(a) Given $z_1 = 4.0\\%$ and $z_2 = 5.0\\%$, compute $f(1,1)$. (b) A bond has $V_0 = 100.00$; $V_- = 102.40$ ($-50\\text{ bps}$) and $V_+ = 97.80$ ($+50\\text{ bps}$). Compute $EffDur$ and $EffConv$.'
          },
          steps: [
            { text: { vi: '(a) $f(1,1) = \\frac{1.05^2}{1.04} - 1 = \\frac{1.1025}{1.04} - 1 = 6.01\\%$.', en: '(a) $f(1,1) = 1.05^2 / 1.04 - 1 = 6.01\\%$.' }, why: { vi: 'Kiểm tra nhanh: gần đúng $2(5\\%) - 4\\% = 6.0\\%$.', en: 'Quick check: $2(5\\%) - 4\\% = 6\\%$.' } },
            { text: { vi: '(b) $EffDur = \\frac{102.40 - 97.80}{2(100)(0.005)} = \\frac{4.60}{1.00} = 4.60$.', en: '(b) $EffDur = 4.60 / 1.00 = 4.60$.' }, why: { vi: 'Cứ mỗi $1\\%$ dịch chuyển đường lợi suất, giá trái phiếu đổi khoảng $4.60\\%$.', en: 'About $4.60\\%$ price change per $100\\text{ bps}$ curve shift.' } },
            { text: { vi: '$EffConv = \\frac{102.40 + 97.80 - 2(100)}{100(0.005)^2} = \\frac{0.20}{0.0025} = 80.00$.', en: '(b) $EffConv = 0.20 / 0.0025 = 80.00$.' }, why: { vi: 'Convexity dương cho thấy mức tăng ($+2.40$) lớn hơn mức giảm ($-2.20$).', en: 'Positive convexity: upside ($+2.40$) exceeds downside ($-2.20$).' } }
          ],
          answer: { vi: '$f(1,1) = 6.01\\%$; $EffDur = 4.60$; $EffConv = 80.00$', en: '$f(1,1) = 6.01\\%$; $EffDur = 4.60$; $EffConv = 80.00$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Quên Nhân Đôi / Chia Đôi cho Trái phiếu Bán niên', en: 'Semiannual Bond Scaling Trap' },
          body: { vi: 'Đa số trái phiếu doanh nghiệp Mỹ trả coupon **6 tháng/lần**. Nhớ luôn: $N \\times 2$, $PMT / 2$, và sau khi bấm `CPT I/Y` trên BA II Plus thì **phải nhân đôi** để ra YTM năm!', en: 'US corporate bonds pay semiannually: double $N$, halve $PMT$, and **double `I/Y`** when reading annual YTM off the BA II Plus.' }
        },
        {
          type: 'trick',
          title: { vi: 'Mẹo Ước Lượng Forward Rate Không Cần Máy Tính', en: 'Mental Forward Rate Shortcut' },
          body: { vi: '$f(1,1) \\approx 2 z_2 - z_1$. Nếu $z_1 = 4\\%$ và $z_2 = 5\\%$, đáp án chắc chắn quanh $6\\%$ (chính xác $6.01\\%$).', en: '$f(1,1) \\approx 2 z_2 - z_1$. Easy sanity check against algebraic slips!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Đường cong Ngang Bằng: Tái đầu tư vs. Rủi ro Giá', en: 'Duration Gap: Reinvestment vs. Price Risk' },
          body: { vi: 'Nếu **Investment Horizon $>$ MacD**, rủi ro **tái đầu tư** (lãi suất giảm) trội hơn. Nếu **Investment Horizon $<$ MacD**, rủi ro **giá** (lãi suất tăng) trội hơn. Khi **Horizon $=$ MacD**, hai rủi ro triệt tiêu nhau (immunization)!', en: 'Horizon $>$ MacD $\\Rightarrow$ reinvestment risk dominates. Horizon $<$ MacD $\\Rightarrow$ price risk dominates. Horizon $=$ MacD $\\Rightarrow$ immunized!' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-fi-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: {
            vi: 'Một trái phiếu có xác suất vỡ nợ $POD = 2.5\\%$ và tỷ lệ thu hồi khi vỡ nợ $RR = 40\\%$. Tính **Expected Loss (EL)** theo phần trăm (làm tròn 2 chữ số thập phân).',
            en: 'A corporate bond carries a probability of default $POD = 2.5\\%$ and recovery rate $RR = 40\\%$. Compute the **Expected Loss (EL)** in percent (2 decimals).'
          },
          answer: 1.50,
          tolerance: 0.05,
          unit: '%',
          why: { vi: '$LGD = 1 - RR = 60\\%$. $EL = POD \\times LGD = 2.5\\% \\times 0.60 = 1.50\\%$.', en: '$LGD = 1 - 0.40 = 60\\%$; $EL = 2.5\\% \\times 60\\% = 1.50\\%$.' },
          hint: { vi: 'Nhớ nhân POD với **Loss Given Default** $(1 - RR)$, KHÔNG nhân với RR!', en: 'Multiply POD by LGD $(1 - RR)$, not by RR!' }
        },
        {
          id: 'l1-fi-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Trái phiếu mệnh giá $\\$1{,}000$, coupon $6\\%$/năm ($\\$60$/năm), đang giao dịch tại giá $\\$947.58$. Tính **Current Yield** theo phần trăm (làm tròn 2 chữ số thập phân).',
            en: 'A $\\$1{,}000$ par bond with a $6\\%$ annual coupon ($\\$60$/yr) trades at $\\$947.58$. Compute its **Current Yield** in percent (2 decimals).'
          },
          answer: 6.33,
          tolerance: 0.05,
          unit: '%',
          why: { vi: '$Current\\ Yield = Annual\\ Coupon / Flat\\ Price = 60 / 947.58 = 6.33\\%$. Với discount bond: $Coupon < Current\\ Yield < YTM$.', en: '$Current\\ Yield = 60 / 947.58 = 6.33\\%$. Always verify $Coupon < CY < YTM$ for discount bonds.' },
          hint: { vi: 'Lấy tiền coupon cả năm chia cho giá thị trường hiện tại.', en: 'Divide annual coupon dollars by current market price.' }
        },
        {
          id: 'l1-fi-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Chỉ số đo lường độ nhạy lãi suất nào **bắt buộc** phải dùng cho trái phiếu có quyền mua lại (**callable bond**)?',
            en: 'Which duration measure is **required** to evaluate interest-rate sensitivity of a **callable bond**?'
          },
          options: [
            { id: 'a', text: { vi: 'Effective Duration.', en: 'Effective Duration.' }, wrong: null },
            { id: 'b', text: { vi: 'Macaulay Duration.', en: 'Macaulay Duration.' }, wrong: { vi: 'Macaulay Duration giả định dòng tiền cố định không đổi khi lãi suất thay đổi.', en: 'Macaulay Duration assumes cash flows stay fixed regardless of yield shifts.' } },
            { id: 'c', text: { vi: 'Modified Duration.', en: 'Modified Duration.' }, wrong: { vi: 'Modified Duration không xử lý được tình huống tổ chức phát hành mua lại sớm khi lãi suất giảm.', en: 'Modified Duration cannot model early redemption when yields decline.' } }
          ],
          answer: 'a',
          why: { vi: 'Quyền chọn mua lại làm thay đổi dòng tiền tương lai khi lãi suất biến động; chỉ Effective Duration (định giá lại trên đường cong dịch chuyển) phản ánh đúng thực tế này.', en: 'Embedded options make cash flows path-dependent; Effective Duration captures option-driven changes via repricing.' },
          hint: { vi: 'Dòng tiền của trái phiếu callable có cố định khi lãi suất giảm mạnh không?', en: 'Do callable bond cash flows stay fixed when rates plunge?' }
        },
        {
          id: 'l1-fi-q4',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Đối với trái phiếu không có quyền chọn (option-free), giá ước tính chỉ bằng Modified Duration luôn **thấp hơn** giá thực tế khi lãi suất biến động lớn cả hai chiều (tăng lẫn giảm).',
            en: 'True or False: For an option-free bond, a Modified-Duration-only straight-line estimate always **understates** the true bond price for large yield moves in either direction.'
          },
          answer: true,
          why: { vi: 'Đúng. Vì đường giá–lợi suất uốn cong lên trên (positive convexity), tiếp tuyến thẳng luôn nằm phía dưới đường cong thực tế.', en: 'True. Because positive convexity bends the true price–yield curve upward, the tangent line always lies strictly underneath it.' },
          hint: { vi: 'Hình dung một đường tiếp tuyến phía dưới một đồ thị cong hình chữ U.', en: 'Picture a tangent line drawn underneath a U-shaped curve.' }
        },
        {
          id: 'l1-fi-q5',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: {
            vi: 'Một trái phiếu có $ModD = 2.673$ và giá $\\$1{,}000$. Tính **PVBP** (giá trị thay đổi bằng USD khi YTM thay đổi đúng $1\\text{ bp} = 0.0001$, làm tròn 4 chữ số thập phân).',
            en: 'A bond has $ModD = 2.673$ and price $\\$1{,}000$. Calculate its **PVBP** (dollar move per $1\\text{ bp} = 0.0001$ yield change, 4 decimals).'
          },
          answer: 0.2673,
          tolerance: 0.005,
          unit: '$',
          why: { vi: '$PVBP = ModD \\times P \\times 0.0001 = 2.673 \\times 1{,}000 \\times 0.0001 = \\$0.2673$.', en: '$PVBP = 2.673 \\times 1{,}000 \\times 0.0001 = \\$0.2673$.' },
          hint: { vi: 'Nhân Money Duration ($ModD \\times P$) với $0.0001$.', en: 'Multiply Money Duration by $0.0001$.' }
        }
      ],
      flashcards: [
        { id: 'l1-fi-f1', front: { vi: 'Thứ tự Coupon / Current Yield / YTM ở Discount Bond', en: 'Coupon / CY / YTM Order (Discount Bond)' }, back: { vi: 'Coupon Rate $<$ Current Yield $<$ YTM (Premium thì ngược lại).', en: 'Coupon Rate $<$ Current Yield $<$ YTM (reverse for premium).' }, tag: 'FI' },
        { id: 'l1-fi-f2', front: { vi: 'Liên hệ Macaulay & Modified Duration', en: 'Macaulay vs. Modified Duration' }, back: { vi: '$ModD = MacD / (1 + y_{\\text{periodic}})$', en: '$ModD = MacD / (1 + y_{\\text{periodic}})$' }, tag: 'FI' },
        { id: 'l1-fi-f3', front: { vi: 'Công thức Implied Forward Rate $f(1,1)$', en: 'Implied Forward Rate $f(1,1)$' }, back: { vi: '$f(1,1) = (1+z_2)^2/(1+z_1) - 1$', en: '$f(1,1) = (1+z_2)^2/(1+z_1) - 1$' }, tag: 'FI' },
        { id: 'l1-fi-f4', front: { vi: 'Expected Credit Loss (EL)', en: 'Expected Credit Loss (EL)' }, back: { vi: '$EL = POD \\times LGD = POD \\times (1 - \\text{Recovery Rate})$', en: '$EL = POD \\times LGD = POD \\times (1 - \\text{Recovery Rate})$' }, tag: 'FI' },
        { id: 'l1-fi-f5', front: { vi: 'Clean Price vs. Dirty Price', en: 'Clean (Flat) vs. Dirty (Full) Price' }, back: { vi: '$Dirty\\ Price = Clean\\ Price + Accrued\\ Interest$.', en: '$Dirty\\ Price = Clean\\ Price + Accrued\\ Interest$.' }, tag: 'FI' }
      ]
    },

    // =========================================================================
    // 8. DERIVATIVES (DER) — 5–8%
    // =========================================================================
    {
      id: 'l1-deriv',
      level: 'L1',
      code: 'DER',
      order: 8,
      weight: '5–8%',
      studyMinutes: 85,
      prerequisites: ['l1-quant', 'l1-fi'],
      labId: 'options',
      title: { vi: 'Công cụ Phái sinh', en: 'Derivatives' },
      summary: {
        vi: 'Forward/Futures/Swaps, cấu trúc lợi nhuận quyền chọn, ngang giá Put-Call Parity và mô hình nhị phân 1 kỳ.',
        en: 'Forwards/futures/swaps, option payoffs, put-call parity, and the 1-period binomial model.'
      },
      los: [
        { vi: 'Phân biệt hợp đồng cam kết (forward, futures, swap) với quyền chọn (options) và rủi ro đối tác.', en: 'Contrast forward commitments (forwards, futures, swaps) with contingent claims (options).' },
        { vi: 'Tính giá không arbitrage của hợp đồng kỳ hạn ($F_0$) và giá trị thị trường (MTM) trong kỳ hạn.', en: 'Compute no-arbitrage forward price ($F_0$) and mark-to-market forward value.' },
        { vi: 'Áp dụng Put-Call Parity ($c + PV(X) = p + S$) để định giá quyền chọn và tạo danh mục tổng hợp.', en: 'Apply put-call parity ($c + PV(X) = p + S$) to price options and construct synthetics.' },
        { vi: 'Định giá quyền chọn mua kiểu Âu bằng mô hình nhị phân 1 kỳ với xác suất trung hòa rủi ro.', en: 'Price a European call option via the 1-period binomial model using risk-neutral probabilities.' }
      ],
      sections: [
        {
          id: 'l1-deriv-s1',
          title: { vi: 'Forward, Futures, Swaps & Định giá Không Arbitrage', en: 'Forwards, Futures, Swaps & No-Arbitrage Pricing' },
          intuition: {
            vi: 'Định giá phái sinh KHÔNG đoán giá tương lai tăng hay giảm! Thay vào đó, nó dựa trên nguyên lý **không có bữa trưa miễn phí (no-arbitrage)**: nếu bạn có thể tự "tự chế" ra kết quả y hệt bằng cách vay tiền mua tài sản giao ngay hôm nay, thì giá hợp đồng kỳ hạn phải đúng bằng chi phí đó.',
            en: 'Derivatives pricing NEVER guesses where the stock is headed! It enforces **no-arbitrage**: if borrowing cash to buy and carry the underlying creates the exact same payoff, the forward price must equal that exact carry cost.'
          },
          eli5: {
            vi: 'Nếu một cổ phiếu đang giá $\\$100$ và lãi vay phi rủi ro là $5\\%$/năm, thì thỏa thuận mua nó sau 6 tháng chắc chắn phải có giá xấp xỉ $\\$102.47$ — đắt hơn đúng bằng tiền lãi giữ nó trong 6 tháng.',
            en: 'If a non-dividend stock costs $\\$100$ today and interest is $5\\%$, locking in a 6-month forward purchase must cost $\\$102.47$—today’s price plus 6 months of financing.'
          },
          standard: {
            vi: '**Forwards** (OTC, tùy biến, có rủi ro đối tác, thanh toán cuối kỳ) khác **Futures** (sàn giao dịch chuẩn hóa, ký quỹ & hạch toán theo ngày **daily mark-to-market** qua clearinghouse). Một **Interest Rate Swap** có thể coi như chuỗi các hợp đồng kỳ hạn lãi suất (FRAs). Giá kỳ hạn không cổ tức: $F_0 = S_0(1 + r)^T$. Nếu tài sản có lợi ích/thu nhập $I$ (cổ tức, coupon) hoặc chi phí lưu kho $C$, ta trừ $PV(I)$ và cộng $PV(C)$ trước khi nhân lãi suất.',
            en: '**Forwards** are customized OTC contracts carrying counterparty risk and settling at maturity; **Futures** are exchange-traded, standardized, and settled daily (**mark-to-market**) through a clearinghouse. **Swaps** resemble bundles of FRAs. Without benefits/costs, $F_0 = S_0(1+r)^T$; with cash benefits $I$ and storage costs $C$, $F_0 = (S_0 - PV(I) + PV(C))(1+r)^T$.'
          },
          expert: {
            vi: 'Lưu ý sự khác biệt giữa **Forward Price ($F_0$)** và **Forward Value ($V_t$)**: tại thời điểm ký kết ($t=0$), $V_0 = 0$ (hai bên không trả tiền cho nhau). Khi thời gian trôi tới $t$, giá kỳ hạn mới trên thị trường đổi thành $F_t$; giá trị của vị thế **Long Forward** là $V_t = (F_t - F_0)/(1 + r)^{T-t} = S_t - F_0/(1+r)^{T-t}$. Nếu lãi suất và giá tài sản cơ sở tương quan dương, giá **Futures** sẽ nhỉnh hơn nhẹ so với **Forward** nhờ tái đầu tư lãi ký quỹ hàng ngày.',
            en: 'Never confuse **Forward Price ($F_0$)** with **Forward Value ($V_t$)**: at initiation, $V_0 = 0$. Later at $t$, the long forward’s value is $V_t = (F_t - F_0)/(1+r)^{T-t} = S_t - F_0/(1+r)^{T-t}$. When asset prices correlate positively with interest rates, **futures** slightly outperform **forwards** due to daily settlement reinvestment.'
          },
          keyPoints: [
            { vi: 'Tại thời điểm ký kết ($t=0$), giá trị hợp đồng Forward/Futures/Swap luôn bằng **0**.', en: 'At initiation ($t=0$), forward, futures, and par swap values all equal **0**.' },
            { vi: 'Định giá phái sinh dùng **lãi suất phi rủi ro ($r_f$)**, KHÔNG phụ thuộc khẩu vị rủi ro của nhà đầu tư.', en: 'Derivatives pricing uses the **risk-free rate**, independent of risk preferences.' },
            { vi: 'Forward/Futures = **nghĩa vụ hai chiều**; Option = **quyền chọn bất đối xứng** (mua phải trả premium).', en: 'Commitments impose symmetric obligations; options grant asymmetric rights for an upfront premium.' }
          ]
        },
        {
          id: 'l1-deriv-s2',
          title: { vi: 'Quyền chọn: Put-Call Parity & Mô hình Nhị phân 1 Kỳ', en: 'Options: Put-Call Parity & 1-Period Binomial Model' },
          intuition: {
            vi: 'Put-Call Parity là "định luật bảo toàn năng lượng" của quyền chọn kiểu Âu: cầm 1 quyền mua + gửi tiết kiệm đúng hiện giá giá thực hiện sẽ luôn cho ra kết quả tiền mặt lúc đáo hạn **y hệt** như cầm 1 cổ phiếu + 1 quyền bán bảo vệ (protective put)!',
            en: 'Put-Call Parity is conservation of energy for European options: a call plus risk-free cash (fiduciary call) produces the **exact same dollar payoff** at expiration as a share plus a put (protective put)—so they MUST cost the same today!'
          },
          eli5: {
            vi: 'Hai cái hộp đóng kín dù bên trong đựng thứ khác nhau nhưng lúc mở ra ngày đáo hạn luôn cho ra số tiền hệt nhau — vậy giá bán hai cái hộp hôm nay bắt buộc phải bằng nhau!',
            en: 'Two sealed boxes that always pay the exact same dollar amount when opened at expiration must carry the exact same price tag today!'
          },
          standard: {
            vi: 'Phương trình **Put-Call Parity** (quyền chọn kiểu Âu, cùng tài sản, cùng $X$, cùng $T$): **$c_0 + \\frac{X}{(1+r)^T} = p_0 + S_0$** (Vế trái = **Fiduciary Call**, Vế phải = **Protective Put**). Mẹo nhớ: "**C**all + **B**ond = **P**ut + **S**tock". Với **mô hình nhị phân 1 kỳ (Binomial Model)**, ta tính xác suất trung hòa rủi ro $\\pi_u = \\frac{1 + r - d}{u - d}$, sau đó lấy kỳ vọng payoff chiết khấu theo lãi suất phi rủi ro $r$.',
            en: '**Put-Call Parity** (European, same $X$ and $T$): **$c_0 + \\frac{X}{(1+r)^T} = p_0 + S_0$** (Fiduciary Call $=$ Protective Put). In the **1-period Binomial Model**, compute the risk-neutral up probability $\\pi_u = \\frac{1+r-d}{u-d}$ and discount the expected payoff at $r$.'
          },
          expert: {
            vi: 'Hệ số phòng ngừa (**hedge ratio / delta**) trong mô hình nhị phân 1 kỳ là $h = \\frac{c_u - c_d}{S_u - S_d}$ — cho biết cần mua bao nhiêu cổ phiếu để nhân bản 1 quyền chọn mua (long $h$ shares + vay tiền = 1 long call). Chú ý rằng **xác suất tăng thực tế** ngoài đời hoàn toàn biến mất khỏi công thức định giá nhị phân — chỉ $\\pi_u$ trung hòa rủi ro quyết định giá!',
            en: 'The replicating **hedge ratio** is $h = \\frac{c_u - c_d}{S_u - S_d}$, telling you how many shares replicate one call option. Remarkably, the real-world probability of an up-move drops out completely—only the risk-neutral probability $\\pi_u$ enters option pricing!'
          },
          keyPoints: [
            { vi: 'Mẹo nhớ Put-Call Parity: **C**ow**b**oys **P**ick **S**tocks $\\Rightarrow c + PV(X) = p + S$.', en: 'Mnemonic: **C**all + **B**ond ($PV(X)$) = **P**ut + **S**tock.' },
            { vi: 'Lợi nhuận (Profit) quyền chọn **LUÔN** trừ đi phí quyền chọn (premium); Payoff thì **không** trừ.', en: 'Option **Profit** deducts the premium; **Payoff** ignores the premium.' },
            { vi: 'Với cổ phiếu không cổ tức, không bao giờ tối ưu khi thực hiện sớm **American Call** (vì còn time value).', en: 'It is never optimal to early-exercise an American call on a non-dividend stock (time value remains positive).' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Giá Kỳ hạn Không Arbitrage (Không Cổ tức)', en: 'No-Arbitrage Forward Price' },
          tex: 'F_0 = S_0 (1 + r)^T',
          say: { vi: 'Giá kỳ hạn F 0 bằng giá giao ngay S 0 nhân một cộng lãi suất phi rủi ro r mũ T.', en: 'Forward price F zero equals spot S zero times one plus risk-free rate r to the power T.' },
          variables: {
            vi: '$S_0$: giá giao ngay; $r$: lãi suất phi rủi ro năm; $T$: thời gian tới đáo hạn (năm).',
            en: '$S_0$: spot price; $r$: annual risk-free rate; $T$: time to expiration in years.'
          }
        },
        {
          name: { vi: 'Ngang giá Put-Call Parity (Quyền chọn Âu)', en: 'Put-Call Parity (European Options)' },
          tex: 'c_0 + \\frac{X}{(1 + r)^T} = p_0 + S_0',
          say: { vi: 'Giá quyền chọn mua cộng hiện giá giá thực hiện X bằng giá quyền chọn bán cộng giá cổ phiếu giao ngay.', en: 'Call price plus present value of strike X equals put price plus current stock price.' },
          variables: {
            vi: '$c_0, p_0$: giá call/put kiểu Âu; $X$: giá thực hiện (strike); $S_0$: giá cổ phiếu; $r$: lãi suất phi rủi ro.',
            en: '$c_0, p_0$: European call/put premiums; $X$: strike price; $S_0$: spot price; $r$: risk-free rate.'
          }
        },
        {
          name: { vi: 'Mô hình Nhị phân 1 Kỳ (Binomial Option Pricing)', en: '1-Period Binomial Call Formula' },
          tex: '\\pi_u = \\frac{1 + r - d}{u - d}, \\qquad c_0 = \\frac{\\pi_u c_u + (1 - \\pi_u) c_d}{1 + r}',
          say: { vi: 'Xác suất trung hòa rủi ro pi u bằng một cộng r trừ d chia cho u trừ d; giá call bằng kỳ vọng payoff chiết khấu theo một cộng r.', en: 'Risk-neutral up probability pi u equals one plus r minus d over u minus d; call price equals discounted expected payoff.' },
          variables: {
            vi: '$u, d$: hệ số tăng/giảm ($S_u = uS_0, S_d = dS_0$); $c_u = \\max(0, S_u - X)$; $c_d = \\max(0, S_d - X)$.',
            en: '$u, d$: up/down gross multipliers; $c_u, c_d$: terminal call payoffs in up/down states.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Giá Kỳ hạn Không Arbitrage ($F_0$)', en: 'No-Arbitrage Forward Price' },
          problem: {
            vi: 'Cổ phiếu không trả cổ tức đang giao dịch ở $S_0 = \\$100$, lãi suất phi rủi ro $r = 5\\%$/năm. Tính giá kỳ hạn $F_0$ cho hợp đồng 6 tháng ($T = 0.5$).',
            en: 'A non-dividend stock trades at $S_0 = \\$100$ with risk-free rate $r = 5\\%$. Compute the 6-month ($T = 0.5$) no-arbitrage forward price $F_0$.'
          },
          steps: [
            { text: { vi: '$F_0 = 100 \\times (1.05)^{0.5} = 100 \\times 1.024695 = \\$102.47$.', en: '$F_0 = 100 \\times (1.05)^{0.5} = \\$102.47$.' }, why: { vi: 'Dùng ghép lãi kép chuẩn theo quy ước phái sinh CFA.', en: 'CFA derivatives standard uses annual compounding $(1+r)^T$.' } }
          ],
          answer: { vi: '$\\$102.47$', en: '$\\$102.47$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Định giá Quyền chọn Bán qua Put-Call Parity', en: 'Solving for Put Price via Put-Call Parity' },
          problem: {
            vi: 'Cổ phiếu $S_0 = \\$52$, quyền chọn mua kiểu Âu $1$ năm giá thực hiện $X = \\$50$ đang bán với giá $c_0 = \\$6.50$, $r = 4\\%$. Tính giá lý thuyết của quyền chọn bán $p_0$ tương ứng.',
            en: 'With $S_0 = \\$52$, 1-year European call strike $X = \\$50$ priced at $c_0 = \\$6.50$, and $r = 4\\%$, compute the matching put price $p_0$.'
          },
          steps: [
            { text: { vi: 'Tính hiện giá giá thực hiện: $PV(X) = 50 / 1.04 = \\$48.0769$.', en: '$PV(X) = 50 / 1.04 = \\$48.0769$.' }, why: { vi: 'Không bao giờ dùng thẳng $X = 50$ mà quên chiết khấu!', en: 'Always discount strike $X$ to present value.' } },
            { text: { vi: '$p_0 = c_0 + PV(X) - S_0 = 6.50 + 48.0769 - 52.00 = \\$2.58$.', en: '$p_0 = 6.50 + 48.0769 - 52.00 = \\$2.58$.' }, why: { vi: 'Suy ra từ $c_0 + PV(X) = p_0 + S_0$.', en: 'Direct rearrangement of Put-Call Parity.' } }
          ],
          answer: { vi: '$\\$2.58$', en: '$\\$2.58$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Định giá Call bằng Mô hình Nhị phân 1 Kỳ', en: '1-Period Binomial European Call Pricing' },
          problem: {
            vi: 'Cổ phiếu $S_0 = \\$100$ sau 1 năm có thể tăng lên $S_u = \\$120$ ($u=1.20$) hoặc giảm còn $S_d = \\$85$ ($d=0.85$). Cho $X = \\$105$, $r = 5\\%$. Tính giá quyền chọn mua $c_0$ và hedge ratio $h$.',
            en: 'A stock at $S_0 = \\$100$ moves to $S_u = \\$120$ ($u=1.20$) or $S_d = \\$85$ ($d=0.85$) in 1 year. With $X = \\$105$ and $r = 5\\%$, find call price $c_0$ and hedge ratio $h$.'
          },
          steps: [
            { text: { vi: 'Payoff lúc đáo hạn: $c_u = \\max(0, 120 - 105) = \\$15$; $c_d = \\max(0, 85 - 105) = \\$0$.', en: 'Terminal payoffs: $c_u = 15$; $c_d = 0$.' }, why: { vi: 'Quyền chọn mua không bao giờ có payoff âm.', en: 'Call payoffs are floored at zero.' } },
            { text: { vi: 'Xác suất trung hòa rủi ro: $\\pi_u = \\frac{1.05 - 0.85}{1.20 - 0.85} = \\frac{0.20}{0.35} = 0.5714$.', en: 'Risk-neutral prob: $\\pi_u = 0.20 / 0.35 = 0.5714$.' }, why: { vi: 'Lưu ý $\\pi_d = 1 - \\pi_u = 0.4286$.', en: '$\\pi_d = 1 - 0.5714 = 0.4286$.' } },
            { text: { vi: '$c_0 = \\frac{0.5714(15) + 0.4286(0)}{1.05} = \\frac{8.5714}{1.05} = \\$8.16$. Hedge ratio: $h = \\frac{15 - 0}{120 - 85} = 0.4286$.', en: '$c_0 = 8.5714 / 1.05 = \\$8.16$; $h = 15 / 35 = 0.4286$.' }, why: { vi: 'Mua $0.4286$ cổ phiếu kết hợp bán 1 call tạo danh mục phi rủi ro!', en: 'Holding $0.4286$ shares against 1 short call locks in a risk-free payoff!' } }
          ],
          answer: { vi: '$c_0 = \\$8.16$; $h = 0.4286$', en: '$c_0 = \\$8.16$; $h = 0.4286$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Quên Chiết khấu $X$ trong Put-Call Parity', en: 'Undiscounted Strike Trap' },
          body: { vi: 'Nhiều thí sinh viết nhầm $c + X = p + S$. Đúng phải là $c + \\mathbf{X/(1+r)^T} = p + S$!', en: 'Never forget to discount the strike: it is $PV(X) = X/(1+r)^T$, NOT raw $X$!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Giá trị Hợp đồng Long Forward Đổi Dấu Trong Kỳ', en: 'Long Forward MTM Formula' },
          body: { vi: 'Giá kỳ hạn mới tăng lên ($F_t > F_0$) thì bên **Long Forward đang có lãi** ($V_t > 0$); bên Short Forward lỗ đúng số tiền đó (zero-sum game!).', en: 'If new market forward $F_t > F_0$, the **long** profits and the **short** loses the exact same dollar amount (zero-sum).' }
        },
        {
          type: 'trick',
          title: { vi: 'Xác suất Thực tế Là Nhiễu (Distractor)!', en: 'Real-World Probability Is a Distractor!' },
          body: { vi: 'Nếu đề nhị phân cho thêm "có $70\\%$ khả năng cổ phiếu tăng", hãy **bỏ qua ngay** — định giá nhị phân chỉ dùng $\\pi_u = (1+r-d)/(u-d)$!', en: 'If a binomial problem tosses in "60% chance stock rises," ignore it completely—use only $\\pi_u$!' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-der-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Bạn **mua (long)** một quyền chọn bán (put option) với giá thực hiện $X = \\$60$, trả phí premium $\\$4$. Lúc đáo hạn giá cổ phiếu là $S_T = \\$51$. Tính **lợi nhuận ròng (profit)** bằng USD.',
            en: 'You buy (long) a put option with strike $X = \\$60$ for a $\\$4$ premium. At expiration, $S_T = \\$51$. Compute your net **profit** in USD.'
          },
          answer: 5,
          tolerance: 0.05,
          unit: '$',
          why: { vi: 'Payoff $= \\max(0, 60 - 51) = \\$9$. Profit $= Payoff - Premium = 9 - 4 = +\\$5$.', en: 'Payoff $= 60 - 51 = \\$9$. Profit $= 9 - 4 = +\\$5$.' },
          hint: { vi: 'Đừng quên trừ phí premium $\\$4$ khỏi payoff!', en: 'Remember to subtract the $\\$4$ premium from the payoff!' }
        },
        {
          id: 'l1-der-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: {
            vi: 'Bạn đang giữ vị thế **Long Forward** đã ký ở $F_0 = \\$102$. Hiện còn $0.25$ năm nữa đáo hạn, giá kỳ hạn mới là $F_t = \\$106$, lãi suất phi rủi ro $r = 4\\%$. Tính giá trị MTM $V_t$ của vị thế (làm tròn 2 chữ số thập phân).',
            en: 'You hold a **long forward** initiated at $F_0 = \\$102$. With $0.25$ years remaining, the new market forward is $F_t = \\$106$ at $r = 4\\%$. Compute your forward MTM value $V_t$ (2 decimals).'
          },
          answer: 3.96,
          tolerance: 0.05,
          unit: '$',
          why: { vi: '$V_t = (106 - 102) / (1.04)^{0.25} = 4.00 / 1.009853 = \\$3.96$.', en: '$V_t = (106 - 102) / (1.04)^{0.25} = \\$3.96$.' },
          hint: { vi: 'Chiết khấu khoản chênh $(F_t - F_0)$ về hiện tại theo thời gian còn lại $0.25$ năm.', en: 'Discount $(F_t - F_0)$ back by $0.25$ years at $4\\%$.' }
        },
        {
          id: 'l1-der-q3',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Tại thời điểm ký kết một hợp đồng kỳ hạn không arbitrage, giá trị thị trường ($V_0$) của hợp đồng bằng 0.',
            en: 'True or False: At initiation of a no-arbitrage forward contract, the contract value ($V_0$) equals zero.'
          },
          answer: true,
          why: { vi: 'Đúng. Không bên nào trả tiền cho bên kia khi ký hợp đồng kỳ hạn chuẩn, do đó $V_0 = 0$ dù giá kỳ hạn $F_0 > 0$.', en: 'True. No cash exchanges hands at initiation, so $V_0 = 0$ even though $F_0 > 0$.' },
          hint: { vi: 'Phân biệt **Price ($F_0$)** và **Value ($V_0$)**.', en: 'Separate **Price ($F_0$)** from **Value ($V_0$)**.' }
        },
        {
          id: 'l1-der-q4',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Điểm khác biệt cốt lõi nhất giữa **Futures** và **Forwards** là gì?',
            en: 'What is the most fundamental operational difference between **futures** and **forwards**?'
          },
          options: [
            { id: 'a', text: { vi: 'Futures được chuẩn hóa trên sàn giao dịch và hạch toán ký quỹ hàng ngày (daily mark-to-market) qua trung tâm thanh toán bù trừ.', en: 'Futures are standardized, exchange-traded, and settled daily (mark-to-market) via a clearinghouse.' }, wrong: null },
            { id: 'b', text: { vi: 'Futures chỉ cho phép bên mua có quyền chứ không có nghĩa vụ thực hiện.', en: 'Futures give the buyer a right without an obligation.' }, wrong: { vi: 'Đó là **quyền chọn (options)**; cả futures và forwards đều là nghĩa vụ cam kết.', en: 'That describes **options**; both futures and forwards are binding commitments.' } },
            { id: 'c', text: { vi: 'Futures có rủi ro đối tác cao hơn rất nhiều so với Forwards.', en: 'Futures carry far higher counterparty default risk than forwards.' }, wrong: { vi: 'Ngược lại! Clearinghouse và ký quỹ hàng ngày giúp Futures hầu như loại bỏ rủi ro vỡ nợ đối tác.', en: 'The opposite is true—clearinghouses and daily margin virtually eliminate counterparty risk.' } }
          ],
          answer: 'a',
          why: { vi: 'Cơ chế clearinghouse + mark-to-market hàng ngày giúp giảm mạnh rủi ro tín dụng đối tác và tăng thanh khoản cho hợp đồng Futures.', en: 'Exchange standardization, clearinghouse backing, and daily mark-to-market minimize counterparty risk.' },
          hint: { vi: 'Nhớ đến vai trò của sàn giao dịch và clearinghouse.', en: 'Recall the role of the clearinghouse and daily margin.' }
        },
        {
          id: 'l1-der-q5',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: {
            vi: 'Theo Put-Call Parity ($c + PV(X) = p + S$), một danh mục **Synthetic Short Stock** (mô phỏng vị thế bán khống cổ phiếu) được ghép từ:',
            en: 'Rearranging Put-Call Parity ($c + PV(X) = p + S$), a **synthetic short stock** position equals:'
          },
          options: [
            { id: 'a', text: { vi: 'Short Call + Long Put + Vay $PV(X)$ (short risk-free bond).', en: 'Short Call + Long Put + Borrow $PV(X)$ (short risk-free bond).' }, wrong: null },
            { id: 'b', text: { vi: 'Long Call + Short Put + Cho vay $PV(X)$ (long risk-free bond).', en: 'Long Call + Short Put + Lend $PV(X)$ (long risk-free bond).' }, wrong: { vi: 'Đó là công thức của **Synthetic Long Stock** ($S = c - p + PV(X)$), ngược dấu hoàn toàn.', en: 'That constructs a **synthetic long stock** ($S = c - p + PV(X)$), the exact opposite sign.' } },
            { id: 'c', text: { vi: 'Long Call + Long Put.', en: 'Long Call + Long Put.' }, wrong: { vi: 'Đó là chiến lược biến động **long straddle**, không tái tạo được cổ phiếu bán khống.', en: 'That is a long straddle volatility play, not synthetic short stock.' } }
          ],
          answer: 'a',
          why: { vi: 'Từ $c + PV(X) = p + S$, rút gọn $-S = p - c - PV(X)$: tức là **Long Put ($+p$) + Short Call ($-c$) + Vay $PV(X)$ ($-PV(X)$)**.', en: 'Rearranging $c + PV(X) = p + S$ gives $-S = p - c - PV(X)$: **Long Put + Short Call + Borrow $PV(X)$**.' },
          hint: { vi: 'Chuyển vế $c + PV(X) = p + S$ để cô lập $-S$.', en: 'Isolate $-S$ carefully from $c + PV(X) = p + S$.' }
        }
      ],
      flashcards: [
        { id: 'l1-der-f1', front: { vi: 'Put-Call Parity', en: 'Put-Call Parity' }, back: { vi: '$c_0 + X/(1+r)^T = p_0 + S_0$ (Fiduciary Call = Protective Put).', en: '$c_0 + X/(1+r)^T = p_0 + S_0$ (Fiduciary Call = Protective Put).' }, tag: 'DER' },
        { id: 'l1-der-f2', front: { vi: 'Giá kỳ hạn $F_0$ không cổ tức', en: 'Forward Price $F_0$ (No Income)' }, back: { vi: '$F_0 = S_0(1+r)^T$. Tại $t=0$, giá trị $V_0 = 0$.', en: '$F_0 = S_0(1+r)^T$. At $t=0$, contract value $V_0 = 0$.' }, tag: 'DER' },
        { id: 'l1-der-f3', front: { vi: 'Xác suất trung hòa rủi ro nhị phân $\\pi_u$', en: 'Binomial Risk-Neutral Prob $\\pi_u$' }, back: { vi: '$\\pi_u = (1 + r - d) / (u - d)$', en: '$\\pi_u = (1 + r - d) / (u - d)$' }, tag: 'DER' },
        { id: 'l1-der-f4', front: { vi: 'Hedge Ratio mô hình nhị phân', en: 'Binomial Hedge Ratio' }, back: { vi: '$h = (c_u - c_d) / (S_u - S_d)$', en: '$h = (c_u - c_d) / (S_u - S_d)$' }, tag: 'DER' },
        { id: 'l1-der-f5', front: { vi: 'Lợi nhuận tối đa của Short Put', en: 'Max Profit of Short Put' }, back: { vi: 'Bằng đúng phí **premium** nhận được (xảy ra khi $S_T \\ge X$).', en: 'Limited to the **premium** received (when $S_T \\ge X$).' }, tag: 'DER' }
      ]
    },

    // =========================================================================
    // 9. ALTERNATIVE INVESTMENTS (ALT) — 7–10%
    // =========================================================================
    {
      id: 'l1-alt',
      level: 'L1',
      code: 'ALT',
      order: 9,
      weight: '7–10%',
      studyMinutes: 85,
      prerequisites: ['l1-quant', 'l1-eq'],
      labId: 'portfolio',
      title: { vi: 'Đầu tư Thay thế', en: 'Alternative Investments' },
      summary: {
        vi: 'Private Equity/VC, cấu trúc phí Hedge Fund 2-and-20 (soft/hard hurdle, HWM), bất động sản, hàng hóa và tài sản số.',
        en: 'Private equity/VC, hedge fund 2-and-20 fees (hurdles & HWM), real estate, commodities, and digital assets.'
      },
      los: [
        { vi: 'So sánh đặc điểm thanh khoản, đa dạng hóa và cấu trúc GP/LP của PE/VC, hedge fund, real estate và hạ tầng.', en: 'Contrast liquidity, diversification, and GP/LP structures across PE/VC, hedge funds, real estate, and infrastructure.' },
        { vi: 'Tính chính xác phí quản lý, phí hiệu suất (net of mgmt vs. independent), soft/hard hurdle và High-Water Mark.', en: 'Compute hedge fund management and incentive fees under net/independent, soft/hard hurdle, and HWM clauses.' },
        { vi: 'Tính bội số vốn PE (MOIC), tỷ suất vốn hóa bất động sản (Cap Rate) và giải thích hiệu ứng J-curve.', en: 'Compute PE MOIC, real estate cap rates, and explain the private-equity J-curve.' },
        { vi: 'Giải thích nguồn lợi suất hợp đồng hàng hóa (roll yield, collateral yield) và rủi ro đặc thù của digital assets.', en: 'Explain commodity futures return sources (roll/collateral yield) and digital asset risk characteristics.' }
      ],
      sections: [
        {
          id: 'l1-alt-s1',
          title: { vi: 'Cấu trúc Phí Hedge Fund (2-and-20, Hurdle & HWM)', en: 'Hedge Fund Fee Mechanics (2-and-20, Hurdles & HWM)' },
          intuition: {
            vi: 'Cấu trúc phí **2-and-20** ($2\\%$ phí quản lý + $20\\%$ phí thưởng hiệu suất) nhằm gắn lợi ích của người quản lý quỹ (GP) với nhà đầu tư (LP). Các điều khoản **Hurdle Rate** và **High-Water Mark (HWM)** ngăn GP hưởng thưởng hai lần cho cùng một mức phục hồi từ thua lỗ!',
            en: 'The **2-and-20** fee structure aligns GP incentives with LP gains. **Hurdle rates** and **high-water marks (HWM)** prevent managers from collecting performance bonuses just for digging back out of their own past losses!'
          },
          eli5: {
            vi: 'Giả sử bạn thuê HLV bóng đá: trả lương cứng $2\\%$ mỗi năm dù thắng hay thua; chỉ khi đội thắng vượt mục tiêu (hurdle) và lập kỷ lục điểm số mới (high-water mark) thì mới thưởng thêm $20\\%$.',
            en: 'Pay your coach a $2\\%$ base salary win or lose, plus a $20\\%$ bonus only when the team beats the minimum target (hurdle) AND sets a brand-new record score (high-water mark).'
          },
          standard: {
            vi: 'Luôn đọc kỹ 4 chi tiết trong đề bài Hedge Fund: (1) Phí quản lý $2\\%$ tính trên **beginning AUM** hay **ending AUM**? (2) Phí thưởng $20\\%$ tính **độc lập (independent)** hay **sau khi trừ phí quản lý (net of management fee)**? (3) **Soft hurdle** (nếu vượt hurdle thì tính $20\\%$ trên **toàn bộ lợi nhuận**) vs. **Hard hurdle** (chỉ tính $20\\%$ trên **phần vượt quá hurdle**). (4) **High-Water Mark (HWM)**: giá trị tài sản ròng cao nhất từng đạt được trước đó — quỹ chỉ được thu incentive fee trên phần lợi nhuận **vượt qua HWM**.',
            en: 'Check 4 exact clauses in every hedge fund fee problem: (1) Management fee on **beginning vs. ending AUM**; (2) Incentive fee **independent vs. net of management fee**; (3) **Soft hurdle** (fee applies to the **entire** gain once cleared) vs. **Hard hurdle** (fee applies **only above** the hurdle); (4) **High-Water Mark (HWM)** (incentive fee applies strictly to gains above the prior peak net asset value).'
          },
          expert: {
            vi: 'Thị trường Private Equity (PE) thường dùng **committed capital** (vốn cam kết) để tính management fee chứ không phải invested capital (ngăn GP vội vàng giải ngân bừa bãi), kết hợp **waterfall distribution** (**European/whole-of-fund** ưu tiên LP thu hồi gốc trước vs. **American/deal-by-deal** dễ cần điều khoản **clawback** thu hồi lại carry đã trả sớm nếu các thương vụ sau thua lỗ).',
            en: 'PE funds generally charge management fees on **committed capital** (discouraging rushed deployment) and distribute profits via **waterfall structures**: **European (whole-of-fund)** pays back LPs’ full capital first, whereas **American (deal-by-deal)** accelerates GP carry and typically mandates a **clawback** clause to protect LPs.'
          },
          keyPoints: [
            { vi: 'Soft hurdle = ăn thưởng trên **100% lợi nhuận** nếu vượt rào; Hard hurdle = chỉ trên **phần vượt rào**.', en: 'Soft hurdle rewards on **entire gain** once cleared; hard hurdle rewards **only excess above hurdle**.' },
            { vi: 'HWM bảo vệ nhà đầu tư không bị trả incentive fee lặp lại sau một năm quỹ sụt giảm.', en: 'HWM stops investors from paying incentive fees twice on the same recovered dollar.' },
            { vi: 'Nếu đề ghi "net of management fee", bắt buộc trừ management fee trước rồi mới nhân $20\\%$.', en: '"Net of management fee" means subtract management fee BEFORE multiplying by $20\\%$.' }
          ]
        },
        {
          id: 'l1-alt-s2',
          title: { vi: 'Private Equity, Bất động sản, Hàng hóa & Tài sản Số', en: 'PE/VC, Real Estate, Commodities & Digital Assets' },
          intuition: {
            vi: 'Tài sản thay thế thường kém thanh khoản và khó định giá hàng ngày, nhưng đổi lại mang lại **lợi ích đa dạng hóa** (tương quan thấp với cổ phiếu/trái phiếu niêm yết) và **phần bù thanh khoản (illiquidity premium)**.',
            en: 'Alternatives trade off daily liquidity and easy valuation for **diversification** and potential **illiquidity premiums**.'
          },
          eli5: {
            vi: 'Quỹ Private Equity giống như trồng vườn cao su: 3–4 năm đầu tốn tiền chăm sóc chưa có thu (đường chữ J đi xuống âm), rồi sau khi cải tổ doanh nghiệp và bán ra mới thu lợi nhuận đột biến ở các năm sau.',
            en: 'Private equity resembles planting an orchard: early years drain cash for fees and planting (the J-curve dip) before harvests turn profits steeply positive.'
          },
          standard: {
            vi: 'Hiệu ứng **J-curve** của PE: IRR âm trong vài năm đầu do phí quản lý tính trên vốn cam kết và đầu tư chưa thoái vốn. Bất động sản định giá nhanh bằng **Direct Capitalization**: $Value = NOI / Cap\\ Rate$. Hàng hóa giao dịch qua futures có 3 nguồn lợi suất: **Collateral yield**, **Spot price return**, và **Roll yield** (**Backwardation** khi giá futures thấp hơn spot → roll yield **dương**; **Contango** khi futures cao hơn spot → roll yield **âm**). Tài sản số (Digital Assets / Crypto) hoạt động phi tập trung qua blockchain, biến động cực cao, không có dòng tiền cơ bản truyền thống và tiềm ẩn rủi ro pháp lý/lưu ký.',
            en: 'The PE **J-curve** shows negative early IRRs from upfront fees and capital calls prior to exits. Real estate direct cap values property as $Value = NOI / Cap\\ Rate$. Commodity futures return = Collateral yield + Spot return + **Roll yield** (**backwardation** [$F < S$] creates **positive** roll yield; **contango** [$F > S$] creates **negative** roll yield). Digital assets offer decentralized blockchain settlement but carry extreme volatility, no intrinsic cash flows, and custody/regulatory risk.'
          },
          expert: {
            vi: 'Lưu ý các thiên lệch dữ liệu thường gặp khi phân tích chỉ số Hedge Fund: **Survivorship bias** (loại bỏ quỹ phá sản làm thổi phồng lợi suất lịch sử) và **Backfill / Instant-history bias** (quỹ chỉ tự nguyện nộp dữ liệu sau vài năm lãi đẹp). Ngoài ra, tài sản kém thanh khoản được định giá chậm (appraisal-based pricing) gây ra hiện tượng **smoothed volatility**, khiến Sharpe ratio nhìn đẹp giả tạo và tương quan thấp giả tạo.',
            en: 'Watch for hedge-fund database biases: **survivorship bias** (dead funds dropped) and **backfill/instant-history bias** (managers only report winning track records). Infrequent appraisal pricing also causes **smoothed volatility**, artificially inflating Sharpe ratios and understating true correlations.'
          },
          keyPoints: [
            { vi: 'PE MOIC $= (\\text{Realized Value} + \\text{Unrealized Value}) / \\text{Invested Capital}$ (không tính yếu tố thời gian!).', en: 'MOIC measures total multiple without considering **time** (unlike IRR).' },
            { vi: 'Backwardation ($F < S$) $\\Rightarrow$ **positive** roll yield; Contango ($F > S$) $\\Rightarrow$ **negative** roll yield.', en: 'Backwardation ($F < S$) $\\Rightarrow$ positive roll yield; Contango ($F > S$) $\\Rightarrow$ negative roll yield.' },
            { vi: 'Bất động sản: $Cap\\ Rate = NOI / Property\\ Value$.', en: 'Real Estate: $Cap\\ Rate = NOI / Property\\ Value$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Tổng Phí Quỹ Hedge Fund (2-and-20, Net of Mgmt)', en: 'Hedge Fund Fee (2-and-20, Net of Mgmt)' },
          tex: 'Fee_{tot} = r_m \\cdot AUM_{end} + r_i \\cdot \\max\\left(0, AUM_{end} - AUM_{beg} - Fee_{mgmt}\\right)',
          say: { vi: 'Tổng phí bằng phí quản lý cộng phí thưởng nhân phần lợi nhuận còn lại sau khi đã trừ phí quản lý.', en: 'Total fee equals management fee plus incentive rate times net gain after deducting management fee.' },
          variables: {
            vi: '$r_m$: phí quản lý ($2\\%$); $r_i$: phí hiệu suất ($20\\%$); nếu *independent*, bỏ trừ $Fee_{mgmt}$ trong ngoặc.',
            en: '$r_m$: management fee ($2\\%$); $r_i$: incentive fee ($20\\%$); omit $Fee_{mgmt}$ inside max if *independent*.'
          }
        },
        {
          name: { vi: 'Định giá Bất động sản (Direct Capitalization)', en: 'Real Estate Direct Capitalization' },
          tex: 'V = \\frac{NOI}{Cap\\ Rate}',
          say: { vi: 'Giá trị bất động sản bằng thu nhập hoạt động ròng NOI chia tỷ suất vốn hóa.', en: 'Property value equals Net Operating Income divided by the capitalization rate.' },
          variables: {
            vi: '$NOI$: doanh thu cho thuê trừ chi phí vận hành (chưa trừ lãi vay/khấu hao); $Cap\\ Rate$: tỷ suất vốn hóa.',
            en: '$NOI$: rental income minus operating expenses (before debt service); $Cap\\ Rate$: market cap rate.'
          }
        },
        {
          name: { vi: 'Bội số Đầu tư Private Equity (MOIC)', en: 'Multiple on Invested Capital (MOIC)' },
          tex: 'MOIC = \\frac{\\text{Realized Proceeds} + \\text{Unrealized Value}}{\\text{Total Invested Capital}}',
          say: { vi: 'MOIC bằng tổng giá trị đã thực hiện cộng giá trị chưa thực hiện chia cho tổng vốn đã đầu tư.', en: 'MOIC equals realized proceeds plus unrealized remaining value divided by total invested capital.' },
          variables: {
            vi: 'Đo lường bội số tiền nhân lên nhưng KHÔNG xét đến thời gian nắm giữ như IRR.',
            en: 'Measures gross cash multiple, ignoring cash-flow timing (unlike IRR).'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Phí Hedge Fund 2-and-20 (Net of Management Fee)', en: 'Hedge Fund 2-and-20 (Net of Mgmt Fee)' },
          problem: {
            vi: 'Quỹ hedge fund áp dụng phí $2\\%$ trên **ending AUM** và $20\\%$ incentive fee tính **net of management fee** (không có hurdle). Vốn đầu năm $\\$100\\text{M}$, cuối năm trước phí đạt $\\$120\\text{M}$. Tính tổng phí và lợi suất ròng.',
            en: 'A hedge fund charges $2\\%$ on **ending AUM** and $20\\%$ incentive **net of management fee** (no hurdle). Beginning AUM $= \\$100\\text{M}$; ending pre-fee AUM $= \\$120\\text{M}$. Find total fees and net investor return.'
          },
          steps: [
            { text: { vi: 'Phí quản lý: $120\\text{M} \\times 2\\% = \\$2.40\\text{M}$.', en: 'Management fee: $120 \\times 2\\% = \\$2.40\\text{M}$.' }, why: { vi: 'Tính trên giá trị tài sản cuối năm trước phí.', en: 'Applied to ending pre-fee AUM.' } },
            { text: { vi: 'Lợi nhuận sau phí quản lý: $20 - 2.40 = \\$17.60\\text{M}$. Phí thưởng: $17.60 \\times 20\\% = \\$3.52\\text{M}$.', en: 'Gain net of mgmt: $17.60\\text{M}$. Incentive fee: $17.60 \\times 0.20 = \\$3.52\\text{M}$.' }, why: { vi: 'Nhờ điều khoản net of management fee, GP không thu phí thưởng trên chính tiền phí quản lý.', en: 'Avoids charging incentive fees on the management fee itself.' } },
            { text: { vi: 'Tổng phí $= 2.40 + 3.52 = \\$5.92\\text{M}$. Lợi suất ròng $= (20 - 5.92) / 100 = 14.08\\%$.', en: 'Total fee $= \\$5.92\\text{M}$. Net return $= 14.08/100 = 14.08\\%$.' }, why: { vi: 'Khách hàng thực giữ lại $\\$114.08\\text{M}$.', en: 'Investor ending net wealth is $\\$114.08\\text{M}$.' } }
          ],
          answer: { vi: 'Tổng phí $\\$5.92\\text{M}$; Lợi suất ròng $= 14.08\\%$', en: 'Total fee $\\$5.92\\text{M}$; Net return $= 14.08\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'So sánh Soft Hurdle vs. Hard Hurdle (5%)', en: 'Soft Hurdle vs. Hard Hurdle Comparison' },
          problem: {
            vi: 'Đầu năm $\\$100\\text{M}$, cuối năm $\\$115\\text{M}$ (lãi gộp $15\\%$). Phí $2\\%$ trên ending AUM, $20\\%$ incentive **independent**, hurdle rate $5\\%$. So sánh tổng phí và lợi suất ròng theo **Soft Hurdle** và **Hard Hurdle**.',
            en: 'Beginning AUM $= \\$100\\text{M}$, ending pre-fee $= \\$115\\text{M}$. Fees: $2\\%$ ending AUM, $20\\%$ **independent**, $5\\%$ hurdle. Compare **soft** vs. **hard** hurdle.'
          },
          steps: [
            { text: { vi: 'Phí quản lý (giống nhau): $115 \\times 2\\% = \\$2.30\\text{M}$.', en: 'Mgmt fee (both): $115 \\times 2\\% = \\$2.30\\text{M}$.' }, why: { vi: 'Hurdle chỉ áp dụng cho incentive fee.', en: 'Hurdles only affect incentive fees.' } },
            { text: { vi: '**Soft hurdle**: $15\\% > 5\\%$ → vượt rào, tính $20\\%$ trên toàn bộ $\\$15\\text{M}$ $= \\$3.00\\text{M}$. Tổng phí $= \\$5.30\\text{M}$, net $= 9.70\\%$.', en: '**Soft hurdle**: $15\\% > 5\\%$, so $20\\%$ applies to full $\\$15\\text{M}$ $= \\$3.00\\text{M}$. Total $= \\$5.30\\text{M}$, net $= 9.70\\%$.' }, why: { vi: 'Soft hurdle là "cửa bật mở hoàn toàn" khi lợi suất chạm ngưỡng.', en: 'Clearing a soft hurdle unlocks the fee on the entire gain.' } },
            { text: { vi: '**Hard hurdle**: chỉ tính $20\\%$ trên phần vượt $5\\%$ ($\\$10\\text{M}$) $= \\$2.00\\text{M}$. Tổng phí $= \\$4.30\\text{M}$, net $= 10.70\\%$.', en: '**Hard hurdle**: $20\\%$ only on excess above $\\$5\\text{M}$ ($\\$10\\text{M}$) $= \\$2.00\\text{M}$. Total $= \\$4.30\\text{M}$, net $= 10.70\\%$.' }, why: { vi: 'Hard hurdle thân thiện với nhà đầu tư hơn (tiết kiệm được $\\$1.00\\text{M}$).', en: 'Hard hurdle saves the investor $\\$1.00\\text{M}$ in this case.' } }
          ],
          answer: { vi: 'Soft: phí $\\$5.30\\text{M}$ ($9.70\\%$) | Hard: phí $\\$4.30\\text{M}$ ($10.70\\%$)', en: 'Soft: $\\$5.30\\text{M}$ ($9.70\\%$) | Hard: $\\$4.30\\text{M}$ ($10.70\\%$)' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'High-Water Mark (HWM) Qua 3 Năm', en: 'Three-Year High-Water Mark Tracking' },
          problem: {
            vi: 'Quỹ 2-and-20 independent (mgmt trên ending AUM) có HWM. Vốn gốc $\\$100\\text{M}$. Tỷ suất gộp năm 1: $+20\\%$; năm 2: $110/120 - 1$; năm 3: $130/110 - 1$. Tính giá trị tài sản ròng của nhà đầu tư cuối năm 3.',
            en: 'A 2-and-20 independent fund (mgmt on ending AUM) uses a HWM. Starting with $\\$100\\text{M}$, gross fund index moves $100 \\to 120$ (Y1), $120 \\to 110$ (Y2), $110 \\to 130$ (Y3). Compute ending net investor value after Y3.'
          },
          steps: [
            { text: { vi: 'Năm 1: Gross $= 120$; mgmt $= 2.40$; inc $= (120-100)(0.20) = 4.00$. Net $= 113.60$ (**HWM $= \\$113.60\\text{M}$**).', en: 'Y1: Gross $= 120$; mgmt $= 2.40$; inc $= 4.00$. Net $= \\$113.60\\text{M}$ (**HWM $= 113.60$**).' }, why: { vi: 'HWM cập nhật lên mức đỉnh tài sản ròng mới sau phí.', en: 'HWM resets to the highest net value achieved.' } },
            { text: { vi: 'Năm 2: Gross $= 113.60 \\times \\frac{110}{120} = 104.13$; mgmt $= 2.08$; inc $= 0$ (dưới HWM). Net $= 102.05$.', en: 'Y2: Gross $= 104.13$; mgmt $= 2.08$; inc $= 0$ (below HWM). Net $= \\$102.05\\text{M}$.' }, why: { vi: 'Vẫn giữ nguyên HWM ở mức $\\$113.60\\text{M}$!', en: 'HWM remains frozen at $\\$113.60\\text{M}$!' } },
            { text: { vi: 'Năm 3: Gross $= 102.0507 \\times \\frac{130}{110} = 120.6053$; mgmt $= 2.4121$; inc $= (120.6053 - 113.60)(0.20) = 1.4011$. Net $= \\$116.79\\text{M}$.', en: 'Y3: Gross $= 120.6053$; mgmt $= 2.4121$; inc $= (120.6053 - 113.60)(0.20) = 1.4011$. Net $= \\$116.79\\text{M}$.' }, why: { vi: 'Phí thưởng năm 3 chỉ được tính trên phần vượt đỉnh HWM cũ ($\\$113.60\\text{M}$), KHÔNG tính từ $\\$102.05\\text{M}$!', en: 'Y3 incentive fee is charged strictly above the prior $\\$113.60\\text{M}$ HWM, not from $\\$102.05\\text{M}$!' } }
          ],
          answer: { vi: '$\\$116.79\\text{M}$ (so với đỉnh HWM cũ $\\$113.60\\text{M}$)', en: '$\\$116.79\\text{M}$ (above prior HWM $\\$113.60\\text{M}$)' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy HWM Quên Trừ Phí Quản Lý Trước Đó', en: 'HWM Reset Trap' },
          body: { vi: 'Trong bài HWM nhiều năm, quỹ luôn tính từ **giá trị ròng thực tế của nhà đầu tư** (net AUM), và HWM không bao giờ giảm xuống sau một năm lỗ!', en: 'Track the investor’s actual **net** balance year by year—HWM acts as a ratchet and never resets downward after a loss.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Contango vs. Backwardation Nhớ Bằng Hình', en: 'Contango vs. Backwardation Roll Yield' },
          body: { vi: '**Contango** = đường giá futures dốc lên (tương lai đắt hơn hiện tại) → khi hợp đồng gần hết hạn phải **bán rẻ mua đắt** → roll yield **âm**. Backwardation thì ngược lại!', en: 'Contango = upward futures curve (sell cheap expiring, buy pricey next) $\\Rightarrow$ **negative** roll yield. Backwardation = **positive** roll yield.' }
        },
        {
          type: 'exam',
          title: { vi: 'Thiên lệch Dữ liệu Hedge Fund', en: 'Hedge Fund Database Biases' },
          body: { vi: 'Cả **Survivorship bias** và **Backfill bias** đều làm lợi suất lịch sử của chỉ số hedge fund bị **thổi phồng lên (overstated)**!', en: 'Both **survivorship bias** and **backfill bias** artificially **overstate** reported hedge fund index returns.' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-alt-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: {
            vi: 'Một tòa nhà văn phòng tạo $NOI = \\$600{,}000$/năm và có tỷ suất vốn hóa thị trường $Cap\\ Rate = 7.5\\%$. Tính giá trị ước tính của tòa nhà (USD).',
            en: 'An office building produces $NOI = \\$600{,}000$/yr at a market $Cap\\ Rate = 7.5\\%$. Compute its estimated property value in USD.'
          },
          answer: 8000000,
          tolerance: 1000,
          unit: '$',
          why: { vi: '$Value = NOI / Cap\\ Rate = 600{,}000 / 0.075 = \\$8{,}000{,}000$.', en: '$Value = 600{,}000 / 0.075 = \\$8{,}000{,}000$.' },
          hint: { vi: 'Chia thu nhập hoạt động ròng NOI cho Cap Rate.', en: 'Divide NOI by the capitalization rate.' }
        },
        {
          id: 'l1-alt-q2',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Quỹ Private Equity đã giải ngân $\\$60\\text{M}$, đã thoái vốn thu về $\\$80\\text{M}$ và phần còn lại đang định giá $\\$40\\text{M}$. Tính **MOIC**.',
            en: 'A PE fund invested $\\$60\\text{M}$, has distributed $\\$80\\text{M}$ in realized exits, and holds $\\$40\\text{M}$ unrealized value. Compute **MOIC**.'
          },
          answer: 2.00,
          tolerance: 0.02,
          unit: 'x',
          why: { vi: '$MOIC = (80 + 40) / 60 = 120 / 60 = 2.00\\times$.', en: '$MOIC = (80 + 40) / 60 = 2.00\\times$.' },
          hint: { vi: 'Cộng cả phần đã thu về lẫn phần chưa bán rồi chia cho vốn gốc đầu tư.', en: 'Sum realized and unrealized values, then divide by invested capital.' }
        },
        {
          id: 'l1-alt-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Khi một thị trường hàng hóa ở trạng thái **Backwardation** (giá futures thấp hơn giá giao ngay spot), **roll yield** của nhà đầu tư mua (long) hợp đồng futures sẽ:',
            en: 'When a commodity futures curve is in **backwardation** (futures below spot), the **roll yield** for a long futures investor is:'
          },
          options: [
            { id: 'a', text: { vi: 'Dương (positive), vì hợp đồng sắp đáo hạn có xu hướng tăng tiến về giá spot cao hơn.', en: 'Positive, because rolling replaces a higher-priced expiring contract with a cheaper deferred one.' }, wrong: null },
            { id: 'b', text: { vi: 'Âm (negative), vì nhà đầu tư bị lỗ do giá kỳ hạn thấp hơn.', en: 'Negative, because futures sit below spot.' }, wrong: { vi: 'Ngược lại — mua rẻ hơn để giữ vị thế mới rồi để nó tiến lên giá spot tạo roll yield **dương**.', en: 'Opposite — buying deferred contracts at a discount generates **positive** roll yield.' } },
            { id: 'c', text: { vi: 'Luôn bằng 0 nếu không thay đổi lãi suất phi rủi ro.', en: 'Zero unless the risk-free rate changes.' }, wrong: { vi: 'Roll yield xuất phát từ độ dốc đường cong kỳ hạn hàng hóa, không chỉ lãi suất.', en: 'Roll yield depends on the shape of the futures term structure.' } }
          ],
          answer: 'a',
          why: { vi: 'Backwardation thường phản ánh lợi ích nắm giữ vật chất (**convenience yield**) lớn hơn chi phí lưu kho, mang lại roll yield dương cho bên long futures.', en: 'Backwardation (high convenience yield) lets long holders sell high expiring contracts and buy cheaper deferred ones, earning positive roll yield.' },
          hint: { vi: 'Bạn đang bán hợp đồng đắt hay rẻ khi roll sang tháng sau?', en: 'Are you selling high and buying low when rolling forward?' }
        },
        {
          id: 'l1-alt-q4',
          type: 'truefalse',
          difficulty: 'standard',
          errorCategory: 'trap',
          prompt: {
            vi: 'Đúng hay Sai: Với cùng mức lợi suất gộp vượt qua ngưỡng hurdle rate $5\\%$, cấu trúc **Hard Hurdle** luôn tạo ra tổng phí cao hơn **Soft Hurdle**.',
            en: 'True or False: Given identical gross returns above a $5\\%$ hurdle rate, a **hard hurdle** always produces higher total fees than a **soft hurdle**.'
          },
          answer: false,
          why: { vi: 'Sai. **Soft hurdle** tính phí trên toàn bộ lợi nhuận ngay khi vượt ngưỡng, nên phí cao hơn **Hard hurdle** (chỉ tính trên phần vượt quá $5\\%$).', en: 'False. A **soft hurdle** charges on the entire gain once cleared, making it costlier than a **hard hurdle**.' },
          hint: { vi: 'So sánh phần nền lợi nhuận bị đánh phí $20\\%$.', en: 'Compare which portion of the gain is taxed at $20\\%$.' }
        },
        {
          id: 'l1-alt-q5',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Hiện tượng **J-curve** trong lợi suất Private Equity chủ yếu do nguyên nhân nào gây ra?',
            en: 'What primarily drives the classic **J-curve** pattern in private equity fund returns?'
          },
          options: [
            { id: 'a', text: { vi: 'Phí quản lý tính sớm trên vốn cam kết và chi phí ban đầu trong khi các khoản đầu tư chưa kịp thoái vốn có lãi.', en: 'Upfront management fees on committed capital and deployment costs occurring before profitable exits materialize.' }, wrong: null },
            { id: 'b', text: { vi: 'Thị trường chứng khoán luôn sụp đổ ngay khi quỹ mới đóng vòng gọi vốn.', en: 'Public equity markets reliably crash after every PE fund close.' }, wrong: { vi: 'J-curve là đặc tính cấu trúc dòng tiền riêng của quỹ PE, không phụ thuộc chu kỳ thị trường.', en: 'The J-curve reflects structural PE fee/exit timing, not equity-market crashes.' } },
            { id: 'c', text: { vi: 'Các khoản đầu tư PE luôn bị pha loãng cổ phần vĩnh viễn.', en: 'PE investments suffer permanent equity dilution.' }, wrong: { vi: 'Nếu luôn lỗ thì đường lợi suất không bao giờ vòng lên cao ở giai đoạn sau.', en: 'Permanent dilution wouldn’t produce the upward rebound of the J-curve.' } }
          ],
          answer: 'a',
          why: { vi: 'Phí ban đầu và vốn giải ngân làm IRR âm trong những năm đầu, sau đó tăng vọt khi doanh nghiệp được cải tổ và bán ra (exits).', en: 'Fees and capital calls drag early IRR negative until mature portfolio exits drive cash inflows sharply higher.' },
          hint: { vi: 'Khi nào phí phát sinh và khi nào lợi nhuận bán công ty về?', en: 'Compare the timing of fee drag vs. exit cash inflows.' }
        }
      ],
      flashcards: [
        { id: 'l1-alt-f1', front: { vi: 'Soft Hurdle vs. Hard Hurdle', en: 'Soft vs. Hard Hurdle' }, back: { vi: 'Soft: phí trên **toàn bộ lợi nhuận** khi vượt rào. Hard: chỉ trên **phần vượt quá** hurdle.', en: 'Soft: fee on **entire gain** once cleared. Hard: fee **only above** hurdle.' }, tag: 'ALT' },
        { id: 'l1-alt-f2', front: { vi: 'Direct Capitalization (Bất động sản)', en: 'Real Estate Direct Cap' }, back: { vi: '$Value = NOI / Cap\\ Rate$.', en: '$Value = NOI / Cap\\ Rate$.' }, tag: 'ALT' },
        { id: 'l1-alt-f3', front: { vi: 'Contango vs. Backwardation', en: 'Contango vs. Backwardation' }, back: { vi: 'Contango ($F > S$): roll yield **âm**. Backwardation ($F < S$): roll yield **dương**.', en: 'Contango ($F > S$): **negative** roll yield. Backwardation ($F < S$): **positive** roll yield.' }, tag: 'ALT' },
        { id: 'l1-alt-f4', front: { vi: 'High-Water Mark (HWM)', en: 'High-Water Mark (HWM)' }, back: { vi: 'Mức tài sản ròng cao nhất trước đó; không thu incentive fee cho tới khi vượt HWM.', en: 'Prior peak net asset value; no incentive fee until regained and surpassed.' }, tag: 'ALT' },
        { id: 'l1-alt-f5', front: { vi: 'Clawback Provision (Private Equity)', en: 'PE Clawback Provision' }, back: { vi: 'Cho phép LP thu hồi lại carry đã trả sớm cho GP nếu các thương vụ sau thua lỗ.', en: 'Lets LPs reclaim excess early GP carry if subsequent deals lose money.' }, tag: 'ALT' }
      ]
    },

    // =========================================================================
    // 10. PORTFOLIO MANAGEMENT (PM) — 8–12%
    // =========================================================================
    {
      id: 'l1-pm',
      level: 'L1',
      code: 'PM',
      order: 10,
      weight: '8–12%',
      studyMinutes: 105,
      prerequisites: ['l1-quant', 'l1-eq', 'l1-fi'],
      labId: 'portfolio',
      title: { vi: 'Quản lý Danh mục Đầu tư', en: 'Portfolio Management' },
      summary: {
        vi: 'Rủi ro & lợi suất 2 tài sản, đa dạng hóa, đường biên hiệu quả, CML/SML, CAPM, Sharpe/Treynor/Jensen/M² và nền tảng IPS.',
        en: 'Two-asset risk/return, diversification, efficient frontier, CML/SML, CAPM, Sharpe/Treynor/Jensen/M², and IPS basics.'
      },
      los: [
        { vi: 'Tính lợi suất kỳ vọng và độ lệch chuẩn danh mục 2 tài sản; giải thích lợi ích đa dạng hóa khi $\\rho < +1$.', en: 'Compute 2-asset portfolio expected return and volatility and explain diversification when $\\rho < +1$.' },
        { vi: 'Phân biệt rủi ro hệ thống (systematic) vs. phi hệ thống (unsystematic), đường CML và đường SML.', en: 'Distinguish systematic vs. unsystematic risk and contrast the CML with the SML.' },
        { vi: 'Áp dụng mô hình CAPM để tính beta, lợi suất yêu cầu, và đánh giá hiệu suất qua Sharpe, Treynor, Jensen’s Alpha và M².', en: 'Apply CAPM to calculate beta and evaluate performance using Sharpe, Treynor, Jensen’s alpha, and M².' },
        { vi: 'Tóm tắt cấu trúc một Investment Policy Statement (IPS) gồm mục tiêu (risk/return) và 5 ràng buộc (TTLLU).', en: 'Summarize an Investment Policy Statement (IPS): objectives (risk/return) and 5 constraints (TTLLU).' }
      ],
      sections: [
        {
          id: 'l1-pm-s1',
          title: { vi: 'Đa dạng hóa, Đường biên Hiệu quả, CML & SML', en: 'Diversification, Efficient Frontier, CML & SML' },
          intuition: {
            vi: 'Đa dạng hóa là "bữa trưa miễn phí duy nhất" trong tài chính: ghép các tài sản không đồng pha ($\\rho < +1$) giúp hạ rủi ro tổng thể xuống **thấp hơn** bình quân gia quyền của từng tài sản mà không phải hy sinh lợi suất kỳ vọng!',
            en: 'Diversification is finance’s only free lunch: combining assets with $\\rho < +1$ pushes portfolio volatility strictly **below** the weighted average of individual volatilities without sacrificing expected return!'
          },
          eli5: {
            vi: 'Nếu bạn vừa bán kem mùa hè vừa bán áo mưa: trời nắng thì kem đắt hàng, trời mưa thì áo mưa chạy hàng — thu nhập cộng lại êm ru hơn hẳn chỉ bán một thứ!',
            en: 'Sell ice cream AND umbrellas: sunny days boost ice cream, rainy days boost umbrellas. Combined income is far smoother than either business alone!'
          },
          standard: {
            vi: 'Tổng rủi ro gồm **Unsystematic Risk** (rủi ro riêng của công ty — có thể xóa bỏ bằng đa dạng hóa nên thị trường KHÔNG trả thưởng) và **Systematic Risk** (rủi ro thị trường chung đo bằng **Beta** — không thể đa dạng hóa nên được định giá trong CAPM). Khi kết hợp tài sản phi rủi ro $R_f$ với danh mục thị trường $M$, ta được **Capital Market Line (CML)** có trục hoành là **độ lệch chuẩn tổng $\\sigma_p$** (chỉ áp dụng cho danh mục đã đa dạng hóa hoàn toàn). **Security Market Line (SML)** biểu diễn phương trình **CAPM** có trục hoành là **Beta ($\\beta$)** (áp dụng cho MỌI tài sản đơn lẻ và danh mục).',
            en: 'Total risk splits into **unsystematic risk** (diversifiable, unrewarded) and **systematic risk** (market risk measured by **beta**, priced in CAPM). Combining $R_f$ with the market portfolio forms the **Capital Market Line (CML)** plotting $E(R)$ against **total volatility $\\sigma_p$** (only efficient, fully diversified portfolios sit on it). The **Security Market Line (SML)** graphs **CAPM** against **beta ($\\beta$)** and prices **every** asset and portfolio.'
          },
          expert: {
            vi: 'Lưu ý: **Beta** $= \\text{Cov}(R_i, R_M) / \\text{Var}(R_M) = \\rho_{i,M} \\cdot (\\sigma_i / \\sigma_M)$. Nếu một cổ phiếu có lợi suất kỳ vọng nằm **phía trên** đường SML, nó đang bị **định giá thấp (undervalued)** (Jensen’s Alpha $> 0$ → khuyến nghị Mua). Khi so sánh **hiệu suất**: dùng **Sharpe** và **M²** cho **danh mục tổng thể** (vì chia cho $\\sigma_p$); dùng **Treynor** và **Jensen’s Alpha** cho **tài sản con nằm trong danh mục lớn đã đa dạng hóa** (vì chia/chỉnh theo $\\beta_p$).',
            en: '**Beta** $= \\rho_{i,M} (\\sigma_i / \\sigma_M)$. Any asset plotting **above** the SML is **undervalued** (positive Jensen’s alpha $\\Rightarrow$ Buy). Pick the right metric for the job: **Sharpe** and **M²** rank **total standalone portfolios** (using $\\sigma_p$); **Treynor** and **Jensen’s Alpha** rank **sub-portfolios inside a well-diversified total portfolio** (using $\\beta_p$).'
          },
          keyPoints: [
            { vi: 'Hệ số tương quan $\\rho = +1$: không có bất kỳ lợi ích đa dạng hóa nào; $\\rho = -1$: có thể triệt tiêu rủi ro về 0!', en: '$\\rho = +1$: zero diversification benefit; $\\rho = -1$: portfolio risk can theoretically hit zero!' },
            { vi: 'Trục hoành CML = $\\sigma_p$ (tổng rủi ro); Trục hoành SML = $\\beta_p$ (rủi ro hệ thống).', en: 'CML x-axis = $\\sigma_p$ (total risk); SML x-axis = $\\beta_p$ (systematic risk).' },
            { vi: 'Danh mục nằm **trên** SML = undervalued ($\\alpha > 0$); **dưới** SML = overvalued ($\\alpha < 0$).', en: 'Above SML = undervalued ($\\alpha > 0$); below SML = overvalued ($\\alpha < 0$).' }
          ]
        },
        {
          id: 'l1-pm-s2',
          title: { vi: 'Thước đo Hiệu suất & Nền tảng IPS (RRTTLLU)', en: 'Performance Metrics & IPS Basics (RRTTLLU)' },
          intuition: {
            vi: 'So sánh lợi suất thô mà bỏ qua rủi ro là vô nghĩa — kiếm $15\\%$ với biến động cực lớn có thể kém hấp dẫn hơn kiếm $11\\%$ êm ái. Các thước đo điều chỉnh rủi ro (Sharpe, Treynor, M², Jensen) chuẩn hóa mọi chiến lược về cùng một thước đo công bằng.',
            en: 'Comparing raw returns without risk is meaningless—15% on a rollercoaster can be worse than 11% smoothly. Risk-adjusted ratios put every manager on a fair common scale.'
          },
          eli5: {
            vi: 'Sharpe giống như "số km đi được trên mỗi lít xăng rủi ro". **M²** còn dễ hiểu hơn: nó tự động chỉnh độ liều của bạn bằng đúng độ liều của thị trường xem bạn kiếm lời nhiều hay ít hơn chỉ số chung!',
            en: 'Sharpe is "miles per gallon of risk." **M²** adjusts your portfolio’s risk dial to match the market index so you can compare returns straight in percentage points!'
          },
          standard: {
            vi: '**Sharpe Ratio** $= (R_p - R_f) / \\sigma_p$ (dùng tổng rủi ro). **M-squared ($M^2$)** $= R_f + Sharpe_p \\times \\sigma_M$; $M^2\\ \\text{alpha} = M^2 - R_M$ (giữ nguyên thứ hạng như Sharpe nhưng đọc bằng `%`). **Treynor Ratio** $= (R_p - R_f) / \\beta_p$. **Jensen’s Alpha** $= R_p - [R_f + \\beta_p(R_M - R_f)]$. Bản tuyên bố chính sách đầu tư **IPS** là kim chỉ nam của mọi nhà quản lý danh mục, gồm **Objectives** (Return & Risk: phân biệt **Ability** vs. **Willingness** chấp nhận rủi ro) và 5 ràng buộc **TTLLU** (**T**ime horizon, **T**axes, **L**iquidity, **L**egal/regulatory, **U**nique circumstances).',
            en: '**Sharpe** $= (R_p - R_f)/\\sigma_p$; **$M^2$** $= R_f + Sharpe_p \\cdot \\sigma_M$ (same ranking as Sharpe, expressed in `%`); **Treynor** $= (R_p - R_f)/\\beta_p$; **Jensen’s Alpha** $= R_p - [R_f + \\beta_p(R_M - R_f)]$. An **IPS** anchors portfolio decisions via **Objectives** (Return & Risk: **ability** vs. **willingness**) and 5 constraints (**TTLLU**: Time horizon, Taxes, Liquidity, Legal, Unique).'
          },
          expert: {
            vi: 'Khi đánh giá khách hàng tư nhân có mâu thuẫn giữa **khả năng chịu rủi ro (ability)** (tài chính khách quan) và **sẵn lòng chịu rủi ro (willingness)** (tâm lý chủ quan), quy tắc chuẩn của CFA là **luôn chọn mức THẤP HƠN** giữa hai yếu tố! (Ví dụ: giàu nhưng sợ mất tiền thì không được đầu tư mạo hiểm; nghèo nhưng thích liều lĩnh cũng phải kìm lại để bảo vệ thanh khoản.)',
            en: 'When **ability** (objective financial capacity) conflicts with **willingness** (subjective psychological comfort), the prudent CFA mandate is to tilt toward the **more conservative (lower)** of the two.'
          },
          keyPoints: [
            { vi: 'Sharpe & M² xếp hạng giống hệt nhau (chỉ dùng cho danh mục tổng thể / standalone).', en: 'Sharpe and M² always produce identical rankings (total-risk basis).' },
            { vi: 'Treynor & Jensen’s Alpha dùng $\\beta$ (cho thành phần trong danh mục đã đa dạng hóa).', en: 'Treynor and Jensen’s Alpha use $\\beta$ (systematic-risk basis).' },
            { vi: 'Ability vs. Willingness mâu thuẫn $\\Rightarrow$ chọn mức rủi ro **thấp hơn**.', en: 'Ability vs. Willingness conflict $\\Rightarrow$ always constrain risk to the **lower** level.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Độ lệch chuẩn Danh mục 2 Tài sản', en: '2-Asset Portfolio Standard Deviation' },
          tex: '\\sigma_p = \\sqrt{w_1^2 \\sigma_1^2 + w_2^2 \\sigma_2^2 + 2 w_1 w_2 \\sigma_1 \\sigma_2 \\rho_{1,2}}',
          say: { vi: 'Độ lệch chuẩn danh mục bằng căn bậc hai của tổng w 1 bình phương sigma 1 bình phương cộng w 2 bình phương sigma 2 bình phương cộng hai lần w 1 w 2 sigma 1 sigma 2 rho 1 2.', en: 'Portfolio standard deviation equals the square root of w 1 squared sigma 1 squared plus w 2 squared sigma 2 squared plus 2 w 1 w 2 sigma 1 sigma 2 rho 1 2.' },
          variables: {
            vi: '$w_1, w_2$: tỷ trọng ($w_1+w_2=1$); $\\sigma_1, \\sigma_2$: độ lệch chuẩn từng tài sản; $\\rho_{1,2}$: hệ số tương quan ($-1 \\le \\rho \\le +1$).',
            en: '$w_1, w_2$: weights; $\\sigma_1, \\sigma_2$: standard deviations; $\\rho_{1,2}$: correlation.'
          }
        },
        {
          name: { vi: 'CAPM & Beta Tài sản', en: 'CAPM & Asset Beta' },
          tex: 'E(R_i) = R_f + \\beta_i \\left[E(R_M) - R_f\\right], \\qquad \\beta_i = \\rho_{i,M} \\frac{\\sigma_i}{\\sigma_M}',
          say: { vi: 'Lợi suất kỳ vọng theo CAPM bằng lãi suất phi rủi ro cộng beta nhân phần bù rủi ro thị trường.', en: 'Expected return equals the risk-free rate plus beta times the equity market risk premium.' },
          variables: {
            vi: '$R_f$: lãi suất phi rủi ro; $E(R_M) - R_f$: phần bù rủi ro thị trường; $\\beta_i$: độ nhạy với thị trường.',
            en: '$R_f$: risk-free rate; $E(R_M) - R_f$: market risk premium; $\\beta_i$: systematic risk sensitivity.'
          }
        },
        {
          name: { vi: 'Sharpe Ratio & M-Squared ($M^2$)', en: 'Sharpe Ratio & M-Squared ($M^2$)' },
          tex: 'SR_p = \\frac{R_p - R_f}{\\sigma_p}, \\qquad M^2 = R_f + SR_p \\cdot \\sigma_M',
          say: { vi: 'Sharpe bằng lợi suất vượt trội chia độ lệch chuẩn; M bình phương bằng lãi suất phi rủi ro cộng Sharpe nhân độ lệch chuẩn thị trường.', en: 'Sharpe equals excess return over volatility; M-squared equals risk-free rate plus Sharpe times market volatility.' },
          variables: {
            vi: '$R_p - R_f$: excess return; $\\sigma_p, \\sigma_M$: độ lệch chuẩn danh mục và thị trường.',
            en: '$R_p - R_f$: excess return; $\\sigma_p, \\sigma_M$: portfolio and market volatilities.'
          }
        },
        {
          name: { vi: 'Treynor Ratio & Jensen’s Alpha', en: 'Treynor Ratio & Jensen’s Alpha' },
          tex: 'T_p = \\frac{R_p - R_f}{\\beta_p}, \\qquad \\alpha_p = R_p - \\left[R_f + \\beta_p (R_M - R_f)\\right]',
          say: { vi: 'Treynor bằng lợi suất vượt trội chia beta; Jensen’s Alpha bằng lợi suất thực tế trừ lợi suất yêu cầu theo CAPM.', en: 'Treynor equals excess return over beta; Jensen’s alpha equals realized return minus CAPM required return.' },
          variables: {
            vi: '$\\beta_p$: rủi ro hệ thống của danh mục; $\\alpha_p > 0$ nằm trên đường SML.',
            en: '$\\beta_p$: portfolio beta; $\\alpha_p > 0$ plots above the SML.'
          }
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Lợi suất & Độ lệch chuẩn Danh mục 2 Tài sản', en: 'Two-Asset Portfolio Return & Risk' },
          problem: {
            vi: 'Tài sản A: $w_A = 60\\%$, $E(R_A) = 10\\%$, $\\sigma_A = 16\\%$. Tài sản B: $w_B = 40\\%$, $E(R_B) = 6\\%$, $\\sigma_B = 8\\%$. Hệ số tương quan $\\rho_{AB} = 0.25$. Tính $E(R_p)$ và $\\sigma_p$.',
            en: 'Asset A: $w_A = 60\\%$, $E(R_A) = 10\\%$, $\\sigma_A = 16\\%$. Asset B: $w_B = 40\\%$, $E(R_B) = 6\\%$, $\\sigma_B = 8\\%$. Correlation $\\rho_{AB} = 0.25$. Find $E(R_p)$ and $\\sigma_p$.'
          },
          steps: [
            { text: { vi: '$E(R_p) = 0.60(10\\%) + 0.40(6\\%) = 6.0\\% + 2.4\\% = 8.40\\%$.', en: '$E(R_p) = 0.60(10\\%) + 0.40(6\\%) = 8.40\\%$.' }, why: { vi: 'Lợi suất kỳ vọng luôn là trung bình gia quyền tuyến tính.', en: 'Expected return is always a linear weighted average.' } },
            { text: { vi: '$\\sigma_p^2 = (0.60 \\times 0.16)^2 + (0.40 \\times 0.08)^2 + 2(0.60)(0.40)(0.16)(0.08)(0.25) = 0.009216 + 0.001024 + 0.001536 = 0.011776$.', en: '$\\sigma_p^2 = 0.009216 + 0.001024 + 0.001536 = 0.011776$.' }, why: { vi: 'Cộng đủ cả 2 thành phần phương sai và 1 thành phần hiệp phương sai.', en: 'Sum both squared terms plus the covariance cross-term.' } },
            { text: { vi: '$\\sigma_p = \\sqrt{0.011776} = 10.85\\%$ (thấp hơn trung bình cộng gia quyền $12.80\\%$!).', en: '$\\sigma_p = \\sqrt{0.011776} = 10.85\\%$ (below weighted average $12.80\\%$!).' }, why: { vi: 'Chính phần chênh $1.95\\%$ là lợi ích đa dạng hóa thực tế!', en: 'That $1.95\\%$ drop is pure diversification benefit!' } }
          ],
          answer: { vi: '$E(R_p) = 8.40\\%$; $\\sigma_p = 10.85\\%$', en: '$E(R_p) = 8.40\\%$; $\\sigma_p = 10.85\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'CAPM, Beta, Sharpe, Treynor & Jensen’s Alpha', en: 'Full Performance Toolkit (CAPM, Sharpe, Treynor, Jensen)' },
          problem: {
            vi: 'Một danh mục có $\\beta_p = 1.20$ (với cổ phiếu tương đương có $\\rho_{i,M} = 0.80, \\sigma_i = 24\\%, \\sigma_M = 16\\%$), lợi suất thực đạt $R_p = 12.2\\%$, $\\sigma_p = 20\\%$, $R_f = 3\\%$, và $E(R_M) = 9\\%$. Kiểm tra $\\beta$, tính CAPM, Jensen’s Alpha, Sharpe và Treynor.',
            en: 'For a portfolio with $\\beta_p = 1.20$ (note: $\\rho=0.80, \\sigma_i=24\\%, \\sigma_M=16\\% \\Rightarrow \\beta=1.20$), realized $R_p = 12.2\\%$, $\\sigma_p = 20\\%$, $R_f = 3\\%$, and $R_M = 9\\%$, calculate CAPM required return, Jensen’s alpha, Sharpe, and Treynor.'
          },
          steps: [
            { text: { vi: 'Kiểm tra beta: $\\beta = 0.80 \\times (24\\% / 16\\%) = 1.20$.', en: 'Verify beta: $0.80 \\times (24/16) = 1.20$.' }, why: { vi: 'Tỷ số độ lệch chuẩn nhân tương quan cho ra beta.', en: 'Beta links correlation and relative volatility.' } },
            { text: { vi: 'CAPM: $3\\% + 1.20(9\\% - 3\\%) = 10.20\\%$. Jensen’s Alpha: $12.20\\% - 10.20\\% = +2.00\\%$.', en: 'CAPM: $10.20\\%$. Jensen’s alpha: $12.20\\% - 10.20\\% = +2.00\\%$.' }, why: { vi: 'Alpha dương chứng tỏ danh mục nằm trên đường SML (outperformed).', en: 'Positive alpha places the portfolio above the SML.' } },
            { text: { vi: 'Sharpe: $(12.2 - 3)/20 = 0.460$. Treynor: $(0.122 - 0.03)/1.20 = 0.0767$.', en: 'Sharpe: $9.2/20 = 0.460$. Treynor: $0.092/1.20 = 0.0767$.' }, why: { vi: 'Sharpe chia cho $\\sigma_p$, Treynor chia cho $\\beta_p$.', en: 'Sharpe normalizes by total risk; Treynor by systematic risk.' } }
          ],
          answer: { vi: 'CAPM $= 10.20\\%$, $\\alpha_J = +2.00\\%$, Sharpe $= 0.460$, Treynor $= 0.0767$', en: 'CAPM $= 10.20\\%$, $\\alpha_J = +2.00\\%$, Sharpe $= 0.460$, Treynor $= 0.0767$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'M-Squared ($M^2$) & Phân bổ vốn trên Đường CAL', en: 'M-Squared ($M^2$) & Capital Allocation Line (CAL)' },
          problem: {
            vi: '(a) Quỹ P đạt $R_p = 12.6\\%$, $\\sigma_p = 16\\%$. Thị trường có $R_M = 9\\%$, $\\sigma_M = 12\\%$, $R_f = 3\\%$. Tính $M^2$ và $M^2\\ \\text{alpha}$. (b) Trên đường CAL kết hợp $75\\%$ danh mục rủi ro ($E=10\\%, \\sigma=16\\%$) và $25\\%$ tài sản phi rủi ro ($R_f = 4\\%$), tính $E(R_{CAL})$ và $\\sigma_{CAL}$.',
            en: '(a) Fund P returns $R_p = 12.6\\%$ with $\\sigma_p = 16\\%$; market returns $R_M = 9\\%$ with $\\sigma_M = 12\\%$; $R_f = 3\\%$. Find $M^2$ and $M^2$ alpha. (b) On a CAL mixing $75\\%$ risky ($E=10\\%, \\sigma=16\\%$) and $25\\%$ T-bills ($R_f = 4\\%$), compute $E(R_{CAL})$ and $\\sigma_{CAL}$.'
          },
          steps: [
            { text: { vi: '(a) $SR_p = (12.6 - 3)/16 = 0.60$. $M^2 = 3\\% + 0.60 \\times 12\\% = 10.20\\%$. $M^2\\ \\alpha = 10.20\\% - 9.00\\% = +1.20\\%$.', en: '(a) $SR_p = 0.60$; $M^2 = 3\\% + 0.60(12\\%) = 10.20\\%$; $M^2\\ \\alpha = +1.20\\%$.' }, why: { vi: 'Ở cùng mức biến động $12\\%$ như thị trường, Quỹ P vượt trội $1.20\\%$/năm!', en: 'Scaled to market volatility ($12\\%$), Fund P beats the market by $1.20\\%$!' } },
            { text: { vi: '(b) $E(R_{CAL}) = 0.25(4\\%) + 0.75(10\\%) = 8.50\\%$; $\\sigma_{CAL} = 0.75 \\times 16\\% = 12.00\\%$.', en: '(b) $E(R_{CAL}) = 8.50\\%$; $\\sigma_{CAL} = 12.00\\%$.' }, why: { vi: 'Vì $\\sigma_{R_f} = 0$ nên rủi ro danh mục tỷ lệ thuận đúng bằng $w_{risky} \\cdot \\sigma_{risky}$.', en: 'Risk-free bills carry zero volatility and zero covariance.' } }
          ],
          answer: { vi: '$M^2 = 10.20\\%$ ($\\alpha = +1.20\\%$); CAL: $E = 8.50\\%, \\sigma = 12.00\\%$', en: '$M^2 = 10.20\\%$ ($\\alpha = +1.20\\%$); CAL: $E = 8.50\\%, \\sigma = 12.00\\%$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Nhầm lẫn giữa CML và SML', en: 'CML vs. SML Axis Trap' },
          body: { vi: 'Cổ phiếu đơn lẻ kém đa dạng hóa **vẫn nằm trên SML** (nếu định giá đúng), nhưng luôn nằm **bên dưới CML** vì chứa thêm rủi ro phi hệ thống!', en: 'Individual stocks still plot **ON the SML** when fairly priced, yet sit strictly **BELOW the CML** because they carry unrewarded unsystematic risk!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Chọn Đúng Thước Đo: Sharpe/M² vs. Treynor/Jensen', en: 'Metric Selection Guide' },
          body: { vi: 'Nếu là **toàn bộ gia sản** của khách hàng (không còn quỹ nào khác) → chọn **Sharpe / M²**. Nếu là **một quỹ con** ghép thêm vào danh mục đã đa dạng hóa → chọn **Treynor / Jensen’s Alpha**.', en: 'Total standalone wealth $\\Rightarrow$ **Sharpe / M²**. Sub-portfolio inside a diversified pool $\\Rightarrow$ **Treynor / Jensen’s Alpha**.' }
        },
        {
          type: 'exam',
          title: { vi: '5 Ràng buộc IPS — Mnemonic TTLLU', en: 'IPS Constraints — TTLLU' },
          body: { vi: '**T**ime horizon • **T**axes • **L**iquidity • **L**egal/regulatory • **U**nique circumstances (cộng Objectives: **R**eturn, **R**isk → **RRTTLLU**).', en: '**T**ime horizon • **T**axes • **L**iquidity • **L**egal • **U**nique (plus **R**eturn & **R**isk objectives = **RRTTLLU**).' }
        }
      ],
      vignette: null,
      questions: [
        {
          id: 'l1-pm-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: {
            vi: 'Một danh mục gồm $50\\%$ cổ phiếu A ($\\beta = 1.40$), $30\\%$ cổ phiếu B ($\\beta = 0.80$) và $20\\%$ tiền mặt tín phiếu kho bạc ($\\beta = 0$). Tính **Beta của danh mục** (2 chữ số thập phân).',
            en: 'A portfolio allocates $50\\%$ to Stock A ($\\beta = 1.40$), $30\\%$ to Stock B ($\\beta = 0.80$), and $20\\%$ to T-bills ($\\beta = 0$). Compute the **portfolio beta** (2 decimals).'
          },
          answer: 0.94,
          tolerance: 0.02,
          unit: '',
          why: { vi: '$\\beta_p = 0.50(1.40) + 0.30(0.80) + 0.20(0) = 0.70 + 0.24 = 0.94$.', en: '$\\beta_p = 0.70 + 0.24 + 0 = 0.94$.' },
          hint: { vi: 'Beta danh mục luôn là trung bình gia quyền tuyến tính các beta thành phần.', en: 'Portfolio beta is simply the weighted average of constituent betas.' }
        },
        {
          id: 'l1-pm-q2',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Một khách hàng có **khả năng chịu rủi ro (ability)** RẤT CAO nhờ tài sản lớn và thời hạn 30 năm, nhưng **sẵn lòng chịu rủi ro (willingness)** THẤP vì mất ngủ khi thị trường giảm $5\\%$. Nhà tư vấn nên thiết lập hồ sơ rủi ro nào trong IPS?',
            en: 'A wealthy client with a 30-year horizon has **high ability** to bear risk, but **low willingness** (panics on $5\\%$ drops). What overall risk objective belongs in the IPS?'
          },
          options: [
            { id: 'a', text: { vi: 'Thấp / Thận trọng (ưu tiên ràng buộc khắt khe hơn giữa ability và willingness) kèm giáo dục tài chính cho khách hàng.', en: 'Below-average / Conservative (constrained by the lower of ability and willingness), paired with investor education.' }, wrong: null },
            { id: 'b', text: { vi: 'Rất cao (chỉ dựa vào ability vì tài chính khách quan quan trọng hơn tâm lý).', en: 'High (follow objective ability alone and ignore emotions).' }, wrong: { vi: 'Bỏ qua willingness khiến khách hàng hoảng loạn bán tháo đúng đáy thị trường!', en: 'Ignoring willingness triggers panic selling at market bottoms!' } },
            { id: 'c', text: { vi: 'Trung bình bằng đúng trung bình cộng hai yếu tố.', en: 'Average (split the difference halfway).' }, wrong: { vi: 'Quy tắc chuẩn CFA không lấy trung bình mà chọn yếu tố thận trọng hơn để bảo vệ khách hàng.', en: 'CFA guidance takes the more conservative bound, never an average.' } }
          ],
          answer: 'a',
          why: { vi: 'Nguyên tắc thận trọng của IPS: luôn giới hạn rủi ro theo mức **thấp hơn** giữa ability và willingness để ngăn khách hàng phá vỡ kế hoạch đầu tư khi biến động.', en: 'Always anchor risk tolerance to the **lower** of ability and willingness to preserve discipline through drawdowns.' },
          hint: { vi: 'Điều gì xảy ra khi thị trường giảm mạnh nếu bỏ qua yếu tố thấp hơn?', en: 'What happens in a crash if you ignore the weaker link?' }
        },
        {
          id: 'l1-pm-q3',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Đúng hay Sai: Theo mô hình CAPM, nhà đầu tư được thị trường trả phần bù lợi suất cho cả rủi ro hệ thống (systematic) lẫn rủi ro phi hệ thống (unsystematic).',
            en: 'True or False: Under CAPM, investors are compensated with higher expected return for bearing both systematic and unsystematic risk.'
          },
          answer: false,
          why: { vi: 'Sai. Rủi ro phi hệ thống có thể tự triệt tiêu miễn phí bằng đa dạng hóa nên thị trường chỉ trả thưởng cho **rủi ro hệ thống (Beta)**.', en: 'False. Only **systematic risk (beta)** earns an expected return premium because unsystematic risk can be diversified away for free.' },
          hint: { vi: 'Tại sao cổ phiếu có độ lệch chuẩn cao vẫn có thể có lợi suất yêu cầu thấp nếu tương quan thấp?', en: 'Think about why diversifiable risk carries no price tag.' }
        },
        {
          id: 'l1-pm-q4',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Một quỹ đầu tư có lợi suất kỳ vọng nằm **phía trên** đường Security Market Line (SML). Nhận định nào sau đây đúng?',
            en: 'A stock’s expected return plots **above** the Security Market Line (SML). Which conclusion is accurate?'
          },
          options: [
            { id: 'a', text: { vi: 'Cổ phiếu đang bị định giá thấp (undervalued), có Jensen’s Alpha dương — nên Mua.', en: 'The stock is undervalued with positive Jensen’s alpha — Buy signal.' }, wrong: null },
            { id: 'b', text: { vi: 'Cổ phiếu đang bị định giá quá cao (overvalued) — nên Bán.', en: 'The stock is overvalued — Sell signal.' }, wrong: { vi: 'Nằm *phía dưới* SML mới là overvalued (kỳ vọng lợi suất không đủ bù rủi ro beta).', en: 'Plotting *below* the SML signals overvaluation.' } },
            { id: 'c', text: { vi: 'Không thể xảy ra trong bất kỳ thị trường nào vì beta luôn cố định.', en: 'Impossible because beta cannot move.' }, wrong: { vi: 'Thị trường thực tế thường có tài sản tạm thời lệch khỏi SML, tạo cơ hội cho nhà phân tích.', en: 'Temporary mispricings routinely plot off the SML.' } }
          ],
          answer: 'a',
          why: { vi: 'Nằm trên SML nghĩa là lợi suất kỳ vọng **lớn hơn** mức CAPM đòi hỏi ($\\alpha > 0$), tức là giá thị trường hiện tại đang rẻ (undervalued).', en: 'Expected return exceeds CAPM required return ($\\alpha > 0$), indicating undervaluation.' },
          hint: { vi: 'Lợi suất kỳ vọng cao hơn mức công bằng = giá đang rẻ hay đắt?', en: 'If expected return beats fair required return, is the price cheap or expensive?' }
        },
        {
          id: 'l1-pm-q5',
          type: 'multi',
          difficulty: 'exam',
          errorCategory: 'conceptual',
          prompt: {
            vi: 'Chọn TẤT CẢ các yếu tố thuộc 5 ràng buộc (constraints) trong IPS theo chuẩn **TTLLU**:',
            en: 'Select ALL items that belong to the 5 IPS **constraints (TTLLU)**:'
          },
          options: [
            { id: 'a', text: { vi: 'Thanh khoản (Liquidity needs) & Thời hạn đầu tư (Time horizon).', en: 'Liquidity needs & Time horizon.' }, wrong: null },
            { id: 'b', text: { vi: 'Thuế (Taxes), Pháp lý (Legal) & Hoàn cảnh đặc biệt (Unique circumstances).', en: 'Taxes, Legal/regulatory, & Unique circumstances.' }, wrong: null },
            { id: 'c', text: { vi: 'Tỷ suất lợi nhuận mục tiêu (Return objective).', en: 'Return objective.' }, wrong: { vi: 'Return thuộc nhóm **Objectives** (RR), KHÔNG thuộc 5 ràng buộc TTLLU.', en: 'Return is an **Objective**, not one of the 5 constraints.' } },
            { id: 'd', text: { vi: 'Khẩu vị rủi ro (Risk willingness).', en: 'Risk willingness.' }, wrong: { vi: 'Risk cũng thuộc nhóm **Objectives** (RR), KHÔNG thuộc TTLLU.', en: 'Risk is an **Objective**, not a constraint.' } }
          ],
          answer: ['a', 'b'],
          why: { vi: 'IPS tách rõ **2 Objectives** (Return, Risk) và **5 Constraints** (Time horizon, Taxes, Liquidity, Legal, Unique).', en: 'IPS clearly separates 2 **Objectives** (RR) from 5 **Constraints** (TTLLU).' },
          hint: { vi: 'Tách rõ phần Mục tiêu (RR) và phần Ràng buộc (TTLLU).', en: 'Keep Objectives (RR) separate from Constraints (TTLLU).' }
        }
      ],
      flashcards: [
        { id: 'l1-pm-f1', front: { vi: 'Trục hoành của CML vs. SML', en: 'CML vs. SML Horizontal Axis' }, back: { vi: 'CML: tổng rủi ro **$\\sigma_p$**. SML: rủi ro hệ thống **$\\beta_p$**.', en: 'CML: total risk **$\\sigma_p$**. SML: systematic risk **$\\beta_p$**.' }, tag: 'PM' },
        { id: 'l1-pm-f2', front: { vi: 'Công thức Beta từ tương quan $\\rho_{i,M}$', en: 'Beta from Correlation' }, back: { vi: '$\\beta_i = \\rho_{i,M} \\cdot (\\sigma_i / \\sigma_M)$', en: '$\\beta_i = \\rho_{i,M} \\cdot (\\sigma_i / \\sigma_M)$' }, tag: 'PM' },
        { id: 'l1-pm-f3', front: { vi: 'Công thức M-Squared ($M^2$)', en: 'M-Squared ($M^2$) Formula' }, back: { vi: '$M^2 = R_f + [(R_p - R_f)/\\sigma_p] \\cdot \\sigma_M$', en: '$M^2 = R_f + [(R_p - R_f)/\\sigma_p] \\cdot \\sigma_M$' }, tag: 'PM' },
        { id: 'l1-pm-f4', front: { vi: 'Sharpe/M² vs. Treynor/Jensen dùng khi nào?', en: 'Sharpe/M² vs. Treynor/Jensen Use Case' }, back: { vi: 'Standalone/tổng danh mục: Sharpe & M². Tài sản con trong danh mục đa dạng: Treynor & Jensen.', en: 'Standalone: Sharpe/M². Sub-portfolio: Treynor/Jensen.' }, tag: 'PM' },
        { id: 'l1-pm-f5', front: { vi: 'Cấu trúc IPS (RRTTLLU)', en: 'IPS Framework (RRTTLLU)' }, back: { vi: 'Return, Risk | Time horizon, Taxes, Liquidity, Legal, Unique.', en: 'Return, Risk | Time horizon, Taxes, Liquidity, Legal, Unique.' }, tag: 'PM' }
      ]
    }
  ]
};
