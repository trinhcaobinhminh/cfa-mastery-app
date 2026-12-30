window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

window.CFAMastery.DATA.levels.L2 = {
  id: 'L2',
  name: { vi: 'CFA Cấp độ II', en: 'CFA Level II' },
  subtitle: {
    vi: 'Định giá tài sản, phân tích báo cáo chuyên sâu & đề bài tình huống (Item-Set Vignettes)',
    en: 'Asset Valuation, Deep Financial Analysis & Item-Set Vignettes'
  },
  examFormat: {
    vi: '88 câu hỏi trắc nghiệm theo 22 bộ tình huống (vignette), mỗi bộ 4 câu; 2 phiên × 132 phút (tổng 4 giờ 24 phút)',
    en: '88 multiple-choice questions across 22 item-set vignettes (4 questions each); 2 sessions × 132 minutes (4h 24m total)'
  },
  topics: [
    // =========================================================================
    // 1. L2 ETHICS
    // =========================================================================
    {
      id: 'l2-ethics',
      level: 'L2',
      code: 'ETH',
      order: 1,
      weight: '10–15%',
      studyMinutes: 90,
      prerequisites: ['l1-ethics'],
      labId: null,
      title: {
        vi: 'Chuẩn mực Đạo đức & Nghề nghiệp (Ứng dụng Tình huống)',
        en: 'Ethical & Professional Standards (Vignette Application)'
      },
      summary: {
        vi: 'Áp dụng Bộ quy tắc CFA vào tình huống thực tế: phí hoa hồng mềm (soft dollars), lý thuyết mảnh ghép (mosaic theory), giao dịch ưu tiên và tuân thủ GIPS.',
        en: 'Applying the CFA Code & Standards to real-world vignettes: soft dollars, mosaic theory, priority of transactions, and GIPS compliance.'
      },
      los: [
        { vi: 'Phân biệt thông tin trọng yếu chưa công bố (MNPI) với kết luận hợp lệ từ lý thuyết mảnh ghép (mosaic theory).', en: 'Distinguish material nonpublic information (MNPI) from valid conclusions under the mosaic theory.' },
        { vi: 'Đánh giá việc sử dụng hoa hồng mềm (soft dollars) theo nghĩa vụ ủy thác và lợi ích khách hàng (Standard III(A)).', en: 'Evaluate client brokerage (soft dollar) arrangements under loyalty, prudence, and care (Standard III(A)).' },
        { vi: 'Xử lý xung đột lợi ích, phân bổ IPO và thứ tự ưu tiên giao dịch giữa khách hàng, công ty và cá nhân.', en: 'Resolve conflicts of interest, IPO allocations, and priority of transactions across clients, employer, and personal accounts.' },
        { vi: 'Kiểm tra các điều kiện tuyên bố tuân thủ chuẩn GIPS trong trình bày hiệu quả đầu tư.', en: 'Verify conditions required to claim compliance with GIPS standards in performance presentations.' }
      ],
      sections: [
        {
          id: 'l2-eth-sec1',
          title: { vi: 'Lý thuyết Mảnh ghép, Soft Dollars & Giao dịch Công bằng', en: 'Mosaic Theory, Soft Dollars & Fair Dealing' },
          intuition: {
            vi: 'Ở Cấp độ II, đạo đức không hỏi "luật nói gì" mà hỏi "trong áp lực sếp, bạn bè và doanh số, hành động cụ thể này vi phạm điều nào?". Chỉ cần một mắt xích phi công khai trọng yếu bị dùng, cả chuỗi phân tích đều bị nhiễm độc.',
            en: 'At Level II, Ethics tests gray-zone decisions under boss, peer, and revenue pressure. A single piece of material nonpublic information contaminates the trade, whereas combining public facts with nonmaterial nonpublic observations is lawful analysis.'
          },
          eli5: {
            vi: 'Lý thuyết mảnh ghép giống như ghép tranh xếp hình từ các mảnh ai cũng mua được (báo chí, dữ liệu ngành) cộng vài manh mối vụn vặt không mật (đếm xe trước cửa hàng). Soft dollars giống như dùng tiền trả phí môi giới của khách hàng để mua nghiên cứu — chỉ hợp lệ nếu nghiên cứu đó giúp chính khách hàng đó đầu tư tốt hơn, không phải để trả tiền thuê văn phòng.',
            en: 'Mosaic theory is like building a puzzle from public pieces plus harmless non-secret clues (like counting cars in a parking lot). Soft dollars are like using the client’s trading fees to buy research—only ethical if that research genuinely helps manage that client’s investments, not to pay your own office rent.'
          },
          standard: {
            vi: 'Theo **Standard II(A)**, nhà phân tích được phép ghép thông tin công khai với thông tin chưa công khai *không trọng yếu* (nonmaterial nonpublic) để tạo ra kết luận trọng yếu hợp pháp (**mosaic theory**). Ngược lại, **soft dollars** theo **Standard III(A)** chỉ được phép mua sản phẩm/dịch vụ nghiên cứu thực sự hỗ trợ quy trình ra quyết định đầu tư cho khách hàng và phải có công bố rõ ràng; tuyệt đối không dùng để chi trả chi phí vận hành (phần mềm kế toán, tiền thuê, vé máy bay). Với **Standard III(B)** (Fair Dealing), mọi khuyến nghị phải gửi đồng thời cho tất cả khách hàng phù hợp, và tài khoản gia đình có trả phí bình thường vẫn được xem là khách hàng (trừ khi chủ sở hữu có lợi ích kiểm soát cá nhân như tài khoản riêng).',
            en: 'Under **Standard II(A)**, analysts may combine public information with *nonmaterial* nonpublic observations to reach a material conclusion (**mosaic theory**). Under **Standard III(A)**, client brokerage (**soft dollars**) may only purchase research products/services that directly benefit the investment decision-making process and must be disclosed—never overhead expenses (rent, accounting software, travel). Under **Standard III(B)** (Fair Dealing), recommendations must be disseminated fairly, and fee-paying family accounts are treated as regular clients unless the member has beneficial ownership (Standard VI(B)).'
          },
          expert: {
            vi: 'Trong các vignette L2, hãy tách **Standard III(A)** khỏi **Standard V(A)**: trả phí môi giới cao hơn để đổi lấy nghiên cứu là hợp lệ khi đáp ứng "best execution" xét trên tổng giá trị và có sự hỗ trợ đầu tư rõ ràng; tuy nhiên, directed brokerage (khách hàng chỉ định công ty môi giới để trả chi phí của chính khách hàng) phải được phân biệt rạch ròi với soft dollars do công ty quản lý quỹ tự ý dùng cho lợi ích chung. Đối với **GIPS**, tuyên bố tuân thủ phải áp dụng trên **toàn bộ công ty (firm-wide)**, không được chọn lọc từng quỹ ("cherry-picking"), và cấm dùng cụm từ "GIPS-compliant" chỉ cho một chiến lược đơn lẻ hoặc gắn tên CFA Institute làm cơ quan chứng nhận.',
            en: 'In L2 vignettes, separate **Standard III(A)** soft dollars from client-directed brokerage: soft dollars must satisfy best execution in the aggregate and benefit investment decision-making. Remember **GIPS** compliance claims must be **firm-wide**—never applied selectively to a single composite or product—and firms cannot claim endorsement by CFA Institute or use partial compliance wording.'
          },
          keyPoints: [
            { vi: 'Mosaic Theory = Thông tin công khai + Thông tin phi công khai không trọng yếu → hợp pháp.', en: 'Mosaic Theory = Public info + Nonmaterial nonpublic info → permissible.' },
            { vi: 'Soft dollars chỉ được mua nghiên cứu hỗ trợ đầu tư, cấm trả chi phí vận hành của công ty.', en: 'Soft dollars may only buy investment-decision research; firm overhead is prohibited.' },
            { vi: 'Thứ tự ưu tiên giao dịch (VI(B)): Khách hàng → Công ty → Cá nhân (tài khoản có lợi ích kiểm soát).', en: 'Priority of transactions (VI(B)): Clients → Employer → Personal (beneficial ownership).' },
            { vi: 'GIPS áp dụng toàn công ty (firm-wide), tối thiểu 5 năm lịch sử (hoặc từ khi thành lập).', en: 'GIPS applies firm-wide with at least 5 years of history (or since inception).' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Kiểm định Soft Dollars hợp lệ', en: 'Permissible Soft Dollar Test' },
          tex: '\\text{Permissible} = (\\text{Research Benefits Client}) \\land (\\text{Reasonable Commission}) \\land (\\text{Disclosure})',
          say: { vi: 'Hợp lệ khi nghiên cứu giúp ích khách hàng VÀ phí hợp lý VÀ đã công bố', en: 'Permissible equals research benefits client AND reasonable commission AND disclosed' },
          variables: [
            { sym: 'Research', desc: { vi: 'Dịch vụ phân tích phục vụ quyết định đầu tư', en: 'Research assisting investment decisions' } },
            { sym: 'Commission', desc: { vi: 'Chi phí giao dịch tương xứng giá trị dịch vụ', en: 'Brokerage fees commensurate with value' } }
          ]
        },
        {
          name: { vi: 'Lợi suất Composite GIPS (Asset-Weighted)', en: 'GIPS Asset-Weighted Composite Return' },
          tex: 'R_{\\text{comp}} = \\sum_{i=1}^{n} \\left(\\frac{\\text{MV}_{i,\\text{beg}} + \\sum w_{i,t}\\text{CF}_{i,t}}{\\sum_j (\\text{MV}_{j,\\text{beg}} + \\sum w_{j,t}\\text{CF}_{j,t})}\\right) R_i',
          say: { vi: 'Lợi suất danh mục tổng hợp bằng bình quân gia quyền tài sản đầu kỳ điều chỉnh dòng tiền của từng tài khoản', en: 'Composite return is the beginning-market-value plus time-weighted cash-flow weighted average of individual portfolio returns' },
          variables: [
            { sym: 'MV_{i,beg}', desc: { vi: 'Giá trị thị trường đầu kỳ tài khoản i', en: 'Beginning market value of portfolio i' } },
            { sym: 'R_i', desc: { vi: 'Tỷ suất sinh lợi điều chỉnh theo thời gian của tài khoản i', en: 'Time-weighted return of portfolio i' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Phân loại chi phí Soft Dollars', en: 'Classifying Soft Dollar Expenses' },
          problem: {
            vi: 'Quỹ A sử dụng phí giao dịch khách hàng (soft dollars) để trả: (1) dữ liệu định giá trái phiếu từ bên thứ ba (20.000 USD) và (2) chi phí thuê văn phòng mới của bộ phận kế toán (15.000 USD). Đánh giá tính tuân thủ.',
            en: 'Fund A uses client brokerage (soft dollars) to pay for: (1) third-party bond valuation data ($20,000) and (2) rent for a new accounting office ($15,000). Evaluate compliance.'
          },
          steps: [
            { text: { vi: 'Xét khoản (1): dữ liệu định giá trái phiếu phục vụ trực tiếp quá trình ra quyết định đầu tư.', en: 'Evaluate item (1): bond valuation data directly supports the investment decision-making process.' }, why: { vi: 'Đáp ứng tiêu chuẩn hỗ trợ đầu tư theo Standard III(A) nếu phí giao dịch hợp lý và có công bố.', en: 'Satisfies the investment benefit criterion under Standard III(A) assuming reasonable commissions and disclosure.' } },
            { text: { vi: 'Xét khoản (2): tiền thuê văn phòng kế toán là chi phí vận hành nội bộ của công ty quản lý quỹ.', en: 'Evaluate item (2): accounting office rent is an internal firm operating overhead expense.' }, why: { vi: 'Chi phí vận hành không được dùng tiền hoa hồng của khách hàng để chi trả.', en: 'Client brokerage cannot subsidize firm operating overhead.' } }
          ],
          answer: { vi: 'Khoản (1) hợp lệ (nếu công bố và best execution); khoản (2) vi phạm Standard III(A).', en: 'Item (1) is permissible (with disclosure and best execution); item (2) violates Standard III(A).' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Kiểm định Lý thuyết Mảnh ghép', en: 'Testing Mosaic Theory Boundary' },
          problem: {
            vi: 'Lan đọc báo cáo ngành công khai về nhu cầu chip AI tăng mạnh, đồng thời khi đi ăn trưa vô tình nghe CEO của Công ty X nói nhỏ với trợ lý rằng "kết quả quý này vượt dự báo đồng thuận 35% và sẽ công bố ngày mai". Lan khuyến nghị mua ngay. Có phải mosaic theory không?',
            en: 'Lan reads public AI chip demand reports and overhears Company X’s CEO tell an assistant at lunch that "quarterly earnings beat consensus by 35% and will be released tomorrow." Lan immediately issues a Buy rating. Is this mosaic theory?'
          },
          steps: [
            { text: { vi: 'Kiểm tra tính trọng yếu (materiality): lợi nhuận vượt dự báo 35% chắc chắn làm thay đổi giá cổ phiếu.', en: 'Check materiality: a 35% earnings surprise would certainly move the stock price.' }, why: { vi: 'Thông tin trọng yếu chưa công bố (MNPI) không bao giờ được phép sử dụng.', en: 'Material nonpublic information (MNPI) can never be used or acted upon.' } },
            { text: { vi: 'Kiểm tra tính công khai: CEO nói riêng, ngày mai mới công bố chính thức.', en: 'Check public status: spoken privately ahead of tomorrow’s official release.' }, why: { vi: 'Dù vô tình nghe lén (eavesdropping), nhà phân tích vẫn bị cấm giao dịch hoặc khuyến nghị theo Standard II(A).', en: 'Even accidentally overheard MNPI prohibits trading or issuing recommendations under Standard II(A).' } }
          ],
          answer: { vi: 'Không phải mosaic theory — vi phạm Standard II(A) (Material Nonpublic Information).', en: 'Not mosaic theory — violates Standard II(A) (Material Nonpublic Information).' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Phân bổ IPO & Tài khoản Gia đình', en: 'IPO Allocation & Family Accounts' },
          problem: {
            vi: 'An được phân bổ cổ phiếu IPO nóng cho 10 khách hàng. Vì số lượng hạn chế, An phân bổ tỷ lệ cao cho quỹ của mẹ ruột (có trả phí quản lý chuẩn giống khách hàng khác) và bỏ qua 2 khách hàng nhỏ do họ thường phàn nàn. Sau đó An gửi lệnh mua cá nhân sau khi các khách hàng lớn đã khớp lệnh. Chỉ ra các vi phạm.',
            en: 'An receives shares in a hot IPO for 10 clients. Due to oversubscription, she over-allocates to her mother’s regular fee-paying account and skips 2 smaller clients who frequently complain. She then places a personal order after large clients execute. Identify all violations.'
          },
          steps: [
            { text: { vi: 'Ưu ái tài khoản mẹ ruột và bỏ qua 2 khách hàng nhỏ vi phạm Standard III(B) Fair Dealing.', en: 'Favoring her mother’s account and skipping 2 small clients violates Standard III(B) Fair Dealing.' }, why: { vi: 'Phân bổ IPO phải theo tỷ lệ công bằng (pro rata), không được phân biệt đối xử theo quy mô hoặc quan hệ gia đình.', en: 'Oversubscribed IPOs must be allocated pro rata without discriminating against small clients or favoring family.' } },
            { text: { vi: 'Giao dịch cá nhân trước khi tất cả khách hàng phù hợp (kể cả 2 khách hàng nhỏ) có cơ hội hành động vi phạm Standard VI(B).', en: 'Trading personally before all eligible clients (including small ones) have had an opportunity violates Standard VI(B).' }, why: { vi: 'Thứ tự ưu tiên giao dịch yêu cầu mọi khách hàng đều đi trước lợi ích cá nhân.', en: 'Priority of transactions requires all clients to precede personal trades.' } },
            { text: { vi: 'Lưu ý: tài khoản mẹ ruột trả phí bình thường được xem là khách hàng bình thường, KHÔNG được ưu tiên hơn nhưng cũng không bị loại trừ.', en: 'Note: a regular fee-paying family account is treated as a regular client—neither favored nor unfairly excluded.' }, why: { vi: 'Đây là bẫy kinh điển trong đề L2.', en: 'This is a classic CFA Level II Ethics trap.' } }
          ],
          answer: { vi: 'Vi phạm III(B) Fair Dealing (phân bổ IPO không theo tỷ lệ) và VI(B) Priority of Transactions.', en: 'Violates III(B) Fair Dealing (non-pro-rata IPO allocation) and VI(B) Priority of Transactions.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy đề thi: "Nghe lén" hay "Lỡ biết"', en: 'Exam Trap: "Overheard" MNPI' },
          body: { vi: 'Nhiều thí sinh nghĩ chỉ khi chủ động mua chuộc mới phạm Standard II(A). Sai! Dù vô tình nghe ở nhà hàng, trên máy bay hay do người trong cuộc gửi nhầm email, nếu thông tin là trọng yếu và chưa công bố thì tuyệt đối không được giao dịch hay thay đổi khuyến nghị.', en: 'Never assume MNPI only applies when obtained improperly. Even accidentally overheard tips at a restaurant or misdirected emails prohibit trading or issuing advice if the information is material and nonpublic.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Mẫu nhận diện GIPS sai quy chuẩn', en: 'Pattern: Invalid GIPS Claims' },
          body: { vi: 'Bất kỳ câu nào ghi "Quỹ Cổ phiếu Tăng trưởng của chúng tôi tuân thủ GIPS" hoặc "GIPS được CFA Institute xác minh" hoặc "tuân thủ GIPS ngoại trừ quy tắc định giá" đều là **VI PHẠM** ngay lập tức.', en: 'Any statement reading "Our Growth Fund is GIPS compliant," "verified by CFA Institute," or "compliant except for valuation rules" is an immediate **VIOLATION**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Công ty Quản lý Tài sản Meridian', en: 'Vignette: Meridian Asset Management' },
        context: {
          vi: 'Minh là chuyên viên phân tích cổ phiếu cấp cao tại Meridian. Trong quý 3, Meridian ký hợp đồng soft dollars với hãng môi giới Apex để nhận hệ thống mô hình định giá định lượng phục vụ trực tiếp việc lựa chọn cổ phiếu, đồng thời yêu cầu Apex thanh toán 12.000 USD chi phí nâng cấp máy chủ kế toán nội bộ của Meridian. Khi chuẩn bị tài liệu marketing, sếp của Minh đề xuất ghi: "Danh mục Cổ phiếu Khu vực của Meridian tuân thủ GIPS 100%, đã loại bỏ 2 tài khoản bị rút vốn giữa năm để phản ánh đúng năng lực." Minh cũng phát hiện đồng nghiệp Khoa đăng ký tham gia giao dịch IPO mới cho tài khoản riêng trước khi gửi bản tin khuyến nghị tới khách hàng bán lẻ.',
          en: 'Minh is a senior equity analyst at Meridian. In Q3, Meridian enters a soft dollar arrangement with broker Apex for quantitative equity valuation software used directly in stock selection, while also asking Apex to cover $12,000 for upgrading Meridian’s internal accounting server. For marketing, Minh’s supervisor suggests writing: "Meridian’s Regional Equity Strategy is 100% GIPS compliant, excluding two terminated accounts to reflect ongoing skill." Minh also discovers colleague Khoa subscribed to a new IPO in his personal account before disseminating the buy recommendation to retail clients.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Chi tiết khoản chi & hành vi trong quý 3', en: 'Exhibit 1: Summary of Q3 Arrangements & Actions' },
            headers: [{ vi: 'Khoản mục', en: 'Item' }, { vi: 'Giá trị / Mô tả', en: 'Amount / Detail' }, { vi: 'Mục đích sử dụng', en: 'Stated Purpose' }],
            rows: [
              ['Quant Valuation Software', '$28,000 (soft dollars)', 'Equity portfolio stock selection'],
              ['Accounting Server Upgrade', '$12,000 (soft dollars)', 'Internal firm bookkeeping'],
              ['Regional Equity Marketing', 'Excludes 2 terminated accts', 'Claimed 100% GIPS compliant'],
              ['Khoa Personal IPO Trade', 'Executed prior to client alert', 'Retail clients notified next day']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-eth-q1',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: 'Theo tình huống Meridian, khoản chi nào qua hợp đồng soft dollars với Apex vi phạm Standard III(A) (Loyalty, Prudence, and Care)?', en: 'Based on the Meridian vignette, which item paid through the Apex soft dollar arrangement violates Standard III(A) (Loyalty, Prudence, and Care)?' },
          options: [
            { id: 'a', text: { vi: 'Chỉ khoản nâng cấp máy chủ kế toán nội bộ ($12,000).', en: 'Only the internal accounting server upgrade ($12,000).' }, wrong: null },
            { id: 'b', text: { vi: 'Chỉ phần mềm định giá định lượng ($28,000).', en: 'Only the quantitative valuation software ($28,000).' }, wrong: { vi: 'Phần mềm định giá trực tiếp hỗ trợ quá trình lựa chọn cổ phiếu nên là khoản nghiên cứu hợp lệ nếu được công bố.', en: 'Valuation software directly aids stock selection and qualifies as permissible research if disclosed.' } },
            { id: 'c', text: { vi: 'Cả hai khoản đều vi phạm vì soft dollars bị cấm hoàn toàn theo CFA.', en: 'Both items violate because soft dollars are completely banned by CFA Standards.' }, wrong: { vi: 'CFA không cấm hoàn toàn soft dollars; chỉ cấm sử dụng ngoài mục đích hỗ trợ đầu tư và thiếu công bố.', en: 'CFA Standards permit soft dollars when used for investment-decision research with proper disclosure.' } },
            { id: 'd', text: { vi: 'Không có khoản nào vi phạm nếu Meridian ghi nhận trong báo cáo nội bộ.', en: 'Neither violates as long as Meridian logs them internally.' }, wrong: { vi: 'Ghi nhận nội bộ không hợp thức hóa việc dùng tiền khách hàng trả chi phí vận hành công ty.', en: 'Internal logging cannot justify using client commissions for firm overhead.' } }
          ],
          answer: 'a',
          why: { vi: 'Máy chủ kế toán là chi phí vận hành chung của công ty, không trực tiếp hỗ trợ ra quyết định đầu tư cho khách hàng, nên vi phạm Standard III(A).', en: 'An accounting server is general firm overhead that does not assist investment decision-making, violating Standard III(A).' },
          hint: { vi: 'Hỏi câu hỏi cốt lõi: "Khoản này giúp chọn cổ phiếu tốt hơn hay chỉ giúp Meridian tiết kiệm chi phí vận hành?"', en: 'Ask: does this help select better investments, or does it just reduce Meridian’s own operating bill?' }
        },
        {
          id: 'l2-eth-q2',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'trap',
          prompt: { vi: 'Tuyên bố marketing của sếp Minh về Danh mục Cổ phiếu Khu vực vi phạm bao nhiêu nguyên tắc cốt lõi của GIPS?', en: 'How many core GIPS rules does the marketing claim by Minh’s supervisor violate?' },
          options: [
            { id: 'a', text: { vi: 'Không vi phạm vì chỉ là tài liệu tiếp thị tóm tắt.', en: 'Zero violations because it is only a summary brochure.' }, wrong: { vi: 'Mọi tài liệu tiếp thị có tuyên bố tuân thủ GIPS đều chịu sự điều chỉnh nghiêm ngặt của chuẩn mực.', en: 'Any marketing piece claiming GIPS compliance is strictly governed by GIPS rules.' } },
            { id: 'b', text: { vi: 'Chỉ một lỗi: thiếu năm bắt đầu lịch sử hiệu quả.', en: 'Only one violation: missing the inception year.' }, wrong: { vi: 'Ngoài việc thiếu dữ liệu đầy đủ, việc chỉ áp dụng cho một chiến lược và loại bỏ tài khoản đã đóng đều sai nghiêm trọng.', en: 'Claiming compliance for a single strategy and dropping terminated accounts are major independent violations.' } },
            { id: 'c', text: { vi: 'Ít nhất hai lỗi: tuyên bố tuân thủ cho riêng một chiến lược (không phải toàn công ty) và loại bỏ tài khoản đã kết thúc (survivorship bias).', en: 'At least two violations: claiming compliance for a single strategy rather than firm-wide, and excluding terminated accounts (survivorship bias).' }, wrong: null },
            { id: 'd', text: { vi: 'Chỉ vi phạm nếu khách hàng bán lẻ yêu cầu hoàn tiền.', en: 'Only violates if retail clients request a refund.' }, wrong: { vi: 'Tính tuân thủ GIPS không phụ thuộc vào khiếu nại hay tổn thất tài chính.', en: 'GIPS compliance violations do not depend on client complaints or losses.' } }
          ],
          answer: 'c',
          why: { vi: 'GIPS bắt buộc áp dụng toàn công ty (firm-wide) và phải giữ lại các tài khoản đã đóng trong lịch sử composite nhằm tránh thiên lệch sống sót (survivorship bias).', en: 'GIPS requires firm-wide compliance and mandates retaining terminated portfolios in composite history to prevent survivorship bias.' },
          hint: { vi: 'Kiểm tra hai từ khóa đỏ: "toàn công ty" và "loại bỏ tài khoản đã đóng".', en: 'Check two red flags: scope of compliance and survivorship bias.' }
        },
        {
          id: 'l2-eth-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: 'Hành động mua IPO của Khoa trước khi thông báo khuyến nghị cho khách hàng bán lẻ vi phạm trực tiếp chuẩn mực nào?', en: 'Khoa’s personal IPO purchase before alerting retail clients directly violates which standard?' },
          options: [
            { id: 'a', text: { vi: 'Standard VI(B) — Priority of Transactions (và III(B) Fair Dealing).', en: 'Standard VI(B) — Priority of Transactions (and III(B) Fair Dealing).' }, wrong: null },
            { id: 'b', text: { vi: 'Standard II(B) — Market Manipulation.', en: 'Standard II(B) — Market Manipulation.' }, wrong: { vi: 'Không có hành vi tạo giá hay thanh khoản giả tạo trên thị trường.', en: 'No artificial price or volume manipulation occurred.' } },
            { id: 'c', text: { vi: 'Standard IV(C) — Responsibilities of Supervisors.', en: 'Standard IV(C) — Responsibilities of Supervisors.' }, wrong: { vi: 'Khoa là đồng nghiệp cá nhân thực hiện giao dịch, không phải lỗi giám sát chính của Khoa.', en: 'Khoa is an individual trading ahead of clients, not failing in a supervisory capacity.' } },
            { id: 'd', text: { vi: 'Không vi phạm vì khách hàng tổ chức đã được thông báo.', en: 'No violation because institutional clients were informed.' }, wrong: { vi: 'Mọi khách hàng phù hợp (kể cả bán lẻ) đều phải đi trước giao dịch cá nhân.', en: 'All eligible clients, including retail accounts, must precede personal trades.' } }
          ],
          answer: 'a',
          why: { vi: 'Giao dịch cho tài khoản cá nhân trước khi mọi khách hàng có cơ hội tiếp cận khuyến nghị vi phạm nguyên tắc ưu tiên giao dịch VI(B) và đối xử công bằng III(B).', en: 'Trading personally before all eligible clients can act violates Priority of Transactions (VI(B)) and Fair Dealing (III(B)).' },
          hint: { vi: 'Thứ tự bắt buộc: Khách hàng → Công ty → Cá nhân.', en: 'Required order: Clients → Employer → Personal.' }
        },
        {
          id: 'l2-eth-q4',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Đúng hay Sai: Theo lý thuyết mảnh ghép (Mosaic Theory), chuyên viên phân tích được phép kết hợp báo cáo tài chính công khai với một thông tin nội bộ *không trọng yếu* để hình thành nhận định mua bán trọng yếu.', en: 'True or False: Under the mosaic theory, an analyst may combine public financial statements with *nonmaterial* nonpublic information to arrive at a material investment conclusion.' },
          answer: true,
          why: { vi: 'Đúng. Mosaic theory bảo vệ công sức nghiên cứu độc lập miễn là không chứa bất kỳ thông tin phi công khai nào có tính trọng yếu (MNPI).', en: 'True. The mosaic theory protects diligent research so long as no piece of nonpublic information is material on its own.' },
          hint: { vi: 'Chìa khóa nằm ở từ "không trọng yếu" (nonmaterial).', en: 'The key word is nonmaterial.' }
        }
      ],
      flashcards: [
        { id: 'l2-eth-f1', front: { vi: 'Mosaic Theory gồm 2 thành phần nào?', en: 'What are the 2 components of Mosaic Theory?' }, back: { vi: 'Thông tin công khai + Thông tin chưa công khai KHÔNG trọng yếu (nonmaterial nonpublic).', en: 'Public information + Nonmaterial nonpublic information.' }, tag: 'ETH' },
        { id: 'l2-eth-f2', front: { vi: 'Điều kiện hợp lệ của Soft Dollars theo Standard III(A)?', en: 'When are Soft Dollars permissible under III(A)?' }, back: { vi: 'Mua nghiên cứu hỗ trợ trực tiếp quyết định đầu tư, phí hợp lý (best execution) và công bố cho khách hàng.', en: 'Buys research directly aiding investment decisions, reasonable brokerage, and disclosed to clients.' }, tag: 'ETH' },
        { id: 'l2-eth-f3', front: { vi: 'GIPS áp dụng cho phạm vi nào?', en: 'What is the required scope of GIPS compliance?' }, back: { vi: 'Toàn bộ công ty (firm-wide), không chọn lọc từng quỹ hay loại bỏ tài khoản đã đóng.', en: 'Firm-wide only; never cherry-pick strategies or exclude terminated accounts.' }, tag: 'ETH' },
        { id: 'l2-eth-f4', front: { vi: 'Thứ tự ưu tiên giao dịch theo Standard VI(B)?', en: 'What is the transaction priority order under VI(B)?' }, back: { vi: '1. Khách hàng → 2. Công ty sử dụng lao động → 3. Tài khoản cá nhân có lợi ích kiểm soát.', en: '1. Clients → 2. Employer → 3. Personal accounts with beneficial ownership.' }, tag: 'ETH' }
      ]
    },

    // =========================================================================
    // 2. L2 QUANTITATIVE METHODS
    // =========================================================================
    {
      id: 'l2-quant',
      level: 'L2',
      code: 'QM',
      order: 2,
      weight: '5–10%',
      studyMinutes: 95,
      prerequisites: ['l1-quant'],
      labId: null,
      title: {
        vi: 'Phương pháp Định lượng (Hồi quy Bội, Chuỗi Thời gian & ML)',
        en: 'Quantitative Methods (Multiple Regression, Time Series & ML)'
      },
      summary: {
        vi: 'Kiểm định hồi quy bội (Adjusted R², F-stat), xử lý heteroskedasticity/multicollinearity, mô hình tự hồi quy AR(1) hồi quy về trung bình và ứng dụng Machine Learning trong tài chính.',
        en: 'Multiple regression diagnostics (Adjusted R², F-stat), heteroskedasticity/multicollinearity, AR(1) mean reversion, and financial Machine Learning fundamentals.'
      },
      los: [
        { vi: 'Diễn giải bảng ANOVA, $R^2$ hiệu chỉnh và kiểm định $F$ trong hồi quy tuyến tính bội.', en: 'Interpret ANOVA tables, adjusted $R^2$, and $F$-tests in multiple linear regression.' },
        { vi: 'Chẩn đoán và khắc phục phương sai thay đổi (Breusch-Pagan), đa cộng tuyến (VIF) và tự tương quan (Durbin-Watson).', en: 'Diagnose and correct heteroskedasticity (Breusch-Pagan), multicollinearity (VIF), and serial correlation.' },
        { vi: 'Tính mức cân bằng hồi quy về trung bình (mean-reverting level) của chuỗi AR(1) dừng.', en: 'Compute the mean-reverting level of a covariance-stationary AR(1) time series.' },
        { vi: 'Phân biệt Supervised vs Unsupervised Learning, Lasso/Ridge regularization và hiện tượng overfitting.', en: 'Distinguish supervised vs unsupervised learning, Lasso/Ridge regularization, and overfitting.' }
      ],
      sections: [
        {
          id: 'l2-qm-sec1',
          title: { vi: 'Hồi quy Bội, Chẩn đoán Sai số & Chuỗi AR(1)', en: 'Multiple Regression, Diagnostics & AR(1) Models' },
          intuition: {
            vi: 'Hồi quy bội giống như tách đóng góp của từng cầu thủ trong một trận thắng. Nhưng nếu hai cầu thủ luôn chạy sát nhau (đa cộng tuyến), ta không thể biết chắc ai ghi công; còn nếu biến động phần dư nở to theo thời gian (heteroskedasticity), các kiểm định $t$ sẽ bị ảo giác.',
            en: 'Multiple regression isolates each driver’s contribution holding others constant. If two predictors move together (multicollinearity), individual credit becomes blurry; if residual variance balloons (heteroskedasticity), standard errors and $t$-stats become unreliable.'
          },
          eli5: {
            vi: 'Thêm biến linh tinh vào mô hình luôn làm $R^2$ tăng nhẹ, giống nhồi thêm giấy vụn cho cân nặng lên. $R^2$ hiệu chỉnh biết trừ điểm phạt cho biến vô ích. Còn VIF đo xem hai biến có "nói lặp lại nhau" quá nhiều không.',
            en: 'Adding junk variables always nudges $R^2$ up like stuffing scrap paper into a bag. Adjusted $R^2$ penalizes useless variables. VIF flags whether two inputs are basically repeating the exact same story.'
          },
          standard: {
            vi: 'Với $n$ quan sát và $k$ biến độc lập, **Adjusted $R^2$** phạt việc thêm biến không cải thiện $F$-stat. Kiểm định **Breusch-Pagan** lấy $n \\times R^2_{\\text{resid}} \\sim \\chi^2_k$ để phát hiện **conditional heteroskedasticity** (làm sai lệch $SE$, khắc phục bằng **White/robust standard errors**). **Multicollinearity** không làm chệch hệ số $\\hat{\\beta}$ nhưng làm phồng $SE$ (dấu hiệu: $F$ cao nhưng $t$ thấp, hoặc **VIF > 5–10**). Trong chuỗi thời gian **AR(1)** dừng ($|b_1| < 1$), chuỗi sẽ dao động quanh mức dài hạn $x = b_0 / (1 - b_1)$. Trong **Machine Learning**, **Lasso (L1)** ép một số hệ số về đúng 0 (feature selection), còn **Ridge (L2)** chỉ thu nhỏ chúng lại gần 0.',
            en: 'With $n$ observations and $k$ independent variables, **Adjusted $R^2$** penalizes uninformative regressors. The **Breusch-Pagan test** computes $n \\times R^2_{\\text{resid}} \\sim \\chi^2_k$ for **conditional heteroskedasticity** (fix with **White robust standard errors**). **Multicollinearity** leaves $\\hat{\\beta}$ unbiased but inflates $SE$ (classic clue: high $F$, insignificant $t$-stats, **VIF > 5–10**). A covariance-stationary **AR(1)** process ($|b_1| < 1$) reverts to $x = b_0/(1 - b_1)$. In **ML**, **Lasso (L1)** sets weak coefficients strictly to zero while **Ridge (L2)** shrinks them smoothly.'
          },
          expert: {
            vi: 'Chú ý khi biến phụ thuộc có biến trễ (AR), **Durbin-Watson** mất hiệu lực — phải kiểm định tự tương quan phần dư bằng $t$-stat của từng độ trễ tự tương quan (residual autocorrelations). Nếu chuỗi có nghiệm đơn vị (**unit root**, $b_1 = 1$, random walk), hồi quy bình thường sẽ rơi vào **spurious regression**; cần kiểm định **Dickey-Fuller** và lấy sai phân bậc nhất ($\\Delta y_t$) trước khi ước lượng.',
            en: 'With lagged dependent variables (AR models), **Durbin-Watson** is invalid—inspect individual residual autocorrelation $t$-stats instead. Nonstationary series containing a **unit root** ($b_1 = 1$) trigger **spurious regressions**; test via **Dickey-Fuller** and take first differences ($\\Delta y_t$) to restore covariance stationarity.'
          },
          keyPoints: [
            { vi: 'Conditional heteroskedasticity → hệ số vẫn không chệch, nhưng $SE$ bị sai (dùng White robust SE).', en: 'Conditional heteroskedasticity → unbiased $\\hat{\\beta}$, invalid $SE$ (use White robust SE).' },
            { vi: 'Multicollinearity → $R^2$ và $F$ cao nhưng $t$-stat riêng lẻ thấp; VIF > 5 cần cảnh giác, > 10 nghiêm trọng.', en: 'Multicollinearity → high $R^2$ & $F$ with low individual $t$-stats; VIF > 5 warning, > 10 severe.' },
            { vi: 'AR(1) dừng ($|b_1| < 1$) có mức hồi quy trung bình $b_0 / (1 - b_1)$.', en: 'Stationary AR(1) ($|b_1| < 1$) mean-reverts to $b_0 / (1 - b_1)$.' },
            { vi: 'Lasso (L1) chọn biến bằng cách đưa hệ số về 0; Ridge (L2) phạt bình phương hệ số.', en: 'Lasso (L1) performs feature selection (sets weights to 0); Ridge (L2) shrinks weights toward 0.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Adjusted $R^2$ & Thống kê $F$', en: 'Adjusted $R^2$ & $F$-Statistic' },
          tex: '\\bar{R}^2 = 1 - \\left(\\frac{n - 1}{n - k - 1}\\right)(1 - R^2), \\quad F = \\frac{\\text{SSR}/k}{\\text{SSE}/(n - k - 1)}',
          say: { vi: 'R bình phương hiệu chỉnh phạt theo số biến k; F đo tỷ lệ phương sai giải thích trên phương sai dư mỗi bậc tự do', en: 'Adjusted R-squared penalizes for k regressors; F divides mean regression sum of squares by mean squared error' },
          variables: [
            { sym: 'n, k', desc: { vi: 'Số quan sát và số biến độc lập', en: 'Sample size and number of independent variables' } },
            { sym: 'SSR, SSE', desc: { vi: 'Tổng bình phương hồi quy và phần dư', en: 'Regression and error sums of squares' } }
          ]
        },
        {
          name: { vi: 'Hệ số Phóng đại Phương sai (VIF)', en: 'Variance Inflation Factor (VIF)' },
          tex: '\\text{VIF}_j = \\frac{1}{1 - R_j^2}',
          say: { vi: 'VIF bằng một chia cho một trừ R bình phương khi hồi quy biến Xj theo các biến độc lập còn lại', en: 'VIF equals one divided by one minus R-squared from regressing Xj on all other independent variables' },
          variables: [
            { sym: 'R_j^2', desc: { vi: 'Độ giải thích của các biến còn lại lên biến j', en: 'R-squared of regressing predictor j on all other predictors' } }
          ]
        },
        {
          name: { vi: 'Mức hồi quy trung bình AR(1)', en: 'AR(1) Mean-Reverting Level' },
          tex: 'x_t = b_0 + b_1 x_{t-1} + \\epsilon_t \\Rightarrow \\mu = \\frac{b_0}{1 - b_1}',
          say: { vi: 'Mức cân bằng dài hạn của chuỗi AR(1) bằng hệ số chặn b0 chia cho một trừ b1', en: 'Long-run mean of a stationary AR(1) equals b0 divided by one minus b1' },
          variables: [
            { sym: 'b_0, b_1', desc: { vi: 'Hệ số chặn và hệ số tự hồi quy (|b1| < 1)', en: 'Intercept and lag coefficient (|b1| < 1)' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Adjusted $R^2$ và $F$-stat', en: 'Computing Adjusted $R^2$ & $F$-Stat' },
          problem: {
            vi: 'Một mô hình hồi quy bội có $n = 64$, $k = 3$, $\\text{SSR} = 420$, $\\text{SSE} = 180$. Tính $R^2$, $\\bar{R}^2$ và thống kê $F$.',
            en: 'A multiple regression has $n = 64$, $k = 3$, $\\text{SSR} = 420$, and $\\text{SSE} = 180$. Calculate $R^2$, $\\bar{R}^2$, and the $F$-statistic.'
          },
          steps: [
            { text: { vi: '$\\text{SST} = 420 + 180 = 600 \\Rightarrow R^2 = 420 / 600 = 0.7000$.', en: '$\\text{SST} = 420 + 180 = 600 \\Rightarrow R^2 = 420 / 600 = 0.7000$.' }, why: { vi: 'Tổng biến thiên bằng phần giải thích cộng phần dư.', en: 'Total variation equals explained plus unexplained variation.' } },
            { text: { vi: '$\\bar{R}^2 = 1 - (63 / 60)(1 - 0.70) = 1 - 1.05 \\times 0.30 = 0.6850$.', en: '$\\bar{R}^2 = 1 - (63 / 60)(1 - 0.70) = 1 - 1.05 \\times 0.30 = 0.6850$.' }, why: { vi: 'Bậc tự do phần dư là $n - k - 1 = 64 - 3 - 1 = 60$.', en: 'Residual degrees of freedom is $n - k - 1 = 60$.' } },
            { text: { vi: '$F = (420 / 3) / (180 / 60) = 140 / 3 = 46.67$.', en: '$F = (420 / 3) / (180 / 60) = 140 / 3 = 46.67$.' }, why: { vi: 'MSR / MSE đo mức ý nghĩa chung của toàn mô hình.', en: 'MSR / MSE tests overall joint model significance.' } }
          ],
          answer: { vi: '$R^2 = 70.0\\%$, $\\bar{R}^2 = 68.5\\%$, $F = 46.67$', en: '$R^2 = 70.0\\%$, $\\bar{R}^2 = 68.5\\%$, $F = 46.67$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Mức cân bằng AR(1)', en: 'AR(1) Mean-Reverting Level' },
          problem: {
            vi: 'Mô hình biên lợi nhuận gộp theo quý: $x_t = 0.012 + 0.70 x_{t-1} + \\epsilon_t$. Tìm mức hồi quy dài hạn của biên lợi nhuận.',
            en: 'A quarterly gross margin model is $x_t = 0.012 + 0.70 x_{t-1} + \\epsilon_t$. Find its long-run mean-reverting level.'
          },
          steps: [
            { text: { vi: 'Kiểm tra tính dừng: $|b_1| = 0.70 < 1$ → chuỗi dừng.', en: 'Check stationarity: $|b_1| = 0.70 < 1$ → stationary.' }, why: { vi: 'Chỉ chuỗi dừng mới có mức hồi quy trung bình hữu hạn.', en: 'Only stationary processes revert to a finite long-run mean.' } },
            { text: { vi: '$\\mu = 0.012 / (1 - 0.70) = 0.012 / 0.30 = 0.0400 = 4.00\\%$.', en: '$\\mu = 0.012 / (1 - 0.70) = 0.012 / 0.30 = 0.0400 = 4.00\\%$.' }, why: { vi: 'Khi đạt cân bằng, $E(x_t) = E(x_{t-1}) = \\mu$.', en: 'At steady state, $E(x_t) = E(x_{t-1}) = \\mu$.' } }
          ],
          answer: { vi: '$4.00\\%$', en: '$4.00\\%$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Chẩn đoán Breusch-Pagan & VIF', en: 'Breusch-Pagan & VIF Diagnostics' },
          problem: {
            vi: 'Hồi quy phần dư bình phương trên 3 biến độc lập với $n = 50$ cho $R^2_{\\text{resid}} = 0.18$. Đồng thời, biến $X_2$ có $R_2^2 = 0.80$ khi hồi quy theo các biến còn lại. Tính kiểm định BP và $\\text{VIF}_2$.',
            en: 'Regressing squared residuals on 3 predictors with $n = 50$ yields $R^2_{\\text{resid}} = 0.18$. Also, regressing $X_2$ on the remaining predictors yields $R_2^2 = 0.80$. Compute the BP statistic and $\\text{VIF}_2$.'
          },
          steps: [
            { text: { vi: '$\\text{BP} = n \\times R^2_{\\text{resid}} = 50 \\times 0.18 = 9.00$ (so sánh $\\chi^2_{3, 0.05} = 7.815$).', en: '$\\text{BP} = n \\times R^2_{\\text{resid}} = 50 \\times 0.18 = 9.00$ (vs $\\chi^2_{3, 0.05} = 7.815$).' }, why: { vi: '9.00 > 7.815 → bác bỏ $H_0$ phương sai đồng nhất, tức có conditional heteroskedasticity.', en: '9.00 > 7.815 → reject homoskedasticity; conditional heteroskedasticity is present.' } },
            { text: { vi: '$\\text{VIF}_2 = 1 / (1 - 0.80) = 1 / 0.20 = 5.00$.', en: '$\\text{VIF}_2 = 1 / (1 - 0.80) = 1 / 0.20 = 5.00$.' }, why: { vi: 'VIF đạt ngưỡng cảnh báo (5), cho thấy dấu hiệu đa cộng tuyến cần kiểm tra.', en: 'A VIF of 5 marks the threshold warranting multicollinearity investigation.' } }
          ],
          answer: { vi: 'BP = 9.00 (có heteroskedasticity); $\\text{VIF}_2 = 5.00$', en: 'BP = 9.00 (heteroskedasticity present); $\\text{VIF}_2 = 5.00$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy Durbin-Watson với AR(1)', en: 'Trap: Durbin-Watson with Lagged Y' },
          body: { vi: 'Đừng dùng bảng Durbin-Watson khi phương trình có biến phụ thuộc trễ $y_{t-1}$ ở vế phải! Thống kê DW bị chệch về 2 và sẽ bỏ sót tự tương quan.', en: 'Never use Durbin-Watson when a lagged dependent variable ($y_{t-1}$) sits on the right-hand side; DW is biased toward 2 and masks serial correlation.' }
        },
        {
          type: 'trick',
          title: { vi: 'Mẹo nhận diện Đa cộng tuyến trong 3 giây', en: '3-Second Multicollinearity Tell' },
          body: { vi: 'Nếu đề cho $R^2$ rất cao, $F$-stat cực lớn có ý nghĩa thống kê, nhưng TẤT CẢ $t$-stat từng biến lại không đáng kể → thủ phạm chắc chắn là **Multicollinearity**!', en: 'High $R^2$ + highly significant $F$-stat + insignificant individual $t$-stats = textbook **Multicollinearity**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Mô hình Dự báo Lợi suất Cổ phiếu Value', en: 'Vignette: Value Equity Return Regression' },
        context: {
          vi: 'Phòng Nghiên cứu định lượng chạy hồi quy bội 64 quý với 3 nhân tố (B/M, ROE, Momentum) nhằm giải thích lợi suất cổ phiếu. Kết quả ANOVA ghi nhận SSR = 420, SSE = 180. Một kiểm tra phần dư Breusch-Pagan trên mẫu phụ ($n = 50$) cho $R^2_{\\text{resid}} = 0.18$. Ngoài ra, hệ số hồi quy của biến B/M là $\\hat{b} = 1.45$ với sai số chuẩn $SE = 0.50$.',
          en: 'The quant research desk runs a 64-quarter multiple regression with 3 factors (B/M, ROE, Momentum) explaining equity returns. ANOVA shows SSR = 420 and SSE = 180. A Breusch-Pagan residual test on a subsample ($n = 50$) returns $R^2_{\\text{resid}} = 0.18$. The B/M slope estimate is $\\hat{b} = 1.45$ with standard error $SE = 0.50$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Kết quả ANOVA & Chẩn đoán', en: 'Exhibit 1: ANOVA & Diagnostics Summary' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Metric' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Observations (n) / Predictors (k)', '64 / 3'],
              ['SSR / SSE', '420 / 180'],
              ['BP Subsample (n) / Residual R²', '50 / 0.18'],
              ['B/M Slope / Standard Error', '1.45 / 0.50']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-qm-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính giá trị $R^2$ hiệu chỉnh (Adjusted $R^2$) của mô hình hồi quy (nhập dạng số thập phân, ví dụ 0.685).', en: 'Calculate the Adjusted $R^2$ of the regression model (decimal form, e.g., 0.685).' },
          answer: 0.685,
          tolerance: 0.005,
          why: { vi: '$R^2 = 420/600 = 0.70$. $\\bar{R}^2 = 1 - (63/60)(0.30) = 0.685$.', en: '$R^2 = 420/600 = 0.70$. $\\bar{R}^2 = 1 - (63/60)(0.30) = 0.685$.' },
          hint: { vi: 'Dùng công thức $\\bar{R}^2 = 1 - \\frac{n-1}{n-k-1}(1 - R^2)$.', en: 'Apply $\\bar{R}^2 = 1 - \\frac{n-1}{n-k-1}(1 - R^2)$.' }
        },
        {
          id: 'l2-qm-q2',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: 'Nếu phát hiện conditional heteroskedasticity qua kiểm định Breusch-Pagan (BP = 9.00 > 7.815), biện pháp chuẩn mực nhất là gì?', en: 'Given conditional heteroskedasticity from Breusch-Pagan (BP = 9.00 > 7.815), what is the best corrective action?' },
          options: [
            { id: 'a', text: { vi: 'Loại bỏ toàn bộ biến độc lập có hệ số âm.', en: 'Drop all independent variables with negative coefficients.' }, wrong: { vi: 'Dấu của hệ số không liên quan đến phương sai phần dư thay đổi.', en: 'Coefficient signs have nothing to do with heteroskedasticity.' } },
            { id: 'b', text: { vi: 'Sử dụng sai số chuẩn vững White (robust standard errors) để tính lại thống kê $t$.', en: 'Use White robust standard errors to recompute $t$-statistics.' }, wrong: null },
            { id: 'c', text: { vi: 'Dùng thống kê Durbin-Watson để sửa sai số chuẩn.', en: 'Apply Durbin-Watson to adjust the standard errors.' }, wrong: { vi: 'Durbin-Watson chỉ kiểm định tự tương quan chuỗi thời gian, không sửa được heteroskedasticity.', en: 'Durbin-Watson detects serial correlation and does not fix heteroskedasticity.' } },
            { id: 'd', text: { vi: 'Chấp nhận các hệ số $\\hat{\\beta}$ bị chệch và tăng số biến $k$.', en: 'Accept biased slopes and add more regressors.' }, wrong: { vi: 'Heteroskedasticity KHÔNG làm chệch ước lượng $\\hat{\\beta}$; nó chỉ làm sai $SE$.', en: 'Heteroskedasticity leaves $\\hat{\\beta}$ unbiased; it only distorts $SE$.' } }
          ],
          answer: 'b',
          why: { vi: 'Conditional heteroskedasticity không làm chệch hệ số hồi quy nhưng làm sai lệch sai số chuẩn, do đó cần White/heteroskedasticity-consistent SE.', en: 'Conditional heteroskedasticity distorts standard errors while keeping estimates unbiased, so White robust SE fixes inference.' },
          hint: { vi: 'Biện pháp sửa SE phổ biến nhất mang tên nhà kinh tế học Halbert White.', en: 'The standard fix uses robust standard errors named after White.' }
        },
        {
          id: 'l2-qm-q3',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: { vi: 'Thống kê $t$ để kiểm định $H_0: b_{\\text{B/M}} = 0$ bằng bao nhiêu?', en: 'What is the $t$-statistic testing $H_0: b_{\\text{B/M}} = 0$?' },
          options: [
            { id: 'a', text: { vi: '0.725', en: '0.725' }, wrong: { vi: 'Đây là phép nhân $1.45 \\times 0.50$ thay vì chia.', en: 'This multiplies $1.45 \\times 0.50$ instead of dividing.' } },
            { id: 'b', text: { vi: '1.950', en: '1.950' }, wrong: { vi: 'Đây là phép cộng sai $1.45 + 0.50$.', en: 'This adds $1.45 + 0.50$ incorrectly.' } },
            { id: 'c', text: { vi: '2.900', en: '2.900' }, wrong: null },
            { id: 'd', text: { vi: '5.800', en: '5.800' }, wrong: { vi: 'Giá trị này gấp đôi thống kê $t$ thực tế.', en: 'This value doubles the true $t$-statistic.' } }
          ],
          answer: 'c',
          why: { vi: '$t = (\\hat{b} - 0) / SE = 1.45 / 0.50 = 2.900$.', en: '$t = (\\hat{b} - 0) / SE = 1.45 / 0.50 = 2.900$.' },
          hint: { vi: 'Lấy hệ số ước lượng chia cho sai số chuẩn.', en: 'Divide the slope estimate by its standard error.' }
        },
        {
          id: 'l2-qm-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Trong Machine Learning, thuật toán nào giảm overfitting bằng cách phạt tổng giá trị tuyệt đối hệ số ($L_1$) và ép một số hệ số về đúng 0?', en: 'In Machine Learning, which technique prevents overfitting via an $L_1$ absolute-value penalty that shrinks some coefficients to exact zero?' },
          options: [
            { id: 'a', text: { vi: 'K-means clustering', en: 'K-means clustering' }, wrong: { vi: 'K-means là học không giám sát (unsupervised) để phân cụm, không phải hồi quy phạt.', en: 'K-means is unsupervised clustering, not penalized regression.' } },
            { id: 'b', text: { vi: 'Lasso regression', en: 'Lasso regression' }, wrong: null },
            { id: 'c', text: { vi: 'Ridge regression', en: 'Ridge regression' }, wrong: { vi: 'Ridge dùng phạt $L_2$ (bình phương) nên chỉ thu nhỏ hệ số về gần 0 chứ hiếm khi bằng đúng 0.', en: 'Ridge uses an $L_2$ squared penalty that shrinks coefficients toward zero without setting them exactly to zero.' } },
            { id: 'd', text: { vi: 'Principal Component Analysis (PCA)', en: 'Principal Component Analysis (PCA)' }, wrong: { vi: 'PCA giảm chiều dữ liệu bằng tổ hợp trực giao không giám sát.', en: 'PCA reduces dimensionality via orthogonal unsupervised components.' } }
          ],
          answer: 'b',
          why: { vi: 'Lasso (Least Absolute Shrinkage and Selection Operator) áp dụng phạt $L_1$ giúp tự động loại bỏ biến yếu bằng cách đưa trọng số về 0.', en: 'Lasso applies an $L_1$ penalty enabling automatic feature selection by driving weak coefficients to exact zero.' },
          hint: { vi: 'Chữ "S" trong Lasso đại diện cho Selection (chọn lọc đặc trưng).', en: 'Think of Lasso as doing feature Selection with L1.' }
        }
      ],
      flashcards: [
        { id: 'l2-qm-f1', front: { vi: 'Công thức kiểm định Breusch-Pagan?', en: 'Breusch-Pagan test statistic formula?' }, back: { vi: '$n \\times R^2_{\\text{resid}} \\sim \\chi^2_k$', en: '$n \\times R^2_{\\text{resid}} \\sim \\chi^2_k$' }, tag: 'QM' },
        { id: 'l2-qm-f2', front: { vi: 'Multicollinearity gây tác hại gì và không gây hại gì?', en: 'What does multicollinearity hurt vs leave intact?' }, back: { vi: 'Làm phồng SE (t-stat thấp); KHÔNG làm chệch hệ số $\\hat{\\beta}$ hay làm giảm $R^2$/$F$.', en: 'Inflates SE (low t-stats); leaves $\\hat{\\beta}$ unbiased and $R^2$/$F$ intact.' }, tag: 'QM' },
        { id: 'l2-qm-f3', front: { vi: 'Mức hồi quy dài hạn của AR(1)?', en: 'Mean-reverting level of stationary AR(1)?' }, back: { vi: '$\\mu = b_0 / (1 - b_1)$ với điều kiện $|b_1| < 1$.', en: '$\\mu = b_0 / (1 - b_1)$ provided $|b_1| < 1$.' }, tag: 'QM' },
        { id: 'l2-qm-f4', front: { vi: 'Lasso (L1) khác Ridge (L2) thế nào?', en: 'How does Lasso (L1) differ from Ridge (L2)?' }, back: { vi: 'Lasso đưa hệ số thừa về đúng 0 (feature selection); Ridge chỉ thu nhỏ chúng lại.', en: 'Lasso drives coefficients to exact 0 (feature selection); Ridge shrinks them smoothly.' }, tag: 'QM' }
      ]
    },

    // =========================================================================
    // 3. L2 ECONOMICS
    // =========================================================================
    {
      id: 'l2-econ',
      level: 'L2',
      code: 'EC',
      order: 3,
      weight: '5–10%',
      studyMinutes: 85,
      prerequisites: ['l1-quant'],
      labId: null,
      title: {
        vi: 'Kinh tế học (Tỷ giá Kỳ hạn, Arbitrage & Tăng trưởng Solow)',
        en: 'Economics (FX Forward Parity, Triangular Arbitrage & Solow Growth)'
      },
      summary: {
        vi: 'Định giá tỷ giá kỳ hạn theo Covered IRP, khai thác kinh doanh chênh lệch giá tam giác, so sánh Uncovered IRP và phân rã tăng trưởng GDP theo hàm Solow.',
        en: 'Forward FX pricing under Covered IRP, triangular arbitrage, Uncovered IRP vs carry trade, and Solow growth accounting.'
      },
      los: [
        { vi: 'Tính tỷ giá kỳ hạn $F_{f/d}$ và điểm kỳ hạn (forward points) không có cơ hội arbitrage theo Covered IRP.', en: 'Calculate no-arbitrage forward FX rates and forward points using Covered IRP.' },
        { vi: 'Xác định và tính lợi nhuận kinh doanh chênh lệch giá tam giác (triangular arbitrage) giữa ba cặp tiền tệ.', en: 'Identify and compute profits from triangular arbitrage across three currency pairs.' },
        { vi: 'Phân rã tốc độ tăng trưởng sản lượng và tính tốc độ tăng trưởng cân bằng dài hạn (steady-state) theo mô hình tân cổ điển Solow.', en: 'Decompose GDP growth and compute steady-state growth per capita under the neoclassical Solow model.' }
      ],
      sections: [
        {
          id: 'l2-ec-sec1',
          title: { vi: 'Ngang giá Lãi suất, Carry Trade & Tăng trưởng Solow', en: 'FX Parity, Carry Trade & Solow Growth Accounting' },
          intuition: {
            vi: 'Tiền tệ có lãi suất cao hơn không được phép "thắng chắc" khi đã phòng vệ tỷ giá, nên trên thị trường kỳ hạn đồng tiền lãi suất cao luôn bị chiết khấu (forward discount). Còn trong dài hạn, một quốc gia không thể giàu mãi chỉ bằng cách đổ thêm vốn — động cơ bền vững duy nhất là công nghệ (TFP).',
            en: 'A higher-yielding currency cannot offer a riskless free lunch once hedged, so it must trade at a forward discount. Over the long run, nations cannot grow rich forever merely by piling up capital—total factor productivity (TFP) is the sole engine of steady-state per-capita growth.'
          },
          eli5: {
            vi: 'Nếu gửi tiết kiệm ở nước A được 10%/năm còn nước B chỉ 2%/năm, ai cũng muốn đổi sang tiền A. Để công bằng, giá đổi ngược lại sau 1 năm bị ép thấp xuống đúng 8% bù trừ. Trong tăng trưởng Solow, máy móc mua nhiều dần rồi sẽ hao mòn; chỉ có sáng chế mới (TFP) giúp mỗi công nhân làm ra nhiều hơn mãi mãi.',
            en: 'If Bank A pays 10% and Bank B pays 2%, everyone rushes into A. To prevent free money, the forward rate pushes A’s future exchange rate down to offset the gap. In Solow growth, buying extra machines eventually hits diminishing returns; only better technology keeps output per worker rising forever.'
          },
          standard: {
            vi: 'Theo **Covered Interest Rate Parity (CIRP)** (quy ước yết giá $f/d$, trong đó $f$ là đồng định giá/price currency, $d$ là đồng cơ sở/base currency): $F_{f/d} = S_{f/d} \\frac{1 + r_f \\tau}{1 + r_d \\tau}$. Trong **FX Carry Trade**, nhà đầu tư vay đồng lãi suất thấp và đầu tư vào đồng lãi suất cao, kỳ vọng **Uncovered IRP bị phá vỡ** (rủi ro sụt giá bất ngờ mang phân phối lệch trái — crash risk). Trong **Growth Accounting** của Solow: $\\frac{\\Delta Y}{Y} = \\frac{\\Delta A}{A} + \\alpha \\frac{\\Delta K}{K} + (1 - \\alpha) \\frac{\\Delta L}{L}$. Tại trạng thái dừng (steady state), tăng trưởng sản lượng bình quân đầu người là $g^* = \\frac{\\theta}{1 - \\alpha}$.',
            en: 'Under **Covered Interest Rate Parity (CIRP)** using price/base notation ($f/d$), $F_{f/d} = S_{f/d} \\frac{1 + r_f \\tau}{1 + r_d \\tau}$. The **FX carry trade** borrows low-yield and buys high-yield currencies, exploiting empirical failure of **Uncovered IRP** (exposing investors to negative-skew crash risk). **Solow growth accounting** gives $\\frac{\\Delta Y}{Y} = \\frac{\\Delta A}{A} + \\alpha \\frac{\\Delta K}{K} + (1 - \\alpha) \\frac{\\Delta L}{L}$, while steady-state per-capita growth equals $g^* = \\frac{\\theta}{1 - \\alpha}$.'
          },
          expert: {
            vi: 'Lưu ý quy ước ngày thực tế: **USD, EUR** thường dùng cơ sở **ACT/360**, **GBP** dùng **ACT/365**. Với bài toán **mark-to-market** một hợp đồng kỳ hạn FX trước đáo hạn, ta lấy chênh lệch $(F_t - F_0) \\times \\text{Notional}$ chiết khấu về hiện tại bằng lãi suất đồng định giá ($r_f$) cho thời gian còn lại.',
            en: 'Watch day-count conventions: **USD/EUR** typically use **ACT/360** while **GBP** uses **ACT/365**. To **mark-to-market** an existing FX forward prior to expiration, discount $(F_t - F_0) \\times \\text{Notional}$ at the price-currency rate ($r_f$) over the remaining maturity.'
          },
          keyPoints: [
            { vi: 'Đồng tiền lãi suất cao luôn giao dịch ở mức chiết khấu kỳ hạn (forward discount) theo CIRP.', en: 'The higher-interest currency trades at a forward discount under CIRP.' },
            { vi: 'Tỷ giá chéo không có arbitrage: $(A/C)_{\\text{implied}} = (A/B) \\times (B/C)$.', en: 'No-arbitrage cross rate: $(A/C)_{\\text{implied}} = (A/B) \\times (B/C)$.' },
            { vi: 'Động lực tăng trưởng bền vững bình quân đầu người dài hạn: $g^* = \\theta / (1 - \\alpha)$.', en: 'Steady-state per-capita growth depends solely on TFP: $g^* = \\theta / (1 - \\alpha)$.' },
            { vi: 'Carry trade có lợi suất dương trung bình nhưng mang rủi ro sụp đổ (negative skewness / fat tails).', en: 'FX carry trades carry pronounced negative skewness and crash risk.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Ngang giá Lãi suất có Phòng vệ (Covered IRP)', en: 'Covered Interest Rate Parity (CIRP)' },
          tex: 'F_{f/d} = S_{f/d} \\left(\\frac{1 + r_f \\tau}{1 + r_d \\tau}\\right)',
          say: { vi: 'Tỷ giá kỳ hạn bằng tỷ giá giao ngay nhân một cộng lãi suất đồng định giá chia cho một cộng lãi suất đồng cơ sở', en: 'Forward rate equals spot times one plus price-currency rate over one plus base-currency rate' },
          variables: [
            { sym: 'S_{f/d}, F_{f/d}', desc: { vi: 'Tỷ giá giao ngay và kỳ hạn (f định giá trên 1 d)', en: 'Spot and forward FX rates (price f per 1 base d)' } },
            { sym: '\\tau', desc: { vi: 'Thời hạn tính theo năm (vd: 180/360 = 0.5)', en: 'Time fraction of year (e.g., 180/360 = 0.5)' } }
          ]
        },
        {
          name: { vi: 'Phương trình Hạch toán Tăng trưởng Solow', en: 'Solow Growth Accounting Equation' },
          tex: '\\frac{\\Delta Y}{Y} = \\frac{\\Delta A}{A} + \\alpha \\frac{\\Delta K}{K} + (1 - \\alpha) \\frac{\\Delta L}{L}',
          say: { vi: 'Tăng trưởng GDP bằng tăng trưởng công nghệ TFP cộng alpha nhân tăng trưởng vốn cộng một trừ alpha nhân tăng trưởng lao động', en: 'GDP growth equals TFP growth plus capital share times capital growth plus labor share times labor growth' },
          variables: [
            { sym: '\\Delta A/A', desc: { vi: 'Tăng trưởng năng suất nhân tố tổng hợp (TFP)', en: 'Total factor productivity (TFP) growth' } },
            { sym: '\\alpha', desc: { vi: 'Tỷ trọng thu nhập của vốn trong GDP', en: 'Output elasticity / share of capital' } }
          ]
        },
        {
          name: { vi: 'Tăng trưởng Cân bằng Dài hạn Bình quân Đầu người', en: 'Steady-State Per-Capita Growth Rate' },
          tex: 'g^* = \\frac{\\theta}{1 - \\alpha}',
          say: { vi: 'Tăng trưởng bền vững đầu người bằng tốc độ tiến bộ công nghệ theta chia cho một trừ alpha', en: 'Steady-state per-capita growth equals TFP growth theta divided by one minus capital share alpha' },
          variables: [
            { sym: '\\theta', desc: { vi: 'Tốc độ tăng trưởng TFP dài hạn', en: 'Long-run TFP growth rate' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính tỷ giá kỳ hạn và Forward Points', en: 'Forward Rate & Forward Points' },
          problem: {
            vi: 'Biết $S_{\\text{USD/EUR}} = 1.2500$, lãi suất 6 tháng (chuẩn hóa năm) $r_{\\text{USD}} = 5.0\\%$ và $r_{\\text{EUR}} = 3.0\\%$, $\\tau = 0.5$. Tính tỷ giá kỳ hạn 6 tháng và forward points.',
            en: 'Given $S_{\\text{USD/EUR}} = 1.2500$, annualized 6-month rates $r_{\\text{USD}} = 5.0\\%$ and $r_{\\text{EUR}} = 3.0\\%$, $\\tau = 0.5$. Compute the 6-month forward rate and forward points.'
          },
          steps: [
            { text: { vi: 'Đồng định giá ($f$) là USD, đồng cơ sở ($d$) là EUR.', en: 'Price currency ($f$) is USD; base currency ($d$) is EUR.' }, why: { vi: 'Áp dụng đúng tử số là USD và mẫu số là EUR.', en: 'USD belongs in the numerator and EUR in the denominator.' } },
            { text: { vi: '$F = 1.2500 \\times (1 + 0.05 \\times 0.5) / (1 + 0.03 \\times 0.5) = 1.2500 \\times 1.025 / 1.015 = 1.2623$.', en: '$F = 1.2500 \\times 1.025 / 1.015 = 1.2623$.' }, why: { vi: 'USD lãi suất cao hơn nên USD yếu đi (cần nhiều USD hơn đổi 1 EUR).', en: 'USD carries higher yield so it trades at a forward discount (more USD per EUR).' } },
            { text: { vi: 'Forward points $= (1.2623 - 1.2500) \\times 10{,}000 = +123.2$ points.', en: 'Forward points $= (1.2623 - 1.2500) \\times 10{,}000 = +123.2$ points.' }, why: { vi: '1 pip/point của EUR/USD bằng 0.0001.', en: 'Standard forward point scaling is 10,000 for 4-decimal FX pairs.' } }
          ],
          answer: { vi: '$F = 1.2623$ ($+123.2$ forward points)', en: '$F = 1.2623$ ($+123.2$ forward points)' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Khai thác Arbitrage Tam giác', en: 'Triangular Arbitrage Profit' },
          problem: {
            vi: 'Đại lý niêm yết: $\\text{USD/EUR} = 1.10$, $\\text{JPY/USD} = 150$, và $\\text{JPY/EUR} = 168$. Có cơ hội arbitrage không và lợi nhuận phần trăm là bao nhiêu?',
            en: 'Quotes: $\\text{USD/EUR} = 1.10$, $\\text{JPY/USD} = 150$, and $\\text{JPY/EUR} = 168$. Does triangular arbitrage exist, and what is the percentage profit?'
          },
          steps: [
            { text: { vi: 'Tỷ giá chéo hàm ý: $\\text{JPY/EUR}_{\\text{implied}} = 1.10 \\times 150 = 165.00$.', en: 'Implied cross rate: $\\text{JPY/EUR}_{\\text{implied}} = 1.10 \\times 150 = 165.00$.' }, why: { vi: 'Nhân chéo để triệt tiêu USD.', en: 'Multiplying cancels out USD cleanly.' } },
            { text: { vi: 'So sánh với giá niêm yết 168.00 > 165.00 → bán EUR lấy JPY tại 168, mua lại EUR qua USD ở giá hàm ý 165.', en: 'Quoted 168.00 > implied 165.00 → sell EUR for JPY at 168, buy back EUR via USD at implied 165.' }, why: { vi: 'Mua rẻ bán đắt đảm bảo lợi nhuận phi rủi ro.', en: 'Buying cheap and selling dear locks in riskless profit.' } },
            { text: { vi: 'Tỷ lệ lợi nhuận $= (168 - 165) / 165 = 1.82\\%$.', en: 'Profit percentage $= (168 - 165) / 165 = 1.82\\%$.' }, why: { vi: 'Mỗi 1 EUR quay vòng thu 168 JPY, đổi lại được 1.0182 EUR.', en: 'Each 1 EUR yields 168 JPY, converting back to 1.0182 EUR.' } }
          ],
          answer: { vi: 'Có arbitrage; lợi nhuận xấp xỉ $1.82\\%$ mỗi vòng.', en: 'Arbitrage exists; profit is approximately $1.82\\%$ per cycle.' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Tăng trưởng Solow Thực tế & Trạng thái dừng', en: 'Solow Actual & Steady-State Growth' },
          problem: {
            vi: 'Nền kinh tế có tăng trưởng TFP $\\theta = 1.5\\%$, tỷ trọng vốn $\\alpha = 0.35$, tăng trưởng vốn $\\Delta K/K = 4.0\\%$, tăng trưởng lao động $\\Delta L/L = 1.0\\%$. Tính tốc độ tăng trưởng GDP hiện tại và tăng trưởng bình quân đầu người tại trạng thái dừng.',
            en: 'An economy has TFP growth $\\theta = 1.5\\%$, capital share $\\alpha = 0.35$, capital growth $\\Delta K/K = 4.0\\%$, and labor growth $\\Delta L/L = 1.0\\%$. Find current GDP growth and steady-state per-capita growth.'
          },
          steps: [
            { text: { vi: '$\\Delta Y/Y = 1.5\\% + 0.35(4.0\\%) + 0.65(1.0\\%) = 1.50\\% + 1.40\\% + 0.65\\% = 3.55\\%$.', en: '$\\Delta Y/Y = 1.5\\% + 0.35(4.0\\%) + 0.65(1.0\\%) = 3.55\\%$.' }, why: { vi: 'Tỷ trọng lao động là $1 - \\alpha = 0.65$.', en: 'Labor share equals $1 - \\alpha = 0.65$.' } },
            { text: { vi: '$g^* = \\theta / (1 - \\alpha) = 1.5\\% / 0.65 = 2.31\\%$.', en: '$g^* = \\theta / (1 - \\alpha) = 1.5\\% / 0.65 = 2.31\\%$.' }, why: { vi: 'Trong dài hạn, chỉ công nghệ và hiệu ứng khuếch đại vốn theo công nghệ tạo tăng trưởng đầu người.', en: 'In steady state, only TFP drives sustained per-capita growth.' } }
          ],
          answer: { vi: 'GDP tăng $3.55\\%$; tăng trưởng đầu người dài hạn $g^* = 2.31\\%$.', en: 'Current GDP growth $3.55\\%$; steady-state per-capita $g^* = 2.31\\%$.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy ngược phân số tỷ giá', en: 'Trap: Inverted FX Fraction' },
          body: { vi: 'Với cặp $f/d$, **đồng đứng trước ($f$) luôn ở tử số** của CIRP. Nếu nhớ mẹo: "Trên-Trước, Dưới-Sau" sẽ không bao giờ nhầm khi gặp cặp nghịch đảo USD/EUR vs EUR/USD.', en: 'In $f/d$ notation, the **first (price) currency $f$ always goes in the numerator** of CIRP. Never swap numerator and denominator when rates are quoted for both sides.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Quy tắc Tỷ lệ Tiết kiệm trong Mô hình Solow', en: 'Pattern: Savings Rate in Solow' },
          body: { vi: 'Tăng tỷ lệ tiết kiệm $s$ chỉ nâng **mức** thu nhập đầu người và tăng tốc **tạm thời** trong giai đoạn chuyển tiếp — KHÔNG bao giờ làm tăng tốc độ tăng trưởng cân bằng dài hạn $g^*$.', en: 'A higher savings rate raises the **level** of steady-state income and boosts **transitional** growth, but leaves the long-run steady-state growth **rate** $g^*$ unchanged.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Phòng Kinh doanh Ngoại hối & Vĩ mô Toàn cầu', en: 'Vignette: Global FX & Macro Strategy Desk' },
        context: {
          vi: 'Bàn FX theo dõi tỷ giá giao ngay USD/EUR = 1.2500 với lãi suất 6 tháng $r_{\\text{USD}} = 5.0\\%$ và $r_{\\text{EUR}} = 3.0\\%$. Đồng thời, nhà phân tích vĩ mô đánh giá nền kinh tế Emergia có tỷ trọng vốn $\\alpha = 0.35$, tăng trưởng vốn 4.0%, lao động 1.0%, và TFP $\\theta = 1.5\\%$.',
          en: 'The FX desk monitors spot USD/EUR = 1.2500 with annualized 6-month rates $r_{\\text{USD}} = 5.0\\%$ and $r_{\\text{EUR}} = 3.0\\%$. Meanwhile, the macro analyst evaluates Emergia with capital share $\\alpha = 0.35$, capital growth 4.0%, labor growth 1.0%, and TFP growth $\\theta = 1.5\\%$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu Thị trường FX & Vĩ mô', en: 'Exhibit 1: FX Quotes & Macro Parameters' },
            headers: [{ vi: 'Thông số', en: 'Parameter' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Spot USD/EUR', '1.2500'],
              ['6-Month Rates (USD / EUR)', '5.0% / 3.0% (ann.)'],
              ['Cross Quotes (JPY/USD, USD/EUR, JPY/EUR)', '150, 1.10, 168'],
              ['Emergia (θ, α, ΔK/K, ΔL/L)', '1.5%, 0.35, 4.0%, 1.0%']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-ec-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính tỷ giá kỳ hạn 6 tháng không có arbitrage $\\text{USD/EUR}$ (4 chữ số thập phân).', en: 'Calculate the 6-month no-arbitrage forward $\\text{USD/EUR}$ rate (4 decimal places).' },
          answer: 1.2623,
          tolerance: 0.001,
          why: { vi: '$1.2500 \\times (1.025 / 1.015) = 1.2623$.', en: '$1.2500 \\times (1.025 / 1.015) = 1.2623$.' },
          hint: { vi: 'Tử số là lãi suất USD (đồng đứng trước), nhớ nhân $\\tau = 0.5$.', en: 'Put USD in the numerator and multiply rates by $\\tau = 0.5$.' }
        },
        {
          id: 'l2-ec-q2',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: 'Nếu một ngân hàng trung ương tăng tỷ lệ tiết kiệm nội địa $s$, điều gì xảy ra với tốc độ tăng trưởng sản lượng bình quân đầu người của Emergia?', en: 'If Emergia raises its domestic savings rate $s$, what happens to its output per capita growth rate?' },
          options: [
            { id: 'a', text: { vi: 'Tăng vĩnh viễn tại trạng thái dừng.', en: 'Increases permanently in steady state.' }, wrong: { vi: 'Tỷ lệ tiết kiệm không xuất hiện trong công thức $g^* = \\theta / (1 - \\alpha)$.', en: 'Savings rate does not appear in $g^* = \\theta / (1 - \\alpha)$.' } },
            { id: 'b', text: { vi: 'Tăng tạm thời trong giai đoạn chuyển tiếp, sau đó quay lại mức $2.31\\%$.', en: 'Increases temporarily during transition, then returns to $2.31\\%$.' }, wrong: null },
            { id: 'c', text: { vi: 'Giảm ngay lập tức do tiêu dùng giảm.', en: 'Falls immediately because consumption declines.' }, wrong: { vi: 'Tăng tiết kiệm làm tăng tích lũy vốn $\\Delta K/K$, thúc đẩy tăng trưởng tạm thời.', en: 'Higher savings accelerates capital deepening, boosting growth temporarily.' } },
            { id: 'd', text: { vi: 'Không đổi ngay cả trong ngắn hạn.', en: 'Unchanged even in the short run.' }, wrong: { vi: 'Trong ngắn hạn trước khi đạt trạng thái dừng mới, tích lũy vốn nhanh hơn làm tăng sản lượng.', en: 'In transition toward the new steady state, faster capital accumulation lifts output growth.' } }
          ],
          answer: 'b',
          why: { vi: 'Theo mô hình Solow, tăng $s$ chỉ nâng mức thu nhập dài hạn và tạo tăng trưởng nhanh tạm thời.', en: 'Under Solow, raising $s$ shifts the steady-state level upward and raises growth temporarily until the new steady state is reached.' },
          hint: { vi: 'Phân biệt "mức" (level) và "tốc độ tăng trưởng" (growth rate).', en: 'Separate income level from long-run growth rate.' }
        },
        {
          id: 'l2-ec-q3',
          type: 'numeric',
          difficulty: 'exam',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính tốc độ tăng trưởng GDP thực hiện tại của Emergia (theo %, vd 3.55).', en: 'Compute Emergia’s current real GDP growth rate (in %, e.g., 3.55).' },
          answer: 3.55,
          tolerance: 0.05,
          why: { vi: '$1.5 + 0.35(4.0) + 0.65(1.0) = 3.55\\%$.', en: '$1.5 + 0.35(4.0) + 0.65(1.0) = 3.55\\%$.' },
          hint: { vi: 'Dùng tỷ trọng lao động $1 - 0.35 = 0.65$.', en: 'Remember labor share equals $1 - 0.35 = 0.65$.' }
        },
        {
          id: 'l2-ec-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'trap',
          prompt: { vi: 'Phát biểu nào đúng nhất về rủi ro của chiến lược FX Carry Trade?', en: 'Which statement best describes the return distribution of an FX carry trade?' },
          options: [
            { id: 'a', text: { vi: 'Hoàn toàn phi rủi ro nhờ Covered IRP.', en: 'Risk-free because of Covered IRP.' }, wrong: { vi: 'Carry trade KHÔNG phòng vệ tỷ giá kỳ hạn; nó cược vào việc Uncovered IRP thất bại.', en: 'Carry trades are unhedged bets against Uncovered IRP.' } },
            { id: 'b', text: { vi: 'Có độ lệch âm (negative skewness) và đuôi dày (fat tails) do rủi ro đảo chiều đột ngột.', en: 'Exhibits negative skewness and fat tails due to sudden crash unwinds.' }, wrong: null },
            { id: 'c', text: { vi: 'Chỉ sinh lời khi đồng lãi suất cao mất giá nhanh.', en: 'Profits only when the high-yield currency depreciates sharply.' }, wrong: { vi: 'Mất giá mạnh của đồng lãi suất cao là nguyên nhân gây thua lỗ nặng nhất cho carry trade.', en: 'Sharp depreciation of the funding-target high-yield currency causes severe losses.' } },
            { id: 'd', text: { vi: 'Tuân thủ phân phối chuẩn trong giai đoạn khủng hoảng.', en: 'Normally distributed during market crises.' }, wrong: { vi: 'Giai đoạn khủng hoảng chính là lúc xuất hiện đuôi trái rất nặng.', en: 'Crises accentuate heavy left-tail losses.' } }
          ],
          answer: 'b',
          why: { vi: 'Carry trade thường "nhặt tiền lẻ trước đầu xe lu": lãi nhỏ đều đặn nhưng có rủi ro sụp đổ lớn đột ngột (negative skewness).', en: 'Carry trades earn small steady gains punctuated by sharp sudden crashes (negative skewness and fat tails).' },
          hint: { vi: 'Nhớ hình ảnh kinh điển: "picking up nickels in front of a steamroller".', en: 'Recall the classic profile: frequent small gains, rare severe losses.' }
        }
      ],
      flashcards: [
        { id: 'l2-ec-f1', front: { vi: 'Trong CIRP với $F_{f/d}$, đồng tiền nào nằm ở tử số?', en: 'In CIRP for $F_{f/d}$, which currency goes in the numerator?' }, back: { vi: 'Đồng định giá $f$ (price currency, đứng trước dấu gạch chéo).', en: 'The price currency $f$ (before the slash).' }, tag: 'EC' },
        { id: 'l2-ec-f2', front: { vi: 'Tăng trưởng bình quân đầu người dài hạn trong Solow?', en: 'Steady-state per-capita growth in Solow?' }, back: { vi: '$g^* = \\theta / (1 - \\alpha)$ (chỉ phụ thuộc TFP và $\\alpha$).', en: '$g^* = \\theta / (1 - \\alpha)$ (depends only on TFP and $\\alpha$).' }, tag: 'EC' },
        { id: 'l2-ec-f3', front: { vi: 'Chiến lược Carry Trade cược vào điều gì?', en: 'What does an FX Carry Trade bet on?' }, back: { vi: 'Uncovered IRP không xảy ra (đồng lãi suất cao không giảm giá đủ bù chênh lệch lãi suất).', en: 'Failure of Uncovered IRP (high-yield currency does not depreciate enough to erase carry).' }, tag: 'EC' },
        { id: 'l2-ec-f4', front: { vi: 'Tăng tỷ lệ tiết kiệm trong Solow có tăng $g^*$ không?', en: 'Does a higher savings rate raise Solow $g^*$?' }, back: { vi: 'Không — chỉ tăng mức thu nhập và tốc độ tăng trưởng tạm thời trong giai đoạn chuyển tiếp.', en: 'No—it raises the income level and transitional growth only.' }, tag: 'EC' }
      ]
    },

    // =========================================================================
    // 4. L2 FINANCIAL STATEMENT ANALYSIS
    // =========================================================================
    {
      id: 'l2-fsa',
      level: 'L2',
      code: 'FSA',
      order: 4,
      weight: '10–15%',
      studyMinutes: 120,
      prerequisites: ['l1-fsa'],
      labId: 'equity',
      title: {
        vi: 'Phân tích Báo cáo Tài chính (Liên kết, FX & Beneish M-Score)',
        en: 'Financial Statement Analysis (Intercorporate, FX & Quality)'
      },
      summary: {
        vi: 'Hạch toán đầu tư liên công ty (Equity Method vs Consolidation), chuyển đổi BCTC ngoại tệ (Current Rate vs Temporal), phúc lợi hưu trí DB và phát hiện thao túng lợi nhuận (Beneish M-Score).',
        en: 'Intercorporate investments (Equity vs Consolidation), multinational FX translation (Current Rate vs Temporal), DB pensions, and earnings quality via Beneish M-Score.'
      },
      los: [
        { vi: 'So sánh giá trị ghi sổ, lợi nhuận và tỷ số tài chính giữa Equity Method và Consolidation (Full vs Partial Goodwill).', en: 'Compare carrying value, earnings, and ratios under the equity method vs acquisition consolidation (full vs partial goodwill).' },
        { vi: 'Phân biệt phương pháp Current Rate và Temporal khi chuyển đổi báo cáo tài chính công ty con nước ngoài.', en: 'Differentiate the Current Rate and Temporal methods of foreign subsidiary translation.' },
        { vi: 'Tính trạng thái tài trợ (funded status) và chi phí hưu trí định kỳ tổng hợp của kế hoạch DB.', en: 'Compute funded status and total periodic pension cost for defined benefit (DB) plans.' },
        { vi: 'Diễn giải mô hình Beneish M-Score (ngưỡng $-1.78$) để phát hiện dấu hiệu thao túng lợi nhuận.', en: 'Interpret the Beneish M-Score ($-1.78$ threshold) to screen for potential earnings manipulation.' }
      ],
      sections: [
        {
          id: 'l2-fsa-sec1',
          title: { vi: 'Đầu tư Liên kết, Chuyển đổi Ngoại tệ & Chất lượng Lợi nhuận', en: 'Intercorporate, FX Translation & Earnings Quality' },
          intuition: {
            vi: 'Hợp nhất (Consolidation) giống như "nuôi chung trong nhà": mọi doanh thu và nợ đều cộng vào BCTC mẹ nên biên lợi nhuận giảm nhưng ROE bằng Equity Method. Với chuyển đổi FX, hãy nhớ: nếu công ty con tự chủ (Current Rate), chênh lệch tỷ giá cất vào OCI; nếu phụ thuộc mẹ (Temporal), chênh lệch đi thẳng vào Lợi nhuận ròng!',
            en: 'Consolidation pulls 100% of subsidiary revenue and debt onto the parent’s statements, shrinking profit margins while keeping Net Income equal to the equity method. For FX translation, independent subsidiaries (Current Rate) tuck adjustments into OCI, whereas integrated ones (Temporal) push FX gains/losses straight through Net Income.'
          },
          eli5: {
            vi: 'Mua 30% cổ phần là "bạn thân cùng làm ăn" (Equity Method) — chỉ ghi phần lãi chia vào 1 dòng. Mua >50% là "sở hữu cả nhà" (Consolidation) — cộng hết tài sản, nợ, doanh thu vào. Còn Beneish M-Score giống máy đo nói dối: điểm càng lớn hơn −1.78 thì càng đáng nghi "xào nấu" sổ sách.',
            en: 'Owning 30% uses the Equity Method (a single line for your slice of profit). Owning >50% consolidates the whole house onto your statements. Beneish M-Score acts like a financial lie detector: a score higher than −1.78 raises red flags for earnings manipulation.'
          },
          standard: {
            vi: 'Theo **Equity Method** (20–50% ảnh hưởng đáng kể): $\\text{Carrying}_{t} = \\text{Carrying}_{t-1} + \\%\\text{NI} - \\%\\text{Div} - \\text{Unrealized profit} - \\text{Amort}$. Theo **Acquisition Method** (IFRS cho phép Partial hoặc Full Goodwill; US GAAP bắt buộc **Full Goodwill**). Chuyển đổi BCTC: khi đồng tiền chức năng = đồng tiền địa phương → **Current Rate** (tất cả tài sản/nợ dùng tỷ giá hiện hành, chênh lệch vào **CTA trong OCI**); khi đồng tiền chức năng = đồng tiền báo cáo của mẹ (hoặc lạm phát siêu tốc) → **Temporal** (tài sản/nợ tiền tệ dùng tỷ giá hiện hành, hàng tồn kho/PPE phi tiền tệ dùng tỷ giá lịch sử, chênh lệch vào **Income Statement**). **Beneish M-Score > −1.78** cảnh báo nguy cơ thao túng lợi nhuận (đặc biệt DSRI, GMI, TATA tăng cao).',
            en: 'Under the **Equity Method** (20–50% significant influence): $\\text{Carrying}_t = \\text{Carrying}_{t-1} + \\%\\text{NI} - \\%\\text{Div} - \\text{Unrealized profit} - \\text{Amort}$. Under the **Acquisition Method**, IFRS allows Partial or Full Goodwill while US GAAP requires **Full Goodwill**. For FX translation: local functional currency uses **Current Rate** (all A/L at current rate; **CTA goes to OCI**); parent functional currency (or hyperinflation) uses **Temporal** (monetary A/L at current, nonmonetary Inv/PPE at historical; **FX gain/loss goes to Income Statement**). **Beneish M-Score > −1.78** flags elevated manipulation risk.'
          },
          expert: {
            vi: 'Chú ý tác động đến tỷ số tài chính khi chuyển từ Equity Method sang Consolidation: **Sales, Assets, Liabilities tăng mạnh**, khiến **Asset Turnover & Profit Margin giảm**, nhưng **Net Income giống hệt nhau** (với tài sản mẹ). Trong Temporal Method, nếu công ty con có **net monetary liability** ($\\text{Cash}+\\text{AR} < \\text{Debt}$) và đồng địa phương **tăng giá**, công ty sẽ ghi nhận **lỗ FX** trên báo cáo kết quả kinh doanh!',
            en: 'Comparing Equity vs Consolidation: **Sales, Assets, and Debt jump**, pushing **Net Profit Margin lower**, while **Parent Net Income remains identical**. Under Temporal, if a subsidiary carries a **net monetary liability** position and the local currency **appreciates**, the parent recognizes a **translation loss** on the income statement.'
          },
          keyPoints: [
            { vi: 'Equity Method: ghi nhận một dòng, không cộng doanh thu/nợ công ty liên kết vào BCTC mẹ.', en: 'Equity Method: one-line consolidation; affiliate sales and debt stay off the parent’s statements.' },
            { vi: 'Current Rate (functional = local) → CTA vào OCI; Temporal (functional = parent) → FX gain/loss vào NI.', en: 'Current Rate → CTA in OCI; Temporal → remeasurement gain/loss in Net Income.' },
            { vi: 'Funded Status DB Pension = Fair Value of Plan Assets − PBO.', en: 'DB Pension Funded Status = Plan Assets − PBO.' },
            { vi: 'Beneish M-Score > −1.78 (ít âm hơn) cảnh báo khả năng gian lận/thao túng BCTC.', en: 'Beneish M-Score > −1.78 (less negative) signals heightened manipulation risk.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Giá trị ghi sổ Equity Method', en: 'Equity Method Carrying Value' },
          tex: '\\text{Inv}_t = \\text{Inv}_{t-1} + w(\\text{NI}) - w(\\text{Div}) - w(\\text{UP}) - \\text{Amort}',
          say: { vi: 'Giá trị đầu tư cuối kỳ bằng đầu kỳ cộng phần lợi nhuận trừ phần cổ tức trừ lợi nhuận chưa thực hiện và phân bổ chênh lệch giá', en: 'Ending investment equals beginning plus share of NI minus share of dividends minus unrealized profit and excess purchase amortization' },
          variables: [
            { sym: 'w', desc: { vi: 'Tỷ lệ sở hữu của công ty mẹ', en: 'Investor ownership percentage' } },
            { sym: 'UP', desc: { vi: 'Lợi nhuận nội bộ chưa thực hiện trong tồn kho cuối kỳ', en: 'Upstream/downstream unrealized profit in ending inventory' } }
          ]
        },
        {
          name: { vi: 'Trạng thái Tài trợ & Chi phí Hưu trí Tổng hợp (DB)', en: 'DB Funded Status & Total Periodic Pension Cost' },
          tex: '\\text{FS} = \\text{PA} - \\text{PBO}, \\quad \\text{TPPC} = \\text{CSC} + \\text{Int} - E(R_{\\text{PA}}) + \\text{Amort}',
          say: { vi: 'Trạng thái tài trợ bằng tài sản quỹ trừ nghĩa vụ PBO; TPPC gồm chi phí phục vụ hiện tại cộng lãi vay PBO trừ lợi suất kỳ vọng tài sản quỹ', en: 'Funded status equals plan assets minus PBO; TPPC equals current service cost plus interest cost minus expected return on plan assets plus amortizations' },
          variables: [
            { sym: 'PA, PBO', desc: { vi: 'Tài sản quỹ hưu trí và Nghĩa vụ phúc lợi dự phóng', en: 'Fair value of plan assets and projected benefit obligation' } },
            { sym: 'CSC', desc: { vi: 'Chi phí phục vụ hiện tại', en: 'Current service cost' } }
          ]
        },
        {
          name: { vi: 'Vị thế Ròng Bị Rủi ro FX (Current Rate vs Temporal)', en: 'FX Balance Sheet Exposure' },
          tex: '\\text{Exp}_{\\text{CR}} = \\text{Assets} - \\text{Liab} = \\text{Equity}, \\quad \\text{Exp}_{\\text{Temp}} = \\text{Mon. Assets} - \\text{Mon. Liab}',
          say: { vi: 'Current Rate chịu rủi ro trên vốn chủ sở hữu ròng; Temporal chỉ chịu rủi ro trên tài sản tiền tệ ròng', en: 'Current Rate exposes net equity; Temporal exposes net monetary assets' },
          variables: [
            { sym: 'Mon. Assets', desc: { vi: 'Tiền, phải thu (không gồm tồn kho và PPE)', en: 'Cash and receivables (excludes inventory and PPE)' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Giá trị ghi sổ Equity Method có lợi nhuận nội bộ', en: 'Equity Method with Upstream Profit' },
          problem: {
            vi: 'Mẹ sở hữu 30% công ty liên kết (giá gốc 500). Trong năm, liên kết báo lãi 120, trả cổ tức 40, và còn 20 lợi nhuận chưa thực hiện trong tồn kho bán ngược (upstream) cho mẹ. Tính Equity Income điều chỉnh và Carrying Value.',
            en: 'Parent owns 30% of an associate (cost 500). Associate reports NI = 120, dividends = 40, and $20 of unrealized profit in parent’s ending inventory from upstream sales. Find adjusted equity income and ending carrying value.'
          },
          steps: [
            { text: { vi: 'Equity income gốc $= 0.30 \\times 120 = 36.00$. Trừ phần lợi nhuận chưa thực hiện $= 36.00 - 0.30 \\times 20 = 30.00$.', en: 'Base equity income $= 0.30 \\times 120 = 36.00$. Subtract unrealized profit share $= 36.00 - 0.30 \\times 20 = 30.00$.' }, why: { vi: 'Chỉ loại bỏ theo tỷ lệ sở hữu 30% đối với lợi nhuận nội bộ chưa bán ra ngoài.', en: 'Only the parent’s proportionate share of unrealized profit is eliminated.' } },
            { text: { vi: 'Carrying value (chưa trừ UP) $= 500 + 36 - 0.30(40) = 524.00$; sau trừ UP còn $518.00$.', en: 'Carrying value before UP $= 500 + 36 - 0.30(40) = 524.00$; after UP elimination $= 518.00$.' }, why: { vi: 'Cổ tức nhận về làm giảm giá trị khoản đầu tư.', en: 'Dividends received reduce the investment carrying value.' } }
          ],
          answer: { vi: 'Adjusted Equity Income $= 30.00$; Carrying Value $= 524.00$ (chưa trừ UP) / $518.00$ (đã trừ UP).', en: 'Adjusted Equity Income $= 30.00$; Carrying Value $= 524.00$ (pre-UP) / $518.00$ (post-UP).' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính Funded Status & Chi phí Hưu trí DB', en: 'DB Funded Status & Pension Cost' },
          problem: {
            vi: 'Quỹ DB có PBO = 1.200, PA = 1.050, CSC = 80, lãi suất chiết khấu $r = 5.0\\%$, lợi suất kỳ vọng tài sản quỹ = 6.0%. Tính trạng thái tài trợ và TPPC (không có phân bổ quá khứ).',
            en: 'A DB plan has PBO = 1,200, PA = 1,050, CSC = 80, discount rate $r = 5.0\\%$, and expected asset return = 6.0%. Compute funded status and TPPC (no amortizations).'
          },
          steps: [
            { text: { vi: 'Funded Status $= 1{,}050 - 1{,}200 = -150$ (underfunded liability).', en: 'Funded Status $= 1{,}050 - 1{,}200 = -150$ (net pension liability).' }, why: { vi: 'Nghĩa vụ lớn hơn tài sản nên ghi nợ ròng trên bảng cân đối.', en: 'Obligation exceeds assets, creating a net balance sheet liability.' } },
            { text: { vi: 'Interest cost $= 1{,}200 \\times 0.05 = 60$; $E(R_{\\text{PA}}) = 1{,}050 \\times 0.06 = 63$.', en: 'Interest cost $= 1{,}200 \\times 0.05 = 60$; $E(R_{\\text{PA}}) = 1{,}050 \\times 0.06 = 63$.' }, why: { vi: 'Chi phí lãi tính trên PBO đầu kỳ; lợi suất kỳ vọng tính trên PA đầu kỳ.', en: 'Use beginning PBO and beginning PA.' } },
            { text: { vi: '$\\text{TPPC} = 80 + 60 - 63 = 77.00$.', en: '$\\text{TPPC} = 80 + 60 - 63 = 77.00$.' }, why: { vi: 'Lợi suất tài sản làm giảm gánh nặng chi phí ròng.', en: 'Expected asset return offsets pension cost.' } }
          ],
          answer: { vi: 'Funded Status $= -150.00$; $\\text{TPPC} = 77.00$.', en: 'Funded Status $= -150.00$; $\\text{TPPC} = 77.00$.' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Đo lường Rủi ro FX: Current Rate vs Temporal', en: 'FX Exposure: Current Rate vs Temporal' },
          problem: {
            vi: 'Công ty con có Tiền 100 LC, Tồn kho 200 LC, PPE 700 LC, Nợ vay 400 LC, Vốn chủ 600 LC. Tính vị thế chịu rủi ro tỷ giá theo cả Current Rate và Temporal.',
            en: 'A subsidiary reports Cash 100 LC, Inventory 200 LC, PPE 700 LC, Debt 400 LC, and Equity 600 LC. Compute balance sheet FX exposure under both Current Rate and Temporal methods.'
          },
          steps: [
            { text: { vi: 'Current Rate: $\\text{Exposure} = \\text{Total Assets} - \\text{Total Liab} = 1{,}000 - 400 = +600$ LC.', en: 'Current Rate: $\\text{Exposure} = 1{,}000 - 400 = +600$ LC (net asset exposure).' }, why: { vi: 'Tất cả tài sản và nợ đều chuyển theo tỷ giá hiện hành.', en: 'All assets and liabilities translate at current FX rate.' } },
            { text: { vi: 'Temporal: $\\text{Exposure} = \\text{Monetary Assets} - \\text{Monetary Liab} = 100 - 400 = -300$ LC.', en: 'Temporal: $\\text{Exposure} = 100 - 400 = -300$ LC (net monetary liability).' }, why: { vi: 'Tồn kho và PPE là phi tiền tệ nên giữ theo tỷ giá lịch sử.', en: 'Inventory and PPE are nonmonetary and stay at historical rates.' } }
          ],
          answer: { vi: 'Current Rate: $+600$ LC; Temporal: $-300$ LC.', en: 'Current Rate: $+600$ LC; Temporal: $-300$ LC.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy dấu Beneish M-Score', en: 'Trap: Beneish M-Score Sign' },
          body: { vi: 'Vì ngưỡng là số âm **$-1.78$**, một điểm số như **$-1.40$** là *LỚN HƠN* $-1.78$ → cảnh báo rủi ro thao túng cao! Còn $-2.50$ là an toàn hơn.', en: 'Because the threshold is negative (**$-1.78$**), **$-1.40$** is *greater* than $-1.78$ and flags manipulation risk, whereas $-2.50$ indicates lower risk.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Tác động tăng giá nội tệ con đến FX', en: 'Pattern: Local Currency Appreciation' },
          body: { vi: 'Với vị thế dương ($+600$ LC), nội tệ con tăng giá tạo **lãi** chuyển đổi. Với vị thế âm ($-300$ LC theo Temporal), nội tệ con tăng giá tạo **lỗ** trên Income Statement!', en: 'Net asset exposure ($+600$ LC) generates FX **gain** when local currency strengthens; net monetary liability ($-300$ LC) generates an FX **loss**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Tập đoàn Đa quốc gia Helios', en: 'Vignette: Helios Multinational Corp.' },
        context: {
          vi: 'Helios nắm giữ 30% cổ phần tại đối tác Nova (giá gốc 500 triệu USD) và kiểm soát 100% công ty con ngoại quốc Solaris (Tiền 100, Tồn kho 200, PPE 700, Nợ 400 triệu LC). Nova ghi nhận lãi ròng 120, trả cổ tức 40 và còn 20 lợi nhuận chưa thực hiện từ bán hàng ngược cho Helios. Đồng thời, Helios có quỹ hưu trí DB với PA = 1.050 và PBO = 1.200 triệu USD. Phân tích chất lượng lợi nhuận cho thấy Beneish M-Score của Helios đạt $-1.45$.',
          en: 'Helios owns 30% of associate Nova (cost $500M) and 100% of foreign subsidiary Solaris (Cash 100, Inventory 200, PPE 700, Debt 400M LC). Nova reports NI = $120M, dividends = $40M, and $20M unrealized upstream profit. Helios’s DB pension has PA = $1,050M and PBO = $1,200M. Earnings quality screening yields a Beneish M-Score of $-1.45$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu Tài chính Tổng hợp của Helios', en: 'Exhibit 1: Helios Summary Financials' },
            headers: [{ vi: 'Khoản mục', en: 'Item' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Nova Associate (30%)', 'Cost $500M; NI $120M; Div $40M; UP $20M'],
              ['Solaris Subsidiary (LC)', 'Cash 100 | Inv 200 | PPE 700 | Debt 400'],
              ['DB Pension Plan ($M)', 'PA $1,050 | PBO $1,200'],
              ['Beneish M-Score', '-1.45 (threshold -1.78)']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-fsa-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính Equity Income điều chỉnh (triệu USD) mà Helios ghi nhận từ Nova sau khi loại bỏ lợi nhuận nội bộ chưa thực hiện.', en: 'Compute adjusted Equity Income ($M) Helios recognizes from Nova after eliminating unrealized upstream profit.' },
          answer: 30,
          tolerance: 0.2,
          why: { vi: '$0.30 \\times (120 - 20) = 30.00$ triệu USD.', en: '$0.30 \\times (120 - 20) = 30.00$ million.' },
          hint: { vi: 'Trừ 30% của phần lợi nhuận chưa thực hiện khỏi 30% của lợi nhuận ròng.', en: 'Deduct 30% of unrealized profit from 30% of NI.' }
        },
        {
          id: 'l2-fsa-q2',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'conceptual',
          prompt: { vi: 'Nếu Solaris dùng đồng tiền chức năng là USD (Temporal Method) và đồng nội tệ LC tăng giá 5%, báo cáo kết quả kinh doanh của Helios sẽ chịu tác động nào?', en: 'If Solaris’s functional currency is USD (Temporal Method) and local currency LC appreciates 5%, what hits Helios’s Income Statement?' },
          options: [
            { id: 'a', text: { vi: 'Ghi nhận lãi tỷ giá trên OCI.', en: 'Translation gain in OCI.' }, wrong: { vi: 'OCI chỉ áp dụng cho Current Rate Method, không phải Temporal.', en: 'OCI is used under Current Rate, not Temporal.' } },
            { id: 'b', text: { vi: 'Ghi nhận lỗ chuyển đổi (remeasurement loss) trên Income Statement.', en: 'Remeasurement loss on the Income Statement.' }, wrong: null },
            { id: 'c', text: { vi: 'Ghi nhận lãi chuyển đổi trên Income Statement.', en: 'Remeasurement gain on the Income Statement.' }, wrong: { vi: 'Vì Solaris có vị thế nợ tiền tệ ròng (−300 LC), nội tệ tăng giá làm nợ tăng nhanh hơn tài sản tiền tệ nên phát sinh lỗ.', en: 'Because net monetary position is −300 LC, appreciation raises liabilities more than monetary assets, creating a loss.' } },
            { id: 'd', text: { vi: 'Không ảnh hưởng đến báo cáo nào.', en: 'No impact on any financial statement.' }, wrong: { vi: 'Bắt buộc ghi nhận chênh lệch tái đo lường cho khoản mục tiền tệ.', en: 'Remeasurement gains/losses on monetary items must be recorded.' } }
          ],
          answer: 'b',
          why: { vi: 'Theo Temporal, vị thế tiền tệ ròng là $100 - 400 = -300$ LC. Khi LC tăng giá, giá trị nợ phải trả tăng mạnh hơn tiền mặt → lỗ trên NI.', en: 'Net monetary exposure is −300 LC; LC appreciation causes a remeasurement loss directly in Net Income.' },
          hint: { vi: 'So sánh Tài sản tiền tệ (100) với Nợ tiền tệ (400).', en: 'Compare monetary assets (100) vs monetary liabilities (400).' }
        },
        {
          id: 'l2-fsa-q3',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'trap',
          prompt: { vi: 'Điểm Beneish M-Score của Helios đạt $-1.45$ hàm ý điều gì?', en: 'What does Helios’s Beneish M-Score of $-1.45$ imply?' },
          options: [
            { id: 'a', text: { vi: 'Rất an toàn vì thấp hơn 0.', en: 'Very safe because it is below zero.' }, wrong: { vi: 'Điểm chuẩn là $-1.78$, không phải 0.', en: 'The benchmark is $-1.78$, not zero.' } },
            { id: 'b', text: { vi: 'Xác suất cao có dấu hiệu thao túng lợi nhuận vì $-1.45 > -1.78$.', en: 'Elevated probability of earnings manipulation because $-1.45 > -1.78$.' }, wrong: null },
            { id: 'c', text: { vi: 'Công ty chắc chắn phá sản trong 12 tháng tới.', en: 'Certain bankruptcy within 12 months.' }, wrong: { vi: 'M-Score đo nguy cơ thao túng lợi nhuận, không phải Altman Z-Score dự báo phá sản.', en: 'M-Score screens manipulation; Altman Z-Score screens bankruptcy.' } },
            { id: 'd', text: { vi: 'Không thể diễn giải vì chưa có P/E.', en: 'Cannot be interpreted without a P/E ratio.' }, wrong: { vi: 'M-Score không phụ thuộc vào bội số định giá thị trường.', en: 'M-Score relies strictly on accounting ratios, not P/E.' } }
          ],
          answer: 'b',
          why: { vi: 'Vì $-1.45$ lớn hơn (ít âm hơn) ngưỡng $-1.78$, Helios vượt ngưỡng cảnh báo thao túng lợi nhuận.', en: 'Since $-1.45$ exceeds $-1.78$, Helios triggers the manipulation flag.' },
          hint: { vi: 'Trên trục số, $-1.45$ nằm bên phải hay bên trái $-1.78$?', en: 'On the number line, is $-1.45$ greater than $-1.78$?' }
        },
        {
          id: 'l2-fsa-q4',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: { vi: 'Trạng thái tài trợ ròng (Funded Status, triệu USD) của quỹ DB Helios là bao nhiêu? (Nhập số âm nếu thiếu hụt).', en: 'What is the net Funded Status ($M) of Helios’s DB plan? (Enter negative if underfunded).' },
          answer: -150,
          tolerance: 1,
          why: { vi: '$\\text{PA} - \\text{PBO} = 1{,}050 - 1{,}200 = -150$ triệu USD.', en: '$\\text{PA} - \\text{PBO} = 1{,}050 - 1{,}200 = -150$ million.' },
          hint: { vi: 'Lấy Tài sản quỹ trừ Nghĩa vụ phúc lợi dự phóng.', en: 'Subtract PBO from Plan Assets.' }
        }
      ],
      flashcards: [
        { id: 'l2-fsa-f1', front: { vi: 'Khác biệt cốt lõi nơi ghi nhận FX: Current Rate vs Temporal?', en: 'Where do FX adjustments go: Current Rate vs Temporal?' }, back: { vi: 'Current Rate → CTA trong OCI; Temporal → Lãi/Lỗ thẳng vào Net Income.', en: 'Current Rate → CTA in OCI; Temporal → Remeasurement gain/loss in Net Income.' }, tag: 'FSA' },
        { id: 'l2-fsa-f2', front: { vi: 'Ngưỡng cảnh báo của Beneish M-Score?', en: 'Beneish M-Score manipulation threshold?' }, back: { vi: 'M-Score > −1.78 → cảnh báo nguy cơ thao túng lợi nhuận.', en: 'M-Score > −1.78 → elevated risk of earnings manipulation.' }, tag: 'FSA' },
        { id: 'l2-fsa-f3', front: { vi: 'Full Goodwill vs Partial Goodwill khác nhau thế nào?', en: 'Full Goodwill vs Partial Goodwill difference?' }, back: { vi: 'US GAAP bắt buộc Full Goodwill (tính cả NCI theo giá trị hợp lý); IFRS cho phép chọn một trong hai.', en: 'US GAAP mandates Full Goodwill (NCI at FV); IFRS allows either Full or Partial.' }, tag: 'FSA' },
        { id: 'l2-fsa-f4', front: { vi: 'Funded Status của quỹ hưu trí DB?', en: 'DB Pension Funded Status formula?' }, back: { vi: 'Fair Value of Plan Assets (PA) − PBO.', en: 'Fair Value of Plan Assets (PA) − PBO.' }, tag: 'FSA' }
      ]
    },

    // =========================================================================
    // 5. L2 CORPORATE ISSUERS
    // =========================================================================
    {
      id: 'l2-corp',
      level: 'L2',
      code: 'CI',
      order: 5,
      weight: '5–10%',
      studyMinutes: 80,
      prerequisites: ['l1-corp'],
      labId: 'equity',
      title: {
        vi: 'Tài chính Doanh nghiệp (Cổ tức, ESG, Chi phí Vốn & M&A)',
        en: 'Corporate Issuers (Dividends, ESG, Cost of Capital & M&A)'
      },
      summary: {
        vi: 'Chính sách cổ tức dư thừa (residual dividend), tích hợp ESG vào định giá, ước lượng ERP/Country Risk Premium và phân tích pha loãng/tăng EPS trong thương vụ M&A.',
        en: 'Residual dividend policy, ESG valuation integration, ERP/Country Risk Premium estimation, and M&A EPS accretion/dilution analysis.'
      },
      los: [
        { vi: 'Tính cổ tức và tỷ lệ chi trả theo chính sách cổ tức dư thừa (residual dividend policy).', en: 'Calculate dividends and payout ratios under a residual dividend policy.' },
        { vi: 'Ước lượng chi phí vốn chủ sở hữu với phần bù rủi ro quốc gia (Country Risk Premium).', en: 'Estimate cost of equity incorporating a Country Risk Premium (CRP).' },
        { vi: 'Phân tích tác động tăng trưởng/pha loãng EPS (accretion/dilution) trong thương vụ M&A thanh toán bằng cổ phiếu.', en: 'Analyze EPS accretion/dilution in a stock-for-stock M&A transaction.' }
      ],
      sections: [
        {
          id: 'l2-ci-sec1',
          title: { vi: 'Cổ tức, ERP Toàn cầu & Kinh tế học M&A', en: 'Payout Policy, Global ERP & M&A Accretion' },
          intuition: {
            vi: 'Một thương vụ M&A bằng cổ phiếu làm tăng EPS (accretive) khi công ty mua có P/E **cao hơn** P/E giá chào mua công ty mục tiêu — gọi là "bootstrap effect", nhưng tăng EPS không tự động đồng nghĩa với tạo thêm giá trị NPV dương! Còn trong cổ tức dư thừa, vốn chủ sở hữu ưu tiên nuôi dự án NPV > 0 trước, dư mới chia.',
            en: 'A stock-for-stock acquisition is immediately EPS accretive whenever the acquirer’s P/E exceeds the target’s takeover P/E—yet higher EPS does not guarantee positive NPV! Under residual dividend policy, equity first funds positive-NPV capex; only leftovers are distributed.'
          },
          eli5: {
            vi: 'Mua công ty rẻ (P/E thấp) bằng cổ phiếu đắt (P/E cao) giống như đổi ít giấy tờ đắt tiền lấy nhiều lợi nhuận hơn → EPS vọt lên ngay lập tức. Còn ESG giống như xem kỹ ống khói và hội đồng quản trị của nhà máy trước khi mua để tránh bị phạt hay mất khách trong tương lai.',
            en: 'Buying a cheaper P/E firm with pricey P/E shares gives you more earnings per new share issued, lifting EPS right away. ESG integration checks governance and environmental risks before investing to avoid future fines or stranded assets.'
          },
          standard: {
            vi: 'Trong **Residual Dividend Model**: $\\text{Dividend} = \\max(0,\\; \\text{NI} - w_E \\times \\text{CapEx})$. Khi mở rộng ra thị trường mới nổi, **Country Risk Premium (CRP)** = $\\text{Sovereign yield spread} \\times (\\sigma_{\\text{equity}} / \\sigma_{\\text{bond}})$, và $r_e = R_f + \\beta(\\text{ERP} + \\text{CRP})$ (hoặc cộng CRP trực tiếp nếu rủi ro đặc thù quốc gia không tương quan beta). Trong **M&A**, số cổ phiếu mới phát hành = $\\text{Offer Value} / P_{\\text{acquirer}}$. Với **ESG**, các yếu tố trọng yếu có thể điều chỉnh dòng tiền dự phóng (giảm biên lợi nhuận do thuế carbon) hoặc điều chỉnh tỷ lệ chiết khấu.',
            en: 'Under the **Residual Dividend Model**: $\\text{Dividend} = \\max(0,\\; \\text{NI} - w_E \\times \\text{CapEx})$. For emerging markets, **Country Risk Premium (CRP)** = $\\text{Sovereign yield spread} \\times (\\sigma_{\\text{equity}} / \\sigma_{\\text{bond}})$, embedded in $r_e = R_f + \\beta(\\text{ERP} + \\text{CRP})$ or added directly. In stock **M&A**, new shares = $\\text{Offer Value} / P_{\\text{acquirer}}$. **ESG integration** adjusts either forecasted cash flows (e.g., carbon costs) or the discount rate.'
          },
          expert: {
            vi: 'Cảnh báo **double counting** trong tích hợp ESG: không bao giờ vừa giảm dòng tiền dự phóng vì rủi ro môi trường VỪA cộng thêm phần bù rủi ro môi trường vào WACC. Trong M&A, nhớ kiểm tra tỷ lệ sở hữu sau sáp nhập và giá trị gia tăng ròng: $\\text{Gain}_A = V_{AT} - (V_A + V_T) - \\text{Premium} = S - P_{\\text{paid}}$.',
            en: 'Avoid **double counting** in ESG valuation: never haircut projected cash flows for a known governance/carbon risk AND add a penalty spread for the exact same risk into WACC. In M&A, value creation equals synergies minus takeover premium ($S - (P_{\\text{offer}} - V_T)$), independent of accounting EPS accretion.'
          },
          keyPoints: [
            { vi: 'Residual Dividend = Net Income − (Tỷ trọng Vốn chủ mục tiêu × CapEx).', en: 'Residual Dividend = Net Income − (Target equity weight × CapEx).' },
            { vi: 'M&A cổ phiếu tăng EPS (accretive) nếu P/E bên mua > P/E giá mua bên bán (chưa tính synergy).', en: 'Stock deal is accretive if Acquirer P/E > Target Offer P/E (no synergies).' },
            { vi: 'Tránh cộng trùng (double counting) rủi ro ESG vào cả dòng tiền lẫn WACC.', en: 'Avoid double-counting ESG risks in both cash flows and discount rate.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Mô hình Cổ tức Dư thừa (Residual Dividend)', en: 'Residual Dividend Formula' },
          tex: '\\text{Div} = \\max\\left(0,\\; \\text{NI} - w_E \\times \\text{CapEx}\\right)',
          say: { vi: 'Cổ tức dư thừa bằng lợi nhuận ròng trừ phần vốn chủ cần thiết để tài trợ ngân sách đầu tư mục tiêu', en: 'Residual dividend equals net income minus target equity weight times capital budget' },
          variables: [
            { sym: 'w_E', desc: { vi: 'Tỷ trọng vốn chủ sở hữu mục tiêu trong cấu trúc vốn', en: 'Target equity weight in capital structure' } },
            { sym: 'CapEx', desc: { vi: 'Tổng ngân sách đầu tư dự án NPV dương', en: 'Capital budget for positive-NPV projects' } }
          ]
        },
        {
          name: { vi: 'Chi phí Vốn Chủ có Country Risk Premium', en: 'Cost of Equity with CRP' },
          tex: 'r_e = R_f + \\beta(\\text{ERP} + \\text{CRP})',
          say: { vi: 'Chi phí vốn chủ bằng lãi suất phi rủi ro cộng beta nhân tổng phần bù rủi ro thị trường và phần bù quốc gia', en: 'Cost of equity equals risk-free rate plus beta times ERP plus Country Risk Premium' },
          variables: [
            { sym: 'CRP', desc: { vi: 'Phần bù rủi ro quốc gia (điều chỉnh từ spread trái phiếu chính phủ)', en: 'Country risk premium derived from sovereign spread' } }
          ]
        },
        {
          name: { vi: 'EPS Hợp nhất sau M&A (Chưa có Synergy)', en: 'Combined Post-Merger EPS (No Synergies)' },
          tex: '\\text{EPS}_{\\text{comb}} = \\frac{\\text{NI}_A + \\text{NI}_T}{N_A + \\text{Deal Value} / P_A}',
          say: { vi: 'EPS hợp nhất bằng tổng lợi nhuận hai công ty chia cho tổng cổ phiếu cũ cộng cổ phiếu phát hành mới', en: 'Combined EPS equals combined net income divided by existing acquirer shares plus newly issued shares' },
          variables: [
            { sym: 'N_A', desc: { vi: 'Số cổ phiếu hiện hành của công ty mua', en: 'Acquirer pre-deal share count' } },
            { sym: 'P_A', desc: { vi: 'Thị giá cổ phiếu công ty mua', en: 'Acquirer current share price' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Cổ tức theo Residual Dividend Policy', en: 'Residual Dividend Calculation' },
          problem: {
            vi: 'Công ty có cấu trúc vốn mục tiêu 40% nợ / 60% vốn chủ, lợi nhuận ròng 400 triệu USD và nhu cầu CapEx 500 triệu USD. Tính cổ tức chi trả và tỷ lệ payout.',
            en: 'A firm targets 40% debt / 60% equity, earns NI = $400M, and needs CapEx = $500M. Find the residual dividend and payout ratio.'
          },
          steps: [
            { text: { vi: 'Phần vốn chủ cần giữ lại $= 0.60 \\times 500 = 300$ triệu USD.', en: 'Equity financing required $= 0.60 \\times 500 = \\$300\\text{M}$.' }, why: { vi: '40% còn lại tài trợ bằng nợ vay mới.', en: 'The remaining 40% is funded via debt.' } },
            { text: { vi: 'Cổ tức $= 400 - 300 = 100$ triệu USD; Payout $= 100 / 400 = 25.0\\%$.', en: 'Dividend $= 400 - 300 = \\$100\\text{M}$; Payout $= 100 / 400 = 25.0\\%$.' }, why: { vi: 'Toàn bộ phần dư sau CapEx được trả cổ tức.', en: 'All leftover net income is distributed.' } }
          ],
          answer: { vi: 'Cổ tức $= 100$ triệu USD (Payout $= 25.0\\%$).', en: 'Dividend $= \\$100\\text{M}$ (Payout $= 25.0\\%$).' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Chi phí vốn chủ có CRP', en: 'Cost of Equity with Country Risk' },
          problem: {
            vi: 'Biết $R_f = 4.0\\%$, $\\beta = 1.2$, $\\text{ERP} = 5.5\\%$, và $\\text{CRP} = 2.5\\%$. Tính $r_e$ theo công thức $\\beta(\\text{ERP}+\\text{CRP})$.',
            en: 'Given $R_f = 4.0\\%$, $\\beta = 1.2$, $\\text{ERP} = 5.5\\%$, and $\\text{CRP} = 2.5\\%$, compute $r_e$ using $R_f + \\beta(\\text{ERP}+\\text{CRP})$.'
          },
          steps: [
            { text: { vi: '$r_e = 4.0\\% + 1.2 \\times (5.5\\% + 2.5\\%) = 4.0\\% + 1.2 \\times 8.0\\% = 13.60\\%$.', en: '$r_e = 4.0\\% + 1.2 \\times 8.0\\% = 13.60\\%$.' }, why: { vi: 'Nhân beta vào tổng phần bù rủi ro.', en: 'Beta scales the combined equity and country premium.' } }
          ],
          answer: { vi: '$13.60\\%$', en: '$13.60\\%$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Đánh giá Accretion/Dilution trong M&A', en: 'M&A Stock-Deal EPS Accretion' },
          problem: {
            vi: 'Acquirer có NI = 100M, 50M cổ phiếu (EPS = $2.00, giá $40, P/E = 20x). Target có NI = 20M, 10M cổ phiếu, giá chào mua $30/cp (tổng $300M, thanh toán 100% cổ phiếu, không có synergy). Tính EPS hợp nhất và % tăng/giảm.',
            en: 'Acquirer has NI = $100M, 50M shares (EPS = $2.00, Price = $40, P/E = 20x). Target has NI = $20M, 10M shares, offer price = $30/sh ($300M all-stock, zero synergies). Compute combined EPS and % accretion/dilution.'
          },
          steps: [
            { text: { vi: 'Số cổ phiếu mới $= 300 / 40 = 7.5$ triệu cổ phiếu.', en: 'New shares issued $= 300 / 40 = 7.5$M shares.' }, why: { vi: 'Chia tổng giá trị thương vụ cho thị giá bên mua.', en: 'Divide deal value by acquirer share price.' } },
            { text: { vi: '$\\text{EPS}_{\\text{comb}} = (100 + 20) / (50 + 7.5) = 120 / 57.5 = \\$2.0870$.', en: '$\\text{EPS}_{\\text{comb}} = 120 / 57.5 = \\$2.0870$.' }, why: { vi: 'Tổng lợi nhuận chia tổng số cổ phiếu sau phát hành.', en: 'Combined NI divided by post-merger share count.' } },
            { text: { vi: 'Tăng EPS $= (2.0870 - 2.00) / 2.00 = +4.35\\%$ (Accretive).', en: 'Accretion $= (2.0870 - 2.00) / 2.00 = +4.35\\%$ (Accretive).' }, why: { vi: 'P/E bên mua (20x) cao hơn P/E giá mua Target (300/20 = 15x).', en: 'Acquirer P/E (20x) exceeds Target takeover P/E (15x).' } }
          ],
          answer: { vi: 'EPS hợp nhất $= \\$2.09$ (Accretive $+4.35\\%$).', en: 'Combined EPS $= \\$2.09$ (Accretive $+4.35\\%$).' }
        }
      ],
      callouts: [
        {
          type: 'trick',
          title: { vi: 'Quy tắc P/E nhanh cho M&A bằng cổ phiếu', en: 'Fast P/E Rule for Stock Deals' },
          body: { vi: 'Không synergy: **Acquirer P/E > Offer P/E ⇒ Accretive**; **Acquirer P/E < Offer P/E ⇒ Dilutive**; bằng nhau ⇒ trung tính.', en: 'No synergies: **Acquirer P/E > Offer P/E ⇒ Accretive**; **Acquirer P/E < Offer P/E ⇒ Dilutive**.' }
        },
        {
          type: 'trap',
          title: { vi: 'Bẫy nhầm lẫn Accretive = Tạo giá trị', en: 'Trap: EPS Accretion ≠ Value Creation' },
          body: { vi: 'Tăng EPS kế toán không đảm bảo thương vụ có NPV > 0! Tạo giá trị kinh tế đòi hỏi $\\text{Synergy} > \\text{Takeover Premium}$.', en: 'Accounting EPS accretion never proves value creation. Economic gain requires $\\text{Synergies} > \\text{Takeover Premium}$.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Chiến lược Vốn & Thâu tóm của ApexTech', en: 'Vignette: ApexTech Capital & M&A Review' },
        context: {
          vi: 'ApexTech (NI = 100M, 50M cổ phiếu, giá $40/cp) cân nhắc thâu tóm 100% cổ phiếu MicroSys (NI = 20M, 10M cổ phiếu) với giá chào mua $30/cp (300M USD, giả định 0 synergy). Ngoài ra, bộ phận tài chính áp dụng chính sách cổ tức dư thừa cho dự án mới trị giá 500M USD (mục tiêu vốn chủ 60%) trên lợi nhuận ròng 400M USD của năm tới.',
          en: 'ApexTech (NI = $100M, 50M shares, price $40) evaluates an all-stock bid for MicroSys (NI = $20M, 10M shares) at $30/share ($300M total, zero synergies). Separately, CFO models a residual dividend next year on $400M projected NI and $500M CapEx with a 60% target equity weight.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Thông số thương vụ & cấu trúc vốn', en: 'Exhibit 1: Deal Metrics & Capital Policy' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Metric' }, { vi: 'ApexTech', en: 'ApexTech' }, { vi: 'MicroSys', en: 'MicroSys' }],
            rows: [
              ['Net Income ($M)', '$100M', '$20M'],
              ['Shares (M)', '50M', '10M'],
              ['Price / Offer Price', '$40.00', '$30.00 (offer)'],
              ['Implied P/E', '20.0x', '15.0x (offer)']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-ci-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính EPS hợp nhất ngay sau thương vụ ApexTech–MicroSys (USD, 2 chữ số thập phân).', en: 'Calculate combined post-merger EPS for ApexTech–MicroSys ($, 2 decimals).' },
          answer: 2.09,
          tolerance: 0.02,
          why: { vi: '$(100 + 20) / (50 + 7.5) = 2.0870 \\approx \\$2.09$.', en: '$(100 + 20) / (50 + 7.5) = 2.0870 \\approx \\$2.09$.' },
          hint: { vi: 'Cổ phiếu phát hành mới $= 300 / 40 = 7.5$ triệu.', en: 'New shares issued $= 300 / 40 = 7.5$ million.' }
        },
        {
          id: 'l2-ci-q2',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: { vi: 'Theo chính sách cổ tức dư thừa, tỷ lệ chi trả cổ tức (payout ratio, %) năm tới là bao nhiêu?', en: 'Under the residual dividend policy, what is next year’s payout ratio (%)?' },
          answer: 25,
          tolerance: 0.5,
          why: { vi: 'Vốn chủ cần = $0.60 \\times 500 = 300$. Cổ tức = $400 - 300 = 100$. Payout = $100 / 400 = 25\\%$.', en: 'Equity needed = $300M; Dividend = $100M; Payout = $100 / 400 = 25\\%$.' },
          hint: { vi: 'Giữ lại 60% của CapEx từ Net Income trước.', en: 'Retain 60% of CapEx from Net Income first.' }
        },
        {
          id: 'l2-ci-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: 'Lỗi phân tích nghiêm trọng nhất khi tích hợp rủi ro ESG vào mô hình DCF là gì?', en: 'What is the most common analytical error when integrating ESG risks into a DCF valuation?' },
          options: [
            { id: 'a', text: { vi: 'Điều chỉnh giảm dòng tiền dự phóng cho chi phí phát thải carbon.', en: 'Adjusting forecasted cash flows downward for carbon costs.' }, wrong: { vi: 'Đây là cách tích hợp chuẩn xác nếu chi phí carbon có thể ước lượng.', en: 'Adjusting cash flows directly is best practice when impacts are quantifiable.' } },
            { id: 'b', text: { vi: 'Cộng trùng (double counting) cùng một rủi ro ESG vào cả dòng tiền lẫn tỷ lệ chiết khấu.', en: 'Double counting the same ESG risk in both projected cash flows and the discount rate.' }, wrong: null },
            { id: 'c', text: { vi: 'Xem xét yếu tố quản trị công ty (Governance).', en: 'Evaluating corporate governance factors.' }, wrong: { vi: 'Quản trị công ty là trụ cột trọng yếu nhất trong phân tích tài chính.', en: 'Governance is a foundational pillar of fundamental analysis.' } },
            { id: 'd', text: { vi: 'So sánh ESG với đối thủ cùng ngành (peer comparison).', en: 'Comparing ESG metrics against industry peers.' }, wrong: { vi: 'So sánh cùng ngành giúp đánh giá tính trọng yếu chính xác.', en: 'Peer benchmarking improves materiality assessments.' } }
          ],
          answer: 'b',
          why: { vi: 'Trừ cùng một rủi ro ở cả tử số (CF) và mẫu số (WACC) làm định giá thấp sai lệch tài sản.', en: 'Penalizing both the numerator and denominator for the same risk systematically undervalues the asset.' },
          hint: { vi: 'Không phạt cùng một lỗi hai lần.', en: 'Never penalize the same risk twice.' }
        },
        {
          id: 'l2-ci-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Vì sao một thương vụ M&A bằng cổ phiếu tăng EPS (+4.35%) vẫn có thể phá hủy giá trị cho cổ đông ApexTech?', en: 'Why can an EPS-accretive (+4.35%) stock deal still destroy value for ApexTech shareholders?' },
          options: [
            { id: 'a', text: { vi: 'Vì phần bù giá mua (premium) vượt quá giá trị cộng hưởng (synergies).', en: 'Because the takeover premium paid exceeds the present value of synergies.' }, wrong: null },
            { id: 'b', text: { vi: 'Vì phát hành cổ phiếu luôn làm phá sản công ty.', en: 'Because issuing equity always triggers bankruptcy.' }, wrong: { vi: 'Phát hành cổ phiếu làm giảm đòn bẩy tài chính, không gây phá sản.', en: 'Issuing equity reduces leverage rather than causing distress.' } },
            { id: 'c', text: { vi: 'Vì thuế thu nhập doanh nghiệp tăng gấp đôi.', en: 'Because corporate tax rates automatically double.' }, wrong: { vi: 'Thuế suất không tăng gấp đôi sau sáp nhập.', en: 'Statutory tax rates do not double upon merger.' } },
            { id: 'd', text: { vi: 'Không thể phá hủy giá trị khi EPS tăng.', en: 'It cannot destroy value whenever EPS rises.' }, wrong: { vi: 'Hiệu ứng bootstrap có thể nâng EPS giả tạo dù NPV thương vụ âm.', en: 'The bootstrap effect can raise EPS even when NPV is negative.' } }
          ],
          answer: 'a',
          why: { vi: 'Giá trị kinh tế ròng cho bên mua là $\\text{Synergies} - \\text{Premium}$, hoàn toàn tách biệt với P/E bootstrap effect.', en: 'True value creation equals synergies minus premium paid, regardless of accounting EPS accretion.' },
          hint: { vi: 'So sánh giá trị cộng thêm với số tiền trả thừa.', en: 'Compare added value vs overpayment.' }
        }
      ],
      flashcards: [
        { id: 'l2-ci-f1', front: { vi: 'Điều kiện để thương vụ M&A cổ phiếu là Accretive (không synergy)?', en: 'When is a stock-for-stock deal EPS accretive (no synergies)?' }, back: { vi: 'Khi P/E của bên mua lớn hơn P/E giá chào mua công ty mục tiêu.', en: 'When Acquirer P/E > Target takeover offer P/E.' }, tag: 'CI' },
        { id: 'l2-ci-f2', front: { vi: 'Công thức Residual Dividend?', en: 'Residual Dividend formula?' }, back: { vi: '$\\max(0,\\; \\text{NI} - w_E \\times \\text{CapEx})$.', en: '$\\max(0,\\; \\text{NI} - w_E \\times \\text{CapEx})$.' }, tag: 'CI' },
        { id: 'l2-ci-f3', front: { vi: 'Country Risk Premium (CRP) trong chi phí vốn?', en: 'Country Risk Premium in Cost of Equity?' }, back: { vi: 'Spread trái phiếu chính phủ × $(\\sigma_{\\text{equity}} / \\sigma_{\\text{bond}})$.', en: 'Sovereign yield spread × $(\\sigma_{\\text{equity}} / \\sigma_{\\text{bond}})$.' }, tag: 'CI' },
        { id: 'l2-ci-f4', front: { vi: 'Tránh bẫy nào khi tích hợp ESG vào DCF?', en: 'Key trap to avoid in ESG DCF modeling?' }, back: { vi: 'Double counting (vừa trừ CF vừa cộng vào WACC cho cùng một rủi ro).', en: 'Double counting the same risk in both cash flows and WACC.' }, tag: 'CI' }
      ]
    },

    // =========================================================================
    // 6. L2 EQUITY VALUATION
    // =========================================================================
    {
      id: 'l2-eq',
      level: 'L2',
      code: 'EQ',
      order: 6,
      weight: '10–15%',
      studyMinutes: 120,
      prerequisites: ['l1-eq', 'l1-fsa'],
      labId: 'equity',
      title: {
        vi: 'Định giá Cổ phiếu (FCFF/FCFE, H-Model, Residual Income & EV/EBITDA)',
        en: 'Equity Valuation (FCFF/FCFE, H-Model, Residual Income & Multiples)'
      },
      summary: {
        vi: 'Định giá nội tại chuyên sâu: dòng tiền tự do FCFF/FCFE, mô hình cổ tức H-Model, Thu nhập dư thừa (Residual Income & Justified P/B) và bội số doanh nghiệp EV/EBITDA.',
        en: 'Core intrinsic equity valuation: FCFF/FCFE models, H-Model dividend discount, Residual Income & Justified P/B, and EV/EBITDA multiples.'
      },
      los: [
        { vi: 'Chuyển đổi giữa FCFF và FCFE từ Net Income, CFO và EBIT.', en: 'Calculate and convert between FCFF and FCFE starting from Net Income, CFO, and EBIT.' },
        { vi: 'Định giá cổ phiếu tăng trưởng giảm dần tuyến tính bằng mô hình H-Model.', en: 'Value a firm with linearly declining supernormal growth using the H-Model.' },
        { vi: 'Áp dụng mô hình Residual Income (RI) và tính Justified P/B ratio từ ROE, $r$, và $g$.', en: 'Apply the Residual Income model and derive Justified P/B from ROE, $r$, and $g$.' },
        { vi: 'Chọn và diễn giải EV/EBITDA cho các công ty có cấu trúc vốn và khấu hao khác nhau.', en: 'Select and interpret EV/EBITDA across firms with differing leverage and depreciation profiles.' }
      ],
      sections: [
        {
          id: 'l2-eq-sec1',
          title: { vi: 'FCFF/FCFE, H-Model & Residual Income', en: 'FCFF/FCFE, H-Model & Residual Income' },
          intuition: {
            vi: 'FCFF là lượng tiền thuộc về **cả chủ nợ lẫn cổ đông** (chiết khấu bằng WACC), còn FCFE là phần tiền còn lại cho **riêng cổ đông** (chiết khấu bằng $r_e$). Khi công ty không trả cổ tức hoặc có dòng tiền âm do đầu tư lớn, **Residual Income** tỏa sáng vì nó neo vào giá trị sổ sách hiện tại và chỉ cộng thêm phần giá trị vượt chi phí vốn.',
            en: 'FCFF belongs to **all capital providers** (discounted at WACC); FCFE belongs strictly to **equity holders** (discounted at $r_e$). When dividends are absent or near-term FCF is negative, **Residual Income** anchors on current book value and adds only economic profit above the cost of equity.'
          },
          eli5: {
            vi: 'Residual Income giống như mở quán cà phê tốn 50 tỷ vốn ($B_0$). Mỗi năm cổ đông đòi lãi 10% (5 tỷ). Nếu quán kiếm được 8 tỷ (ROE 16%), phần "thặng dư vượt kỳ vọng" là 3 tỷ/năm. Giá trị quán = 50 tỷ vốn ban đầu + hiện giá của tất cả các khoản thặng dư 3 tỷ đó.',
            en: 'Think of Residual Income as opening a café with $50M book equity. Investors demand 10% ($5M/yr). If you earn 16% ($8M/yr), your economic surplus is $3M/yr. Value = $50M starting capital + present value of all future surpluses.'
          },
          standard: {
            vi: '**FCFF** $= \\text{NI} + \\text{NCC} + \\text{Int}(1 - T) - \\text{FCInv} - \\text{WCInv}$; **FCFE** $= \\text{FCFF} - \\text{Int}(1 - T) + \\text{Net Borrowing}$. **H-Model** giả định tốc độ tăng trưởng cổ tức giảm tuyến tính từ $g_S$ xuống $g_L$ trong $2H$ năm: $V_0 = \\frac{D_0(1 + g_L) + D_0 H (g_S - g_L)}{r - g_L}$. **Residual Income**: $V_0 = B_0 + \\frac{(\\text{ROE} - r)B_0}{r - g}$ (khi tăng trưởng đều), suy ra **Justified P/B** $= \\frac{\\text{ROE} - g}{r - g}$.',
            en: '**FCFF** $= \\text{NI} + \\text{NCC} + \\text{Int}(1 - T) - \\text{FCInv} - \\text{WCInv}$; **FCFE** $= \\text{FCFF} - \\text{Int}(1 - T) + \\text{Net Borrowing}$. The **H-Model** assumes dividend growth fades linearly from $g_S$ to $g_L$ over $2H$ years: $V_0 = \\frac{D_0(1+g_L) + D_0 H(g_S - g_L)}{r - g_L}$. Constant-growth **Residual Income** yields $V_0 = B_0 + \\frac{(\\text{ROE}-r)B_0}{r-g}$, implying **Justified P/B** $= \\frac{\\text{ROE}-g}{r-g}$.'
          },
          expert: {
            vi: 'So sánh **EV/EBITDA** với **P/E**: EV/EBITDA trung tính với đòn bẩy tài chính và khấu hao, nên đặc biệt hữu ích khi định giá công ty thâm dụng vốn hoặc M&A; tuy nhiên nhớ kiểm tra điều chỉnh nợ ròng, cổ phần thiểu số (NCI) và cổ phiếu ưu đãi trong công thức $\\text{EV} = \\text{MV}_E + \\text{MV}_D + \\text{MV}_{\\text{pref}} + \\text{MI} - \\text{Cash}$.',
            en: '**EV/EBITDA** neutralizes capital structure and D&A differences, making it superior for capital-intensive firms and LBO/M&A screening. Always verify enterprise value adjusts for market debt, preferred stock, minority interest, and excess cash: $\\text{EV} = \\text{MV}_E + \\text{MV}_D + \\text{MV}_{\\text{pref}} + \\text{MI} - \\text{Cash}$.'
          },
          keyPoints: [
            { vi: 'FCFF chiết khấu bằng WACC → ra Firm Value (trừ Debt ra Equity); FCFE chiết khấu bằng $r_e$ → ra thẳng Equity Value.', en: 'Discount FCFF at WACC → Enterprise/Firm Value; discount FCFE at $r_e$ → Equity Value.' },
            { vi: 'Trong H-Model, $H$ luôn bằng **một nửa** số năm của giai đoạn tăng trưởng cao ($H = N / 2$).', en: 'In the H-Model, $H$ equals **half** the length of the high-growth fade period.' },
            { vi: 'Nếu $\\text{ROE} > r_e$, thì $V_0 > B_0$ và Justified P/B > 1.0.', en: 'Whenever $\\text{ROE} > r_e$, intrinsic value exceeds book value ($P/B > 1.0$).' },
            { vi: 'EV/EBITDA tránh bị méo mó bởi cấu trúc vốn và chính sách khấu hao.', en: 'EV/EBITDA neutralizes leverage and depreciation differences.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Dòng tiền Tự do FCFF & FCFE', en: 'FCFF & FCFE Formulas' },
          tex: '\\text{FCFF} = \\text{NI} + \\text{NCC} + \\text{Int}(1 - T) - \\text{FCInv} - \\text{WCInv}, \\quad \\text{FCFE} = \\text{FCFF} - \\text{Int}(1 - T) + \\text{NB}',
          say: { vi: 'FCFF bằng lợi nhuận ròng cộng chi phí phi tiền tệ cộng lãi vay sau thuế trừ đầu tư TSCĐ và vốn lưu động; FCFE trừ lãi vay sau thuế cộng vay ròng', en: 'FCFF equals NI plus noncash charges plus after-tax interest minus FCInv minus WCInv; FCFE subtracts after-tax interest and adds net borrowing' },
          variables: [
            { sym: 'NCC', desc: { vi: 'Chi phí phi tiền tệ (khấu hao...)', en: 'Noncash charges (D&A, etc.)' } },
            { sym: 'NB', desc: { vi: 'Vay ròng = Nợ phát hành − Nợ trả gốc', en: 'Net borrowing = Debt issued − Debt repaid' } }
          ]
        },
        {
          name: { vi: 'Mô hình Cổ tức H-Model', en: 'H-Model Dividend Discount' },
          tex: 'V_0 = \\frac{D_0(1 + g_L) + D_0 H (g_S - g_L)}{r - g_L}',
          say: { vi: 'Giá trị bằng D0 nhân một cộng gL cộng D0 nhân H nhân chênh lệch gS trừ gL, tất cả chia r trừ gL', en: 'Value equals D0 times one plus gL plus D0 times H times gS minus gL, all divided by r minus gL' },
          variables: [
            { sym: 'H', desc: { vi: 'Một nửa thời gian tăng trưởng cao giảm dần ($N/2$)', en: 'Half-life of the linear fade period ($N/2$)' } },
            { sym: 'g_S, g_L', desc: { vi: 'Tăng trưởng ngắn hạn ban đầu và dài hạn ổn định', en: 'Initial short-term and terminal long-term growth rates' } }
          ]
        },
        {
          name: { vi: 'Residual Income & Justified P/B', en: 'Residual Income & Justified P/B' },
          tex: 'V_0 = B_0 + \\frac{(\\text{ROE} - r)B_0}{r - g} \\Rightarrow \\frac{P_0}{B_0} = \\frac{\\text{ROE} - g}{r - g}',
          say: { vi: 'Giá trị nội tại bằng giá trị sổ sách cộng hiện giá thu nhập dư thừa; P trên B hợp lý bằng ROE trừ g chia r trừ g', en: 'Value equals book value plus PV of residual income; Justified P/B equals ROE minus g over r minus g' },
          variables: [
            { sym: 'B_0', desc: { vi: 'Giá trị sổ sách vốn chủ mỗi cổ phiếu', en: 'Current book value per share' } },
            { sym: 'ROE', desc: { vi: 'Tỷ suất sinh lời kỳ vọng trên vốn chủ sở hữu', en: 'Expected return on equity' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính FCFF & FCFE từ Net Income', en: 'FCFF & FCFE from Net Income' },
          problem: {
            vi: 'NI = 200, Khấu hao (NCC) = 60, Lãi vay = 40, Thuế = 25%, FCInv = 110, WCInv = 20, Vay ròng (NB) = 50. Tính FCFF và FCFE.',
            en: 'NI = 200, NCC = 60, Interest = 40, Tax = 25%, FCInv = 110, WCInv = 20, Net Borrowing = 50. Compute FCFF and FCFE.'
          },
          steps: [
            { text: { vi: '$\\text{Int}(1 - T) = 40 \\times 0.75 = 30.00$.', en: '$\\text{Int}(1 - T) = 40 \\times 0.75 = 30.00$.' }, why: { vi: 'Lá chắn thuế của lãi vay.', en: 'After-tax cost of interest.' } },
            { text: { vi: '$\\text{FCFF} = 200 + 60 + 30 - 110 - 20 = 160.00$.', en: '$\\text{FCFF} = 200 + 60 + 30 - 110 - 20 = 160.00$.' }, why: { vi: 'Cộng lại chi phí phi tiền tệ và lãi vay sau thuế.', en: 'Add back noncash charges and after-tax interest.' } },
            { text: { vi: '$\\text{FCFE} = 160 - 30 + 50 = 180.00$.', en: '$\\text{FCFE} = 160 - 30 + 50 = 180.00$.' }, why: { vi: 'Trừ phần trả lãi cho chủ nợ và cộng tiền vay thêm.', en: 'Subtract after-tax interest and add net new debt.' } }
          ],
          answer: { vi: '$\\text{FCFF} = 160.00$; $\\text{FCFE} = 180.00$', en: '$\\text{FCFF} = 160.00$; $\\text{FCFE} = 180.00$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Định giá Cổ phiếu bằng H-Model', en: 'H-Model Valuation' },
          problem: {
            vi: '$D_0 = \\$2.00$, $r = 10\\%$, tăng trưởng giảm tuyến tính từ $g_S = 12\\%$ xuống $g_L = 4\\%$ trong 6 năm. Tính giá trị nội tại $V_0$.',
            en: '$D_0 = \\$2.00$, $r = 10\\%$, growth fades linearly from $g_S = 12\\%$ to $g_L = 4\\%$ over 6 years. Calculate intrinsic value $V_0$.'
          },
          steps: [
            { text: { vi: 'Xác định $H = 6 / 2 = 3$.', en: 'Set half-life $H = 6 / 2 = 3$.' }, why: { vi: 'H luôn bằng một nửa độ dài giai đoạn suy giảm.', en: 'H is half the high-growth fade duration.' } },
            { text: { vi: 'Tử số $= 2.00(1.04) + 2.00(3)(0.12 - 0.04) = 2.08 + 0.48 = 2.56$.', en: 'Numerator $= 2.08 + 0.48 = 2.56$.' }, why: { vi: 'Phần thứ hai là giá trị tăng thêm do siêu tăng trưởng.', en: 'The second term captures the supernormal growth premium.' } },
            { text: { vi: '$V_0 = 2.56 / (0.10 - 0.04) = 2.56 / 0.06 = \\$42.67$.', en: '$V_0 = 2.56 / 0.06 = \\$42.67$.' }, why: { vi: 'Chia cho chênh lệch $r - g_L$.', en: 'Divide by $r - g_L$.' } }
          ],
          answer: { vi: '$V_0 = \\$42.67$', en: '$V_0 = \\$42.67$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Định giá Residual Income & Justified P/B', en: 'Residual Income & Justified P/B' },
          problem: {
            vi: 'Cổ phiếu có $B_0 = \\$50$, $\\text{ROE} = 16\\%$, $r = 10\\%$, tăng trưởng RI dài hạn $g = 4\\%$. Tính $RI_1$, $V_0$ và Justified P/B.',
            en: 'A stock has $B_0 = \\$50$, $\\text{ROE} = 16\\%$, $r = 10\\%$, and constant RI growth $g = 4\\%$. Compute $RI_1$, $V_0$, and Justified P/B.'
          },
          steps: [
            { text: { vi: '$RI_1 = (0.16 - 0.10) \\times 50 = \\$3.00$.', en: '$RI_1 = (0.16 - 0.10) \\times 50 = \\$3.00$.' }, why: { vi: 'Phần lợi nhuận vượt chi phí vốn chủ.', en: 'Economic earnings above the equity charge.' } },
            { text: { vi: '$V_0 = 50 + 3.00 / (0.10 - 0.04) = 50 + 50 = \\$100.00$.', en: '$V_0 = 50 + 50 = \\$100.00$.' }, why: { vi: 'Hiện giá thu nhập dư thừa gấp đôi giá trị sổ sách.', en: 'PV of excess returns doubles intrinsic value over book.' } },
            { text: { vi: '$\\text{Justified P/B} = (0.16 - 0.04) / (0.10 - 0.04) = 2.00\\times$.', en: '$\\text{Justified P/B} = 0.12 / 0.06 = 2.00\\times$.' }, why: { vi: 'Kiểm tra chéo: $100 / 50 = 2.00\\times$.', en: 'Cross-check: $100 / 50 = 2.00\\times$.' } }
          ],
          answer: { vi: '$RI_1 = \\$3.00$; $V_0 = \\$100.00$; Justified P/B $= 2.00\\times$', en: '$RI_1 = \\$3.00$; $V_0 = \\$100.00$; Justified P/B $= 2.00\\times$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy H = 2H trong H-Model', en: 'Trap: Forgetting to Halve N for H' },
          body: { vi: 'Đề luôn ghi "giảm tuyến tính trong **6 năm**". Rất nhiều thí sinh thế $H = 6$ thay vì $H = 3$! Hãy đọc kỹ: độ dài giảm dần là $2H$.', en: 'Problems always state growth declines over **$2H$ years** (e.g., 6 years). Halve it ($H = 3$) before plugging into the H-Model!' }
        },
        {
          type: 'trick',
          title: { vi: 'Quy tắc kiểm tra nhanh Justified P/B', en: 'Sanity Check on Justified P/B' },
          body: { vi: 'Nếu $\\text{ROE} = r$, bất kể $g$ bằng bao nhiêu, Justified P/B luôn bằng **1.00** vì công ty không tạo ra thặng dư kinh tế.', en: 'When $\\text{ROE} = r$, Justified P/B is always **1.00** regardless of growth $g$, because zero economic surplus is created.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Định giá Tập đoàn Công nghiệp Orion', en: 'Vignette: Orion Industrials Valuation' },
        context: {
          vi: 'Chuyên viên định giá phân tích Orion với các dữ liệu: FCFF năm nay = 160 triệu USD (tăng trưởng ổn định 5%/năm), WACC = 9.0%, tổng nợ = 800 triệu USD, 100 triệu cổ phiếu. Đồng thời cô kiểm tra chéo bằng mô hình Residual Income với $B_0 = \\$50$, ROE = 16%, $r_e = 10\\%$ và tăng trưởng $g = 4\\%$.',
          en: 'An equity analyst values Orion using single-stage FCFF: current FCFF₀ = $160M growing at 5% forever, WACC = 9.0%, total debt = $800M, and 100M shares. She also benchmarks a peer using Residual Income with $B_0 = \\$50$, ROE = 16%, $r_e = 10\\%$, and $g = 4\\%$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Giả định Định giá Orion & Đối thủ', en: 'Exhibit 1: Valuation Assumptions' },
            headers: [{ vi: 'Chỉ số', en: 'Metric' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Orion FCFF₀ / g / WACC', '$160M / 5.0% / 9.0%'],
              ['Orion Debt / Shares', '$800M / 100M'],
              ['Peer B₀ / ROE / rₑ / g', '$50 / 16% / 10% / 4%']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-eq-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính giá trị nội tại mỗi cổ phiếu Orion theo mô hình FCFF (USD, 2 chữ số thập phân).', en: 'Calculate Orion’s intrinsic value per share using the FCFF model ($, 2 decimals).' },
          answer: 34,
          tolerance: 0.2,
          why: { vi: '$\\text{EV} = 160(1.05)/(0.09 - 0.05) = 4{,}200$M. Equity Value $= 4{,}200 - 800 = 3{,}400$M. Giá mỗi cp $= 3{,}400 / 100 = \\$34.00$.', en: '$\\text{EV} = 168/0.04 = \\$4{,}200$M. Equity Value $= 4{,}200 - 800 = \\$3{,}400$M. Per share $= \\$34.00$.' },
          hint: { vi: 'Tính EV trước (nhớ nhân $(1+g)$ lên tử số), rồi trừ Nợ và chia cho số cổ phiếu.', en: 'Find EV using FCFF₁, subtract Debt, then divide by shares.' }
        },
        {
          id: 'l2-eq-q2',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: { vi: 'Tính Justified P/B ratio của công ty đối thủ.', en: 'Calculate the peer’s Justified P/B ratio.' },
          answer: 2,
          tolerance: 0.05,
          why: { vi: '$(\\text{ROE} - g)/(r - g) = (0.16 - 0.04)/(0.10 - 0.04) = 2.00\\times$.', en: '$(0.16 - 0.04)/(0.10 - 0.04) = 2.00\\times$.' },
          hint: { vi: 'Áp dụng công thức $\\frac{\\text{ROE} - g}{r - g}$.', en: 'Apply $\\frac{\\text{ROE} - g}{r - g}$.' }
        },
        {
          id: 'l2-eq-q3',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'conceptual',
          prompt: { vi: 'Mô hình nào phù hợp nhất khi công ty KHÔNG trả cổ tức, có dòng tiền tự do âm trong 5 năm tới nhưng giá trị sổ sách đáng tin cậy?', en: 'Which model is most appropriate for a non-dividend-paying firm with negative near-term FCF but reliable book value?' },
          options: [
            { id: 'a', text: { vi: 'Gordon Growth Model', en: 'Gordon Growth Model' }, wrong: { vi: 'Công ty không trả cổ tức nên không có $D_0$.', en: 'Requires positive predictable dividends.' } },
            { id: 'b', text: { vi: 'H-Model', en: 'H-Model' }, wrong: { vi: 'Cũng là mô hình chiết khấu cổ tức.', en: 'Also requires positive base dividends.' } },
            { id: 'c', text: { vi: 'Residual Income Model', en: 'Residual Income Model' }, wrong: null },
            { id: 'd', text: { vi: 'Single-stage FCFE', en: 'Single-stage FCFE' }, wrong: { vi: 'FCFE âm không thể chiết khấu tăng trưởng vĩnh viễn.', en: 'Cannot capitalize negative FCF as a growing perpetuity.' } }
          ],
          answer: 'c',
          why: { vi: 'Residual Income neo phần lớn giá trị vào $B_0$ hiện tại và dùng được ngay cả khi không trả cổ tức hoặc FCF âm.', en: 'Residual Income anchors on $B_0$ and works effectively when dividends are zero or near-term FCF is negative.' },
          hint: { vi: 'Tìm mô hình neo giá trị vào bảng cân đối kế toán ($B_0$).', en: 'Pick the model anchored on book value.' }
        },
        {
          id: 'l2-eq-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Ưu điểm lớn nhất của EV/EBITDA so với P/E khi so sánh hai công ty cùng ngành có tỷ lệ đòn bẩy khác xa nhau là gì?', en: 'What is the main advantage of EV/EBITDA over P/E when comparing peers with very different leverage?' },
          options: [
            { id: 'a', text: { vi: 'Bao gồm toàn bộ chi phí vốn CapEx.', en: 'Includes full capital expenditure cash outflows.' }, wrong: { vi: 'EBITDA không trừ CapEx — đây là nhược điểm, không phải ưu điểm.', en: 'EBITDA ignores CapEx, which is a limitation.' } },
            { id: 'b', text: { vi: 'Trung tính với cấu trúc vốn và chính sách khấu hao.', en: 'Neutral to capital structure (leverage) and depreciation policies.' }, wrong: null },
            { id: 'c', text: { vi: 'Luôn lớn hơn P/E của cùng một công ty.', en: 'Always numerically larger than P/E.' }, wrong: { vi: 'Tùy cấu trúc vốn, EV/EBITDA thường nhỏ hơn P/E.', en: 'No rule guarantees EV/EBITDA exceeds P/E.' } },
            { id: 'd', text: { vi: 'Chỉ áp dụng được cho ngân hàng.', en: 'Only valid for banking institutions.' }, wrong: { vi: 'EV/EBITDA KHÔNG phù hợp cho ngân hàng vì nợ là nguyên liệu kinh doanh.', en: 'EV/EBITDA is generally unsuitable for banks.' } }
          ],
          answer: 'b',
          why: { vi: 'Vì EV đại diện cả nợ và vốn chủ, EBITDA trước lãi vay và khấu hao, nên bội số này loại bỏ bóp méo từ đòn bẩy và D&A.', en: 'Because EV covers both debt and equity and EBITDA is pre-interest and pre-D&A, it neutralizes leverage and depreciation differences.' },
          hint: { vi: 'Cả tử số và mẫu số đều đứng TRƯỚC tác động lãi vay.', en: 'Both numerator and denominator are measured pre-leverage.' }
        }
      ],
      flashcards: [
        { id: 'l2-eq-f1', front: { vi: 'Chuyển từ FCFF sang FCFE?', en: 'Convert FCFF to FCFE?' }, back: { vi: '$\\text{FCFE} = \\text{FCFF} - \\text{Int}(1 - T) + \\text{Net Borrowing}$.', en: '$\\text{FCFE} = \\text{FCFF} - \\text{Int}(1 - T) + \\text{Net Borrowing}$.' }, tag: 'EQ' },
        { id: 'l2-eq-f2', front: { vi: 'Ý nghĩa chữ $H$ trong H-Model?', en: 'What is $H$ in the H-Model?' }, back: { vi: 'Một nửa số năm giai đoạn tăng trưởng giảm tuyến tính từ $g_S$ về $g_L$.', en: 'Half the length of the high-growth linear fade period.' }, tag: 'EQ' },
        { id: 'l2-eq-f3', front: { vi: 'Công thức Justified P/B?', en: 'Justified P/B formula?' }, back: { vi: '$(\\text{ROE} - g) / (r - g)$.', en: '$(\\text{ROE} - g) / (r - g)$.' }, tag: 'EQ' },
        { id: 'l2-eq-f4', front: { vi: 'Khi nào Residual Income đặc biệt hữu dụng?', en: 'When is Residual Income most useful?' }, back: { vi: 'Khi công ty không trả cổ tức hoặc FCF ngắn hạn âm nhưng $B_0$ đáng tin cậy.', en: 'No dividends or negative near-term FCF, with clean book value.' }, tag: 'EQ' }
      ]
    },

    // =========================================================================
    // 7. L2 FIXED INCOME
    // =========================================================================
    {
      id: 'l2-fi',
      level: 'L2',
      code: 'FI',
      order: 7,
      weight: '10–15%',
      studyMinutes: 120,
      prerequisites: ['l1-fi'],
      labId: 'bonds',
      title: {
        vi: 'Thu nhập Cố định (Spot/Forward, Cây Nhị phân & Tín dụng CVA/CDS)',
        en: 'Fixed Income (Bootstrapping, Binomial Tree & Credit CVA/CDS)'
      },
      summary: {
        vi: 'Bootstrapping lãi suất spot/forward, định giá trái phiếu kèm quyền chọn (callable/putable) bằng cây lãi suất nhị phân, OAS/Effective Duration, phân tích CVA và định giá CDS.',
        en: 'Bootstrapping spot/forward curves, binomial interest rate trees for callable/putable bonds, OAS/EDC, Credit Valuation Adjustment (CVA), and CDS pricing.'
      },
      los: [
        { vi: 'Bootstrap lãi suất giao ngay (spot) và tính lãi suất kỳ hạn (forward) từ đường cong par yield.', en: 'Bootstrap spot rates and derive implied forward rates from a par yield curve.' },
        { vi: 'Định giá trái phiếu callable bằng cây nhị phân 2 kỳ và tính giá trị quyền chọn mua kèm theo.', en: 'Value a callable bond using a 2-period binomial interest rate tree and isolate the embedded call value.' },
        { vi: 'Giải thích tác động biến động lãi suất ($\\sigma$) đến OAS của trái phiếu callable và putable.', en: 'Explain how interest rate volatility ($\\sigma$) affects OAS and embedded option values.' },
        { vi: 'Tính CVA một kỳ và chi phí trả trước (upfront premium) của hợp đồng CDS.', en: 'Compute single-period CVA and approximate CDS upfront premiums.' }
      ],
      sections: [
        {
          id: 'l2-fi-sec1',
          title: { vi: 'Đường cong Lãi suất, Cây Nhị phân & Định giá Rủi ro Tín dụng', en: 'Term Structure, Binomial Trees & Credit Pricing' },
          intuition: {
            vi: 'Trái phiếu callable giống như việc bạn cho công ty vay tiền nhưng lại **bán miễn phí** cho họ quyền trả nợ sớm khi lãi suất giảm — nên giá trái phiếu callable luôn **nhỏ hơn hoặc bằng** trái phiếu thẳng. Còn CVA đơn giản là mức chiết khấu "bảo hiểm vỡ nợ" trừ thẳng khỏi giá trái phiếu phi rủi ro.',
            en: 'A callable bond means you own a straight bond **minus** a call option sold to the issuer—so its value is always capped at the call price. CVA is simply the present value of expected default losses subtracted from the risk-free bond price.'
          },
          eli5: {
            vi: 'Định giá trên cây nhị phân giống như đi ngược từ ngày đáo hạn về hôm nay (backward induction): tại mỗi ngã rẽ, ta lấy trung bình hai nhánh tương lai cộng coupon rồi chiết khấu về. Nếu là callable thì cứ lớn hơn giá gọi lại (vd 100) là bị cắt cụt xuống đúng 100.',
            en: 'Binomial tree valuation walks backward from maturity: average the two future outcomes, add the coupon, and discount back. If it is callable and exceeds par (e.g., 100), cap the node value at 100.'
          },
          standard: {
            vi: '**Bootstrapping**: từ par rate $c_2$ và spot $S_1$, tìm discount factor $DF_2 = (1 - c_2 DF_1)/(1 + c_2)$, suy ra $S_2 = (1/DF_2)^{1/2} - 1$. **Forward rate**: $(1 + S_2)^2 = (1 + S_1)(1 + f_{1,1})$. Trên **cây nhị phân**: $V_{\\text{callable}} = V_{\\text{straight}} - V_{\\text{call}}$; $V_{\\text{putable}} = V_{\\text{straight}} + V_{\\text{put}}$. Khi **biến động lãi suất $\\sigma$ tăng**: giá trị call và put đều tăng, do đó giá callable **giảm** và OAS callable **giảm** (giữ nguyên giá thị trường). Trong **tín dụng**: $\\text{CVA} = \\sum \\text{PV}(\\text{Expected Loss}_t)$ với $\\text{EL} = \\text{LGD} \\times \\text{POD}$; **CDS Upfront %** $\\approx (\\text{CDS Spread} - \\text{Fixed Coupon}) \\times \\text{EffSpreadDur}$.',
            en: '**Bootstrapping**: given par rate $c_2$ and $S_1$, $DF_2 = (1 - c_2 DF_1)/(1+c_2)$ and $S_2 = DF_2^{-1/2} - 1$. **No-arbitrage forward**: $(1+S_2)^2 = (1+S_1)(1+f_{1,1})$. In **trees**: $V_{\\text{callable}} = V_{\\text{straight}} - V_{\\text{call}}$ and $V_{\\text{putable}} = V_{\\text{straight}} + V_{\\text{put}}$. Rising **volatility $\\sigma$** raises both option values, lowering callable bond price and **reducing callable OAS** (holding market price fixed). **CVA** $= \\sum \\text{PV}(\\text{LGD} \\times \\text{POD})$; **CDS Upfront %** $\\approx (\\text{Spread} - \\text{Coupon}) \\times \\text{EffSpreadDur}$.'
          },
          expert: {
            vi: 'Chú ý khi so sánh **Z-spread vs OAS**: đối với trái phiếu callable, Z-spread luôn **lớn hơn** OAS vì Z-spread chứa cả phần bù quyền chọn bán cho tổ chức phát hành. Ngược lại, với trái phiếu putable, Z-spread **nhỏ hơn** OAS. **OAS** chính là thước đo thuần túy nhất để so sánh rủi ro tín dụng và thanh khoản giữa các trái phiếu có và không có quyền chọn.',
            en: 'For **callable** bonds, **Z-spread > OAS** because Z-spread includes option risk; for **putable** bonds, **Z-spread < OAS**. **OAS** is the clean credit/liquidity spread removing embedded optionality.'
          },
          keyPoints: [
            { vi: '$V_{\\text{callable}} = V_{\\text{option-free}} - V_{\\text{call}}$; luôn cắt trần tại giá call ở mỗi nút.', en: '$V_{\\text{callable}} = V_{\\text{option-free}} - V_{\\text{call}}$; cap node values at call price.' },
            { vi: 'Biến động $\\sigma$ tăng → OAS trái phiếu callable **giảm**, OAS putable **tăng**.', en: 'Higher $\\sigma$ → callable OAS **falls**, putable OAS **rises**.' },
            { vi: 'Callable: Z-spread > OAS; Putable: Z-spread < OAS.', en: 'Callable: Z-spread > OAS; Putable: Z-spread < OAS.' },
            { vi: 'CDS Upfront % ≈ (CDS Spread − Fixed Coupon) × Effective Spread Duration.', en: 'CDS Upfront % ≈ (CDS Spread − Fixed Coupon) × EffSpreadDur.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Quan hệ Spot & Forward (Không Arbitrage)', en: 'Spot–Forward Relationship' },
          tex: '(1 + S_2)^2 = (1 + S_1)(1 + f_{1,1})',
          say: { vi: 'Một cộng lãi suất spot hai năm bình phương bằng một cộng spot một năm nhân một cộng forward một năm bắt đầu từ năm một', en: 'One plus 2-year spot squared equals one plus 1-year spot times one plus 1y1y forward rate' },
          variables: [
            { sym: 'S_1, S_2', desc: { vi: 'Lãi suất giao ngay 1 năm và 2 năm', en: '1-year and 2-year spot rates' } },
            { sym: 'f_{1,1}', desc: { vi: 'Lãi suất kỳ hạn 1 năm sau 1 năm', en: '1-year forward rate starting in 1 year' } }
          ]
        },
        {
          name: { vi: 'Định giá Nút trên Cây Nhị phân', en: 'Binomial Tree Node Valuation' },
          tex: 'V_t = \\frac{0.5\\left[(C + V_{t+1,H}) + (C + V_{t+1,L})\\right]}{1 + r_t}',
          say: { vi: 'Giá trị tại nút bằng trung bình cộng hai nhánh cao thấp cộng coupon chiết khấu theo lãi suất nút đó', en: 'Node value equals average of up and down future values plus coupon discounted at the node rate' },
          variables: [
            { sym: 'V_{t+1,H}, V_{t+1,L}', desc: { vi: 'Giá trị trái phiếu ở nhánh trên và nhánh dưới', en: 'Upper and lower node bond values next period' } }
          ]
        },
        {
          name: { vi: 'Chi phí Trả trước CDS (Upfront %)', en: 'CDS Upfront Premium Approximation' },
          tex: '\\text{Upfront \\%} \\approx (\\text{CDS Spread} - \\text{Fixed Coupon}) \\times \\text{EffSpreadDur}',
          say: { vi: 'Phần trăm trả trước CDS xấp xỉ chênh lệch spread và coupon cố định nhân thời lượng spread hiệu dụng', en: 'CDS upfront percent approximates spread minus fixed coupon times effective spread duration' },
          variables: [
            { sym: 'Fixed Coupon', desc: { vi: 'Chuẩn 100 bps (IG) hoặc 500 bps (HY)', en: 'Standard 100 bps (IG) or 500 bps (HY)' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Bootstrapping $S_2$ và $f_{1,1}$', en: 'Bootstrapping $S_2$ & $f_{1,1}$' },
          problem: {
            vi: 'Đường cong par yield hàng năm: 1 năm = 4.0%, 2 năm = 5.0%. Tính $S_2$ và $f_{1,1}$.',
            en: 'Annual par yields: 1-year = 4.0%, 2-year = 5.0%. Compute $S_2$ and $f_{1,1}$.'
          },
          steps: [
            { text: { vi: '$S_1 = 4.0\\% \\Rightarrow DF_1 = 1/1.04 = 0.96154$.', en: '$S_1 = 4.0\\% \\Rightarrow DF_1 = 0.96154$.' }, why: { vi: 'Par 1 năm bằng spot 1 năm.', en: '1-year par equals 1-year spot.' } },
            { text: { vi: '$DF_2 = (1 - 0.05 \\times 0.96154) / 1.05 = 0.90659 \\Rightarrow S_2 = (1/0.90659)^{0.5} - 1 = 5.025\\%$.', en: '$DF_2 = 0.90659 \\Rightarrow S_2 = 5.025\\%$.' }, why: { vi: 'Định giá trái phiếu par 2 năm = 100%.', en: 'Solves the 2-year par bond pricing equation.' } },
            { text: { vi: '$f_{1,1} = (1.05025)^2 / 1.04 - 1 = 6.06\\%$.', en: '$f_{1,1} = (1.05025)^2 / 1.04 - 1 = 6.06\\%$.' }, why: { vi: 'Đường cong dốc lên nên $f_{1,1} > S_2 > S_1$.', en: 'Upward curve implies $f_{1,1} > S_2 > S_1$.' } }
          ],
          answer: { vi: '$S_2 = 5.03\\%$; $f_{1,1} = 6.06\\%$', en: '$S_2 = 5.03\\%$; $f_{1,1} = 6.06\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Định giá Callable Bond trên Cây Nhị phân', en: 'Binomial Tree Callable Bond' },
          problem: {
            vi: 'Trái phiếu 2 năm coupon 6% hàng năm, mệnh giá 100, callable tại 100 vào cuối năm 1. Biết $r_0 = 4.0\\%$, $r_{1,H} = 5.5\\%$, $r_{1,L} = 4.0\\%$. Tính giá option-free, giá callable và giá trị quyền chọn.',
            en: 'A 2-year 6% annual bond (par 100) is callable at 100 at $t=1$. Tree rates: $r_0 = 4.0\\%$, $r_{1,H} = 5.5\\%$, $r_{1,L} = 4.0\\%$. Find straight value, callable value, and embedded call value.'
          },
          steps: [
            { text: { vi: 'Tại $t=1$: $V_{1,H} = 106/1.055 = 100.4739$; $V_{1,L} = 106/1.04 = 101.9231$.', en: 'At $t=1$: $V_{1,H} = 100.4739$; $V_{1,L} = 101.9231$.' }, why: { vi: 'Cả hai đều lớn hơn 100 nên cả hai nút bị gọi lại ở mức 100 khi callable.', en: 'Both exceed 100, so both nodes cap at 100 for the callable bond.' } },
            { text: { vi: 'Option-free $V_0 = 0.5[(6+100.4739) + (6+101.9231)] / 1.04 = 103.0755$.', en: 'Option-free $V_0 = 103.0755$.' }, why: { vi: 'Không cắt trần ở $t=1$.', en: 'Uncapped node values.' } },
            { text: { vi: 'Callable $V_0 = 0.5[(6+100) + (6+100)] / 1.04 = 101.9231$. Call Value $= 103.0755 - 101.9231 = 1.1524$.', en: 'Callable $V_0 = 101.9231$. Call Value $= 1.1524$.' }, why: { vi: 'Quyền chọn mua thuộc về tổ chức phát hành nên làm giảm giá trái phiếu.', en: 'Embedded call favors the issuer and reduces bond price.' } }
          ],
          answer: { vi: 'Option-free $= 103.08$; Callable $= 101.92$; Call Value $= 1.15$.', en: 'Straight $= 103.08$; Callable $= 101.92$; Call Value $= 1.15$.' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Tính CVA 1 năm & Upfront CDS', en: '1-Year CVA & CDS Upfront' },
          problem: {
            vi: 'Trái phiếu zero-coupon 1 năm mệnh giá 1.000, lãi suất phi rủi ro 4%, POD = 2%, Recovery Rate = 40%. Đồng thời một hợp đồng CDS trên công ty này có CDS spread = 240 bps, coupon cố định = 100 bps, EffSpreadDur = 4.5. Tính CVA và Upfront %.',
            en: 'A 1-year zero-coupon bond (par 1,000) has RF = 4%, POD = 2%, RR = 40%. A CDS on the issuer trades at 240 bps vs 100 bps fixed coupon with EffSpreadDur = 4.5. Compute CVA and CDS upfront %.'
          },
          steps: [
            { text: { vi: '$\\text{LGD} = 1{,}000 \\times (1 - 0.40) = 600$. $\\text{EL} = 600 \\times 0.02 = 12.00$.', en: '$\\text{LGD} = 600$; $\\text{EL} = 600 \\times 0.02 = 12.00$.' }, why: { vi: 'Tổn thất kỳ vọng bằng LGD nhân xác suất vỡ nợ.', en: 'Expected loss equals LGD times POD.' } },
            { text: { vi: '$\\text{CVA} = 12.00 / 1.04 = \\$11.54$.', en: '$\\text{CVA} = 12.00 / 1.04 = \\$11.54$.' }, why: { vi: 'Chiết khấu tổn thất kỳ vọng theo lãi suất phi rủi ro.', en: 'Discount expected loss at the risk-free rate.' } },
            { text: { vi: '$\\text{Upfront \\%} \\approx (0.024 - 0.010) \\times 4.5 = 6.30\\%$.', en: '$\\text{Upfront \\%} \\approx (240 - 100)\\text{ bps} \\times 4.5 = 6.30\\%$.' }, why: { vi: 'Spread > coupon cố định nên người mua bảo vệ phải trả tiền trước.', en: 'Protection buyer pays upfront since market spread exceeds standard coupon.' } }
          ],
          answer: { vi: '$\\text{CVA} = \\$11.54$; CDS Upfront $= 6.30\\%$ (người mua bảo vệ trả).', en: '$\\text{CVA} = \\$11.54$; CDS Upfront $= 6.30\\%$ (paid by protection buyer).' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy độ biến động σ và OAS', en: 'Trap: Volatility vs Callable OAS' },
          body: { vi: 'Giữ nguyên **giá thị trường**, khi $\\sigma$ tăng, giá trị quyền chọn call tăng → giá trị trái phiếu thẳng hàm ý phải cao hơn → **OAS của trái phiếu callable GIẢM**!', en: 'Holding **market price fixed**, higher $\\sigma$ inflates the embedded call option, forcing the required **callable OAS DOWN** (opposite for putable).' }
        },
        {
          type: 'pattern',
          title: { vi: 'Ai trả tiền trước trong CDS?', en: 'Pattern: Who Pays CDS Upfront?' },
          body: { vi: 'Nếu **CDS Spread > Fixed Coupon** → người **mua bảo vệ** trả upfront. Nếu CDS Spread < Fixed Coupon → người bán bảo vệ trả upfront.', en: 'When **CDS Spread > Fixed Coupon**, the **protection buyer** pays upfront; when lower, the seller pays.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Bàn Giao dịch Trái phiếu Doanh nghiệp Titan', en: 'Vignette: Titan Corporate Credit Desk' },
        context: {
          vi: 'Bàn tín dụng định giá trái phiếu 2 năm coupon 6% của Titan (mệnh giá 100, callable tại 100 vào $t=1$) trên cây lãi suất nhị phân với $r_0 = 4.0\\%$, $r_{1,H} = 5.5\\%$, $r_{1,L} = 4.0\\%$. Đồng thời, họ xem xét CDS 5 năm của Titan có spread 240 bps (coupon chuẩn IG 100 bps, EffSpreadDur = 4.5) và trái phiếu zero 1 năm mệnh giá 1.000 (POD = 2%, RR = 40%, RF = 4%).',
          en: 'The credit desk values Titan’s 2-year 6% annual bond (par 100, callable at 100 at $t=1$) on a tree with $r_0 = 4.0\\%$, $r_{1,H} = 5.5\\%$, $r_{1,L} = 4.0\\%$. They also assess Titan’s 5-year CDS at 240 bps (IG standard coupon 100 bps, EffSpreadDur = 4.5) and a 1-year zero bond (par 1,000, POD = 2%, RR = 40%, RF = 4%).'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Thông số Cây Lãi suất & Tín dụng Titan', en: 'Exhibit 1: Titan Tree & Credit Parameters' },
            headers: [{ vi: 'Thông số', en: 'Parameter' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['2-Yr 6% Callable @ 100', 'r₀ = 4.0% | r₁H = 5.5% | r₁L = 4.0%'],
              ['1-Yr Zero (Par 1,000)', 'RF = 4% | POD = 2% | RR = 40%'],
              ['5-Yr CDS (IG)', 'Spread = 240 bps | Coupon = 100 bps | EffSpreadDur = 4.5']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-fi-q1',
          type: 'numeric',
          difficulty: 'exam',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính giá trị quyền chọn mua kèm theo (embedded call value) trong trái phiếu 2 năm của Titan (2 chữ số thập phân).', en: 'Calculate the embedded call option value of Titan’s 2-year bond (2 decimals).' },
          answer: 1.15,
          tolerance: 0.05,
          why: { vi: 'Option-free $= 103.0755$; Callable $= 101.9231$; Call Value $= 1.1524 \\approx 1.15$.', en: 'Straight $= 103.0755$; Callable $= 101.9231$; Call Value $= 1.15$.' },
          hint: { vi: 'Lấy giá option-free trừ giá callable tại $t=0$.', en: 'Subtract callable bond value from option-free value.' }
        },
        {
          id: 'l2-fi-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: { vi: 'Tính CVA (USD) của trái phiếu zero-coupon 1 năm của Titan.', en: 'Compute the CVA ($) on Titan’s 1-year zero-coupon bond.' },
          answer: 11.54,
          tolerance: 0.1,
          why: { vi: '$\\text{CVA} = (1{,}000 \\times 0.60 \\times 0.02) / 1.04 = 11.54$.', en: '$\\text{CVA} = 12 / 1.04 = 11.54$.' },
          hint: { vi: 'LGD = mệnh giá × (1 − RR). Đừng quên chiết khấu 1 năm theo lãi suất phi rủi ro.', en: 'Compute LGD = par × (1 − RR), multiply by POD, and discount at RF.' }
        },
        {
          id: 'l2-fi-q3',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: { vi: 'Xấp xỉ phần trăm trả trước (upfront %, vd 6.30) của hợp đồng CDS 5 năm trên Titan.', en: 'Approximate the upfront premium (%) for Titan’s 5-year CDS (e.g., 6.30).' },
          answer: 6.3,
          tolerance: 0.1,
          why: { vi: '$(2.40\\% - 1.00\\%) \\times 4.5 = 6.30\\%$.', en: '$(2.40\\% - 1.00\\%) \\times 4.5 = 6.30\\%$.' },
          hint: { vi: 'Chênh lệch spread trừ fixed coupon rồi nhân EffSpreadDur.', en: 'Multiply (CDS spread − fixed coupon) by EffSpreadDur.' }
        },
        {
          id: 'l2-fi-q4',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: 'Giả sử giá thị trường trái phiếu callable Titan không đổi, nhưng dự báo biến động lãi suất $\\sigma$ tăng từ 10% lên 20%. Điều gì xảy ra với OAS?', en: 'Holding Titan’s callable bond market price constant, if assumed rate volatility $\\sigma$ jumps from 10% to 20%, what happens to OAS?' },
          options: [
            { id: 'a', text: { vi: 'OAS giảm.', en: 'OAS decreases.' }, wrong: null },
            { id: 'b', text: { vi: 'OAS tăng.', en: 'OAS increases.' }, wrong: { vi: 'OAS tăng chỉ đúng với trái phiếu putable khi $\\sigma$ tăng.', en: 'OAS rises only for putable bonds when $\\sigma$ increases.' } },
            { id: 'c', text: { vi: 'OAS không đổi.', en: 'OAS stays unchanged.' }, wrong: { vi: 'Quyền chọn nhạy cảm trực tiếp với biến động lãi suất.', en: 'Embedded options depend directly on interest rate volatility.' } },
            { id: 'd', text: { vi: 'OAS luôn bằng Z-spread.', en: 'OAS always equals Z-spread.' }, wrong: { vi: 'Chỉ khi không có quyền chọn thì OAS mới bằng Z-spread.', en: 'OAS equals Z-spread only for option-free bonds.' } }
          ],
          answer: 'a',
          why: { vi: 'Khi $\\sigma$ tăng, giá trị quyền chọn call tăng khiến trái phiếu callable đáng giá kém hơn → để khớp giá thị trường không đổi, mô hình phải hạ OAS xuống.', en: 'Higher volatility raises call option value, reducing model value unless OAS is lowered to match market price.' },
          hint: { vi: 'Biến động cao làm mọi quyền chọn đắt lên — ai đang giữ quyền chọn này?', en: 'Higher volatility raises option value—who owns the call option?' }
        }
      ],
      flashcards: [
        { id: 'l2-fi-f1', front: { vi: 'Quan hệ giữa Z-spread và OAS với Callable vs Putable?', en: 'Z-spread vs OAS for Callable vs Putable?' }, back: { vi: 'Callable: Z-spread > OAS; Putable: Z-spread < OAS.', en: 'Callable: Z-spread > OAS; Putable: Z-spread < OAS.' }, tag: 'FI' },
        { id: 'l2-fi-f2', front: { vi: 'Khi $\\sigma$ tăng, OAS của trái phiếu callable thay đổi ra sao?', en: 'Effect of higher volatility on callable OAS?' }, back: { vi: 'OAS giảm (do giá trị quyền chọn bán cho tổ chức phát hành tăng).', en: 'OAS decreases (issuer call option becomes more valuable).' }, tag: 'FI' },
        { id: 'l2-fi-f3', front: { vi: 'Công thức CVA một kỳ?', en: 'Single-period CVA formula?' }, back: { vi: '$\\text{CVA} = (\\text{LGD} \\times \\text{POD}) / (1 + R_f)$.', en: '$\\text{CVA} = (\\text{LGD} \\times \\text{POD}) / (1 + R_f)$.' }, tag: 'FI' },
        { id: 'l2-fi-f4', front: { vi: 'Công thức xấp xỉ CDS Upfront %?', en: 'CDS Upfront % approximation?' }, back: { vi: '$(\\text{CDS Spread} - \\text{Fixed Coupon}) \\times \\text{EffSpreadDur}$.', en: '$(\\text{CDS Spread} - \\text{Fixed Coupon}) \\times \\text{EffSpreadDur}$.' }, tag: 'FI' }
      ]
    },

    // =========================================================================
    // 8. L2 DERIVATIVES
    // =========================================================================
    {
      id: 'l2-deriv',
      level: 'L2',
      code: 'DER',
      order: 8,
      weight: '5–10%',
      studyMinutes: 95,
      prerequisites: ['l1-deriv'],
      labId: 'options',
      title: {
        vi: 'Phái sinh (Forwards, Swaps, BSM & Phòng vệ Delta-Gamma)',
        en: 'Derivatives (Forwards, Swaps, BSM & Dynamic Delta Hedging)'
      },
      summary: {
        vi: 'Định giá và xác định giá trị hợp đồng kỳ hạn/hoán đổi lãi suất, mô hình Black-Scholes-Merton (BSM), các hệ số Greeks (Delta, Gamma, Vega, Theta) và phòng vệ delta động.',
        en: 'Pricing and valuing forwards and interest rate swaps, Black-Scholes-Merton (BSM), Option Greeks (Delta, Gamma, Vega, Theta), and dynamic delta hedging.'
      },
      los: [
        { vi: 'Tính giá kỳ hạn $F_0$ và giá trị hợp đồng $V_t$ của forward có cổ tức liên tục hoặc rời rạc.', en: 'Calculate no-arbitrage forward price $F_0$ and mark-to-market value $V_t$ with discrete or continuous dividends.' },
        { vi: 'Tính lãi suất cố định công bằng (fixed swap rate) từ đường cong hệ số chiết khấu.', en: 'Compute the par fixed rate of a plain-vanilla interest rate swap from discount factors.' },
        { vi: 'Ứng dụng công thức Delta–Gamma để xấp xỉ biến động giá quyền chọn và số cổ phiếu phòng vệ.', en: 'Apply the Delta–Gamma approximation and compute dynamic delta-hedging share counts.' }
      ],
      sections: [
        {
          id: 'l2-der-sec1',
          title: { vi: 'Định giá Forward/Swap, BSM & Option Greeks', en: 'Forwards, Swaps, BSM & Option Greeks' },
          intuition: {
            vi: 'Một hợp đồng swap lãi suất thực chất là **trái phiếu cố định trừ trái phiếu thả nổi** (hoặc ngược lại). Với quyền chọn, **Delta** là vận tốc, **Gamma** là gia tốc — bạn chỉ phòng vệ được ở bước nhỏ nhờ Delta; khi giá nhảy mạnh, chính Gamma quyết định bạn có phải mua thêm hay bán bớt cổ phiếu để giữ trung tính.',
            en: 'An interest rate swap is simply a portfolio of a fixed-rate bond and a floating-rate bond. For options, **Delta** is velocity and **Gamma** is acceleration: delta hedging neutralizes tiny moves, while Gamma governs how fast Delta drifts when the underlying jumps.'
          },
          eli5: {
            vi: 'Nếu bạn bán 1.000 quyền chọn mua có Delta = 0.60, quyền chọn của bạn nhạy cảm như bán 600 cổ phiếu. Để cân bằng, bạn phải mua sẵn 600 cổ phiếu. Khi giá cổ phiếu tăng mạnh, Delta nhảy lên 0.70 (do Gamma > 0) nên bạn phải mua thêm 100 cổ phiếu nữa để giữ an toàn.',
            en: 'Shorting 1,000 calls with Delta = 0.60 feels like being short 600 shares, so you buy 600 shares to neutralize risk. If the stock rallies and Delta climbs to 0.70 (via Gamma), you buy 100 more shares to stay delta-neutral.'
          },
          standard: {
            vi: '**Forward có lợi tức liên tục $q$**: $F_0 = S_0 e^{(r - q)T}$; **giá trị vị thế mua tại $t$**: $V_t = S_t - F_0 / (1 + r)^{T - t}$. **Lãi suất Swap cố định**: $r_{\\text{fixed}} = \\frac{1 - DF_n}{\\sum_{i=1}^{n} DF_i}$. Trong **BSM**: $C = S e^{-qT} N(d_1) - X e^{-rT} N(d_2)$. Các **Greeks** chính: **Call Delta** $= e^{-qT} N(d_1) > 0$; **Put Delta** $= -e^{-qT} N(-d_1) < 0$; **Gamma** luôn **dương** cho vị thế mua (cả call và put) và lớn nhất tại ATM gần đáo hạn; **Vega** luôn **dương** cho vị thế mua; **Theta** thường âm (bào mòn theo thời gian).',
            en: '**Forward with continuous yield $q$**: $F_0 = S_0 e^{(r-q)T}$; long value at $t$: $V_t = S_t - F_0/(1+r)^{T-t}$. **Par swap rate**: $r_{\\text{fixed}} = \\frac{1 - DF_n}{\\sum_{i=1}^{n} DF_i}$. In **BSM**, $C = S e^{-qT}N(d_1) - X e^{-rT}N(d_2)$. Key **Greeks**: Call Delta $>0$, Put Delta $<0$, **Gamma** and **Vega** are always positive for long options (peaking ATM), and **Theta** is typically negative (time decay).'
          },
          expert: {
            vi: 'Trong **delta–gamma hedging**, **cổ phiếu cơ sở có Gamma = 0**! Do đó, chỉ mua bán cổ phiếu cơ sở không bao giờ triệt tiêu được rủi ro Gamma — muốn **gamma-neutral**, bắt buộc phải giao dịch thêm một quyền chọn khác. Xấp xỉ giá quyền chọn: $\\Delta C \\approx \\Delta \\cdot \\Delta S + \\frac{1}{2} \\Gamma (\\Delta S)^2$.',
            en: 'Underlying shares have **Gamma = 0**, so stock alone can never neutralize Gamma risk—**gamma neutrality** requires adding another option position. Delta–Gamma approximation: $\\Delta C \\approx \\Delta \\cdot \\Delta S + \\frac{1}{2}\\Gamma(\\Delta S)^2$.'
          },
          keyPoints: [
            { vi: 'Par Swap Rate $= (1 - DF_n) / \\sum DF_i$.', en: 'Par Swap Rate $= (1 - DF_n) / \\sum DF_i$.' },
            { vi: 'Giá trị vị thế mua Forward: $V_t = S_t - \\text{PV}(F_0)$ (chưa cổ tức).', en: 'Long Forward value: $V_t = S_t - \\text{PV}(F_0)$ (no dividends).' },
            { vi: 'Xấp xỉ Delta–Gamma: $\\Delta C \\approx \\Delta \\cdot \\Delta S + \\frac{1}{2}\\Gamma(\\Delta S)^2$.', en: 'Delta–Gamma approx: $\\Delta C \\approx \\Delta \\cdot \\Delta S + \\frac{1}{2}\\Gamma(\\Delta S)^2$.' },
            { vi: 'Số cổ phiếu để phòng vệ Delta = $-\\text{Option Shares} \\times \\Delta$.', en: 'Delta-hedge shares = $-\\text{Option Count} \\times \\Delta$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Định giá Forward & Giá trị Vị thế Mua', en: 'Forward Pricing & Valuation' },
          tex: 'F_0 = S_0 e^{(r - q)T}, \\quad V_t = S_t - \\frac{F_0}{(1 + r)^{T - t}}',
          say: { vi: 'Giá kỳ hạn liên tục bằng S0 nhân e mũ r trừ q nhân T; giá trị vị thế mua bằng giá giao ngay trừ hiện giá F0', en: 'Continuous forward price equals S0 times exp((r−q)T); long value equals St minus PV of F0' },
          variables: [
            { sym: 'q', desc: { vi: 'Tỷ suất cổ tức liên tục', en: 'Continuous dividend yield' } },
            { sym: 'F_0', desc: { vi: 'Giá kỳ hạn ký kết ban đầu', en: 'Original locked-in forward price' } }
          ]
        },
        {
          name: { vi: 'Lãi suất Cố định Hoán đổi (Par Swap Rate)', en: 'Par Fixed Swap Rate' },
          tex: 'r_{\\text{fixed}} = \\frac{1 - DF_n}{\\sum_{i=1}^{n} DF_i}',
          say: { vi: 'Lãi suất swap cố định bằng một trừ hệ số chiết khấu kỳ cuối chia tổng các hệ số chiết khấu', en: 'Fixed swap rate equals one minus the final discount factor divided by the sum of all discount factors' },
          variables: [
            { sym: 'DF_i', desc: { vi: 'Hệ số chiết khấu tại kỳ thanh toán i', en: 'Discount factor for payment date i' } }
          ]
        },
        {
          name: { vi: 'Xấp xỉ Biến động Giá Quyền chọn (Delta–Gamma)', en: 'Delta–Gamma Price Approximation' },
          tex: '\\Delta C \\approx \\Delta \\cdot \\Delta S + \\frac{1}{2} \\Gamma (\\Delta S)^2',
          say: { vi: 'Thay đổi giá quyền chọn xấp xỉ delta nhân thay đổi giá cơ sở cộng một nửa gamma nhân bình phương thay đổi giá cơ sở', en: 'Option price change approximates Delta times dS plus half Gamma times dS squared' },
          variables: [
            { sym: '\\Delta, \\Gamma', desc: { vi: 'Hệ số nhạy cảm bậc nhất và bậc hai theo giá cổ phiếu', en: 'First- and second-order price sensitivities' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Giá trị vị thế mua Forward giữa kỳ', en: 'Mid-Life Forward Valuation' },
          problem: {
            vi: 'Hợp đồng mua kỳ hạn cổ phiếu (không cổ tức) ký tại $F_0 = \\$98$. Hiện tại giá giao ngay $S_t = \\$105$, còn 0.25 năm đến đáo hạn, lãi suất $r = 5\\%$. Tính giá trị vị thế mua $V_t$.',
            en: 'A long forward on a non-dividend stock was struck at $F_0 = \\$98$. Currently $S_t = \\$105$, remaining time is 0.25 years, and $r = 5\\%$. Compute long value $V_t$.'
          },
          steps: [
            { text: { vi: '$\\text{PV}(F_0) = 98 / (1.05)^{0.25} = 98 / 1.01227 = 96.81$.', en: '$\\text{PV}(F_0) = 98 / 1.05^{0.25} = 96.81$.' }, why: { vi: 'Chiết khấu nghĩa vụ thanh toán $F_0$ về hiện tại.', en: 'Discount locked-in delivery price to today.' } },
            { text: { vi: '$V_t = 105 - 96.81 = \\$8.19$.', en: '$V_t = 105 - 96.81 = \\$8.19$.' }, why: { vi: 'Vị thế mua lãi khi $S_t$ cao hơn $\\text{PV}(F_0)$.', en: 'Long profits because spot exceeds PV of contract price.' } }
          ],
          answer: { vi: '$V_t = \\$8.19$', en: '$V_t = \\$8.19$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính Lãi suất Swap Cố định (3 kỳ)', en: '3-Period Fixed Swap Rate' },
          problem: {
            vi: 'Biết hệ số chiết khấu $DF_1 = 0.960$, $DF_2 = 0.915$, $DF_3 = 0.865$. Tính lãi suất cố định hàng năm của swap 3 năm.',
            en: 'Given discount factors $DF_1 = 0.960$, $DF_2 = 0.915$, and $DF_3 = 0.865$, compute the 3-year annual fixed swap rate.'
          },
          steps: [
            { text: { vi: '$\\sum DF = 0.960 + 0.915 + 0.865 = 2.740$.', en: '$\\sum DF = 2.740$.' }, why: { vi: 'Tổng hiện giá dòng thanh toán cố định $1.', en: 'Present value of $1 annuity.' } },
            { text: { vi: '$r_{\\text{fixed}} = (1 - 0.865) / 2.740 = 0.135 / 2.740 = 4.93\\%$.', en: '$r_{\\text{fixed}} = 0.135 / 2.740 = 4.93\\%$.' }, why: { vi: 'Đảm bảo giá trị swap ban đầu bằng 0.', en: 'Sets initial swap NPV to zero.' } }
          ],
          answer: { vi: '$r_{\\text{fixed}} = 4.93\\%$', en: '$r_{\\text{fixed}} = 4.93\\%$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Xấp xỉ Delta–Gamma & Điều chỉnh Phòng vệ', en: 'Delta–Gamma & Rehedging' },
          problem: {
            vi: 'Một quyền chọn mua có $\\Delta = 0.60$, $\\Gamma = 0.05$. Cổ phiếu tăng $\\Delta S = +\\$2.00$. Tính biến động giá quyền chọn $\\Delta C$ và số cổ phiếu cần mua thêm nếu đang bán 1.000 quyền chọn mua và đã phòng vệ delta trước đó.',
            en: 'A call option has $\\Delta = 0.60$ and $\\Gamma = 0.05$. The stock jumps $+\\$2.00$. Compute $\\Delta C$ via Delta–Gamma and additional shares to buy if delta-hedging a short position of 1,000 calls.'
          },
          steps: [
            { text: { vi: '$\\Delta C \\approx 0.60(2) + 0.5(0.05)(2^2) = 1.20 + 0.10 = +\\$1.30$.', en: '$\\Delta C \\approx 1.20 + 0.10 = +\\$1.30$.' }, why: { vi: 'Gamma cộng thêm +0.10 do độ lồi dương của call.', en: 'Positive convexity adds +$0.10.' } },
            { text: { vi: 'Delta mới $\\approx 0.60 + 0.05(2) = 0.70$. Ban đầu giữ 600 cổ phiếu, nay cần 700 cổ phiếu → **mua thêm 100 cổ phiếu**.', en: 'New Delta $\\approx 0.60 + 0.05(2) = 0.70$. Initially long 600 shares; now need 700 → **buy 100 more shares**.' }, why: { vi: 'Phòng vệ động phải mua khi giá tăng đối với vị thế bán call.', en: 'Short-gamma hedges must buy high when stock rallies.' } }
          ],
          answer: { vi: '$\\Delta C \\approx +\\$1.30$; cần **mua thêm 100 cổ phiếu**.', en: '$\\Delta C \\approx +\\$1.30$; **buy 100 additional shares**.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy phòng vệ Gamma bằng cổ phiếu', en: 'Trap: Stock Cannot Hedge Gamma' },
          body: { vi: 'Cổ phiếu cơ sở có Delta = 1 và **Gamma = 0**. Muốn trung hòa Gamma, bạn bắt buộc phải dùng một quyền chọn khác — cổ phiếu chỉ trung hòa Delta.', en: 'Underlying shares have Delta = 1 and **Gamma = 0**. You can never neutralize Gamma using shares alone; another option is required.' }
        },
        {
          type: 'trick',
          title: { vi: 'Tác động "Mua cao – Bán thấp" khi bán Gamma', en: 'Pattern: Short-Gamma Rebalancing Cost' },
          body: { vi: 'Nhà tạo lập thị trường bán call/put (short Gamma) luôn phải mua cổ phiếu khi giá tăng và bán khi giá giảm → bị bào mòn chi phí nhưng được bù đắp bằng **Theta dương**!', en: 'Short-gamma delta hedgers systematically buy high and sell low, offset by earning positive **Theta** decay.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Bàn Phái sinh Vanguard Derivatives', en: 'Vignette: Vanguard Derivatives Desk' },
        context: {
          vi: 'Bàn phái sinh đang quản lý vị thế bán 1.000 quyền chọn mua trên cổ phiếu Alpha (Delta = 0.60, Gamma = 0.05), đã phòng vệ trung tính delta bằng 600 cổ phiếu Alpha. Đồng thời, bàn theo dõi một hợp đồng mua kỳ hạn ký tại $F_0 = \\$98$ (nay $S_t = \\$105$, còn 0.25 năm, $r = 5\\%$) và một hợp đồng hoán đổi lãi suất 3 năm với $DF_1 = 0.960$, $DF_2 = 0.915$, $DF_3 = 0.865$.',
          en: 'The desk manages a short position of 1,000 Alpha calls (Delta = 0.60, Gamma = 0.05), currently delta-hedged with 600 shares. It also monitors a long forward struck at $F_0 = \\$98$ (now $S_t = \\$105$, 0.25 yrs left, $r = 5\\%$) and a 3-year swap with $DF_1 = 0.960$, $DF_2 = 0.915$, $DF_3 = 0.865$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Danh mục Phái sinh & Hệ số Chiết khấu', en: 'Exhibit 1: Derivative Positions & DFs' },
            headers: [{ vi: 'Công cụ', en: 'Instrument' }, { vi: 'Dữ liệu', en: 'Parameters' }],
            rows: [
              ['Short 1,000 Calls', 'Delta = 0.60 | Gamma = 0.05 | Stock ΔS = +$2'],
              ['Long Forward', 'F₀ = $98 | Sₜ = $105 | T−t = 0.25 | r = 5%'],
              ['3-Yr Swap DFs', 'DF₁ = 0.960 | DF₂ = 0.915 | DF₃ = 0.865']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-der-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Nếu cổ phiếu Alpha tăng thêm $2, xấp xỉ biến động giá quyền chọn mua $\\Delta C$ theo công thức Delta–Gamma (USD, 2 chữ số thập phân).', en: 'If Alpha rises by $2, approximate the call price change $\\Delta C$ via Delta–Gamma ($, 2 decimals).' },
          answer: 1.3,
          tolerance: 0.03,
          why: { vi: '$0.60(2) + 0.5(0.05)(4) = 1.20 + 0.10 = 1.30$.', en: '$0.60(2) + 0.5(0.05)(4) = 1.30$.' },
          hint: { vi: 'Đừng quên nhân $1/2$ trước $\\Gamma (\\Delta S)^2$.', en: 'Remember the $\\frac{1}{2}$ factor on the Gamma term.' }
        },
        {
          id: 'l2-der-q2',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính giá trị vị thế mua hợp đồng kỳ hạn $V_t$ (USD, 2 chữ số thập phân).', en: 'Compute the mark-to-market value $V_t$ of the long forward ($, 2 decimals).' },
          answer: 8.19,
          tolerance: 0.1,
          why: { vi: '$105 - 98 / 1.05^{0.25} = 8.19$.', en: '$105 - 98 / 1.05^{0.25} = 8.19$.' },
          hint: { vi: 'Chiết khấu $F_0 = 98$ lùi lại 0.25 năm.', en: 'Discount $F_0 = 98$ back 0.25 years.' }
        },
        {
          id: 'l2-der-q3',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: { vi: 'Tính lãi suất cố định hàng năm của hợp đồng hoán đổi 3 năm (%, 2 chữ số thập phân, vd 4.93).', en: 'Compute the annual fixed swap rate for the 3-year swap (%, 2 decimals, e.g., 4.93).' },
          answer: 4.93,
          tolerance: 0.05,
          why: { vi: '$(1 - 0.865) / (0.960 + 0.915 + 0.865) = 0.04927 = 4.93\\%$.', en: '$(1 - 0.865) / 2.740 = 4.93\\%$.' },
          hint: { vi: 'Tử số là $1 - DF_3$, mẫu số là tổng $DF_1 + DF_2 + DF_3$.', en: 'Divide $1 - DF_3$ by the sum of all three DFs.' }
        },
        {
          id: 'l2-der-q4',
          type: 'mcq',
          difficulty: 'exam',
          errorCategory: 'conceptual',
          prompt: { vi: 'Để giữ danh mục 1.000 call bán khống trung tính Gamma (Gamma-neutral), bàn phái sinh phải làm gì?', en: 'To make the short 1,000 call portfolio Gamma-neutral, what must the desk trade?' },
          options: [
            { id: 'a', text: { vi: 'Mua thêm 100 cổ phiếu cơ sở Alpha.', en: 'Buy 100 additional Alpha shares.' }, wrong: { vi: 'Cổ phiếu có Gamma = 0 nên không thể thay đổi Gamma danh mục.', en: 'Stock has zero Gamma and only adjusts Delta.' } },
            { id: 'b', text: { vi: 'Giao dịch thêm một vị thế quyền chọn khác (trên cùng tài sản cơ sở) rồi dùng cổ phiếu cân lại Delta.', en: 'Add another option position (same underlying) to offset Gamma, then re-hedge Delta with stock.' }, wrong: null },
            { id: 'c', text: { vi: 'Bán khống 600 cổ phiếu Alpha.', en: 'Short 600 Alpha shares.' }, wrong: { vi: 'Làm tăng rủi ro Delta chứ không ảnh hưởng Gamma.', en: 'Worsens Delta exposure and leaves Gamma unchanged.' } },
            { id: 'd', text: { vi: 'Gửi tiền vào tài khoản phi rủi ro.', en: 'Deposit cash at the risk-free rate.' }, wrong: { vi: 'Tiền mặt có cả Delta và Gamma bằng 0.', en: 'Cash has zero Delta and zero Gamma.' } }
          ],
          answer: 'b',
          why: { vi: 'Chỉ quyền chọn mới có Gamma khác 0; quy trình chuẩn là trung hòa Gamma trước bằng quyền chọn, rồi cân Delta lại bằng cổ phiếu.', en: 'Only options carry nonzero Gamma; neutralize Gamma with options first, then neutralize residual Delta with shares.' },
          hint: { vi: 'Công cụ nào trên thị trường mới có độ lồi Gamma?', en: 'Which instrument possesses nonzero Gamma?' }
        }
      ],
      flashcards: [
        { id: 'l2-der-f1', front: { vi: 'Công thức Par Fixed Swap Rate?', en: 'Par Fixed Swap Rate formula?' }, back: { vi: '$(1 - DF_n) / \\sum_{i=1}^{n} DF_i$.', en: '$(1 - DF_n) / \\sum_{i=1}^{n} DF_i$.' }, tag: 'DER' },
        { id: 'l2-der-f2', front: { vi: 'Dấu của Gamma & Vega đối với vị thế mua quyền chọn?', en: 'Signs of Gamma & Vega for long options?' }, back: { vi: 'Cả hai luôn DƯƠNG (đối với cả Call và Put).', en: 'Always POSITIVE for both long calls and long puts.' }, tag: 'DER' },
        { id: 'l2-der-f3', front: { vi: 'Giá cổ phiếu có Gamma bằng bao nhiêu?', en: 'What is the Gamma of underlying stock?' }, back: { vi: 'Bằng 0 — do đó cổ phiếu không thể phòng vệ Gamma.', en: 'Zero—stock cannot hedge Gamma risk.' }, tag: 'DER' },
        { id: 'l2-der-f4', front: { vi: 'Công thức Delta–Gamma?', en: 'Delta–Gamma approximation formula?' }, back: { vi: '$\\Delta C \\approx \\Delta \\cdot \\Delta S + \\frac{1}{2}\\Gamma(\\Delta S)^2$.', en: '$\\Delta C \\approx \\Delta \\cdot \\Delta S + \\frac{1}{2}\\Gamma(\\Delta S)^2$.' }, tag: 'DER' }
      ]
    },

    // =========================================================================
    // 9. L2 ALTERNATIVE INVESTMENTS
    // =========================================================================
    {
      id: 'l2-alt',
      level: 'L2',
      code: 'ALT',
      order: 9,
      weight: '5–10%',
      studyMinutes: 75,
      prerequisites: ['l1-alt'],
      labId: 'portfolio',
      title: {
        vi: 'Đầu tư Thay thế (BĐS NOI/Cap Rate, PE DPI/TVPI & Roll Yield)',
        en: 'Alternative Investments (Real Estate, PE Multiples & Commodities)'
      },
      summary: {
        vi: 'Định giá bất động sản thương mại bằng phương pháp vốn hóa trực tiếp (NOI / Cap Rate), đo hiệu quả Private Equity (DPI, RVPI, TVPI) và phân tích roll yield trong hàng hóa.',
        en: 'Commercial real estate direct capitalization (NOI / Cap Rate), Private Equity performance multiples (DPI, RVPI, TVPI), and commodity futures roll yield.'
      },
      los: [
        { vi: 'Định giá bất động sản bằng phương pháp Direct Capitalization ($\\text{NOI}_1 / \\text{Cap Rate}$).', en: 'Value income-producing real estate via direct capitalization ($\\text{NOI}_1 / \\text{Cap Rate}$).' },
        { vi: 'Tính và diễn giải các bội số Private Equity: DPI, RVPI và TVPI.', en: 'Compute and interpret Private Equity multiples: DPI, RVPI, and TVPI.' },
        { vi: 'Phân biệt backwardation và contango cùng tác động đến lợi suất roll yield của hợp đồng tương lai hàng hóa.', en: 'Distinguish backwardation vs contango and compute commodity futures roll yield.' }
      ],
      sections: [
        {
          id: 'l2-alt-sec1',
          title: { vi: 'BĐS, Private Equity & Hàng hóa Kỳ hạn', en: 'Real Estate, Private Equity & Commodity Curves' },
          intuition: {
            vi: 'Cap rate trong BĐS chính là phiên bản của Gordon Growth ($r - g$) cho tòa nhà. Trong Private Equity, **DPI** là "tiền tươi đã về túi", **RVPI** là "phần còn trên giấy", và **TVPI = DPI + RVPI**. Với hàng hóa, khi giá kỳ hạn gần cao hơn kỳ hạn xa (**backwardation**), nhà đầu tư mua thấp bán cao khi đảo kỳ hạn → **roll yield dương**!',
            en: 'A real estate cap rate is simply the Gordon Growth denominator ($r - g$). In Private Equity, **DPI** is cash already in your pocket, **RVPI** is paper value remaining, and **TVPI = DPI + RVPI**. In commodities, **backwardation** (near > far) lets long investors buy low and sell high as contracts mature—generating **positive roll yield**.'
          },
          eli5: {
            vi: 'Mua tòa nhà thu ròng 1,8 triệu USD/năm ở khu phố có lợi suất chuẩn (cap rate) 6% thì giá = 1,8 / 0,06 = 30 triệu USD. Còn quỹ PE giống vườn cây: tiền hái quả bán rồi là DPI, cây còn lại ước tính giá là RVPI.',
            en: 'If a building generates $1.8M net rent per year at a 6% market cap rate, it is worth $1.8M / 0.06 = $30M. In PE, harvested fruit sold for cash is DPI, while value still on the trees is RVPI.'
          },
          standard: {
            vi: '**Direct Capitalization**: $V_0 = \\text{NOI}_1 / (r - g) = \\text{NOI}_1 / \\text{Cap Rate}$ (chú ý NOI tính trước lãi vay, thuế và khấu hao). **PE Multiples**: $\\text{DPI} = \\text{Distributions} / \\text{PIC}$; $\\text{RVPI} = \\text{NAV} / \\text{PIC}$; $\\text{TVPI} = \\text{DPI} + \\text{RVPI}$. **Hàng hóa**: $F \\approx S(1+r) + \\text{Storage} - \\text{Convenience Yield}$. **Roll Yield** $\\approx (F_{\\text{near}} - F_{\\text{far}}) / F_{\\text{near}}$: dương khi **backwardation** ($F_{\\text{near}} > F_{\\text{far}}$), âm khi **contango** ($F_{\\text{near}} < F_{\\text{far}}$).',
            en: '**Direct Capitalization**: $V_0 = \\text{NOI}_1 / \\text{Cap Rate}$ where $\\text{Cap Rate} = r - g$ (NOI is pre-debt, pre-tax, pre-D&A). **PE Multiples**: $\\text{DPI} = \\text{Dist}/\\text{PIC}$, $\\text{RVPI} = \\text{NAV}/\\text{PIC}$, $\\text{TVPI} = \\text{DPI}+\\text{RVPI}$. **Commodity pricing**: $F \\approx S(1+r) + \\text{Storage} - \\text{Convenience Yield}$. **Roll Yield** $\\approx (F_{\\text{near}} - F_{\\text{far}})/F_{\\text{near}}$ (positive in **backwardation**, negative in **contango**).'
          },
          expert: {
            vi: 'Trong giai đoạn đầu của quỹ PE (**J-curve**), DPI rất thấp và IRR thường âm do phí quản lý tính trên vốn cam kết trong khi định giá chưa ghi nhận tăng trưởng. Tổng lợi suất đầu tư hàng hóa tương lai = **Price Return + Roll Yield + Collateral Yield** (lãi suất T-bill từ tiền ký quỹ).',
            en: 'Early in a PE fund’s life (**J-curve**), DPI sits near zero and IRR turns negative from fees on committed capital before portfolio exits materialize. Total commodity futures return = **Spot/Price Return + Roll Yield + Collateral Yield**.'
          },
          keyPoints: [
            { vi: 'Direct Cap: $V_0 = \\text{NOI}_1 / \\text{Cap Rate}$ (dùng NOI dự phóng năm tới, không phải năm qua).', en: 'Direct Cap uses forward $\\text{NOI}_1$, not trailing NOI.' },
            { vi: 'TVPI = DPI (tiền mặt đã trả) + RVPI (giá trị sổ sách còn lại).', en: 'TVPI = DPI (realized cash) + RVPI (residual NAV).' },
            { vi: 'Backwardation → Roll yield DƯƠNG; Contango → Roll yield ÂM.', en: 'Backwardation → positive roll yield; Contango → negative roll yield.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Vốn hóa Trực tiếp BĐS (Direct Capitalization)', en: 'Real Estate Direct Capitalization' },
          tex: 'V_0 = \\frac{\\text{NOI}_1}{\\text{Cap Rate}}, \\quad \\text{Cap Rate} = r - g',
          say: { vi: 'Giá trị bất động sản bằng thu nhập hoạt động ròng năm tới chia cho tỷ suất vốn hóa', en: 'Property value equals next-year NOI divided by the capitalization rate' },
          variables: [
            { sym: 'NOI_1', desc: { vi: 'Thu nhập hoạt động ròng dự phóng năm 1', en: 'Projected Year-1 Net Operating Income' } }
          ]
        },
        {
          name: { vi: 'Bộ Bội số Private Equity', en: 'Private Equity Multiples' },
          tex: '\\text{DPI} = \\frac{\\text{Dist}}{\\text{PIC}}, \\quad \\text{RVPI} = \\frac{\\text{NAV}}{\\text{PIC}}, \\quad \\text{TVPI} = \\text{DPI} + \\text{RVPI}',
          say: { vi: 'TVPI bằng DPI đã chia cộng RVPI còn lại, đều tính trên vốn thực góp PIC', en: 'TVPI equals realized DPI plus residual RVPI, each divided by paid-in capital' },
          variables: [
            { sym: 'PIC', desc: { vi: 'Vốn thực góp (Paid-in Capital)', en: 'Paid-in capital contributed by LPs' } }
          ]
        },
        {
          name: { vi: 'Tỷ suất Đảo kỳ hạn Hàng hóa (Roll Yield)', en: 'Commodity Roll Yield' },
          tex: '\\text{Roll Yield} \\approx \\frac{F_{\\text{near}} - F_{\\text{far}}}{F_{\\text{near}}}',
          say: { vi: 'Roll yield bằng giá kỳ hạn gần trừ giá kỳ hạn xa chia cho giá kỳ hạn gần', en: 'Roll yield equals near contract minus far contract divided by near contract price' },
          variables: [
            { sym: 'F_{near}, F_{far}', desc: { vi: 'Giá hợp đồng tương lai đáo hạn gần và xa', en: 'Near-term and longer-dated futures prices' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Định giá BĐS bằng Cap Rate', en: 'Direct Cap Valuation' },
          problem: {
            vi: 'Một tòa văn phòng dự kiến tạo $\\text{NOI}_1 = \\$1{,}800{,}000$, market cap rate $= 6.0\\%$. Tính giá trị ước tính.',
            en: 'An office tower projects $\\text{NOI}_1 = \\$1{,}800{,}000$ at a 6.0% market cap rate. Estimate property value.'
          },
          steps: [
            { text: { vi: '$V_0 = 1{,}800{,}000 / 0.06 = \\$30{,}000{,}000$.', en: '$V_0 = 1{,}800{,}000 / 0.06 = \\$30{,}000{,}000$.' }, why: { vi: 'Chia NOI năm tới trực tiếp cho cap rate.', en: 'Divide forward NOI by cap rate.' } }
          ],
          answer: { vi: '$\\$30{,}000{,}000$', en: '$\\$30{,}000{,}000$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính DPI, RVPI, TVPI', en: 'PE Multiples Calculation' },
          problem: {
            vi: 'Một quỹ PE có PIC = $80M, đã phân phối tiền mặt $48M, và NAV còn lại $72M. Tính DPI, RVPI và TVPI.',
            en: 'A PE fund has PIC = $80M, cumulative distributions = $48M, and residual NAV = $72M. Compute DPI, RVPI, and TVPI.'
          },
          steps: [
            { text: { vi: '$\\text{DPI} = 48 / 80 = 0.60\\times$; $\\text{RVPI} = 72 / 80 = 0.90\\times$.', en: '$\\text{DPI} = 0.60\\times$; $\\text{RVPI} = 0.90\\times$.' }, why: { vi: 'Chia tiền đã trả và giá trị còn lại cho vốn đã góp.', en: 'Normalize both realized and unrealized value by paid-in capital.' } },
            { text: { vi: '$\\text{TVPI} = 0.60 + 0.90 = 1.50\\times$.', en: '$\\text{TVPI} = 1.50\\times$.' }, why: { vi: 'Tổng giá trị tạo ra trên mỗi $1 đã góp là $1.50.', en: 'Total value equals $1.50 per $1 paid in.' } }
          ],
          answer: { vi: 'DPI $= 0.60\\times$, RVPI $= 0.90\\times$, TVPI $= 1.50\\times$', en: 'DPI $= 0.60\\times$, RVPI $= 0.90\\times$, TVPI $= 1.50\\times$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Tính Roll Yield & Giá Tương lai Hàng hóa', en: 'Roll Yield & Commodity Futures Price' },
          problem: {
            vi: 'Dầu thô giao ngay có $F_{\\text{near}} = \\$84$, $F_{\\text{far}} = \\$80$. Đồng thời một kim loại có $S = \\$75$, lãi suất $4\\%$, chi phí lưu kho $\\$3.50$, lợi ích nắm giữ (convenience yield) $\\$2.00$. Tính roll yield của dầu và giá kỳ hạn kim loại.',
            en: 'Crude oil trades at $F_{\\text{near}} = \\$84$ and $F_{\\text{far}} = \\$80$. Separately, a metal has $S = \\$75$, $r = 4\\%$, storage = $3.50, and convenience yield = $2.00. Compute oil’s roll yield and the metal’s futures price.'
          },
          steps: [
            { text: { vi: 'Dầu đang ở **backwardation** ($84 > 80$): $\\text{Roll Yield} = (84 - 80) / 84 = +4.76\\%$.', en: 'Oil is in **backwardation** ($84 > 80$): $\\text{Roll Yield} = (84 - 80)/84 = +4.76\\%$.' }, why: { vi: 'Đóng hợp đồng đắt và mở hợp đồng mới rẻ hơn.', en: 'Selling high near-month and buying lower far-month creates positive roll.' } },
            { text: { vi: 'Kim loại: $F = 75(1.04) + 3.50 - 2.00 = 78.00 + 1.50 = \\$79.50$.', en: 'Metal: $F = 78.00 + 3.50 - 2.00 = \\$79.50$.' }, why: { vi: 'Convenience yield làm giảm giá kỳ hạn không arbitrage.', en: 'Convenience yield lowers the no-arbitrage futures price.' } }
          ],
          answer: { vi: 'Roll Yield dầu $= +4.76\\%$; Giá kỳ hạn kim loại $= \\$79.50$.', en: 'Oil Roll Yield $= +4.76\\%$; Metal Futures $= \\$79.50$.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy nhầm TVPI vs Tiền mặt thực nhận', en: 'Trap: TVPI Overreliance in Young Funds' },
          body: { vi: 'Hai quỹ cùng TVPI = $1.8\\times$, nhưng quỹ có DPI = $1.4\\times$ ít rủi ro hơn hẳn quỹ có DPI = $0.2\\times$ vì RVPI chỉ là định giá ước tính chưa thanh khoản.', en: 'Two funds with 1.8x TVPI differ dramatically: high DPI means cash is locked in; high RVPI relies on illiquid unrealized marks.' }
        },
        {
          type: 'trick',
          title: { vi: 'Mẹo nhớ Backwardation vs Contango', en: 'Memory Aid: Backwardation' },
          body: { vi: '**B**ackwardation = **B**enefit (roll yield dương, đường cong dốc xuống); **C**ontango = **C**ost (roll yield âm, đường cong dốc lên).', en: '**B**ackwardation = **B**enefit (positive roll yield); **C**ontango = **C**ost (negative roll yield).' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Danh mục Tài sản Thực của Quỹ Zenith', en: 'Vignette: Zenith Real Assets Portfolio' },
        context: {
          vi: 'Zenith nắm giữ tòa nhà văn phòng dự kiến tạo $\\text{NOI}_1 = \\$1{,}800{,}000$ (market cap rate 6.0%), khoản đầu tư PE đã góp vốn $80M (phân phối $48M, NAV còn $72M), và hợp đồng tương lai dầu thô có $F_{\\text{near}} = \\$84$, $F_{\\text{far}} = \\$80$.',
          en: 'Zenith holds an office property projecting $\\text{NOI}_1 = \\$1{,}800{,}000$ (cap rate 6.0%), a PE fund with PIC = $80M (distributions = $48M, NAV = $72M), and crude futures at $F_{\\text{near}} = \\$84$, $F_{\\text{far}} = \\$80$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu Tài sản Thay thế của Zenith', en: 'Exhibit 1: Zenith Alternatives Data' },
            headers: [{ vi: 'Tài sản', en: 'Asset' }, { vi: 'Chỉ tiêu', en: 'Metrics' }],
            rows: [
              ['Office Building', 'NOI₁ = $1.8M | Cap Rate = 6.0%'],
              ['PE Buyout Fund', 'PIC = $80M | Dist = $48M | NAV = $72M'],
              ['Crude Oil Futures', 'Near = $84 | Far = $80']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-alt-q1',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính giá trị tòa văn phòng (triệu USD) theo Direct Capitalization.', en: 'Calculate the office building’s value ($M) using direct capitalization.' },
          answer: 30,
          tolerance: 0.2,
          why: { vi: '$1.8 / 0.06 = \\$30.0$ triệu USD.', en: '$1.8 / 0.06 = \\$30.0$M.' },
          hint: { vi: 'Lấy NOI năm tới chia cho cap rate.', en: 'Divide forward NOI by cap rate.' }
        },
        {
          id: 'l2-alt-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: { vi: 'Tính TVPI (multiple) của quỹ PE Buyout.', en: 'Calculate the PE Buyout fund’s TVPI multiple.' },
          answer: 1.5,
          tolerance: 0.02,
          why: { vi: '$\\text{TVPI} = (48 + 72) / 80 = 120 / 80 = 1.50\\times$.', en: '$(48 + 72) / 80 = 1.50\\times$.' },
          hint: { vi: 'TVPI = DPI + RVPI = (Dist + NAV) / PIC.', en: 'Add distributions and NAV, then divide by PIC.' }
        },
        {
          id: 'l2-alt-q3',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính roll yield của hợp đồng tương lai dầu thô (%, 2 chữ số thập phân, vd 4.76).', en: 'Calculate crude oil’s roll yield (%, 2 decimals, e.g., 4.76).' },
          answer: 4.76,
          tolerance: 0.1,
          why: { vi: '$(84 - 80) / 84 = +4.76\\%$.', en: '$(84 - 80) / 84 = +4.76\\%$.' },
          hint: { vi: 'Lấy (Near − Far) / Near.', en: 'Divide (Near − Far) by Near.' }
        },
        {
          id: 'l2-alt-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Cấu trúc đường cong dầu thô trong tình huống Zenith phản ánh trạng thái gì?', en: 'What market condition does Zenith’s crude oil curve exhibit?' },
          options: [
            { id: 'a', text: { vi: 'Contango với convenience yield bằng 0.', en: 'Contango with zero convenience yield.' }, wrong: { vi: 'Contango có $F_{\\text{near}} < F_{\\text{far}}$.', en: 'Contango has near price below far price.' } },
            { id: 'b', text: { vi: 'Backwardation (convenience yield cao hơn chi phí lưu kho và lãi suất).', en: 'Backwardation (convenience yield exceeds carry and storage costs).' }, wrong: null },
            { id: 'c', text: { vi: 'Đường cong phẳng.', en: 'Flat curve.' }, wrong: { vi: '84 khác 80 nên không thể phẳng.', en: 'Near and far prices clearly differ.' } },
            { id: 'd', text: { vi: 'Thiếu hụt lãi suất phi rủi ro.', en: 'Negative risk-free rate.' }, wrong: { vi: 'Backwardation thường do convenience yield lớn khi hàng hóa khan hiếm ngắn hạn.', en: 'Backwardation normally reflects high convenience yield during tight supply.' } }
          ],
          answer: 'b',
          why: { vi: 'Giá gần cao hơn giá xa gọi là backwardation, xảy ra khi lợi ích nắm giữ hàng thật (convenience yield) vượt chi phí tài trợ và lưu kho.', en: 'Near > far is backwardation, typically driven by high convenience yield exceeding financing and storage costs.' },
          hint: { vi: 'So sánh 84 (gần) với 80 (xa).', en: 'Compare near ($84) vs far ($80).' }
        }
      ],
      flashcards: [
        { id: 'l2-alt-f1', front: { vi: 'Công thức Direct Capitalization BĐS?', en: 'Real Estate Direct Cap formula?' }, back: { vi: '$V_0 = \\text{NOI}_1 / \\text{Cap Rate}$.', en: '$V_0 = \\text{NOI}_1 / \\text{Cap Rate}$.' }, tag: 'ALT' },
        { id: 'l2-alt-f2', front: { vi: 'Quan hệ DPI, RVPI và TVPI?', en: 'Relationship of DPI, RVPI, TVPI?' }, back: { vi: 'TVPI = DPI (đã trả tiền) + RVPI (còn trong NAV).', en: 'TVPI = DPI + RVPI.' }, tag: 'ALT' },
        { id: 'l2-alt-f3', front: { vi: 'Backwardation mang lại roll yield dấu gì?', en: 'Sign of roll yield in backwardation?' }, back: { vi: 'DƯƠNG (mua rẻ kỳ xa, bán đắt kỳ gần).', en: 'POSITIVE (near > far).' }, tag: 'ALT' },
        { id: 'l2-alt-f4', front: { vi: '3 thành phần tổng lợi suất hợp đồng tương lai hàng hóa?', en: '3 components of commodity futures total return?' }, back: { vi: 'Price/Spot Return + Roll Yield + Collateral Yield.', en: 'Price Return + Roll Yield + Collateral Yield.' }, tag: 'ALT' }
      ]
    },

    // =========================================================================
    // 10. L2 PORTFOLIO MANAGEMENT
    // =========================================================================
    {
      id: 'l2-pm',
      level: 'L2',
      code: 'PM',
      order: 10,
      weight: '10–15%',
      studyMinutes: 100,
      prerequisites: ['l1-pm'],
      labId: 'portfolio',
      title: {
        vi: 'Quản lý Danh mục (APT, Information Ratio, VaR & Implementation Shortfall)',
        en: 'Portfolio Management (APT, Information Ratio, VaR & Trading Costs)'
      },
      summary: {
        vi: 'Mô hình đa nhân tố (APT/Fama-French), thước đo kỹ năng quản lý chủ động (Information Ratio & Sharpe tối ưu), Giá trị chịu rủi ro (VaR) và chi phí thực thi (Implementation Shortfall).',
        en: 'Multifactor models (APT/Fama-French), active management efficiency (Information Ratio & optimal Sharpe), Value at Risk (VaR), and Implementation Shortfall.'
      },
      los: [
        { vi: 'Tính lợi suất kỳ vọng danh mục bằng mô hình đa nhân tố APT / kinh tế vĩ mô.', en: 'Compute expected portfolio return using APT and macroeconomic multifactor models.' },
        { vi: 'Tính Information Ratio (IR) và Sharpe Ratio tối ưu khi kết hợp danh mục chủ động với benchmark.', en: 'Calculate Information Ratio (IR) and the optimal combined portfolio Sharpe ratio.' },
        { vi: 'Ước lượng Parametric VaR theo phân phối chuẩn ở mức tin cậy 95% và 99%.', en: 'Calculate parametric VaR at 95% and 99% confidence levels.' },
        { vi: 'Phân rã chi phí giao dịch Implementation Shortfall (execution, opportunity, explicit fees).', en: 'Decompose trading costs via Implementation Shortfall (execution, opportunity, fees).' }
      ],
      sections: [
        {
          id: 'l2-pm-sec1',
          title: { vi: 'Mô hình Đa nhân tố, Active Risk, VaR & Chi phí Giao dịch', en: 'Multifactor Models, Active Risk, VaR & Trading Costs' },
          intuition: {
            vi: 'Nếu Sharpe đo hiệu quả tổng thể, thì **Information Ratio (IR)** đo "chất xám thực thụ" trên mỗi đơn vị rủi ro lệch khỏi benchmark. Điều kỳ diệu là bình phương Sharpe tối ưu của bạn luôn bằng bình phương Sharpe thị trường cộng bình phương IR! Còn **Implementation Shortfall** bắt trọn chi phí vô hình khi bạn muốn mua nhanh nhưng bị trượt giá hoặc bỏ lỡ cơ hội.',
            en: 'While Sharpe measures total risk efficiency, **Information Ratio (IR)** isolates pure active-management skill per unit of active risk—and remarkably, optimal combined Sharpe squared equals benchmark Sharpe squared plus IR squared! Meanwhile, **Implementation Shortfall** captures every dollar lost between the decision price and actual execution (including unexecuted opportunity cost).'
          },
          eli5: {
            vi: 'VaR 5% một ngày = 192.400 USD nghĩa là: trong 100 ngày giao dịch bình thường, có khoảng 5 ngày tệ nhất bạn có thể mất **ít nhất** 192.400 USD. Nhưng VaR KHÔNG cho biết ngày tệ nhất đó bạn mất 200.000 hay mất sạch 5 triệu — đó là lý do người ta cần CVaR (Expected Shortfall).',
            en: 'A 1-day 5% VaR of $192,400 means that on 5% of normal trading days, losses are **at least** $192,400. Crucially, VaR does not tell you how catastrophic the worst day can be beyond that line—that is why managers also check CVaR (Expected Shortfall).'
          },
          standard: {
            vi: '**APT / Factor Model**: $E(R_p) = R_f + \\beta_1 \\lambda_1 + \\beta_2 \\lambda_2 + \\dots$. **Information Ratio**: $\\text{IR} = \\frac{E(R_p) - E(R_b)}{\\sigma(R_p - R_b)}$. Tối ưu hóa tổng thể: $\\text{SR}_p^2 = \\text{SR}_b^2 + \\text{IR}^2$. **Parametric VaR**: $\\text{VaR} = -[E(R_p) - z \\sigma_p] \\times \\text{MV}$ ($z = 1.645$ cho 5%, $2.326$ cho 1%). **Implementation Shortfall** $= \\text{Paper Return} - \\text{Actual Return} = \\text{Execution Cost} + \\text{Opportunity Cost} + \\text{Commissions/Fees}$.',
            en: '**APT / Multifactor**: $E(R_p) = R_f + \\sum \\beta_k \\lambda_k$. **Information Ratio**: $\\text{IR} = \\frac{R_A}{\\sigma_A}$. Optimal combined portfolio: $\\text{SR}_p^2 = \\text{SR}_b^2 + \\text{IR}^2$. **Parametric VaR**: $-[\\mu - z\\sigma] \\times \\text{MV}$ ($z = 1.645$ at 5%, $2.326$ at 1%). **Implementation Shortfall** $= \\text{Paper Return} - \\text{Actual Return} = \\text{Execution} + \\text{Opportunity} + \\text{Explicit Fees}$.'
          },
          expert: {
            vi: 'Định luật **không bị ảnh hưởng bởi mức độ tích cực (aggressiveness)** của IR: nhân đôi đòn bẩy chủ động (giữ nguyên tỷ trọng lệch tương đối) làm tăng gấp đôi cả Active Return lẫn Active Risk nên **IR không đổi**! Nhớ rằng trong mô hình kinh tế vĩ mô, hệ số bất ngờ (**factor surprise**) $= \\text{Actual} - \\text{Expected}$, không dùng giá trị tuyệt đối của biến vĩ mô.',
            en: 'Adding cash or leveraging an unconstrained active portfolio scales both Active Return and Active Risk proportionally, leaving **IR unchanged**. In macroeconomic factor models, always plug in factor **surprises** (Actual − Expected), not raw variable levels.'
          },
          keyPoints: [
            { vi: '$\\text{SR}_p = \\sqrt{\\text{SR}_b^2 + \\text{IR}^2}$ khi kết hợp tối ưu danh mục chủ động và benchmark.', en: '$\\text{SR}_p = \\sqrt{\\text{SR}_b^2 + \\text{IR}^2}$ at optimal active weight.' },
            { vi: 'VaR là ngưỡng tổn thất **tối thiểu** trong đuôi phân phối; CVaR đo tổn thất **trung bình** khi vượt qua VaR.', en: 'VaR is a **minimum** tail-loss threshold; CVaR measures average loss beyond VaR.' },
            { vi: 'Implementation Shortfall gồm: Chi phí thực thi + Chi phí cơ hội (phần chưa khớp) + Phí môi giới.', en: 'IS = Execution cost + Opportunity cost (unfilled shares) + Explicit commissions.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Information Ratio & Sharpe Tối ưu', en: 'Information Ratio & Optimal Sharpe' },
          tex: '\\text{IR} = \\frac{R_p - R_b}{\\sigma(R_p - R_b)}, \\quad \\text{SR}_p = \\sqrt{\\text{SR}_b^2 + \\text{IR}^2}',
          say: { vi: 'IR bằng lợi suất chủ động chia rủi ro chủ động; Sharpe tối ưu bằng căn bậc hai của Sharpe benchmark bình phương cộng IR bình phương', en: 'IR equals active return divided by active risk; optimal Sharpe equals square root of benchmark Sharpe squared plus IR squared' },
          variables: [
            { sym: '\\sigma(R_p - R_b)', desc: { vi: 'Rủi ro chủ động (Tracking Risk / Active Risk)', en: 'Active risk (tracking error volatility)' } }
          ]
        },
        {
          name: { vi: 'Parametric Value at Risk (VaR)', en: 'Parametric VaR' },
          tex: '\\text{VaR}_{\\alpha} = -\\left(\\mu - z_{\\alpha}\\sigma\\right) \\times \\text{MV}',
          say: { vi: 'VaR bằng âm của kỳ vọng trừ z nhân độ lệch chuẩn, nhân giá trị thị trường danh mục', en: 'VaR equals negative of expected return minus z times volatility, times portfolio market value' },
          variables: [
            { sym: 'z_{\\alpha}', desc: { vi: '1.645 (mức 5% / độ tin cậy 95%) hoặc 2.326 (1% / 99%)', en: '1.645 (5% tail) or 2.326 (1% tail)' } }
          ]
        },
        {
          name: { vi: 'Implementation Shortfall (IS)', en: 'Implementation Shortfall' },
          tex: '\\text{IS} = \\text{Exec Cost} + \\text{Opp Cost} + \\text{Fees}',
          say: { vi: 'IS bằng chi phí thực thi cộng chi phí cơ hội của cổ phiếu chưa khớp cộng phí giao dịch trực tiếp', en: 'IS equals execution cost plus opportunity cost on unfilled shares plus explicit fees' },
          variables: [
            { sym: 'Exec Cost', desc: { vi: '$N_{\\text{exec}} \\times (P_{\\text{exec}} - P_{\\text{dec}})$', en: 'Executed shares × (Execution − Decision price)' } },
            { sym: 'Opp Cost', desc: { vi: '$N_{\\text{unfilled}} \\times (P_{\\text{close}} - P_{\\text{dec}})$', en: 'Unfilled shares × (Closing − Decision price)' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Lợi suất APT & Information Ratio', en: 'APT Return & IR Calculation' },
          problem: {
            vi: 'Cho $R_f = 3\\%$, nhân tố 1 ($\\beta_1 = 1.2$, $\\lambda_1 = 6\\%$), nhân tố 2 ($\\beta_2 = -0.3$, $\\lambda_2 = 4\\%$). Tính $E(R_p)$ APT. Đồng thời tính IR và $\\text{SR}_p$ tối ưu biết $R_p = 11.5\\%$, $R_b = 9.5\\%$, $\\sigma_A = 4.0\\%$, $\\sigma_b = 13.0\\%$.',
            en: 'Given $R_f = 3\\%$, Factor 1 ($\\beta_1 = 1.2, \\lambda_1 = 6\\%$), Factor 2 ($\\beta_2 = -0.3, \\lambda_2 = 4\\%$), compute APT $E(R_p)$. Also find IR and optimal $\\text{SR}_p$ if $R_p = 11.5\\%, R_b = 9.5\\%, \\sigma_A = 4.0\\%, \\sigma_b = 13.0\\%$.'
          },
          steps: [
            { text: { vi: '$E(R_p) = 3\\% + 1.2(6\\%) - 0.3(4\\%) = 3\\% + 7.2\\% - 1.2\\% = 9.00\\%$.', en: '$E(R_p) = 3\\% + 7.2\\% - 1.2\\% = 9.00\\%$.' }, why: { vi: 'Cộng tổng phần bù nhân tố vào $R_f$.', en: 'Sum factor premia plus risk-free rate.' } },
            { text: { vi: '$\\text{IR} = (11.5\\% - 9.5\\%)/4.0\\% = 0.50$; $\\text{SR}_b = (9.5\\% - 3.0\\%)/13.0\\% = 0.50$.', en: '$\\text{IR} = 0.50$; $\\text{SR}_b = 0.50$.' }, why: { vi: 'Cả hai tỷ số đều bằng 0.50.', en: 'Both equal 0.50.' } },
            { text: { vi: '$\\text{SR}_p = \\sqrt{0.50^2 + 0.50^2} = \\sqrt{0.50} = 0.7071$.', en: '$\\text{SR}_p = \\sqrt{0.50} = 0.7071$.' }, why: { vi: 'Định lý tối ưu hóa danh mục chủ động.', en: 'Optimal combined Sharpe theorem.' } }
          ],
          answer: { vi: 'APT $= 9.00\\%$; $\\text{IR} = 0.50$; $\\text{SR}_p = 0.7071$.', en: 'APT $= 9.00\\%$; $\\text{IR} = 0.50$; $\\text{SR}_p = 0.7071$.' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính Daily Parametric VaR (5%)', en: 'Daily 5% Parametric VaR' },
          problem: {
            vi: 'Danh mục trị giá $10M có lợi suất kỳ vọng hàng ngày $\\mu = 0.05\\%$ và độ biến động $\\sigma = 1.2\\%$. Tính VaR hàng ngày mức 5% ($z = 1.645$).',
            en: 'A $10M portfolio has daily $\\mu = 0.05\\%$ and $\\sigma = 1.2\\%$. Compute daily 5% parametric VaR ($z = 1.645$).'
          },
          steps: [
            { text: { vi: 'Biên đuôi 5% $= 0.0005 - 1.645(0.012) = 0.0005 - 0.01974 = -0.01924$ ($-1.924\\%$).', en: '5% cutoff $= 0.0005 - 0.01974 = -1.924\\%$.' }, why: { vi: 'Lấy kỳ vọng trừ 1.645 lần độ lệch chuẩn.', en: 'Subtract 1.645 standard deviations from mean.' } },
            { text: { vi: '$\\text{VaR}_{5\\%} = 10{,}000{,}000 \\times 0.01924 = \\$192{,}400$.', en: '$\\text{VaR}_{5\\%} = \\$192{,}400$.' }, why: { vi: 'VaR thường báo cáo dưới dạng số dương thể hiện mức lỗ tối thiểu.', en: 'VaR is conventionally expressed as a positive loss amount.' } }
          ],
          answer: { vi: '$\\text{VaR}_{5\\%} = \\$192{,}400$ ($1.92\\%$ giá trị danh mục).', en: '$\\text{VaR}_{5\\%} = \\$192{,}400$ ($1.92\\%$ of portfolio).' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Phân rã Chi phí Implementation Shortfall', en: 'Implementation Shortfall Decomposition' },
          problem: {
            vi: 'Quyết định mua 1.000 cổ phiếu khi giá $50.00. Khớp được 800 cổ phiếu ở giá bình quân $50.50 với phí hoa hồng $120. Đến cuối ngày giá đóng cửa $51.00 (200 cổ phiếu chưa khớp bị hủy). Tính tổng IS bằng USD và bps.',
            en: 'Decision to buy 1,000 shares at $50.00. 800 shares fill at $50.50 average with $120 commission. Stock closes at $51.00 (200 unfilled shares cancelled). Compute total IS in dollars and bps.'
          },
          steps: [
            { text: { vi: 'Execution Cost $= 800 \\times (50.50 - 50.00) = \\$400$.', en: 'Execution Cost $= 800 \\times 0.50 = \\$400$.' }, why: { vi: 'Phần chênh lệch trượt giá trên cổ phiếu đã mua.', en: 'Slippage on executed shares.' } },
            { text: { vi: 'Opportunity Cost $= 200 \\times (51.00 - 50.00) = \\$200$.', en: 'Opportunity Cost $= 200 \\times 1.00 = \\$200$.' }, why: { vi: 'Lợi nhuận bỏ lỡ do 200 cổ phiếu không khớp được.', en: 'Missed gain on cancelled shares.' } },
            { text: { vi: 'Tổng IS $= 400 + 200 + 120 = \\$720$. IS (bps) $= (720 / 50{,}000) \\times 10{,}000 = 144.0$ bps.', en: 'Total IS $= \\$720$. IS (bps) $= (720/50{,}000) \\times 10{,}000 = 144.0$ bps.' }, why: { vi: 'Chia cho giá trị danh mục giấy ban đầu ($1,000 × $50 = $50,000).', en: 'Normalize by initial paper trade value ($50,000).' } }
          ],
          answer: { vi: 'IS $= \\$720$ ($144.0$ bps).', en: 'IS $= \\$720$ ($144.0$ bps).' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy hiểu nhầm VaR là "lỗ tối đa"', en: 'Trap: VaR Is NOT Maximum Loss' },
          body: { vi: 'VaR 5% = $192.400 nghĩa là **tổn thất TỐI THIỂU** trong 5% ngày xấu nhất là $192.400 — không phải lỗ tối đa! Nó hoàn toàn "mù" trước độ lớn thiệt hại vượt ngưỡng.', en: '5% VaR of $192,400 is the **minimum** loss on the worst 5% of days—NOT the worst possible loss! VaR ignores tail severity beyond the cutoff.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Quan hệ IR với Mức độ Tích cực (Active Risk)', en: 'Pattern: IR Is Scale-Invariant' },
          body: { vi: 'Dù bạn giữ 50% benchmark + 50% active hay dùng đòn bẩy 2× active, **IR không thay đổi** vì cả tử số và mẫu số đều nhân cùng một hệ số.', en: 'Scaling active exposure up or down scales both active return and active risk equally, leaving **IR unchanged**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Đánh giá Quản lý Quỹ & Rủi ro Pacific Equity', en: 'Vignette: Pacific Equity Active & Risk Review' },
        context: {
          vi: 'Quỹ Pacific ($10M) đạt lợi suất 11.5% so với benchmark 9.5% (lãi suất phi rủi ro 3.0%, độ lệch chuẩn benchmark 13.0%, rủi ro chủ động 4.0%). Quản lý rủi ro báo cáo lợi suất kỳ vọng hàng ngày $\\mu = 0.05\\%$, $\\sigma = 1.2\\%$. Trong phiên cơ cấu, trader đặt mua 1.000 cổ phiếu giá $50.00, khớp 800 cổ phiếu tại $50.50 (phí $120), giá đóng cửa $51.00.',
          en: 'Pacific Fund ($10M) earns 11.5% vs benchmark 9.5% (RF = 3.0%, benchmark volatility = 13.0%, active risk = 4.0%). Risk desk reports daily $\\mu = 0.05\\%$, $\\sigma = 1.2\\%$. During rebalancing, trader orders 1,000 shares at $50.00, fills 800 at $50.50 ($120 fee), and stock closes at $51.00.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Hiệu quả, Rủi ro & Giao dịch của Pacific Fund', en: 'Exhibit 1: Pacific Fund Metrics' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Metric' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Fund / Benchmark / RF', '11.5% / 9.5% / 3.0%'],
              ['Benchmark Vol / Active Risk', '13.0% / 4.0%'],
              ['Daily Mean / Daily Vol ($10M)', '0.05% / 1.2% (z₅% = 1.645)'],
              ['Rebalance Order (Buy 1,000)', 'Dec $50 | 800 @ $50.50 | Fee $120 | Close $51']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l2-pm-q1',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính Sharpe Ratio tối ưu ($\\text{SR}_p$) khi kết hợp tối ưu quỹ Pacific với benchmark (4 chữ số thập phân).', en: 'Calculate the optimal combined Sharpe Ratio ($\\text{SR}_p$) of Pacific Fund and its benchmark (4 decimals).' },
          answer: 0.7071,
          tolerance: 0.01,
          why: { vi: '$\\text{IR} = 0.50$, $\\text{SR}_b = 0.50 \\Rightarrow \\text{SR}_p = \\sqrt{0.50^2 + 0.50^2} = 0.7071$.', en: '$\\text{IR} = 0.50$, $\\text{SR}_b = 0.50 \\Rightarrow \\text{SR}_p = 0.7071$.' },
          hint: { vi: 'Dùng công thức $\\text{SR}_p = \\sqrt{\\text{SR}_b^2 + \\text{IR}^2}$.', en: 'Use $\\text{SR}_p = \\sqrt{\\text{SR}_b^2 + \\text{IR}^2}$.' }
        },
        {
          id: 'l2-pm-q2',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính VaR 5% hàng ngày (USD) của danh mục $10M ($z = 1.645$).', en: 'Compute the daily 5% parametric VaR ($) for the $10M portfolio ($z = 1.645$).' },
          answer: 192400,
          tolerance: 500,
          why: { vi: '$-(0.0005 - 1.645 \\times 0.012) \\times 10{,}000{,}000 = \\$192{,}400$.', en: '$0.01924 \\times 10{,}000{,}000 = \\$192{,}400$.' },
          hint: { vi: 'Tính tỷ lệ đuôi $-(0.0005 - 1.645 \\times 0.012)$ trước khi nhân $10M.', en: 'Find the cutoff percent first, then multiply by $10M.' }
        },
        {
          id: 'l2-pm-q3',
          type: 'numeric',
          difficulty: 'exam',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính tổng Implementation Shortfall của lệnh mua 1.000 cổ phiếu theo bps (vd 144).', en: 'Calculate total Implementation Shortfall of the 1,000-share buy order in bps (e.g., 144).' },
          answer: 144,
          tolerance: 1,
          why: { vi: 'Exec = $400, Opp = $200, Fee = $120 → Tổng $720 / $50,000 × 10,000 = 144.0 bps.', en: 'Total IS = $720 / $50,000 = 144.0 bps.' },
          hint: { vi: 'Cộng chi phí thực thi (800 cp) + chi phí cơ hội (200 cp) + phí $120.', en: 'Sum execution cost + opportunity cost + commissions.' }
        },
        {
          id: 'l2-pm-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'trap',
          prompt: { vi: 'Hạn chế lớn nhất của VaR được khắc phục trực tiếp bởi CVaR (Expected Shortfall) là gì?', en: 'Which major limitation of VaR is directly resolved by CVaR (Expected Shortfall)?' },
          options: [
            { id: 'a', text: { vi: 'VaR không đo được quy mô tổn thất trung bình khi đã vượt qua ngưỡng VaR.', en: 'VaR does not measure the severity/average of losses once the VaR threshold is breached.' }, wrong: null },
            { id: 'b', text: { vi: 'VaR luôn cho kết quả bằng 0 với cổ phiếu.', en: 'VaR always outputs zero for equities.' }, wrong: { vi: 'VaR hoàn toàn áp dụng được cho cổ phiếu.', en: 'VaR works on equities regularly.' } },
            { id: 'c', text: { vi: 'VaR bắt buộc dùng mô phỏng Monte Carlo.', en: 'VaR mandates Monte Carlo simulation.' }, wrong: { vi: 'VaR có thể tính theo tham số chuẩn (parametric) hoặc lịch sử (historical).', en: 'VaR also has parametric and historical forms.' } },
            { id: 'd', text: { vi: 'VaR chỉ dùng cho hợp đồng tương lai hàng hóa.', en: 'VaR applies only to commodity futures.' }, wrong: { vi: 'VaR được dùng trên toàn ngành ngân hàng và quản lý quỹ.', en: 'VaR is used across multi-asset portfolios and banks.' } }
          ],
          answer: 'a',
          why: { vi: 'CVaR lấy giá trị trung bình của mọi tổn thất vượt ngưỡng VaR, cung cấp cái nhìn đầy đủ hơn về rủi ro đuôi.', en: 'CVaR calculates expected loss conditional on breaching VaR, capturing tail severity.' },
          hint: { vi: 'Chữ "C" trong CVaR là Conditional — có điều kiện khi chuyện xấu đã xảy ra.', en: 'Think of the average loss beyond the cutoff.' }
        }
      ],
      flashcards: [
        { id: 'l2-pm-f1', front: { vi: 'Công thức Sharpe Ratio tối ưu khi kết hợp Benchmark + Active?', en: 'Optimal combined Sharpe Ratio formula?' }, back: { vi: '$\\text{SR}_p = \\sqrt{\\text{SR}_b^2 + \\text{IR}^2}$.', en: '$\\text{SR}_p = \\sqrt{\\text{SR}_b^2 + \\text{IR}^2}$.' }, tag: 'PM' },
        { id: 'l2-pm-f2', front: { vi: 'Giá trị $z$ của VaR 5% và 1% (một đuôi)?', en: 'One-tailed $z$-values for 5% and 1% VaR?' }, back: { vi: '5% (95% tin cậy): $z = 1.645$; 1% (99% tin cậy): $z = 2.326$.', en: '5%: $z = 1.645$; 1%: $z = 2.326$.' }, tag: 'PM' },
        { id: 'l2-pm-f3', front: { vi: '3 thành phần của Implementation Shortfall?', en: '3 components of Implementation Shortfall?' }, back: { vi: 'Execution Cost + Opportunity Cost + Explicit Commissions/Fees.', en: 'Execution Cost + Opportunity Cost + Explicit Fees.' }, tag: 'PM' },
        { id: 'l2-pm-f4', front: { vi: 'Trong APT kinh tế vĩ mô, đưa giá trị nào của biến vào mô hình?', en: 'Macro APT uses levels or surprises?' }, back: { vi: 'Factor **surprises** (Thực tế − Kỳ vọng).', en: 'Factor **surprises** (Actual − Expected).' }, tag: 'PM' }
      ]
    }
  ]
};
