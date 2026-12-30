window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

window.CFAMastery.DATA.levels.L3 = {
  id: 'L3',
  name: { vi: 'CFA Cấp độ III', en: 'CFA Level III' },
  subtitle: {
    vi: 'Xây dựng Danh mục, Quản lý Tài sản Cá nhân/Tổ chức & Tự luận (Constructed Response)',
    en: 'Portfolio Construction, Wealth & Institutional Management, and Constructed Response'
  },
  examFormat: {
    vi: 'Tự luận (Constructed Response / Essay) kết hợp Trắc nghiệm theo tình huống (Item Sets); 2 phiên × 132 phút (tổng 4 giờ 24 phút)',
    en: 'Mixed Constructed Response (Essay) & Item-Set Vignettes; 2 sessions × 132 minutes (4h 24m total)'
  },
  topics: [
    // =========================================================================
    // 1. L3 ASSET ALLOCATION
    // =========================================================================
    {
      id: 'l3-aa',
      level: 'L3',
      code: 'AA',
      order: 1,
      weight: '15–20%',
      studyMinutes: 115,
      prerequisites: ['l2-pm'],
      labId: 'ips',
      title: {
        vi: 'Phân bổ Tài sản (MVO, Black-Litterman, ALM & Rebalancing)',
        en: 'Asset Allocation (MVO, Black-Litterman, ALM & Rebalancing)'
      },
      summary: {
        vi: 'Tối ưu hóa trung bình–phương sai (MVO) theo hàm hữu dụng, tối ưu hóa ngược Black-Litterman, phân bổ dựa trên nghĩa vụ (ALM), Goals-Based Investing và chiến lược tái cân bằng theo dải biên (corridor).',
        en: 'Mean-Variance Optimization (MVO) utility, Black-Litterman reverse optimization, Liability-Relative (ALM) & Goals-Based allocation, and calendar vs corridor rebalancing.'
      },
      los: [
        { vi: 'Chọn danh mục tối ưu bằng hàm hữu dụng $U_m = E(R_m) - 0.5 \\lambda \\sigma_m^2$ và nêu nhược điểm của MVO.', en: 'Select optimal asset allocations using the MVO utility function and explain MVO limitations.' },
        { vi: 'Phân biệt Reverse Optimization / Black-Litterman với MVO truyền thống.', en: 'Contrast Black-Litterman reverse optimization with traditional MVO.' },
        { vi: 'Tính lợi suất thặng dư (surplus return) trong cách tiếp cận Liability-Relative (ALM).', en: 'Calculate surplus return under a liability-relative (ALM) asset allocation framework.' },
        { vi: 'Đánh giá ưu/nhược điểm của tái cân bằng theo lịch (calendar) và theo biên độ (percent-range corridor).', en: 'Evaluate calendar vs percent-range corridor rebalancing policies.' }
      ],
      sections: [
        {
          id: 'l3-aa-sec1',
          title: { vi: 'MVO, Black-Litterman, ALM & Chiến lược Tái cân bằng', en: 'MVO, Black-Litterman, ALM & Rebalancing Policy' },
          intuition: {
            vi: 'MVO giống như một chiếc máy tính cực nhạy: chỉ cần bạn nhập sai lợi suất kỳ vọng 0.5%, nó lập tức dồn 70% tiền vào một tài sản ("error maximizer"). **Black-Litterman** sửa bằng cách xuất phát từ tỷ trọng thị trường cân bằng rồi mới pha thêm quan điểm riêng của bạn một cách khiêm tốn.',
            en: 'MVO is famously an "error maximizer": tiny estimation errors in expected returns trigger extreme, concentrated weights. **Black-Litterman** tames this by starting from market-cap equilibrium implied returns and smoothly blending in investor views.'
          },
          eli5: {
            vi: 'Hãy tưởng tượng bạn có 100 đồng, mục tiêu giữ 60 đồng cổ phiếu và biên cho phép ±5% (tức 55–65 đồng). Nếu cổ phiếu tăng lên 64 đồng thì kệ nó (tiết kiệm phí giao dịch); chỉ khi vọt lên 66 đồng mới bán bớt đưa về đúng 60 đồng.',
            en: 'Suppose your target is 60% stocks with a ±5% corridor (55%–65%). If stocks drift to 64%, you leave them alone to save trading costs; the moment they breach 66%, you rebalance back toward 60%.'
          },
          standard: {
            vi: '**Hàm hữu dụng MVO**: $U_m = E(R_m) - 0.005 \\lambda \\sigma_m^2$ (với $E(R), \\sigma$ tính theo %, hoặc $0.5 \\lambda \\sigma^2$ dạng thập phân). **Reverse Optimization** suy ngược lợi suất kỳ vọng từ tỷ trọng thị trường cân bằng, làm nền cho **Black-Litterman** giúp giảm tỷ trọng cực đoan. Trong **ALM (Liability-Relative)**, mục tiêu là quản trị thặng dư $S = A - L$ với lợi suất thặng dư tính trên tài sản đầu kỳ $R_s = R_A - (L_0 / A_0) R_L$. Trong **Tái cân bằng**, dải biên **corridor hẹp hơn** nên áp dụng cho tài sản: (1) chi phí giao dịch thấp, (2) biến động cao (nếu mục tiêu kiểm soát rủi ro chặt) hoặc (3) tương quan thấp với phần còn lại danh mục.',
            en: '**MVO Utility**: $U_m = E(R_m) - 0.5\\lambda\\sigma_m^2$ (in decimals). **Reverse Optimization** backs out equilibrium returns from market-cap weights; **Black-Litterman** blends investor views to eliminate concentrated corner solutions. In **ALM**, surplus return normalized by initial assets is $R_s = R_A - (L_0/A_0)R_L$. **Corridor width** should be **narrower** when transaction costs are low, volatility is high (wait: higher vol triggers more frequent breaches if unadjusted, tightening control), tax rates are low, and correlations with other assets are low.'
          },
          expert: {
            vi: 'Đề thi tự luận L3 rất thích hỏi câu **Justify corridor width**: nhớ tách 2 yếu tố: **chi phí giao dịch/thuế càng cao → corridor càng rộng**; **tương quan với phần còn lại danh mục càng thấp → corridor càng hẹp** (vì tài sản lệch chuẩn nhanh hơn khi không di chuyển cùng chiều). Ngoài ra **Goals-Based Investing (GBI)** phù hợp với cá nhân có nhiều mục tiêu rời rạc với mức chịu đựng rủi ro khác nhau (behavioral buckets).',
            en: 'L3 essays love testing **corridor width trade-offs**: higher trading costs or taxes widen corridors; higher risk aversion or lower cross-asset correlations tighten corridors. **Goals-Based Investing (GBI)** shines for private clients holding distinct mental-accounting sub-portfolios with different time horizons and required probabilities of success.'
          },
          keyPoints: [
            { vi: 'MVO dễ tạo danh mục cực đoan ("error maximizer"); Black-Litterman và Resampling giúp ổn định tỷ trọng.', en: 'MVO acts as an error maximizer; Black-Litterman & resampling stabilize weights.' },
            { vi: 'Lợi suất thặng dư ALM: $R_s = R_A - (L_0 / A_0) R_L$.', en: 'ALM surplus return: $R_s = R_A - (L_0 / A_0) R_L$.' },
            { vi: 'Chi phí giao dịch/thuế cao → dải tái cân bằng (corridor) rộng hơn.', en: 'Higher trading costs or taxes → wider rebalancing corridors.' },
            { vi: 'Tương quan giữa các tài sản thấp → dải tái cân bằng hẹp hơn để giữ kỷ luật rủi ro.', en: 'Lower inter-asset correlation → narrower rebalancing corridors.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Hàm Hữu dụng MVO', en: 'MVO Utility Function' },
          tex: 'U_m = E(R_m) - 0.5 \\lambda \\sigma_m^2',
          say: { vi: 'Hữu dụng bằng lợi suất kỳ vọng trừ một nửa hệ số ngại rủi ro lambda nhân phương sai (dạng số thập phân)', en: 'Utility equals expected return minus half risk aversion lambda times variance in decimals' },
          variables: [
            { sym: '\\lambda', desc: { vi: 'Hệ số ngại rủi ro của nhà đầu tư (thường 2–6)', en: 'Investor risk aversion coefficient' } }
          ]
        },
        {
          name: { vi: 'Lợi suất Thặng dư ALM (Surplus Return)', en: 'ALM Surplus Return' },
          tex: 'R_{s} = \\frac{\\Delta A - \\Delta L}{A_0} = R_A - \\left(\\frac{L_0}{A_0}\\right) R_L',
          say: { vi: 'Lợi suất thặng dư tính trên tài sản đầu kỳ bằng lợi suất tài sản trừ nghịch đảo tỷ lệ tài trợ nhân lợi suất nghĩa vụ nợ', en: 'Surplus return on initial assets equals asset return minus (L₀/A₀) times liability return' },
          variables: [
            { sym: 'A_0, L_0', desc: { vi: 'Giá trị thị trường tài sản và hiện giá nghĩa vụ nợ đầu kỳ', en: 'Initial asset and liability values' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Chọn Danh mục theo Hàm Hữu dụng MVO', en: 'Optimal Portfolio via MVO Utility' },
          problem: {
            vi: 'Nhà đầu tư có $\\lambda = 4.0$. Danh mục A: $E(R) = 8.5\\%$, $\\sigma = 14\\%$. Danh mục B: $E(R) = 6.8\\%$, $\\sigma = 9\\%$. Chọn danh mục tối ưu.',
            en: 'An investor has $\\lambda = 4.0$. Portfolio A: $E(R) = 8.5\\%, \\sigma = 14\\%$. Portfolio B: $E(R) = 6.8\\%, \\sigma = 9\\%$. Choose the optimal portfolio.'
          },
          steps: [
            { text: { vi: '$U_A = 0.085 - 0.5(4)(0.14^2) = 0.085 - 0.0392 = 0.0458$ ($4.58\\%$).', en: '$U_A = 0.085 - 0.0392 = 0.0458$.' }, why: { vi: 'Phương sai $0.14^2 = 0.0196$.', en: 'Variance is $0.0196$.' } },
            { text: { vi: '$U_B = 0.068 - 0.5(4)(0.09^2) = 0.068 - 0.0162 = 0.0518$ ($5.18\\%$).', en: '$U_B = 0.068 - 0.0162 = 0.0518$.' }, why: { vi: 'Hữu dụng B cao hơn A dù lợi suất kỳ vọng thấp hơn.', en: 'Lower risk penalty makes B superior.' } }
          ],
          answer: { vi: 'Chọn **Danh mục B** ($U_B = 5.18\\% > U_A = 4.58\\%$).', en: 'Select **Portfolio B** ($U_B = 5.18\\% > U_A = 4.58\\%$).' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Kiểm tra Vi phạm Dải Rebalancing Corridor', en: 'Corridor Rebalancing Trigger' },
          problem: {
            vi: 'Mục tiêu cổ phiếu 60% ± 5% (dải 55%–65%), trái phiếu 40%. Ban đầu $100M ($60M/$40M). Nếu cổ phiếu tăng lên $72M và trái phiếu giữ $40M, có tái cân bằng không? Nếu cổ phiếu đạt $78M thì sao?',
            en: 'Target equity 60% ± 5% (55%–65% band), bonds 40%. Starting $100M. Does equity at $72M (bonds $40M) trigger rebalancing? What about $78M?'
          },
          steps: [
            { text: { vi: 'Tại $72M: $w_{\\text{eq}} = 72 / 112 = 64.29\\%$ → nằm TRONG dải 55%–65% → **Không tái cân bằng**.', en: 'At $72M: $72/112 = 64.29\\%$ → inside 55%–65% → **No trade**.' }, why: { vi: 'Chưa chạm biên trên 65%.', en: 'Below upper tolerance band.' } },
            { text: { vi: 'Tại $78M: $w_{\\text{eq}} = 78 / 118 = 66.10\\%$ → vượt biên 65% → **Bán cổ phiếu mua trái phiếu**.', en: 'At $78M: $78/118 = 66.10\\%$ → breaches 65% → **Rebalance**.' }, why: { vi: 'Vượt ngưỡng buộc phải đưa tỷ trọng về mục tiêu hoặc sát biên.', en: 'Breach triggers disciplined rebalancing.' } }
          ],
          answer: { vi: '$72M (64.29%): không; $78M (66.10%): **có tái cân bằng**.', en: '$72M (64.29%): no; $78M (66.10%): **yes, rebalance**.' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Tính Lợi suất Thặng dư ALM', en: 'ALM Surplus Return' },
          problem: {
            vi: 'Quỹ hưu trí có $A_0 = \\$1{,}000M$, $L_0 = \\$900M$. Trong năm, tài sản tăng $R_A = 8.0\\%$ và nghĩa vụ tăng $R_L = 5.0\\%$. Tính lợi suất thặng dư tính trên tài sản đầu kỳ.',
            en: 'A pension has $A_0 = \\$1{,}000M$, $L_0 = \\$900M$. Assets earn $R_A = 8.0\\%$ and liabilities grow $R_L = 5.0\\%$. Compute surplus return relative to initial assets.'
          },
          steps: [
            { text: { vi: '$R_s = 0.080 - (900 / 1{,}000) \\times 0.050 = 0.080 - 0.045 = +3.50\\%$.', en: '$R_s = 0.080 - 0.90(0.050) = +3.50\\%$.' }, why: { vi: 'Kiểm tra chéo: $\\Delta A = +80M, \\Delta L = +45M \\Rightarrow \\Delta S = +35M$, $35/1{,}000 = 3.50\\%$.', en: 'Cross-check: $\\Delta S = 80 - 45 = \\$35M \\Rightarrow 35/1{,}000 = 3.50\\%$.' } }
          ],
          answer: { vi: '$R_s = +3.50\\%$ (thặng dư tăng $35M).', en: '$R_s = +3.50\\%$ (surplus increased by $35M).' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy công thức MVO: Đơn vị % vs Số thập phân', en: 'Trap: MVO Utility Units' },
          body: { vi: 'Nếu dùng số thập phân ($0.085, 0.14$), hệ số là **$0.5 \\lambda$**. Nếu dùng số phần trăm nguyên ($8.5, 14$), hệ số là **$0.005 \\lambda$**! Tuyệt đối đừng trộn hai quy ước.', en: 'In decimals use **$0.5\\lambda$**; in whole percentage points use **$0.005\\lambda$**. Never mix decimals and percentages!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Mẫu câu hỏi Tự luận L3 về Corridor Width', en: 'L3 Essay Pattern: Justifying Corridor Width' },
          body: { vi: 'Luôn trả lời theo cấu trúc: **(1) Xác định hẹp hơn/rộng hơn** → **(2) Viện dẫn 1 yếu tố định lượng cụ thể từ đề bài** (phí giao dịch, thuế, thanh khoản, tương quan hoặc $\\lambda$).', en: 'Always answer in two crisp bullets: **(1) Narrower vs Wider** → **(2) Tie directly to case driver** (transaction cost, tax drag, illiquidity, correlation, or risk aversion).' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Ủy ban Đầu tư Quỹ Aurora', en: 'Vignette: Aurora Investment Committee' },
        context: {
          vi: 'Ủy ban Đầu tư Aurora ($\\lambda = 4.0$) đang lựa chọn giữa Danh mục A ($E(R)=8.5\\%, \\sigma=14\\%$) và Danh mục B ($E(R)=6.8\\%, \\sigma=9\\%$). Quỹ cũng cân nhắc mở rộng sang Cổ phiếu Tư nhân (PE) thanh khoản thấp nhưng có tương quan thấp với danh mục cổ phiếu hiện tại. Quy chế tái cân bằng áp dụng biên độ ±5% quanh mục tiêu 60/40.',
          en: 'Aurora’s Investment Committee ($\\lambda = 4.0$) evaluates Portfolio A ($E(R)=8.5\\%, \\sigma=14\\%$) vs Portfolio B ($E(R)=6.8\\%, \\sigma=9\\%$). It also considers adding illiquid Private Equity (high trading cost, low correlation) and runs a ±5% corridor on a 60/40 core portfolio.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: So sánh hai Danh mục Ứng viên', en: 'Exhibit 1: Candidate Allocations' },
            headers: [{ vi: 'Danh mục', en: 'Portfolio' }, { vi: 'E(R)', en: 'E(R)' }, { vi: 'σ', en: 'Volatility' }],
            rows: [
              ['Portfolio A', '8.5%', '14.0%'],
              ['Portfolio B', '6.8%', '9.0%']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l3-aa-q1',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: {
            vi: '**Determine** which portfolio (A or B) maximizes utility for Aurora ($\\lambda = 4.0$). **Show** your calculations.',
            en: '**Determine** which portfolio (A or B) maximizes utility for Aurora ($\\lambda = 4.0$). **Show** your calculations.'
          },
          rubric: [
            { point: { vi: 'Chọn đúng Danh mục B là tối ưu', en: 'Correctly selects Portfolio B' }, marks: 1 },
            { point: { vi: 'Tính đúng $U_A = 0.085 - 0.5(4)(0.14)^2 = 4.58\\%$', en: 'Correctly computes $U_A = 4.58\\%$' }, marks: 2 },
            { point: { vi: 'Tính đúng $U_B = 0.068 - 0.5(4)(0.09)^2 = 5.18\\%$', en: 'Correctly computes $U_B = 5.18\\%$' }, marks: 2 }
          ],
          modelAnswer: {
            vi: '- **Determine:** Chọn **Danh mục B**.\n- **Calculations:**\n  - $U_A = 0.085 - 0.5(4.0)(0.14)^2 = 0.085 - 0.0392 = 0.0458$ (**4.58%**).\n  - $U_B = 0.068 - 0.5(4.0)(0.09)^2 = 0.068 - 0.0162 = 0.0518$ (**5.18%**).\n  - Vì $5.18\\% > 4.58\\%$, Danh mục B tối đa hóa hàm hữu dụng.',
            en: '- **Determine:** **Portfolio B**.\n- **Calculations:**\n  - $U_A = 0.085 - 0.5(4.0)(0.14)^2 = 0.085 - 0.0392 = 0.0458$ (**4.58%**).\n  - $U_B = 0.068 - 0.5(4.0)(0.09)^2 = 0.068 - 0.0162 = 0.0518$ (**5.18%**).\n  - Since $5.18\\% > 4.58\\%$, Portfolio B maximizes utility.'
          },
          answer: 'Portfolio B',
          why: { vi: 'Hệ số ngại rủi ro $\\lambda = 4$ phạt nặng biến động cao của A nên B vượt trội về hữu dụng.', en: 'Risk aversion $\\lambda = 4$ penalizes A’s higher variance strongly enough that B delivers higher utility.' },
          hint: { vi: 'Dùng công thức $U_m = E(R_m) - 0.5 \\lambda \\sigma_m^2$.', en: 'Apply $U_m = E(R_m) - 0.5\\lambda\\sigma_m^2$.' }
        },
        {
          id: 'l3-aa-q2',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'conceptual',
          prompt: {
            vi: '**Recommend** whether the rebalancing corridor for **Private Equity** should be *wider* or *narrower* than for public equities. **Justify** your recommendation with two reasons.',
            en: '**Recommend** whether the rebalancing corridor for **Private Equity** should be *wider* or *narrower* than for public equities. **Justify** your recommendation with two reasons.'
          },
          rubric: [
            { point: { vi: 'Đề xuất dải biên RỘNG hơn (wider) cho Private Equity', en: 'Recommends a WIDER corridor for Private Equity' }, marks: 1 },
            { point: { vi: 'Giải thích yếu tố thanh khoản thấp / chi phí giao dịch rất cao', en: 'Cites extreme illiquidity and high transaction costs' }, marks: 2 },
            { point: { vi: 'Giải thích không có thị trường thứ cấp thanh khoản để giao dịch thường xuyên / độ trễ định giá', en: 'Cites valuation lags / inability to trade frequently without steep secondary discounts' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Recommend:** **Wider** (Rộng hơn).\n- **Justify:**\n  - Private Equity có **chi phí giao dịch rất cao và tính thanh khoản thấp** (bán trên thị trường thứ cấp thường chịu chiết khấu sâu).\n  - **Độ trễ định giá (appraisal lag)** khiến tỷ trọng sổ sách biến động khác với giá trị thực, nên dải rộng tránh các lệnh giao dịch tốn kém và không thực tế.',
            en: '- **Recommend:** **Wider** corridor.\n- **Justify:**\n  - Private Equity carries **severe illiquidity and prohibitive transaction costs** (secondary exits incur steep discounts).\n  - **Appraisal/valuation lags** make frequent rebalancing impractical and costly compared with liquid public equities.'
          },
          answer: 'Wider',
          why: { vi: 'Tính kém thanh khoản và chi phí giao dịch cao luôn đẩy corridor rộng hơn.', en: 'Illiquidity and high transaction costs decisively argue for wider corridors.' },
          hint: { vi: 'Nghĩ về việc "nếu muốn bán PE ngay ngày mai, chi phí là bao nhiêu?"', en: 'Think about the cost of selling PE on short notice.' }
        },
        {
          id: 'l3-aa-q3',
          type: 'mcq',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: 'Ưu điểm lớn nhất của mô hình Black-Litterman so với MVO truyền thống là gì?', en: 'What is the primary advantage of Black-Litterman over traditional MVO?' },
          options: [
            { id: 'a', text: { vi: 'Giảm hiện tượng tập trung cực đoan bằng cách kết hợp lợi suất cân bằng thị trường với quan điểm nhà đầu tư.', en: 'Mitigates extreme corner allocations by blending equilibrium market returns with investor views.' }, wrong: null },
            { id: 'b', text: { vi: 'Loại bỏ hoàn toàn nhu cầu ước lượng ma trận hiệp phương sai.', en: 'Eliminates the need for a covariance matrix entirely.' }, wrong: { vi: 'Black-Litterman vẫn dùng ma trận hiệp phương sai để tối ưu hóa ngược.', en: 'Black-Litterman still requires a covariance matrix.' } },
            { id: 'c', text: { vi: 'Luôn tạo ra lợi suất vượt trội không có rủi ro.', en: 'Guarantees riskless excess returns.' }, wrong: { vi: 'Không mô hình phân bổ nào loại bỏ được rủi ro thị trường.', en: 'No allocation model removes market risk.' } },
            { id: 'd', text: { vi: 'Chỉ áp dụng cho danh mục 100% trái phiếu chính phủ.', en: 'Works solely for 100% government bond portfolios.' }, wrong: { vi: 'Áp dụng rộng rãi cho đa lớp tài sản toàn cầu.', en: 'Used across global multi-asset portfolios.' } }
          ],
          answer: 'a',
          why: { vi: 'Khởi điểm từ lợi suất hàm ý cân bằng giúp Black-Litterman ổn định và đa dạng hóa tốt hơn hẳn MVO thuần túy.', en: 'Anchoring on market-implied equilibrium returns stabilizes portfolio weights dramatically.' },
          hint: { vi: 'Nó giải quyết nhược điểm "error maximizer" của MVO.', en: 'It solves MVO’s error-maximizer flaw.' }
        },
        {
          id: 'l3-aa-q4',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: { vi: 'Một quỹ ALM có $A_0 = \\$1{,}000M$, $L_0 = \\$900M$, $R_A = 8\\%$, $R_L = 5\\%$. Tính lợi suất thặng dư $R_s$ (%) trên tài sản đầu kỳ.', en: 'An ALM fund has $A_0 = \\$1{,}000M$, $L_0 = \\$900M$, $R_A = 8\\%$, $R_L = 5\\%$. Compute surplus return $R_s$ (%) on initial assets.' },
          answer: 3.5,
          tolerance: 0.05,
          why: { vi: '$8.0\\% - 0.90 \\times 5.0\\% = 3.50\\%$.', en: '$8.0\\% - 0.90(5.0\\%) = 3.50\\%$.' },
          hint: { vi: 'Dùng công thức $R_A - (L_0 / A_0) R_L$.', en: 'Apply $R_A - (L_0/A_0)R_L$.' }
        }
      ],
      flashcards: [
        { id: 'l3-aa-f1', front: { vi: 'Tại sao MVO bị gọi là "error maximizer"?', en: 'Why is MVO called an "error maximizer"?' }, back: { vi: 'Sai số nhỏ trong ước lượng $E(R)$ tạo ra tỷ trọng cực đoan và danh mục kém đa dạng hóa.', en: 'Tiny errors in $E(R)$ inputs trigger extreme, concentrated allocations.' }, tag: 'AA' },
        { id: 'l3-aa-f2', front: { vi: 'Lợi suất thặng dư ALM trên tài sản đầu kỳ?', en: 'ALM surplus return formula?' }, back: { vi: '$R_s = R_A - (L_0 / A_0) R_L$.', en: '$R_s = R_A - (L_0 / A_0) R_L$.' }, tag: 'AA' },
        { id: 'l3-aa-f3', front: { vi: 'Tài sản có tương quan thấp cần dải corridor hẹp hay rộng?', en: 'Lower correlation calls for narrower or wider corridors?' }, back: { vi: 'Hẹp hơn (narrower) vì tài sản dễ lệch tỷ trọng mạnh hơn.', en: 'Narrower—less correlated assets drift apart faster.' }, tag: 'AA' },
        { id: 'l3-aa-f4', front: { vi: 'Khi nào Goals-Based Investing (GBI) phù hợp nhất?', en: 'When is Goals-Based Investing most suitable?' }, back: { vi: 'Khách hàng cá nhân có nhiều mục tiêu tách biệt theo thời hạn và xác suất thành công khác nhau.', en: 'Private clients with distinct goals, horizons, and risk tolerances.' }, tag: 'AA' }
      ]
    },

    // =========================================================================
    // 2. L3 EQUITY PORTFOLIO MANAGEMENT
    // =========================================================================
    {
      id: 'l3-pm-eq',
      level: 'L3',
      code: 'EQPM',
      order: 2,
      weight: '10–15%',
      studyMinutes: 95,
      prerequisites: ['l2-eq', 'l2-pm'],
      labId: 'equity',
      title: {
        vi: 'Quản lý Danh mục Cổ phiếu (Active Share, Factors & Fundamental Law)',
        en: 'Equity Portfolio Management (Active Share, Factors & Grinold-Kroner)'
      },
      summary: {
        vi: 'Phân biệt Active Share và Active Risk, phát hiện "closet indexing", chiến lược Factor Tilts và định luật cơ bản của quản lý chủ động (Fundamental Law: IR = TC × IC × √BR).',
        en: 'Active Share vs Active Risk, detecting closet indexers, factor tilts, and the Fundamental Law of Active Management (IR = TC × IC × √BR).'
      },
      los: [
        { vi: 'Tính Active Share và phân loại phong cách quỹ (Pure Indexing, Closet Indexing, Factor Bets, Concentrated Stock Picker).', en: 'Calculate Active Share and classify managers (closet indexer, factor bet, concentrated stock picker).' },
        { vi: 'Áp dụng Định luật cơ bản mở rộng (Grinold-Kroner): $\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}}$.', en: 'Apply the extended Fundamental Law: $\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}}$.' },
        { vi: 'Tính mức rủi ro chủ động tối ưu $\\sigma_A^*$ khi kết hợp quỹ chủ động với danh mục chỉ số.', en: 'Compute optimal active risk $\\sigma_A^*$ when combining an active manager with a benchmark.' }
      ],
      sections: [
        {
          id: 'l3-eqpm-sec1',
          title: { vi: 'Active Share, Active Risk & Fundamental Law', en: 'Active Share, Active Risk & Fundamental Law' },
          intuition: {
            vi: 'Một quỹ thu phí cao nhưng **Active Share thấp (<20%) và Active Risk thấp** chính là **"closet indexer"** (chỉ số đội lốt chủ động). Để chiến thắng bền vững theo Fundamental Law, nhà quản lý cần ba thứ nhân với nhau: **kỹ năng dự báo (IC)**, **số quyết định độc lập mỗi năm (BR)**, và **tự do thực thi không bị ràng buộc (TC)**.',
            en: 'A high-fee fund with low Active Share and low Active Risk is a **closet indexer** charging active fees for passive exposure. The Fundamental Law decomposes true active skill into forecasting insight (**IC**), independent breadth (**BR**), and implementation freedom (**TC**).'
          },
          eli5: {
            vi: 'IC là "độ chính xác mỗi lần đoán", BR là "số lần đoán độc lập trong năm", còn TC là "bạn có bị trói tay khi đặt cược không" (ví dụ bị cấm bán khống làm TC tụt xuống dưới 1).',
            en: 'IC is how accurate each guess is, BR is how many independent guesses you get each year, and TC measures whether handcuffs (like no-shorting rules) stop you from executing your best ideas.'
          },
          standard: {
            vi: '**Active Share** $= \\frac{1}{2} \\sum_{i=1}^{N} |w_{p,i} - w_{b,i}|$ (0% = thuần chỉ số; 100% = không trùng mã nào). **Fundamental Law mở rộng**: $\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}}$ (không ràng buộc thì $\\text{TC} = 1$). **Lợi suất chủ động kỳ vọng**: $E(R_A) = \\text{IR} \\times \\sigma_A$. **Rủi ro chủ động tối ưu**: $\\sigma_A^* = \\frac{\\text{IR}}{\\text{SR}_b} \\sigma_b$.',
            en: '**Active Share** $= \\frac{1}{2}\\sum |w_{p,i} - w_{b,i}|$. **Extended Fundamental Law**: $\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}}$ ($\\text{TC} = 1$ when unconstrained). Expected active return: $E(R_A) = \\text{IR} \\times \\sigma_A$. Optimal active risk: $\\sigma_A^* = (\\text{IR}/\\text{SR}_b)\\sigma_b$.'
          },
          expert: {
            vi: 'Chú ý phân biệt **2 góc phần tư** rất hay ra đề: (1) **Active Share cao + Active Risk thấp** → *Diversified Stock Picker* (chọn nhiều mã khác benchmark nhưng trung tính ngành/nhân tố). (2) **Active Share thấp + Active Risk cao** → *Factor/Sector Bets* (tập trung cược lớn vào một vài ngành/nhân tố nhưng dùng cùng mã lớn).',
            en: 'Know the two non-obvious quadrants: **High Active Share + Low Active Risk** = *diversified stock picker* (different stocks, neutralized sector bets); **Low Active Share + High Active Risk** = *factor/sector rotator* taking concentrated systematic bets.'
          },
          keyPoints: [
            { vi: 'Active Share $= 0.5 \\times \\sum |w_p - w_b|$ — không bao giờ vượt 100% nếu không bán khống.', en: 'Active Share $= 0.5\\sum|w_p - w_b|$ (capped at 100% for long-only).' },
            { vi: 'Ràng buộc cấm bán khống / giới hạn tỷ trọng làm **TC < 1** và kéo giảm IR.', en: 'Long-only and position-limit constraints push **TC < 1**, shrinking IR.' },
            { vi: 'Optimal active risk $\\sigma_A^* = (\\text{IR} / \\text{SR}_b) \\times \\sigma_b$.', en: 'Optimal active risk $\\sigma_A^* = (\\text{IR}/\\text{SR}_b)\\sigma_b$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Active Share', en: 'Active Share' },
          tex: '\\text{AS} = \\frac{1}{2} \\sum_{i=1}^{N} |w_{p,i} - w_{b,i}|',
          say: { vi: 'Active Share bằng một nửa tổng trị tuyệt đối chênh lệch tỷ trọng từng cổ phiếu giữa danh mục và benchmark', en: 'Active Share equals half the sum of absolute weight differences between portfolio and benchmark' },
          variables: [
            { sym: 'w_{p,i}, w_{b,i}', desc: { vi: 'Tỷ trọng cổ phiếu i trong danh mục và benchmark', en: 'Portfolio and benchmark weights of stock i' } }
          ]
        },
        {
          name: { vi: 'Fundamental Law Mở rộng (Grinold-Kroner)', en: 'Extended Fundamental Law' },
          tex: '\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}}, \\quad E(R_A) = \\text{IR} \\times \\sigma_A',
          say: { vi: 'IR bằng hệ số truyền tải TC nhân hệ số thông tin IC nhân căn bậc hai độ rộng BR', en: 'IR equals Transfer Coefficient times Information Coefficient times square root of Breadth' },
          variables: [
            { sym: 'TC, IC, BR', desc: { vi: 'Transfer Coefficient, Information Coefficient, Breadth', en: 'Transfer Coefficient, Information Coefficient, Breadth' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Active Share Danh mục 4 cổ phiếu', en: '4-Stock Active Share' },
          problem: {
            vi: 'Danh mục nắm (40%, 10%, 30%, 20%); Benchmark nắm (25%, 25%, 20%, 30%). Tính Active Share.',
            en: 'Portfolio holds (40%, 10%, 30%, 20%); Benchmark holds (25%, 25%, 20%, 30%). Compute Active Share.'
          },
          steps: [
            { text: { vi: 'Tổng $|w_p - w_b| = |15\\%| + |-15\\%| + |10\\%| + |-10\\%| = 50\\%$.', en: 'Sum of absolute diffs $= 15 + 15 + 10 + 10 = 50\\%$.' }, why: { vi: 'Cộng chênh lệch tuyệt đối từng mã.', en: 'Sum absolute weight deviations.' } },
            { text: { vi: '$\\text{AS} = 0.5 \\times 50\\% = 25\\%$.', en: '$\\text{AS} = 0.5 \\times 50\\% = 25\\%$.' }, why: { vi: 'Chia 2 vì phần overweight và underweight bị đếm đôi.', en: 'Divide by 2 to avoid double-counting over- and underweights.' } }
          ],
          answer: { vi: '$25\\%$', en: '$25\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Fundamental Law có và không có ràng buộc', en: 'Fundamental Law With & Without Constraints' },
          problem: {
            vi: 'Nhà quản lý có $\\text{IC} = 0.06$, $\\text{BR} = 100$ quyết định độc lập/năm, và $\\text{TC} = 0.80$ do cấm bán khống. Tính IR thực tế và $E(R_A)$ tại $\\sigma_A = 4\\%$.',
            en: 'A manager has $\\text{IC} = 0.06$, $\\text{BR} = 100$, and $\\text{TC} = 0.80$ (long-only constraint). Compute realized IR and $E(R_A)$ at $\\sigma_A = 4\\%$.'
          },
          steps: [
            { text: { vi: 'IR không ràng buộc $= 0.06 \\times \\sqrt{100} = 0.60$.', en: 'Unconstrained IR $= 0.06 \\times 10 = 0.60$.' }, why: { vi: 'Khi $\\text{TC} = 1$.', en: 'With $\\text{TC} = 1$.' } },
            { text: { vi: 'IR thực tế $= 0.80 \\times 0.60 = 0.48$. $E(R_A) = 0.48 \\times 4.0\\% = 1.92\\%$.', en: 'Constrained IR $= 0.48$. $E(R_A) = 0.48 \\times 4.0\\% = 1.92\\%$.' }, why: { vi: 'Ràng buộc lấy mất 20% hiệu suất thông tin.', en: 'Constraint consumes 20% of information ratio.' } }
          ],
          answer: { vi: '$\\text{IR} = 0.48$; $E(R_A) = 1.92\\%$', en: '$\\text{IR} = 0.48$; $E(R_A) = 1.92\\%$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Mức Rủi ro Chủ động Tối ưu $\\sigma_A^*$', en: 'Optimal Active Risk Level' },
          problem: {
            vi: 'Tiếp tục với $\\text{IR} = 0.48$, biết benchmark có $\\text{SR}_b = 0.45$ và $\\sigma_b = 16\\%$. Tính $\\sigma_A^*$ tối ưu.',
            en: 'Using $\\text{IR} = 0.48$, given benchmark $\\text{SR}_b = 0.45$ and $\\sigma_b = 16\\%$, compute optimal active risk $\\sigma_A^*$.'
          },
          steps: [
            { text: { vi: '$\\sigma_A^* = (0.48 / 0.45) \\times 16\\% = 17.07\\%$.', en: '$\\sigma_A^* = (0.48/0.45) \\times 16\\% = 17.07\\%$.' }, why: { vi: 'IR cao hơn SR_b nên toán học đề xuất mức active risk cao hơn cả rủi ro benchmark.', en: 'Because IR exceeds benchmark Sharpe, optimal active risk exceeds benchmark volatility.' } }
          ],
          answer: { vi: '$\\sigma_A^* = 17.07\\%$', en: '$\\sigma_A^* = 17.07\\%$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy quên căn bậc hai $\\sqrt{\\text{BR}}$', en: 'Trap: Forgetting √BR' },
          body: { vi: 'Tăng gấp **4 lần** số quyết định độc lập (từ 25 lên 100) chỉ làm tăng IR gấp **2 lần**, KHÔNG phải 4 lần!', en: 'Quadrupling independent breadth (25 → 100) only **doubles** IR because breadth enters under a square root!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Phát hiện Closet Indexer', en: 'Pattern: Spotting Closet Indexers' },
          body: { vi: 'Active Share thấp + Active Risk thấp + phí quản lý cao = **Closet Indexer** → khuyến nghị thay bằng ETF chỉ số chi phí thấp.', en: 'Low Active Share + low Active Risk + high fee = **Closet Indexer** → replace with a low-cost index ETF.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Đánh giá Hai Quỹ Cổ phiếu Chủ động', en: 'Vignette: Active Equity Manager Search' },
        context: {
          vi: 'Khách hàng tổ chức đang so sánh Quỹ Alpha (TC = 0.80, IC = 0.06, BR = 100, phí 0.85%) và Quỹ Beta (Active Share = 14%, Active Risk = 1.2%, phí 0.75%). Benchmark có $\\text{SR}_b = 0.45$ và $\\sigma_b = 16\\%$.',
          en: 'An institutional allocator compares Manager Alpha (TC = 0.80, IC = 0.06, BR = 100, fee 0.85%) with Manager Beta (Active Share = 14%, Active Risk = 1.2%, fee 0.75%). Benchmark $\\text{SR}_b = 0.45$ and $\\sigma_b = 16\\%$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Hồ sơ hai nhà quản lý', en: 'Exhibit 1: Manager Profiles' },
            headers: [{ vi: 'Tiêu chí', en: 'Metric' }, { vi: 'Alpha', en: 'Alpha' }, { vi: 'Beta', en: 'Beta' }],
            rows: [
              ['TC / IC / BR', '0.80 / 0.06 / 100', 'N/A'],
              ['Active Share / Risk', '72% / 4.0%', '14% / 1.2%'],
              ['Annual Fee', '0.85%', '0.75%']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l3-eqpm-q1',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: { vi: '**Calculate** the realized Information Ratio (IR) for Manager Alpha and **determine** the expected active return at $\\sigma_A = 4.0\\%$.', en: '**Calculate** Manager Alpha’s realized IR and **determine** expected active return at $\\sigma_A = 4.0\\%$.' },
          rubric: [
            { point: { vi: 'Tính đúng $\\text{IR} = 0.80 \\times 0.06 \\times \\sqrt{100} = 0.48$', en: 'Correctly computes $\\text{IR} = 0.48$' }, marks: 2 },
            { point: { vi: 'Tính đúng $E(R_A) = 0.48 \\times 4.0\\% = 1.92\\%$', en: 'Correctly computes $E(R_A) = 1.92\\%$' }, marks: 2 }
          ],
          modelAnswer: {
            vi: '- **Calculate IR:** $\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}} = 0.80 \\times 0.06 \\times 10 = \\mathbf{0.48}$.\n- **Determine $E(R_A)$:** $E(R_A) = 0.48 \\times 4.0\\% = \\mathbf{1.92\\%}$.',
            en: '- **IR:** $0.80 \\times 0.06 \\times \\sqrt{100} = \\mathbf{0.48}$.\n- **$E(R_A)$:** $0.48 \\times 4.0\\% = \\mathbf{1.92\\%}$.'
          },
          answer: 'IR = 0.48; E(Ra) = 1.92%',
          why: { vi: 'Áp dụng trực tiếp Grinold-Kroner mở rộng.', en: 'Direct application of extended Grinold-Kroner.' },
          hint: { vi: 'Nhớ lấy căn bậc hai của BR = 100.', en: 'Take the square root of BR = 100.' }
        },
        {
          id: 'l3-eqpm-q2',
          type: 'constructed',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: '**Classify** Manager Beta’s investment style and **justify** whether it merits its 0.75% active fee.', en: '**Classify** Manager Beta’s style and **justify** whether its 0.75% fee is warranted.' },
          rubric: [
            { point: { vi: 'Phân loại đúng là Closet Indexer', en: 'Correctly classifies as a Closet Indexer' }, marks: 2 },
            { point: { vi: 'Viện dẫn Active Share thấp (14%) và Active Risk thấp (1.2%) không tương xứng mức phí 0.75%', en: 'Cites low Active Share (14%) and low Active Risk (1.2%) failing to justify a 0.75% fee' }, marks: 2 }
          ],
          modelAnswer: {
            vi: '- **Classify:** **Closet Indexer** (quỹ chỉ số đội lốt chủ động).\n- **Justify:** Active Share chỉ **14%** và Active Risk **1.2%** chứng tỏ danh mục gần như sao chép benchmark; mức phí **0.75%** quá đắt và nên thay bằng quỹ chỉ số thụ động phí thấp.',
            en: '- **Classify:** **Closet Indexer**.\n- **Justify:** With only **14% Active Share** and **1.2% Active Risk**, the portfolio closely hugs the benchmark. A **0.75% active fee** is unwarranted; a low-cost passive ETF dominates.'
          },
          answer: 'Closet Indexer; fee unwarranted',
          why: { vi: 'Chi phí chủ động chỉ hợp lý khi quỹ thực sự chấp nhận lệch chuẩn đáng kể.', en: 'Active fees require meaningful active share and tracking error.' },
          hint: { vi: 'Nhìn vào cặp Active Share = 14% và phí = 0.75%.', en: 'Look at 14% Active Share vs 0.75% fee.' }
        },
        {
          id: 'l3-eqpm-q3',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính Active Share (%) cho danh mục (40%, 10%, 30%, 20%) so với benchmark (25%, 25%, 20%, 30%).', en: 'Compute Active Share (%) for portfolio (40%, 10%, 30%, 20%) vs benchmark (25%, 25%, 20%, 30%).' },
          answer: 25,
          tolerance: 0.5,
          why: { vi: '$0.5 \\times (15 + 15 + 10 + 10) = 25\\%$.', en: '$0.5 \\times 50\\% = 25\\%$.' },
          hint: { vi: 'Nhớ nhân 0.5 sau khi cộng trị tuyệt đối.', en: 'Multiply the sum of absolute diffs by 0.5.' }
        },
        {
          id: 'l3-eqpm-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Ràng buộc cấm bán khống (long-only) tác động trực tiếp đến biến nào trong công thức Fundamental Law mở rộng?', en: 'A long-only (no-shorting) constraint directly lowers which variable in the extended Fundamental Law?' },
          options: [
            { id: 'a', text: { vi: 'Transfer Coefficient (TC)', en: 'Transfer Coefficient (TC)' }, wrong: null },
            { id: 'b', text: { vi: 'Benchmark Sharpe Ratio', en: 'Benchmark Sharpe Ratio' }, wrong: { vi: 'Benchmark không thay đổi vì ràng buộc của riêng một nhà quản lý.', en: 'Benchmark Sharpe is unaffected by one manager’s constraint.' } },
            { id: 'c', text: { vi: 'Hệ số lãi suất phi rủi ro', en: 'Risk-free rate' }, wrong: { vi: 'Không liên quan đến chiến lược cổ phiếu.', en: 'Unrelated to portfolio constraints.' } },
            { id: 'd', text: { vi: 'Chi phí giao dịch lịch sử', en: 'Historical commission rate' }, wrong: { vi: 'TC đo tương quan giữa trọng số tối ưu và trọng số thực tế sau ràng buộc.', en: 'TC measures alignment between optimal and constrained active weights.' } }
          ],
          answer: 'a',
          why: { vi: 'TC đo mức độ hiệu quả chuyển hóa dự báo thành tỷ trọng thực tế; mọi ràng buộc (cấm bán khống, giới hạn ngành) đều làm TC < 1.', en: 'TC captures how efficiently signals translate into constrained weights; any constraint lowers TC below 1.' },
          hint: { vi: 'Chữ "T" tượng trưng cho Transfer (chuyển tải ý tưởng thành lệnh thật).', en: 'Think of transferring forecasts into actual weights.' }
        }
      ],
      flashcards: [
        { id: 'l3-eqpm-f1', front: { vi: 'Công thức Extended Fundamental Law?', en: 'Extended Fundamental Law formula?' }, back: { vi: '$\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}}$.', en: '$\\text{IR} = \\text{TC} \\times \\text{IC} \\times \\sqrt{\\text{BR}}$.' }, tag: 'EQPM' },
        { id: 'l3-eqpm-f2', front: { vi: 'Công thức Active Share?', en: 'Active Share formula?' }, back: { vi: '$\\frac{1}{2} \\sum |w_p - w_b|$.', en: '$\\frac{1}{2} \\sum |w_p - w_b|$.' }, tag: 'EQPM' },
        { id: 'l3-eqpm-f3', front: { vi: 'Đặc điểm của Closet Indexer?', en: 'Signature of a Closet Indexer?' }, back: { vi: 'Active Share thấp + Active Risk thấp + phí quản lý cao.', en: 'Low Active Share + low Active Risk + high active fee.' }, tag: 'EQPM' },
        { id: 'l3-eqpm-f4', front: { vi: 'Công thức $\\sigma_A^*$ tối ưu?', en: 'Optimal active risk formula?' }, back: { vi: '$\\sigma_A^* = (\\text{IR} / \\text{SR}_b) \\times \\sigma_b$.', en: '$\\sigma_A^* = (\\text{IR} / \\text{SR}_b) \\times \\sigma_b$.' }, tag: 'EQPM' }
      ]
    },

    // =========================================================================
    // 3. L3 FIXED INCOME PORTFOLIO MANAGEMENT
    // =========================================================================
    {
      id: 'l3-pm-fi',
      level: 'L3',
      code: 'FIPM',
      order: 3,
      weight: '15–20%',
      studyMinutes: 115,
      prerequisites: ['l2-fi', 'l2-pm'],
      labId: 'bonds',
      title: {
        vi: 'Quản lý Danh mục Trái phiếu (Immunization, Duration Matching & Curve)',
        en: 'Fixed Income PM (Immunization, Duration Matching & Curve Trades)'
      },
      summary: {
        vi: 'Phân rã lợi suất trái phiếu kỳ vọng (Yield + Rolldown + Price + Credit + FX), phòng vệ miễn dịch cổ điển (Immunization), khớp thời lượng (Duration Matching) bằng hợp đồng tương lai và chiến lược Butterfly.',
        en: 'Fixed income return decomposition, classic & contingent immunization, futures-based duration matching, rolldown return, and butterfly/curve strategies.'
      },
      los: [
        { vi: 'Nêu 3 điều kiện bắt buộc để miễn dịch hóa (immunize) một nghĩa vụ nợ đơn lẻ (single liability).', en: 'State the 3 conditions required to immunize a single liability.' },
        { vi: 'Tính tỷ trọng khớp Macaulay Duration và số hợp đồng tương lai trái phiếu để đóng khoảng trống BPV.', en: 'Compute duration-matching weights and bond futures contracts to close a BPV gap.' },
        { vi: 'Phân rã lợi suất kỳ vọng danh mục trái phiếu gồm yield income, rolldown, duration và convexity.', en: 'Decompose expected fixed income return into yield income, rolldown, duration, and convexity.' }
      ],
      sections: [
        {
          id: 'l3-fipm-sec1',
          title: { vi: 'Immunization, Khớp BPV & Đường cong Lợi suất', en: 'Immunization, BPV Matching & Yield Curve Strategies' },
          intuition: {
            vi: 'Miễn dịch hóa giống như đứng trên chiếc bập bênh cân bằng: nếu lãi suất giảm, giá trái phiếu tăng nhưng lãi tái đầu tư giảm — chọn **Macaulay Duration = Kỳ hạn nợ** khiến hai lực này triệt tiêu nhau hoàn hảo. Và hãy **giảm thiểu độ lồi (minimize convexity)** để tránh rủi ro dịch chuyển không song song của đường cong!',
            en: 'Immunization balances two opposing forces: price risk and reinvestment risk. Setting **Macaulay Duration = Liability Horizon** locks them in balance—and **minimizing dispersion/convexity** limits structural risk from non-parallel yield curve twists.'
          },
          eli5: {
            vi: 'Chiến lược **Rolldown (riding the yield curve)** giống như mua trái phiếu 5 năm rồi giữ 1 năm để nó biến thành trái phiếu 4 năm có lợi suất thấp hơn → bạn vừa ăn coupon, vừa ăn chênh lệch giá tăng thêm nhờ đường cong dốc lên.',
            en: 'Riding the yield curve buys a 5-year bond when the curve slopes up and sells it a year later as a 4-year bond at a lower yield—capturing both coupon income and a price boost.'
          },
          standard: {
            vi: '**3 điều kiện Immunization một nghĩa vụ nợ đơn lẻ**: (1) $\\text{MV}_A \\ge \\text{PV}_L$, (2) $\\text{MacDur}_A = \\text{Horizon}_L$ (hoặc $\\text{BPV}_A = \\text{BPV}_L$ khi quản lý nhiều nghĩa vụ), (3) **Tối thiểu hóa độ lồi / phân tán dòng tiền** (miễn là $\\text{Conv}_A > \\text{Conv}_L$ cho multiple liabilities). **Hợp đồng tương lai trái phiếu**: $N_f = \\frac{\\text{BPV}_L - \\text{BPV}_P}{\\text{BPV}_f}$ với $\\text{BPV}_f \\approx \\text{BPV}_{\\text{CTD}} / \\text{CF}_{\\text{CTD}}$. **Phân rã lợi suất kỳ vọng**: $E(R) \\approx \\text{Yield} + \\text{Rolldown} + (-\\text{ModDur}\\cdot\\Delta y + \\frac{1}{2}\\text{Conv}\\cdot\\Delta y^2) - E(\\text{Credit Loss}) + \\text{FX}$.',
            en: '**Single-liability immunization** requires: (1) $\\text{MV}_A \\ge \\text{PV}_L$, (2) $\\text{MacDur}_A = H_L$, and (3) **minimize convexity/dispersion**. For multiple liabilities, match $\\text{BPV}_A = \\text{BPV}_L$ and ensure $\\text{Conv}_A \\ge \\text{Conv}_L$ (while minimizing excess convexity). **Futures overlay**: $N_f = (\\text{BPV}_L - \\text{BPV}_P)/\\text{BPV}_f$ where $\\text{BPV}_f \\approx \\text{BPV}_{\\text{CTD}}/\\text{CF}_{\\text{CTD}}$. **Return decomposition**: Yield + Rolldown + $(-\\text{ModDur}\\Delta y + 0.5\\text{Conv}\\Delta y^2) - E(\\text{Credit Loss}) + \\text{FX}$.'
          },
          expert: {
            vi: 'Chiến lược đường cong: kỳ vọng **steepening** → mua ngắn bán dài (duration-neutral steepener); kỳ vọng **butterfly tăng độ cong (curvature rises)** → bán bụng (5y), mua hai đầu (2y + 10y, **long barbell / short bullet**). Lưu ý: khi lãi suất biến động lớn và đường cong dịch chuyển mạnh, danh mục có **convexity dương lớn hơn** (barbell) luôn vượt trội bullet.',
            en: 'Curve positioning: expect **steepening** → long short-end / short long-end; expect **greater curvature** → buy wings (2y + 10y barbell) and sell belly (5y bullet). Large parallel shifts always favor the higher-convexity barbell.'
          },
          keyPoints: [
            { vi: 'Immunization đơn lẻ: $\\text{MV}_A \\ge \\text{PV}_L$, $\\text{MacDur}_A = H_L$, giảm thiểu dispersion/convexity.', en: 'Single-liability immunization: $\\text{MV}_A \\ge \\text{PV}_L$, $\\text{MacDur}_A = H_L$, minimize dispersion.' },
            { vi: 'Hợp đồng tương lai khớp BPV: $N_f = (\\text{BPV}_L - \\text{BPV}_P) / (\\text{BPV}_{\\text{CTD}} / \\text{CF})$.', en: 'Futures hedge: $N_f = (\\text{BPV}_L - \\text{BPV}_P)/(\\text{BPV}_{\\text{CTD}}/\\text{CF})$.' },
            { vi: 'Chiến lược Rolldown chỉ hiệu quả khi đường cong **dốc lên và giữ ổn định**.', en: 'Rolldown requires a **stable, upward-sloping** yield curve.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Số Hợp đồng Tương lai Đóng Khoảng trống BPV', en: 'Futures Contracts to Close BPV Gap' },
          tex: 'N_f = \\frac{\\text{BPV}_L - \\text{BPV}_P}{\\text{BPV}_f}, \\quad \\text{BPV}_f \\approx \\frac{\\text{BPV}_{\\text{CTD}}}{\\text{CF}_{\\text{CTD}}}',
          say: { vi: 'Số hợp đồng bằng chênh lệch BPV nghĩa vụ trừ BPV danh mục chia cho BPV hợp đồng tương lai (bằng BPV CTD chia hệ số chuyển đổi)', en: 'Contracts equal target minus portfolio BPV divided by futures BPV (CTD BPV divided by conversion factor)' },
          variables: [
            { sym: 'BPV_L, BPV_P', desc: { vi: 'Basis Point Value của nghĩa vụ nợ và danh mục', en: 'Dollar value of 1 bp change for liability and portfolio' } },
            { sym: 'CF_{CTD}', desc: { vi: 'Hệ số chuyển đổi của trái phiếu rẻ nhất để giao', en: 'Conversion factor of cheapest-to-deliver bond' } }
          ]
        },
        {
          name: { vi: 'Phân rã Lợi suất Kỳ vọng Trái phiếu', en: 'Expected Fixed Income Return Decomposition' },
          tex: 'E(R) \\approx \\text{Yield} + \\text{Roll} - \\text{ModDur}\\cdot\\Delta y + \\frac{1}{2}\\text{Conv}\\cdot(\\Delta y)^2',
          say: { vi: 'Lợi suất kỳ vọng xấp xỉ lợi suất hiện tại cộng rolldown trừ modified duration nhân thay đổi lãi suất cộng một nửa convexity nhân bình phương thay đổi lãi suất', en: 'Expected return approximates yield income plus rolldown minus ModDur times dy plus half convexity times dy squared' },
          variables: [
            { sym: '\\Delta y', desc: { vi: 'Thay đổi kỳ vọng của lợi suất benchmark', en: 'Expected change in benchmark yield' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tỷ trọng hai trái phiếu khớp Macaulay Duration', en: 'Duration-Matching Portfolio Weights' },
          problem: {
            vi: 'Nghĩa vụ nợ $100M có $\\text{MacDur}_L = 6.0$ năm. Chọn tỷ trọng hai trái phiếu zero-coupon: Trái phiếu A (MacDur = 4.0) và Trái phiếu B (MacDur = 9.0) để miễn dịch hóa.',
            en: 'A $100M liability has $\\text{MacDur}_L = 6.0$ yrs. Find weights in Bond A (MacDur = 4.0) and Bond B (MacDur = 9.0) to match duration.'
          },
          steps: [
            { text: { vi: '$4 w_A + 9(1 - w_A) = 6 \\Rightarrow 5 w_A = 3 \\Rightarrow w_A = 60\\%$, $w_B = 40\\%$.', en: '$4w_A + 9(1-w_A) = 6 \\Rightarrow w_A = 60\\%$, $w_B = 40\\%$.' }, why: { vi: 'Kiểm tra chéo: $0.60(4) + 0.40(9) = 2.4 + 3.6 = 6.0$.', en: 'Check: $0.60(4) + 0.40(9) = 6.0$.' } }
          ],
          answer: { vi: '$w_A = 60\\%$ ($60M); $w_B = 40\\%$ ($40M).', en: '$w_A = 60\\%$ ($60M); $w_B = 40\\%$ ($40M).' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Đóng Khoảng trống BPV bằng Hợp đồng Tương lai', en: 'Closing BPV Gap with Futures' },
          problem: {
            vi: 'Cho $\\text{BPV}_P = \\$32{,}000$, $\\text{BPV}_L = \\$50{,}000$, $\\text{BPV}_{\\text{CTD}} = \\$90$, $\\text{CF} = 0.90$. Tính số hợp đồng tương lai cần mua hoặc bán.',
            en: 'Given $\\text{BPV}_P = \\$32{,}000$, $\\text{BPV}_L = \\$50{,}000$, $\\text{BPV}_{\\text{CTD}} = \\$90$, and $\\text{CF} = 0.90$. Compute futures contracts needed.'
          },
          steps: [
            { text: { vi: '$\\text{BPV}_f = 90 / 0.90 = \\$100$.', en: '$\\text{BPV}_f = 90 / 0.90 = \\$100$.' }, why: { vi: 'Chia BPV trái phiếu CTD cho hệ số chuyển đổi.', en: 'Divide CTD BPV by conversion factor.' } },
            { text: { vi: '$N_f = (50{,}000 - 32{,}000) / 100 = +180$ hợp đồng (MUA 180 hợp đồng).', en: '$N_f = 18{,}000 / 100 = +180$ contracts (**buy** 180).' }, why: { vi: 'Dương nghĩa là cần tăng thời lượng danh mục lên bằng nghĩa vụ nợ.', en: 'Positive means buy futures to lengthen portfolio duration.' } }
          ],
          answer: { vi: '**Mua 180** hợp đồng tương lai trái phiếu.', en: '**Buy 180** bond futures contracts.' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Phân rã Lợi suất Kỳ vọng Trái phiếu', en: 'Expected Bond Return Decomposition' },
          problem: {
            vi: 'Danh mục có Yield = 4.50%, Rolldown = 0.80%, ModDur = 5.2, Convexity = 35. Nếu lợi suất giảm 25 bps ($\\Delta y = -0.0025$), ước lượng tổng lợi suất kỳ vọng 1 năm.',
            en: 'A portfolio has Yield = 4.50%, Rolldown = 0.80%, ModDur = 5.2, and Convexity = 35. If yields fall 25 bps ($\\Delta y = -0.0025$), estimate 1-year expected total return.'
          },
          steps: [
            { text: { vi: 'Thay đổi giá $= -5.2(-0.0025) + 0.5(35)(-0.0025)^2 = +0.01300 + 0.00011 = +1.311\\%$.', en: 'Price change $= +0.01300 + 0.00011 = +1.311\\%$.' }, why: { vi: 'Lãi suất giảm đẩy giá tăng nhờ cả Duration và Convexity dương.', en: 'Both duration and positive convexity lift prices when yields decline.' } },
            { text: { vi: '$E(R) = 4.50\\% + 0.80\\% + 1.311\\% = 6.61\\%$.', en: '$E(R) = 4.50\\% + 0.80\\% + 1.311\\% = 6.61\\%$.' }, why: { vi: 'Cộng thu nhập coupon, rolldown và chênh lệch giá.', en: 'Sum yield income, rolldown, and price return.' } }
          ],
          answer: { vi: '$E(R) = 6.61\\%$', en: '$E(R) = 6.61\\%$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy Tối đa hóa Convexity trong Immunization', en: 'Trap: Minimize, Don’t Maximize, Convexity' },
          body: { vi: 'Với miễn dịch hóa nghĩa vụ nợ đơn lẻ, **giảm thiểu độ lồi (minimize convexity)** mới là tối ưu — vì độ lồi dư thừa lớn mở rộng khoảng phân tán dòng tiền, tăng rủi ro cấu trúc (twist risk)!', en: 'In single-liability immunization, **minimize** (do not maximize) convexity/dispersion to lower structural twist risk!' }
        },
        {
          type: 'trick',
          title: { vi: 'Quy tắc dấu hợp đồng tương lai BPV', en: 'Sign Rule for Futures BPV Overlay' },
          body: { vi: 'Nếu $\\text{BPV}_L > \\text{BPV}_P$ (danh mục ngắn quá) → **BUY futures** để kéo dài. Ngược lại → **SELL futures**.', en: 'If $\\text{BPV}_L > \\text{BPV}_P$ (too short) → **BUY futures**. If too long → **SELL futures**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Phòng vệ Nghĩa vụ Nợ Quỹ Hưu trí Cedar', en: 'Vignette: Cedar Pension Liability Hedge' },
        context: {
          vi: 'Quỹ hưu trí Cedar quản lý danh mục trái phiếu có $\\text{BPV}_P = \\$32{,}000$ để tài trợ nghĩa vụ nợ có $\\text{BPV}_L = \\$50{,}000$. Hợp đồng tương lai trái phiếu chính phủ 10 năm có trái phiếu rẻ nhất để giao (CTD) với $\\text{BPV}_{\\text{CTD}} = \\$90$ và hệ số chuyển đổi $\\text{CF} = 0.90$.',
          en: 'Cedar Pension runs a bond portfolio with $\\text{BPV}_P = \\$32{,}000$ backing liabilities of $\\text{BPV}_L = \\$50{,}000$. The 10-year Treasury futures contract references a CTD bond with $\\text{BPV}_{\\text{CTD}} = \\$90$ and conversion factor $\\text{CF} = 0.90$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu BPV & Hợp đồng Tương lai', en: 'Exhibit 1: BPV & Futures Data' },
            headers: [{ vi: 'Chỉ tiêu', en: 'Parameter' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Portfolio BPV / Liability BPV', '$32,000 / $50,000'],
              ['CTD Bond BPV / Conversion Factor', '$90 / 0.90']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l3-fipm-q1',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: { vi: '**Calculate** the exact number of Treasury futures contracts Cedar must trade (state buy or sell) to close its BPV duration gap.', en: '**Calculate** the exact number of Treasury futures contracts Cedar must trade (specify buy or sell) to close its BPV gap.' },
          rubric: [
            { point: { vi: 'Tính đúng $\\text{BPV}_f = 90 / 0.90 = \\$100$', en: 'Computes $\\text{BPV}_f = \\$100$' }, marks: 2 },
            { point: { vi: 'Tính đúng $N_f = 180$ hợp đồng', en: 'Computes $N_f = 180$ contracts' }, marks: 1 },
            { point: { vi: 'Xác định đúng hướng giao dịch là **MUA (Buy)**', en: 'Specifies **BUY** direction correctly' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Futures BPV:** $\\text{BPV}_f = 90 / 0.90 = \\$100$.\n- **Contracts:** $N_f = (50{,}000 - 32{,}000) / 100 = \\mathbf{180}$ hợp đồng.\n- **Direction:** **Buy 180** hợp đồng tương lai (vì danh mục hiện đang thiếu hụt thời lượng so với nghĩa vụ nợ).',
            en: '- **Futures BPV:** $\\text{BPV}_f = 90 / 0.90 = \\$100$.\n- **Contracts:** $N_f = (50{,}000 - 32{,}000)/100 = \\mathbf{180}$.\n- **Direction:** **Buy 180** Treasury futures to lengthen portfolio duration.'
          },
          answer: 'Buy 180 contracts',
          why: { vi: 'Thiếu hụt BPV $18,000 chia $100/hợp đồng = mua 180 hợp đồng.', en: '$18,000 BPV deficit divided by $100/contract requires buying 180 contracts.' },
          hint: { vi: 'Nhớ chia BPV_CTD cho hệ số chuyển đổi CF trước.', en: 'Divide CTD BPV by CF first.' }
        },
        {
          id: 'l3-fipm-q2',
          type: 'constructed',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: '**State** the three conditions required to successfully immunize a *single* fixed-income liability.', en: '**State** the three conditions required to immunize a *single* fixed-income liability.' },
          rubric: [
            { point: { vi: 'Giá trị thị trường tài sản ≥ Hiện giá nghĩa vụ nợ ($\\text{MV}_A \\ge \\text{PV}_L$)', en: 'Asset MV ≥ Liability PV' }, marks: 1 },
            { point: { vi: 'Macaulay Duration tài sản = Kỳ hạn nghĩa vụ nợ', en: 'Portfolio Macaulay Duration = Liability Horizon' }, marks: 1 },
            { point: { vi: 'Tối thiểu hóa độ lồi / phân tán dòng tiền (minimize dispersion/convexity)', en: 'Minimize portfolio dispersion / convexity to curb structural risk' }, marks: 2 }
          ],
          modelAnswer: {
            vi: '1. **Giá trị:** $\\text{MV}_A \\ge \\text{PV}_L$.\n2. **Thời lượng:** $\\text{MacDur}_A = \\text{Horizon}_L$ (cân bằng rủi ro giá và tái đầu tư).\n3. **Cấu trúc:** **Minimize convexity / cash-flow dispersion** (giảm thiểu rủi ro dịch chuyển không song song).',
            en: '1. **Value:** $\\text{MV}_A \\ge \\text{PV}_L$.\n2. **Duration:** $\\text{MacDur}_A = \\text{Horizon}_L$.\n3. **Dispersion:** **Minimize convexity/cash-flow dispersion** to reduce twist risk.'
          },
          answer: 'MV≥PV, MacDur=H, Min convexity',
          why: { vi: 'Ba điều kiện chuẩn mực của miễn dịch hóa cổ điển (Redington immunization).', en: 'Standard three pillars of classic single-liability immunization.' },
          hint: { vi: 'Giá trị, Thời lượng, và Độ lồi.', en: 'Value, Duration, and Convexity.' }
        },
        {
          id: 'l3-fipm-q3',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính tổng lợi suất kỳ vọng (%) nếu Yield = 4.5%, Rolldown = 0.8%, ModDur = 5.2, Convexity = 35 và $\\Delta y = -25$ bps.', en: 'Compute expected total return (%) given Yield = 4.5%, Roll = 0.8%, ModDur = 5.2, Conv = 35, and $\\Delta y = -25$ bps.' },
          answer: 6.61,
          tolerance: 0.05,
          why: { vi: '$4.50 + 0.80 + 1.300 + 0.011 = 6.61\\%$.', en: '$4.50 + 0.80 + 1.311 = 6.61\\%$.' },
          hint: { vi: 'Đổi $-25$ bps $= -0.0025$.', en: 'Convert $-25$ bps to $-0.0025$.' }
        },
        {
          id: 'l3-fipm-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Nếu nhà quản lý kỳ vọng độ cong (curvature) của đường cong lợi suất **tăng lên** (lợi suất 5 năm tăng tương đối so với 2 năm và 10 năm), chiến lược nào sinh lời tốt nhất?', en: 'If a manager expects yield curve **curvature to increase** (5-year yields rising relative to 2- and 10-year yields), which trade profits?' },
          options: [
            { id: 'a', text: { vi: 'Long Barbell (mua 2y và 10y), Short Bullet (bán 5y).', en: 'Long Barbell (buy 2y & 10y), Short Bullet (sell 5y).' }, wrong: null },
            { id: 'b', text: { vi: 'Long Bullet (mua 5y), Short Barbell (bán 2y và 10y).', en: 'Long Bullet (buy 5y), Short Barbell (sell 2y & 10y).' }, wrong: { vi: 'Chiến lược này lời khi độ cong giảm (bụng đi xuống).', en: 'This wins when curvature decreases.' } },
            { id: 'c', text: { vi: 'Bán toàn bộ trái phiếu dài hạn, giữ tiền mặt.', en: 'Sell all long bonds and hold cash.' }, wrong: { vi: 'Không phải giao dịch curvature trung tính thời lượng.', en: 'Not a duration-neutral butterfly trade.' } },
            { id: 'd', text: { vi: 'Mua trái phiếu callable thay cho trái phiếu chính phủ.', en: 'Replace Treasuries with callable bonds.' }, wrong: { vi: 'Callable có negative convexity, bất lợi khi độ biến động/cong tăng.', en: 'Negative convexity hurts when curvature rises.' } }
          ],
          answer: 'a',
          why: { vi: 'Khi bụng 5 năm tăng lợi suất (giá giảm), vị thế bán khống 5 năm tạo lợi nhuận — đúng bản chất của long butterfly / barbell.', en: 'Shorting the belly (5y) gains as 5y yields jump relative to the wings (2y & 10y).' },
          hint: { vi: 'Kỳ vọng lợi suất 5 năm tăng ⇒ bán khống kỳ hạn nào?', en: 'Expect 5y yields to rise ⇒ short which maturity?' }
        }
      ],
      flashcards: [
        { id: 'l3-fipm-f1', front: { vi: '3 điều kiện Immunization đơn lẻ?', en: '3 conditions for single-liability immunization?' }, back: { vi: '1. MV ≥ PV; 2. MacDur = Horizon; 3. Minimize convexity/dispersion.', en: '1. MV ≥ PV; 2. MacDur = Horizon; 3. Minimize convexity.' }, tag: 'FIPM' },
        { id: 'l3-fipm-f2', front: { vi: 'Công thức xấp xỉ BPV của hợp đồng tương lai trái phiếu?', en: 'Bond futures BPV approximation?' }, back: { vi: '$\\text{BPV}_f \\approx \\text{BPV}_{\\text{CTD}} / \\text{CF}_{\\text{CTD}}$.', en: '$\\text{BPV}_f \\approx \\text{BPV}_{\\text{CTD}} / \\text{CF}_{\\text{CTD}}$.' }, tag: 'FIPM' },
        { id: 'l3-fipm-f3', front: { vi: 'Kỳ vọng độ cong đường cong tăng → Long gì, Short gì?', en: 'Rising curvature trade?' }, back: { vi: 'Long wings (Barbell 2y & 10y), Short belly (Bullet 5y).', en: 'Long Barbell (wings), Short Bullet (belly).' }, tag: 'FIPM' },
        { id: 'l3-fipm-f4', front: { vi: 'Điều kiện để Rolldown return phát huy tối đa?', en: 'When does Rolldown return work best?' }, back: { vi: 'Đường cong lợi suất **dốc lên và không thay đổi**.', en: 'A **stable, upward-sloping** yield curve.' }, tag: 'FIPM' }
      ]
    },

    // =========================================================================
    // 4. L3 PRIVATE WEALTH MANAGEMENT & IPS
    // =========================================================================
    {
      id: 'l3-pwm',
      level: 'L3',
      code: 'PWM',
      order: 4,
      weight: '10–15%',
      studyMinutes: 105,
      prerequisites: ['l2-pm'],
      labId: 'ips',
      title: {
        vi: 'Quản lý Tài sản Cá nhân & IPS (RRTTLLU, Thuế & Cổ phiếu Tập trung)',
        en: 'Private Wealth Management & IPS (RRTTLLU, Taxes & Concentrated Stock)'
      },
      summary: {
        vi: 'Xây dựng Tuyên bố Chính sách Đầu tư (IPS) chuẩn mực RRTTLLU (Ability vs Willingness), so sánh tích lũy sau thuế (accrual vs deferred capital gains), thừa kế và xử lý vị thế cổ phiếu tập trung.',
        en: 'Crafting private client IPS statements (RRTTLLU: Ability vs Willingness), after-tax compounding (accrual vs deferred capital gains), estate basics, and concentrated stock diversification.'
      },
      los: [
        { vi: 'Đánh giá tách biệt **Ability** và **Willingness** chịu rủi ro trong IPS cá nhân.', en: 'Evaluate **Ability** vs **Willingness** to take risk separately in a private IPS.' },
        { vi: 'Tính tỷ suất sinh lợi yêu cầu thực/danh nghĩa (geometric vs additive) sau thuế và lạm phát.', en: 'Calculate after-tax nominal/real required return.' },
        { vi: 'So sánh giá trị tương lai sau thuế của tài khoản accrual tax và deferred capital gains.', en: 'Compare after-tax future values under accrual taxation vs deferred capital gains.' }
      ],
      sections: [
        {
          id: 'l3-pwm-sec1',
          title: { vi: 'Khung IPS RRTTLLU & Tối ưu hóa Thuế', en: 'RRTTLLU Framework & Tax Efficiency' },
          intuition: {
            vi: 'Sai lầm phổ biến nhất là gộp chung "muốn chấp nhận rủi ro" (Willingness) và "có đủ tiền chịu lỗ mà không phá sản" (Ability). Quy tắc vàng CFA: khi hai yếu tố xung đột, **hãy chọn mức THẤP HƠN** (đặc biệt khi Ability thấp thì không được mạo hiểm!).',
            en: 'Never confuse **Willingness** (psychology) with **Ability** (balance sheet & horizon). The golden CFA rule: when they conflict, **the lower factor governs**—especially when Ability is low.'
          },
          eli5: {
            vi: 'Thuế hàng năm (accrual) giống như mỗi năm bị xén bớt một miếng tuyết khỏi quả cầu tuyết đang lăn — càng lăn lâu càng mất lãi kép. Thuế hoãn (deferred capital gains) để quả cầu lăn thật to rồi mới thu thuế một lần lúc cuối, nên luôn giàu hơn!',
            en: 'Annual accrual tax shaves snow off a rolling snowball every year, interrupting compounding. Deferred capital gains lets the snowball compound untouched and taxes only once at exit—almost always leaving you wealthier.'
          },
          standard: {
            vi: 'Khung **IPS RRTTLLU**: **R**eturn (mục tiêu sau thuế/lạm phát), **R**isk (Ability vs Willingness), **T**ime Horizon (đơn hay đa giai đoạn), **T**axes, **L**iquidity (chi tiêu thường xuyên + sự kiện lớn), **L**egal/Regulatory, **U**nique Circumstances. **Công thức tích lũy sau thuế**: Accrual: $\\text{FV} = \\text{PV}[1 + r(1 - t)]^n$. Deferred Capital Gains (với tỷ lệ giá vốn $B = \\text{Basis}/\\text{PV}$): $\\text{FV} = \\text{PV}[(1 + r)^n(1 - t_{cg}) + t_{cg} B]$. Với **vị thế cổ phiếu tập trung** có lãi chưa thực hiện lớn: dùng **equity monetization** (collar + loan / prepaid variable forward) hoặc **exchange fund** để đa dạng hóa mà hoãn thuế.',
            en: '**IPS RRTTLLU**: Return, Risk (Ability vs Willingness), Time Horizon, Taxes, Liquidity, Legal, Unique. **After-tax FV**: Accrual $= \\text{PV}[1+r(1-t)]^n$; Deferred Cap Gains $= \\text{PV}[(1+r)^n(1-t_{cg}) + t_{cg}B]$. For **concentrated low-basis stock**, strategies like **collars, prepaid variable forwards, or exchange funds** defer capital gains taxes while hedging downside.'
          },
          expert: {
            vi: 'Đối với **Estate Planning**, việc tặng quà miễn thuế (**tax-free gift**) thường hiệu quả hơn di sản khi thuế suất người nhận thấp hơn, hoặc **relative value of gift vs bequest** > 1.0.',
            en: 'In **estate planning**, lifetime gifting beats bequests whenever the recipient’s tax bracket is lower and the gift compounds outside the donor’s taxable estate ($RV_{\\text{gift}}/RV_{\\text{bequest}} > 1$).'
          },
          keyPoints: [
            { vi: 'Khi Ability và Willingness mâu thuẫn → mức chịu rủi ro tổng thể đi theo **mức thấp hơn**.', en: 'When Ability and Willingness conflict → overall tolerance follows the **lower** one.' },
            { vi: 'Thuế hoãn (deferred cap gains) đánh bại thuế hàng năm (accrual) nhờ giữ trọn lãi kép.', en: 'Deferred capital gains beats accrual taxation by preserving compounding.' },
            { vi: 'Chi phí y tế, học phí, mua nhà là nhu cầu **Liquidity** bắt buộc.', en: 'Major near-term cash outlays drive the IPS **Liquidity** constraint.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Giá trị Tương lai Sau thuế (Accrual vs Deferred)', en: 'After-Tax FV: Accrual vs Deferred Capital Gains' },
          tex: '\\text{FV}_{\\text{acc}} = [1 + r(1-t)]^n, \\quad \\text{FV}_{\\text{cg}} = (1+r)^n(1-t_{cg}) + t_{cg} B',
          say: { vi: 'Accrual nhân lãi suất sau thuế mũ n; Deferred tính tăng trưởng trước thuế trừ thuế bán cuối kỳ cộng lá chắn giá vốn', en: 'Accrual compounds at after-tax r; Deferred compounds pre-tax, taxes exit value, and adds cost-basis shield' },
          variables: [
            { sym: 'B', desc: { vi: 'Tỷ lệ giá vốn ban đầu trên giá trị thị trường (Basis / PV)', en: 'Cost basis as fraction of initial market value' } }
          ]
        },
        {
          name: { vi: 'Lợi suất Danh nghĩa Yêu cầu (Geometric)', en: 'Geometric Required Nominal Return' },
          tex: 'R_{\\text{req}} = (1 + r_{\\text{spend}})(1 + \\pi) - 1',
          say: { vi: 'Lợi suất yêu cầu bằng một cộng tỷ lệ chi tiêu thực nhân một cộng lạm phát rồi trừ một', en: 'Required return equals (1 + real spending rate) times (1 + inflation) minus 1' },
          variables: [
            { sym: 'r_{spend}', desc: { vi: 'Nhu cầu chi tiêu ròng hàng năm / Tổng danh mục', en: 'Net annual spending need / Investable assets' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Lợi suất Yêu cầu Danh nghĩa sau Lạm phát', en: 'Geometric Required Return' },
          problem: {
            vi: 'Danh mục $3,000k, chi tiêu ròng sau thuế cần $120k/năm, lạm phát kỳ vọng 2.5%. Tính tỷ suất sinh lợi danh nghĩa sau thuế yêu cầu (geometric).',
            en: 'Portfolio = $3,000k, net after-tax spending need = $120k/yr, inflation = 2.5%. Compute geometric after-tax nominal required return.'
          },
          steps: [
            { text: { vi: 'Tỷ lệ chi tiêu $= 120 / 3{,}000 = 4.00\\%$.', en: 'Spending rate $= 120/3{,}000 = 4.00\\%$.' }, why: { vi: 'Chi tiêu ròng chia tài sản đầu tư.', en: 'Net cash need divided by investable base.' } },
            { text: { vi: '$R_{\\text{req}} = (1.04)(1.025) - 1 = 6.60\\%$.', en: '$R_{\\text{req}} = (1.04)(1.025) - 1 = 6.60\\%$.' }, why: { vi: 'Ghép lãi nhân chuẩn xác hơn cộng tuyến tính 6.50%.', en: 'Geometric compounding captures the cross-term.' } }
          ],
          answer: { vi: '$6.60\\%$', en: '$6.60\\%$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Accrual Tax vs Deferred Capital Gains (10 năm)', en: 'Accrual vs Deferred Cap Gains' },
          problem: {
            vi: 'Đầu tư $1M trong 10 năm, lợi suất trước thuế $r = 8\\%$, thuế $t = 20\\%$. So sánh giá trị cuối kỳ (triệu USD) giữa (a) Accrual tax và (b) Deferred cap gains ($B = 1.0$).',
            en: 'Invest $1M for 10 years at $r = 8\\%$ pre-tax and $t = 20\\%$. Compare ending wealth ($M) under (a) accrual tax vs (b) deferred capital gains ($B = 1.0$).'
          },
          steps: [
            { text: { vi: 'Accrual: $[1 + 0.08(0.80)]^{10} = (1.064)^{10} = \\$1.8596M$.', en: 'Accrual: $1.064^{10} = \\$1.8596M$.' }, why: { vi: 'Thuế 20% ăn mòn lãi kép hàng năm.', en: 'Annual tax drag reduces compounding rate to 6.4%.' } },
            { text: { vi: 'Deferred: $(1.08)^{10}(0.80) + 0.20 = 2.1589(0.80) + 0.20 = \\$1.9271M$.', en: 'Deferred: $2.1589(0.80) + 0.20 = \\$1.9271M$.' }, why: { vi: 'Hoãn thuế tạo thêm $67,500 giá trị ròng.', en: 'Deferral adds $67.5k of ending after-tax wealth.' } }
          ],
          answer: { vi: 'Accrual: $1.86M; Deferred: **$1.93M** (cao hơn).', en: 'Accrual: $1.86M; Deferred: **$1.93M** (higher).' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Đánh giá Giá vốn Thấp ($B = 0.5$)', en: 'Low Cost Basis Impact ($B = 0.5$)' },
          problem: {
            vi: 'Tiếp tục ví dụ trên nhưng nếu cổ phiếu có lãi chưa thực hiện sẵn nên giá vốn chỉ bằng 50% thị giá ($B = 0.50$), tính giá trị cuối kỳ sau thuế.',
            en: 'Continuing above, if cost basis is only 50% of current market value ($B = 0.50$), compute ending after-tax value.'
          },
          steps: [
            { text: { vi: '$\\text{FV}_{\\text{cg}} = (1.08)^{10}(0.80) + 0.20(0.50) = 1.7271 + 0.10 = \\$1.8271M$.', en: '$\\text{FV}_{\\text{cg}} = 1.7271 + 0.10 = \\$1.8271M$.' }, why: { vi: 'Giá vốn thấp làm giảm lá chắn thuế khi tất toán.', en: 'Lower cost basis halves the tax shield from $0.20 to $0.10.' } }
          ],
          answer: { vi: '$\\$1.83M$', en: '$\\$1.83M$' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy gộp chung Ability & Willingness', en: 'Trap: Confusing Willingness with Ability' },
          body: { vi: 'Khách hàng nói "tôi thích rủi ro, muốn all-in cổ phiếu" (High Willingness) nhưng sắp nghỉ hưu, thu nhập bằng 0 và cần rút tiền đóng học phí (Low Ability) → **Overall Risk Tolerance: Below Average / Low**!', en: 'High Willingness + Low Ability always resolves to **Low/Below-Average** overall risk tolerance.' }
        },
        {
          type: 'pattern',
          title: { vi: 'Chiến lược Thuế cho Cổ phiếu Tập trung', en: 'Pattern: Low-Basis Concentrated Stock' },
          body: { vi: 'Để giảm rủi ro **mà KHÔNG bị đánh thuế bán ngay**: dùng **Equity Collar** (mua put, bán call), **Prepaid Variable Forward**, hoặc góp vào **Exchange Fund**.', en: 'To reduce downside **without triggering immediate tax**: use an **equity collar**, **prepaid variable forward**, or **exchange fund**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Bác sĩ Hoàng & Gia đình (IPS Review)', en: 'Vignette: Dr. Hoang Private Wealth IPS' },
        context: {
          vi: 'Bác sĩ Hoàng (58 tuổi) sắp nghỉ hưu sau 2 năm. Ông sở hữu danh mục $3.0M (gồm $1.5M cổ phiếu công ty cũ giá vốn thấp) và cần chi tiêu sau thuế $180k/năm (trong đó lương hưu bảo hiểm trả $60k/năm, lạm phát 2.5%). Ông khẳng định "tôi rất ưa mạo hiểm vì từng kiếm đậm năm 2021".',
          en: 'Dr. Hoang (age 58) retires in 2 years with $3.0M investable assets (half in low-basis employer stock). After-tax living expenses are $180k/yr (pension covers $60k/yr; inflation 2.5%). He says "I love risk because I made huge gains in 2021."'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Hồ sơ Tài chính Bác sĩ Hoàng', en: 'Exhibit 1: Dr. Hoang Profile' },
            headers: [{ vi: 'Khoản mục', en: 'Item' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Investable Assets', '$3.0M ($1.5M low-basis stock)'],
              ['Expenses / Pension', '$180k / $60k (net $120k/yr)'],
              ['Inflation / Years to Retire', '2.5% / 2 years']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l3-pwm-q1',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'conceptual',
          prompt: { vi: '**Evaluate** Dr. Hoang’s *Ability* and *Willingness* to take risk, and **determine** his overall risk tolerance.', en: '**Evaluate** Dr. Hoang’s *Ability* and *Willingness* to take risk, and **determine** his overall risk tolerance.' },
          rubric: [
            { point: { vi: 'Willingness: Cao (Above Average) do phát ngôn ưa mạo hiểm', en: 'Willingness: Above Average (risk-seeking statement)' }, marks: 1 },
            { point: { vi: 'Ability: Thấp/Dưới trung bình (Below Average) do sắp nghỉ hưu (2 năm), phụ thuộc danh mục cho $120k/năm và tập trung cổ phiếu', en: 'Ability: Below Average (imminent retirement, 4% spending reliance, concentrated stock)' }, marks: 2 },
            { point: { vi: 'Kết luận chung: Dưới trung bình (Below Average) — ưu tiên yếu tố thấp hơn', en: 'Overall: Below Average (lower factor governs)' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Willingness:** **Above Average** (tự nhận ưa mạo hiểm, tự tin sau thành công 2021).\n- **Ability:** **Below Average** (chỉ còn 2 năm nghỉ hưu, phụ thuộc rút 4%/năm cho sinh hoạt và có 50% tài sản tập trung một cổ phiếu).\n- **Overall Risk Tolerance:** **Below Average** (khi mâu thuẫn, Ability thấp hơn sẽ quyết định).',
            en: '- **Willingness:** **Above Average** (stated comfort with risk following 2021 gains).\n- **Ability:** **Below Average** (2 years to retirement, 4% annual spending reliance, 50% single-stock concentration).\n- **Overall:** **Below Average** (Ability governs when conflicting with high Willingness).'
          },
          answer: 'Willingness High, Ability Low -> Overall Below Avg',
          why: { vi: 'Khả năng chịu lỗ thực tế luôn là trần giới hạn an toàn cho danh mục.', en: 'Objective ability always caps portfolio risk.' },
          hint: { vi: 'Tách 3 gạch đầu dòng: Willingness, Ability, Overall.', en: 'Write 3 bullets: Willingness, Ability, Overall.' }
        },
        {
          id: 'l3-pwm-q2',
          type: 'constructed',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: { vi: '**Calculate** Dr. Hoang’s geometric after-tax nominal required return.', en: '**Calculate** Dr. Hoang’s geometric after-tax nominal required return.' },
          rubric: [
            { point: { vi: 'Xác định chi tiêu ròng = $180k − $60k = $120k (4.00%)', en: 'Net spending need = $120k (4.00%)' }, marks: 1 },
            { point: { vi: 'Tính đúng $(1.04)(1.025) - 1 = 6.60\\%$', en: 'Geometric calculation = 6.60%' }, marks: 2 }
          ],
          modelAnswer: {
            vi: '- **Net Spending:** $\\$180k - \\$60k = \\$120k \\Rightarrow 120k / 3{,}000k = 4.00\\%$.\n- **Required Return:** $(1 + 0.04)(1 + 0.025) - 1 = \\mathbf{6.60\\%}$ sau thuế danh nghĩa.',
            en: '- **Net Spending Rate:** $(180 - 60) / 3{,}000 = 4.00\\%$.\n- **Required Return:** $(1.04)(1.025) - 1 = \\mathbf{6.60\\%}$.'
          },
          answer: '6.60%',
          why: { vi: 'Ghép lãi tỷ lệ chi tiêu thực với lạm phát kỳ vọng.', en: 'Compound real spending need with inflation.' },
          hint: { vi: 'Nhớ trừ phần lương hưu $60k trước.', en: 'Subtract the $60k pension offset first.' }
        },
        {
          id: 'l3-pwm-q3',
          type: 'numeric',
          difficulty: 'standard',
          errorCategory: 'calculation',
          prompt: { vi: 'Tính giá trị cuối kỳ ($M, 2 chữ số thập phân) của $1M sau 10 năm ở $r = 8\\%, t = 20\\%$ theo **accrual taxation**.', en: 'Compute ending value ($M, 2 decimals) of $1M after 10 yrs at $r=8\\%, t=20\\%$ under **accrual taxation**.' },
          answer: 1.86,
          tolerance: 0.02,
          why: { vi: '$(1 + 0.08 \\times 0.80)^{10} = 1.064^{10} = \\$1.8596M \\approx 1.86M$.', en: '$1.064^{10} = \\$1.86M$.' },
          hint: { vi: 'Lãi suất sau thuế hàng năm $= 8\\% \\times 0.80 = 6.4\\%$.', en: 'Annual after-tax return $= 6.4\\%$.' }
        },
        {
          id: 'l3-pwm-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Công cụ nào giúp Bác sĩ Hoàng bảo vệ rủi ro giảm giá cho $1.5M cổ phiếu giá vốn thấp **mà KHÔNG phát sinh thuế bán ngay lập tức**?', en: 'Which strategy protects downside on Dr. Hoang’s $1.5M low-basis stock **without triggering immediate capital gains tax**?' },
          options: [
            { id: 'a', text: { vi: 'Bán toàn bộ trên thị trường ngay lập tức.', en: 'Outright market sale of all shares.' }, wrong: { vi: 'Kích hoạt nghĩa vụ thuế vốn khổng lồ ngay lập tức.', en: 'Triggers immediate capital gains taxes.' } },
            { id: 'b', text: { vi: 'Chiến lược Equity Collar (mua put bảo vệ, bán call tài trợ) hoặc Prepaid Variable Forward.', en: 'Equity Collar (long put, short call) or Prepaid Variable Forward.' }, wrong: null },
            { id: 'c', text: { vi: 'Chuyển hết sang tiền gửi ngắn hạn.', en: 'Liquidating into short-term CDs.' }, wrong: { vi: 'Cũng phải bán cổ phiếu và chịu thuế.', en: 'Also requires selling and paying tax.' } },
            { id: 'd', text: { vi: 'Vay margin mua thêm cùng cổ phiếu đó.', en: 'Margin loan to double down on the stock.' }, wrong: { vi: 'Làm tăng gấp đôi rủi ro tập trung.', en: 'Worsens concentration risk.' } }
          ],
          answer: 'b',
          why: { vi: 'Collar hoặc Prepaid Variable Forward khóa vùng an toàn mà không ghi nhận chuyển nhượng thuế ngay (chú ý tránh constructive sale).', en: 'Collars and PVFs hedge downside while deferring capital gains realization.' },
          hint: { vi: 'Công cụ nào dùng quyền chọn hoặc hoán đổi để giữ nguyên quyền sở hữu cổ phiếu?', en: 'Look for option-based or exchange-fund monetization.' }
        }
      ],
      flashcards: [
        { id: 'l3-pwm-f1', front: { vi: 'Khi Ability và Willingness mâu thuẫn, yếu tố nào thắng?', en: 'When Ability and Willingness conflict?' }, back: { vi: 'Yếu tố **thấp hơn** (thường là Ability) quyết định.', en: 'The **lower** factor governs overall risk tolerance.' }, tag: 'PWM' },
        { id: 'l3-pwm-f2', front: { vi: 'RRTTLLU viết tắt của 7 mục nào?', en: 'What does RRTTLLU stand for?' }, back: { vi: 'Return, Risk, Time Horizon, Taxes, Liquidity, Legal, Unique.', en: 'Return, Risk, Time Horizon, Taxes, Liquidity, Legal, Unique.' }, tag: 'PWM' },
        { id: 'l3-pwm-f3', front: { vi: 'Accrual tax vs Deferred Cap Gains: cái nào giữ lãi kép tốt hơn?', en: 'Accrual vs Deferred Cap Gains?' }, back: { vi: 'Deferred Cap Gains (hoãn thuế đến lúc bán giúp giữ nguyên lãi kép).', en: 'Deferred Cap Gains preserves pre-tax compounding.' }, tag: 'PWM' },
        { id: 'l3-pwm-f4', front: { vi: 'Giải pháp xử lý cổ phiếu tập trung giá vốn thấp?', en: 'Ways to diversify/hedge low-basis concentrated stock?' }, back: { vi: 'Equity Collar, Prepaid Variable Forward, Exchange Fund.', en: 'Equity Collar, Prepaid Variable Forward, Exchange Fund.' }, tag: 'PWM' }
      ]
    },

    // =========================================================================
    // 5. L3 INSTITUTIONAL INVESTORS
    // =========================================================================
    {
      id: 'l3-inst',
      level: 'L3',
      code: 'INST',
      order: 5,
      weight: '10–15%',
      studyMinutes: 95,
      prerequisites: ['l2-pm'],
      labId: 'ips',
      title: {
        vi: 'Nhà Đầu tư Tổ chức (DB Pension, Endowment, SWF & Insurers)',
        en: 'Institutional Investors (DB Pensions, Endowments, SWFs & ALM)'
      },
      summary: {
        vi: 'So sánh IPS của Quỹ hưu trí DB, Quỹ Hiến tặng/Đại học (Endowment & Foundation), Quỹ Đầu tư Quốc gia (SWF), Ngân hàng và Công ty Bảo hiểm.',
        en: 'Comparing IPS profiles for DB Pension plans, Endowments & Foundations, Sovereign Wealth Funds (SWFs), Banks, and Insurers.'
      },
      los: [
        { vi: 'Đánh giá mức độ chịu rủi ro của quỹ hưu trí DB dựa trên trạng thái tài trợ (funded status), độ tuổi nhân sự và sức khỏe tài chính công ty bảo trợ.', en: 'Assess DB pension risk tolerance from funded status, workforce age, and sponsor strength.' },
        { vi: 'Tính tỷ suất lợi suất yêu cầu hình học (geometric) của Endowment / Foundation.', en: 'Calculate geometric required return for endowments and foundations.' },
        { vi: 'Phân loại mục tiêu và chân trời thời gian của các loại Sovereign Wealth Funds (SWF).', en: 'Differentiate objectives and horizons across SWF types (stabilization, savings, reserve, development).' }
      ],
      sections: [
        {
          id: 'l3-inst-sec1',
          title: { vi: 'DB Pensions, Endowments, SWFs & Bảo hiểm', en: 'Institutional Mandate Profiles' },
          intuition: {
            vi: 'Mỗi nhà đầu tư tổ chức có một "bộ gen" khác nhau: **DB Pension** bị cột vào bảng cân đối công ty tài trợ và tuổi nghỉ hưu; **Endowment** sống mãi mãi nên chấp nhận kém thanh khoản để săn lợi suất PE/VC; **Ngân hàng / Bảo hiểm P&C** lại phải đặt an toàn vốn và thanh khoản lên hàng đầu.',
            en: 'Each institution carries distinct DNA: **DB Pensions** tie risk capacity to funded status and sponsor health; **Endowments** enjoy perpetual horizons to harvest illiquidity premiums; **Banks and P&C insurers** face tight regulatory capital and liquidity constraints.'
          },
          eli5: {
            vi: 'Quỹ Đại học (Endowment) như con gà đẻ trứng vàng muốn đẻ đều mãi mãi → phải kiếm đủ tiền trả học bổng (5%) + bù lạm phát học phí (3.5%) + trả phí quản lý (0.6%) ≈ 9.3%/năm! Còn Quỹ Bình ổn Quốc gia (Stabilization SWF) giống tiền dự phòng mùa bão → chỉ gửi ngắn hạn siêu an toàn.',
            en: 'An endowment must cover spending (~5%) plus education inflation (~3.5%) plus fees (~0.6%) forever (~9.3%/yr), while a Stabilization SWF acts like a rainy-day emergency fund—ultra-liquid and low-risk.'
          },
          standard: {
            vi: '**DB Pension** chịu rủi ro **CAO** hơn khi: (1) funded ratio > 100% (có thặng dư), (2) công ty bảo trợ kinh doanh khỏe & ít tương quan với thị trường cổ phiếu, (3) lực lượng lao động trẻ (kỳ hạn dài). **Foundation (US)** chịu quy tắc chi tối thiểu **5%/năm** (spending rule) nên nhu cầu thanh khoản ngắn hạn thường nhỉnh hơn endowment thuần túy. **Endowment Required Return (geometric)**: $R = (1 + \\text{Spend})(1 + \\text{HEPI})(1 + \\text{Fee}) - 1$. **5 loại SWF**: Budget Stabilization (thanh khoản cao), Savings (vĩnh viễn, rủi ro cao), Reserve Investment (dự trữ dài hạn), Development, Pension Reserve.',
            en: '**DB Pension** risk ability rises with: (1) surplus funded status, (2) financially healthy sponsor uncorrelated with equity risk, and (3) younger active workforce. **Endowment required return (geometric)**: $(1+s)(1+\\text{HEPI})(1+f)-1$. **SWF categories**: Budget Stabilization (high liquidity, low risk), Savings (perpetual, high risk/illiquid), Reserve Investment, Development, and Pension Reserve.'
          },
          expert: {
            vi: 'Lưu ý quy tắc **Norway vs Endowment model**: mô hình **Endowment (Yale)** phân bổ cực cao vào Private Equity, Hedge Funds, Real Assets nhằm khai thác **illiquidity premium**; mô hình **Norway** chú trọng cổ phiếu/trái phiếu niêm yết chi phí thấp và minh bạch ESG.',
            en: 'Contrast the **Endowment (Yale) Model** (heavy illiquid alternatives chasing alpha/illiquidity premia) with the **Norway Model** (low-cost liquid passive public markets plus ESG governance).'
          },
          keyPoints: [
            { vi: 'DB Funded Ratio $= \\text{Plan Assets} / \\text{PBO}$.', en: 'DB Funded Ratio $= \\text{Plan Assets} / \\text{PBO}$.' },
            { vi: 'Endowment geometric return: $(1+s)(1+\\pi)(1+f) - 1$.', en: 'Endowment geometric return: $(1+s)(1+\\pi)(1+f) - 1$.' },
            { vi: 'Budget Stabilization SWF → kỳ hạn ngắn, thanh khoản cao, rủi ro thấp.', en: 'Stabilization SWF → short horizon, high liquidity, low risk.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Tỷ suất Sinh lợi Yêu cầu Endowment (Geometric)', en: 'Endowment Geometric Required Return' },
          tex: 'R_{\\text{req}} = (1 + s)(1 + \\pi_{\\text{HEPI}})(1 + f) - 1',
          say: { vi: 'Lợi suất yêu cầu bằng tích một cộng tỷ lệ chi tiêu, một cộng lạm phát giáo dục và một cộng phí quản lý trừ một', en: 'Required return equals (1 + spending)(1 + inflation)(1 + fee) minus 1' },
          variables: [
            { sym: 's, \\pi, f', desc: { vi: 'Tỷ lệ chi tiêu, lạm phát ngành và phí quản lý', en: 'Spending rate, sector inflation, management fee' } }
          ]
        },
        {
          name: { vi: 'Tỷ lệ Tài trợ Quỹ Hưu trí DB (Funded Ratio)', en: 'DB Pension Funded Ratio' },
          tex: '\\text{Funded Ratio} = \\frac{\\text{Fair Value of Plan Assets}}{\\text{PBO}}',
          say: { vi: 'Tỷ lệ tài trợ bằng giá trị hợp lý tài sản quỹ chia cho nghĩa vụ phúc lợi dự phóng', en: 'Funded ratio equals fair value of plan assets divided by PBO' },
          variables: [
            { sym: 'PBO', desc: { vi: 'Nghĩa vụ phúc lợi dự phóng', en: 'Projected Benefit Obligation' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Tỷ lệ Tài trợ DB Pension', en: 'DB Funded Ratio' },
          problem: { vi: 'Quỹ DB có tài sản $850M và PBO $1,000M. Tính Funded Ratio.', en: 'A DB plan has Plan Assets = $850M and PBO = $1,000M. Compute Funded Ratio.' },
          steps: [{ text: { vi: '$850 / 1{,}000 = 85.0\\%$ (underfunded $150M).', en: '$850/1{,}000 = 85.0\\%$ ($150M deficit).' }, why: { vi: 'Tài sản nhỏ hơn nghĩa vụ.', en: 'Assets fall short of PBO.' } }],
          answer: { vi: '$85.0\\%$ (thiếu hụt $150M).', en: '$85.0\\%$ (underfunded).' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tính Lợi suất Yêu cầu Endowment (Geometric)', en: 'Endowment Required Return' },
          problem: { vi: 'Endowment chi tiêu 5.0%/năm, lạm phát HEPI 3.5%/năm, phí quản lý 0.6%/năm. Tính lợi suất danh nghĩa yêu cầu geometric.', en: 'An endowment spends 5.0%, faces 3.5% HEPI inflation, and pays 0.6% fees. Compute geometric nominal required return.' },
          steps: [{ text: { vi: '$(1.050)(1.035)(1.006) - 1 = 1.09327 - 1 = 9.33\\%$.', en: '$(1.050)(1.035)(1.006) - 1 = 9.33\\%$.' }, why: { vi: 'Lớn hơn phép cộng xấp xỉ 9.10%.', en: 'Exceeds additive sum (9.10%) due to compounding.' } }],
          answer: { vi: '$9.33\\%$', en: '$9.33\\%$' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'So sánh Rủi ro giữa Endowment và Bảo hiểm P&C', en: 'Risk Ability: Endowment vs P&C Insurer' },
          problem: { vi: 'So sánh ngắn gọn khả năng chịu rủi ro và nhu cầu thanh khoản giữa Quỹ Đại học vĩnh viễn và Công ty Bảo hiểm Phi nhân thọ (P&C).', en: 'Compare risk ability and liquidity needs of a perpetual university endowment vs a P&C insurer.' },
          steps: [
            { text: { vi: 'Endowment: chân trời vĩnh viễn, rút đều có thể dự đoán → **khả năng chịu rủi ro cao, thanh khoản thấp**.', en: 'Endowment: perpetual horizon, predictable payouts → **high risk ability, low liquidity**.' }, why: { vi: 'Cho phép nắm giữ PE/VC dài hạn.', en: 'Supports illiquid alternatives.' } },
            { text: { vi: 'P&C Insurer: rủi ro bồi thường bất ngờ (bão, thiên tai) → **khả năng chịu rủi ro thấp hơn, thanh khoản cao**.', en: 'P&C Insurer: unpredictable catastrophe claims → **lower risk ability, high liquidity**.' }, why: { vi: 'Phải giữ tỷ trọng lớn trái phiếu ngắn/trung hạn thanh khoản cao.', en: 'Needs liquid short-to-intermediate bonds.' } }
          ],
          answer: { vi: 'Endowment: High risk / Low liq; P&C: Lower risk / High liq.', en: 'Endowment: High risk / Low liq; P&C: Lower risk / High liq.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy cộng tuyến tính thay vì Geometric', en: 'Trap: Additive vs Geometric Endowment Return' },
          body: { vi: 'Nếu đề ghi rõ **geometric / multiplicative** required return, phải nhân $(1+s)(1+\\pi)(1+f) - 1$ thay vì cộng $s + \\pi + f$!', en: 'Read carefully: geometric required return uses $(1+s)(1+\\pi)(1+f)-1$, NOT simple addition!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Ba trụ cột đánh giá rủi ro DB Pension', en: 'Pattern: 3 DB Risk Capacity Drivers' },
          body: { vi: 'Luôn kiểm tra: (1) **Funded Status**, (2) **Sponsor Financial Strength & Correlation**, (3) **Active-to-Retired Ratio / Duration**.', en: 'Always check: (1) **Funded Status**, (2) **Sponsor Health/Correlation**, (3) **Workforce Age / Liability Duration**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Quỹ Hiến tặng Đại học Maplewood', en: 'Vignette: Maplewood University Endowment' },
        context: {
          vi: 'Quỹ hiến tặng Maplewood (vĩnh viễn) hỗ trợ ngân sách trường 5.0%/năm, đối mặt lạm phát chi phí đại học HEPI 3.5%/năm và phí quản lý 0.6%/năm. Bên cạnh đó, quỹ hưu trí DB của tập đoàn bảo trợ có tài sản $850M và nghĩa vụ PBO $1,000M (tỷ lệ nhân viên nghỉ hưu cao và công ty cùng chu kỳ với thị trường cổ phiếu).',
          en: 'Maplewood’s perpetual endowment funds 5.0%/yr of university operations, facing 3.5% HEPI inflation and 0.6% management fees. Separately, a corporate DB sponsor reports Plan Assets = $850M vs PBO = $1,000M, with a mature retiree base and cyclical earnings tied to equity markets.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Dữ liệu Endowment & DB Pension', en: 'Exhibit 1: Mandate Data' },
            headers: [{ vi: 'Tổ chức', en: 'Entity' }, { vi: 'Chỉ tiêu chính', en: 'Key Metrics' }],
            rows: [
              ['Maplewood Endowment', 'Spend 5.0% | HEPI 3.5% | Fee 0.6%'],
              ['Corporate DB Pension', 'PA $850M | PBO $1,000M | Mature workforce']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l3-inst-q1',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: { vi: '**Calculate** Maplewood Endowment’s geometric nominal required return to maintain real purchasing power.', en: '**Calculate** Maplewood Endowment’s geometric nominal required return to preserve real purchasing power.' },
          rubric: [
            { point: { vi: 'Thiết lập đúng tích $(1.050)(1.035)(1.006) - 1$', en: 'Correctly sets up $(1.050)(1.035)(1.006) - 1$' }, marks: 2 },
            { point: { vi: 'Kết quả chính xác $9.33\\%$', en: 'Correct result $9.33\\%$' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Calculate:** $(1 + 0.050)(1 + 0.035)(1 + 0.006) - 1 = 1.09327 - 1 = \\mathbf{9.33\\%}$.',
            en: '- **Calculate:** $(1.050)(1.035)(1.006) - 1 = \\mathbf{9.33\\%}$.'
          },
          answer: '9.33%',
          why: { vi: 'Đáp ứng đồng thời chi tiêu, lạm phát HEPI và phí.', en: 'Covers spending, HEPI inflation, and fees multiplicatively.' },
          hint: { vi: 'Nhân cả ba thừa số $(1 + r)$ rồi trừ 1.', en: 'Multiply all three $(1 + r)$ terms and subtract 1.' }
        },
        {
          id: 'l3-inst-q2',
          type: 'constructed',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: '**Determine** whether the Corporate DB Pension has *above-average* or *below-average* ability to take risk. **Justify** with three factors from the case.', en: '**Determine** whether the Corporate DB Pension has *above-average* or *below-average* ability to take risk. **Justify** with three case factors.' },
          rubric: [
            { point: { vi: 'Kết luận Dưới trung bình (Below Average)', en: 'Determines Below Average risk ability' }, marks: 1 },
            { point: { vi: 'Thiếu hụt tài trợ (Funded Ratio 85% < 100%)', en: 'Cites underfunded status (85%)' }, marks: 1 },
            { point: { vi: 'Lực lượng nhân sự già / nhiều người nghỉ hưu (kỳ hạn ngắn, cần thanh khoản)', en: 'Cites mature workforce / short duration' }, marks: 1 },
            { point: { vi: 'Doanh thu công ty bảo trợ có tương quan chu kỳ với cổ phiếu', en: 'Cites cyclical sponsor correlated with equities' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Determine:** **Below Average**.\n- **Justify:**\n  1. **Underfunded (85%):** PA ($850M) < PBO ($1,000M), thiếu đệm dự phòng.\n  2. **Mature workforce:** nhiều người nghỉ hưu khiến dòng tiền chi trả gần hơn và nhu cầu thanh khoản cao hơn.\n  3. **Cyclical sponsor:** nếu thị trường cổ phiếu sụt giảm, công ty cũng khó bổ sung đóng góp.',
            en: '- **Determine:** **Below Average**.\n- **Justify:**\n  1. **Underfunded status (85%):** leaves zero surplus cushion.\n  2. **Mature workforce:** shorter liability duration raises liquidity needs.\n  3. **Cyclical sponsor:** correlated earnings weaken sponsor contribution capacity during downturns.'
          },
          answer: 'Below Average',
          why: { vi: 'Cả 3 yếu tố cốt lõi đều chỉ về khả năng chịu rủi ro thấp.', en: 'All three standard DB risk drivers point downward.' },
          hint: { vi: 'Kiểm tra Funded Ratio, tuổi nhân sự, và độ nhạy chu kỳ công ty mẹ.', en: 'Check funded ratio, workforce age, and sponsor cyclicality.' }
        },
        {
          id: 'l3-inst-q3',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: { vi: 'Tính Funded Ratio (%) của quỹ DB.', en: 'Calculate the DB plan’s Funded Ratio (%).' },
          answer: 85,
          tolerance: 0.5,
          why: { vi: '$850 / 1{,}000 = 85\\%$.', en: '$850/1{,}000 = 85\\%$.' },
          hint: { vi: 'PA chia cho PBO.', en: 'Divide PA by PBO.' }
        },
        {
          id: 'l3-inst-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Loại Quỹ Đầu tư Quốc gia (SWF) nào có nhu cầu thanh khoản CAO nhất và khả năng chịu rủi ro THẤP nhất?', en: 'Which SWF type has the HIGHEST liquidity need and LOWEST risk tolerance?' },
          options: [
            { id: 'a', text: { vi: 'Budget Stabilization Fund', en: 'Budget Stabilization Fund' }, wrong: null },
            { id: 'b', text: { vi: 'Savings Fund', en: 'Savings Fund' }, wrong: { vi: 'Savings SWF có chân trời vĩnh viễn và chịu rủi ro rất cao.', en: 'Savings SWFs invest perpetually in higher-risk assets.' } },
            { id: 'c', text: { vi: 'Development Fund', en: 'Development Fund' }, wrong: { vi: 'Đầu tư dự án hạ tầng dài hạn kém thanh khoản.', en: 'Funds long-term illiquid infrastructure projects.' } },
            { id: 'd', text: { vi: 'Pension Reserve Fund', en: 'Pension Reserve Fund' }, wrong: { vi: 'Có chân trời dài hạn nhiều thập kỷ.', en: 'Multi-decade investment horizon.' } }
          ],
          answer: 'a',
          why: { vi: 'Quỹ bình ổn ngân sách phải sẵn sàng rút tiền nhanh khi giá hàng hóa hoặc thu ngân sách sụt giảm.', en: 'Stabilization SWFs must absorb sudden fiscal shocks requiring immediate liquidity.' },
          hint: { vi: 'Quỹ nào dùng để "chữa cháy" ngân sách ngắn hạn?', en: 'Which SWF covers sudden budget deficits?' }
        }
      ],
      flashcards: [
        { id: 'l3-inst-f1', front: { vi: 'Công thức Geometric Required Return cho Endowment?', en: 'Endowment geometric required return?' }, back: { vi: '$(1+s)(1+\\text{HEPI})(1+f) - 1$.', en: '$(1+s)(1+\\text{HEPI})(1+f) - 1$.' }, tag: 'INST' },
        { id: 'l3-inst-f2', front: { vi: 'Khác biệt Yale (Endowment) vs Norway Model?', en: 'Yale vs Norway SWF/Endowment model?' }, back: { vi: 'Yale: tỷ trọng cao PE/HF/Real Assets; Norway: thanh khoản cao, chỉ số thụ động phí thấp + ESG.', en: 'Yale: heavy illiquid alts; Norway: liquid passive index + ESG.' }, tag: 'INST' },
        { id: 'l3-inst-f3', front: { vi: 'SWF nào rủi ro thấp nhất, thanh khoản cao nhất?', en: 'Lowest-risk, highest-liquidity SWF?' }, back: { vi: 'Budget Stabilization Fund.', en: 'Budget Stabilization Fund.' }, tag: 'INST' },
        { id: 'l3-inst-f4', front: { vi: 'Công thức DB Funded Ratio?', en: 'DB Funded Ratio formula?' }, back: { vi: '$\\text{Plan Assets} / \\text{PBO}$.', en: '$\\text{Plan Assets} / \\text{PBO}$.' }, tag: 'INST' }
      ]
    },

    // =========================================================================
    // 6. L3 DERIVATIVES, CURRENCY & RISK MANAGEMENT
    // =========================================================================
    {
      id: 'l3-risk',
      level: 'L3',
      code: 'RISK',
      order: 6,
      weight: '10–15%',
      studyMinutes: 105,
      prerequisites: ['l2-deriv'],
      labId: 'options',
      title: {
        vi: 'Phái sinh, Ngoại hối & Quản trị Rủi ro (MVHR, FX Hedge & Collars)',
        en: 'Derivatives, Currency & Risk Management (MVHR, FX Hedge & Collars)'
      },
      summary: {
        vi: 'Hệ số phòng vệ phương sai tối thiểu (MVHR), phòng vệ tỷ giá tối ưu $h^*$ (over-hedge vs under-hedge), điều chỉnh Beta cổ phiếu bằng hợp đồng tương lai và Option Collars.',
        en: 'Minimum-Variance Hedge Ratio (MVHR), optimal FX hedge ratio $h^*$, equity beta adjustment with futures, and option collars/spreads.'
      },
      los: [
        { vi: 'Tính hệ số phòng vệ phương sai tối thiểu $\\text{MVHR} = \\rho (\\sigma_S / \\sigma_F)$ và phòng vệ FX tối ưu $h^* = 1 + \\rho (\\sigma_{\\text{FC}} / \\sigma_{\\text{FX}})$.', en: 'Calculate MVHR and optimal FX hedge ratio $h^*$.' },
        { vi: 'Tính số hợp đồng tương lai chỉ số cổ phiếu cần thiết để điều chỉnh Beta danh mục.', en: 'Compute equity index futures contracts required to alter portfolio Beta.' },
        { vi: 'Thiết kế và tính payoff của chiến lược Zero-Cost Collar để bảo vệ giá trị tài sản.', en: 'Construct and evaluate zero-cost option collar payoffs.' }
      ],
      sections: [
        {
          id: 'l3-risk-sec1',
          title: { vi: 'MVHR, Tỷ lệ Phòng vệ FX Tối ưu & Beta Hedging', en: 'MVHR, Optimal FX Hedging & Beta Overlay' },
          intuition: {
            vi: 'Đừng bao giờ mặc định "phòng vệ 100% FX là an toàn nhất"! Nếu tài sản nước ngoài và ngoại tệ **tương quan âm** (chẳng hạn USD tăng mạnh mỗi khi cổ phiếu Mỹ giảm), việc **không phòng vệ một phần (under-hedge)** lại giúp hai biến động tự bù trừ, giảm rủi ro danh mục hơn cả phòng vệ 100%!',
            en: 'Never assume 100% FX hedging minimizes risk! When foreign equity returns and FX moves are **negatively correlated**, **under-hedging** lets the currency cushion equity drops. When positively correlated, **over-hedging ($h^* > 1$)** reduces variance further.'
          },
          eli5: {
            vi: 'Zero-Cost Collar giống như lắp "tấm đệm sàn và trần": bạn mua quyền chọn bán (Put) giá $3 để không bị rơi xuống dưới 95, và bán quyền chọn mua (Call) thu lại đúng $3 để trả tiền mua Put (chi phí ròng = 0), đổi lại lợi nhuận bị chặn trần ở 110.',
            en: 'A zero-cost collar sets a floor and ceiling: buy a $3 put for floor protection at 95 and sell a $3 call to fund it, capping upside at 110 for zero upfront cash.'
          },
          standard: {
            vi: '**MVHR**: $h^* = \\rho_{S,F} \\frac{\\sigma_S}{\\sigma_F}$. **Phòng vệ FX Tối ưu** (khi $R_{DC} \\approx R_{FC} + R_{FX}$): $h^*_{FX} = 1 + \\rho(R_{FC}, R_{FX}) \\frac{\\sigma_{FC}}{\\sigma_{FX}}$ (nếu $\\rho > 0$ → **over-hedge > 100%**; nếu $\\rho < 0$ → **under-hedge < 100%**). **Điều chỉnh Beta cổ phiếu**: $N_f = \\left(\\frac{\\beta_T - \\beta_P}{\\beta_f}\\right) \\frac{\\text{MV}_P}{F \\times m}$.',
            en: '**MVHR**: $h^* = \\rho_{S,F}(\\sigma_S/\\sigma_F)$. **Optimal FX Hedge Ratio**: $h^*_{FX} = 1 + \\rho(R_{FC},R_{FX})(\\sigma_{FC}/\\sigma_{FX})$ ($\\rho > 0 \\Rightarrow$ over-hedge; $\\rho < 0 \\Rightarrow$ under-hedge). **Beta Overlay**: $N_f = \\frac{\\beta_T - \\beta_P}{\\beta_f} \\times \\frac{\\text{MV}_P}{F \\times m}$.'
          },
          expert: {
            vi: 'Lưu ý dấu của tương quan $\\rho(R_{FC}, R_{FX})$ trong đề thi: luôn kiểm tra xem tỷ giá được yết theo dạng **DC/FC** (nội tệ trên 1 ngoại tệ — tăng nghĩa là ngoại tệ mạnh lên). Nếu đề cho FC/DC thì phải đảo dấu $\\rho$ trước khi thế vào công thức!',
            en: 'Always confirm FX quote direction: $R_{FX}$ must represent **DC/FC** (positive when foreign currency appreciates). If quoted as FC/DC, flip the sign of $\\rho$ first!'
          },
          keyPoints: [
            { vi: '$\\text{MVHR} = \\rho (\\sigma_S / \\sigma_F)$ (độ dốc hồi quy biến động giao ngay theo kỳ hạn).', en: '$\\text{MVHR} = \\rho(\\sigma_S/\\sigma_F)$.' },
            { vi: 'FX $\\rho > 0 \\Rightarrow h^* > 1$ (over-hedge); $\\rho < 0 \\Rightarrow h^* < 1$ (under-hedge).', en: 'FX $\\rho > 0 \\Rightarrow$ over-hedge; $\\rho < 0 \\Rightarrow$ under-hedge.' },
            { vi: 'Beta hedging: $N_f = [(\\beta_T - \\beta_P)/\\beta_f] \\times (\\text{MV}_P / V_f)$.', en: 'Beta overlay: $N_f = [(\\beta_T - \\beta_P)/\\beta_f] \\times (\\text{MV}_P/V_f)$.' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'MVHR & Tỷ lệ Phòng vệ FX Tối ưu', en: 'MVHR & Optimal FX Hedge Ratio' },
          tex: '\\text{MVHR} = \\rho \\frac{\\sigma_S}{\\sigma_F}, \\quad h^*_{\\text{FX}} = 1 + \\rho_{\\text{FC,FX}} \\frac{\\sigma_{\\text{FC}}}{\\sigma_{\\text{FX}}}',
          say: { vi: 'MVHR bằng tương quan nhân tỷ lệ độ lệch chuẩn; FX hedge tối ưu bằng một cộng tương quan nhân sigma FC chia sigma FX', en: 'MVHR equals correlation times vol ratio; optimal FX hedge equals 1 plus correlation times FC vol over FX vol' },
          variables: [
            { sym: '\\rho_{\\text{FC,FX}}', desc: { vi: 'Tương quan giữa lợi suất tài sản ngoại và biến động FX (DC/FC)', en: 'Correlation of foreign asset return and DC/FC FX return' } }
          ]
        },
        {
          name: { vi: 'Số Hợp đồng Tương lai Điều chỉnh Beta', en: 'Equity Beta Adjustment Futures Formula' },
          tex: 'N_f = \\left(\\frac{\\beta_T - \\beta_P}{\\beta_f}\\right) \\left(\\frac{\\text{MV}_P}{F \\times m}\\right)',
          say: { vi: 'Số hợp đồng bằng beta mục tiêu trừ beta danh mục chia beta tương lai nhân tỷ số giá trị danh mục trên quy mô hợp đồng', en: 'Contracts equal target minus current beta over futures beta times portfolio value divided by futures notional' },
          variables: [
            { sym: 'F \\times m', desc: { vi: 'Giá hợp đồng tương lai nhân hệ số nhân (contract size)', en: 'Futures price times contract multiplier' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Minimum-Variance Hedge Ratio', en: 'MVHR Computation' },
          problem: { vi: 'Cho $\\rho = 0.80$, $\\sigma_S = 12\\%$, $\\sigma_F = 10\\%$. Tính MVHR.', en: 'Given $\\rho = 0.80$, $\\sigma_S = 12\\%$, and $\\sigma_F = 10\\%$, compute MVHR.' },
          steps: [{ text: { vi: '$\\text{MVHR} = 0.80 \\times (0.12 / 0.10) = 0.9600$ (96%).', en: '$\\text{MVHR} = 0.80(1.2) = 0.9600$ (96%).' }, why: { vi: 'Nhân tương quan với tỷ số biến động giao ngay / kỳ hạn.', en: 'Slope of regressing spot changes on futures changes.' } }],
          answer: { vi: '$0.96$ (96%)', en: '$0.96$ (96%)' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Tỷ lệ Phòng vệ FX Tối ưu ($h^* > 1$)', en: 'Optimal FX Over-Hedge' },
          problem: { vi: 'Tài sản ngoại có $\\sigma_{FC} = 10\\%$, $\\sigma_{FX} = 8\\%$ (yết DC/FC), tương quan $\\rho = +0.25$. Tính $h^*$ và so sánh độ biến động chưa phòng vệ.', en: 'Foreign asset has $\\sigma_{FC} = 10\\%$, $\\sigma_{FX} = 8\\%$ (DC/FC), $\\rho = +0.25$. Compute $h^*$ and unhedged domestic volatility.' },
          steps: [
            { text: { vi: '$\\sigma_{DC,\\text{unhedged}} = \\sqrt{0.10^2 + 0.08^2 + 2(0.25)(0.10)(0.08)} = \\sqrt{0.0204} = 14.28\\%$.', en: 'Unhedged vol $= \\sqrt{0.0204} = 14.28\\%$.' }, why: { vi: 'Tương quan dương khuếch đại rủi ro danh mục.', en: 'Positive correlation compounds volatility.' } },
            { text: { vi: '$h^* = 1 + 0.25(0.10 / 0.08) = 1.3125$ (**131.25% — over-hedge**).', en: '$h^* = 1 + 0.3125 = 1.3125$ (**131.25% over-hedge**).' }, why: { vi: 'Bán khống thêm FX để trung hòa phần rủi ro tương quan với tài sản ngoại.', en: 'Shorting extra FX offsets correlated equity swings.' } }
          ],
          answer: { vi: 'Unhedged $\\sigma = 14.28\\%$; $h^* = 131.25\\%$ (giảm $\\sigma$ xuống $9.68\\%$).', en: 'Unhedged $\\sigma = 14.28\\%$; $h^* = 131.25\\%$ (cuts $\\sigma$ to $9.68\\%$).' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Giảm Beta Danh mục Cổ phiếu $50M', en: 'Equity Beta Reduction Overlay' },
          problem: { vi: 'Danh mục $50M có $\\beta_P = 1.25$. Muốn hạ về $\\beta_T = 0.80$ bằng hợp đồng tương lai chỉ số ($\\beta_f = 1.00$, $F = 4{,}500$, multiplier $m = 50$). Tính số hợp đồng.', en: 'A $50M portfolio has $\\beta_P = 1.25$. Reduce to $\\beta_T = 0.80$ using index futures ($\\beta_f = 1.00$, $F = 4{,}500$, multiplier $50$). Compute contracts.' },
          steps: [
            { text: { vi: 'Quy mô 1 hợp đồng $= 4{,}500 \\times 50 = \\$225{,}000$.', en: 'Contract notional $= \\$225{,}000$.' }, why: { vi: 'Giá hợp đồng nhân hệ số nhân.', en: 'Price times multiplier.' } },
            { text: { vi: '$N_f = ((0.80 - 1.25)/1.00) \\times (50{,}000{,}000 / 225{,}000) = -0.45 \\times 222.22 = -100$ hợp đồng.', en: '$N_f = -0.45 \\times 222.22 = -100$ contracts (**short 100**).' }, why: { vi: 'Dấu âm nghĩa là bán khống hợp đồng để giảm Beta.', en: 'Negative sign means sell futures to lower Beta.' } }
          ],
          answer: { vi: '**Bán khống 100** hợp đồng tương lai chỉ số.', en: '**Short 100** equity index futures contracts.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy phòng vệ 100% khi tương quan khác 0', en: 'Trap: 100% Hedge ≠ Minimum Variance' },
          body: { vi: 'Phòng vệ 100% chỉ tối ưu khi $\\rho(R_{FC}, R_{FX}) = 0$. Khi $\\rho > 0$ phải over-hedge; khi $\\rho < 0$ phải under-hedge!', en: '100% hedging minimizes variance only when $\\rho = 0$. Nonzero correlation calls for over- or under-hedging.' }
        },
        {
          type: 'trick',
          title: { vi: 'Đọc nhanh Zero-Cost Collar', en: 'Quick Read: Zero-Cost Collar Payoff' },
          body: { vi: 'Giữ cổ phiếu + Mua Put $K_P$ + Bán Call $K_C$: Payoff bị kẹp chặt trong khoảng **$[K_P,\\; K_C]$**!', en: 'Stock + Long Put($K_P$) + Short Call($K_C$) clamps ending value cleanly inside **$[K_P,\\; K_C]$**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Phòng vệ Danh mục Cổ phiếu Quốc tế NordCap', en: 'Vignette: NordCap International Hedging' },
        context: {
          vi: 'Quỹ NordCap ($50M, $\\beta_P = 1.25$) cần hạ Beta về 0.80 bằng hợp đồng tương lai chỉ số ($F = 4{,}500, m = 50, \\beta_f = 1.00$). Đồng thời, bàn FX đánh giá danh mục trái phiếu châu Âu có $\\sigma_{FC} = 10\\%$, $\\sigma_{FX} = 8\\%$ (yết DC/FC) và tương quan $\\rho = +0.25$.',
          en: 'NordCap ($50M, $\\beta_P = 1.25$) wants to cut Beta to 0.80 via index futures ($F = 4{,}500, m = 50, \\beta_f = 1.00$). Its FX desk also evaluates a European portfolio with $\\sigma_{FC} = 10\\%, \\sigma_{FX} = 8\\%$ (DC/FC), and $\\rho = +0.25$.'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Thông số Phòng vệ NordCap', en: 'Exhibit 1: Hedging Parameters' },
            headers: [{ vi: 'Hạng mục', en: 'Item' }, { vi: 'Giá trị', en: 'Value' }],
            rows: [
              ['Equity Portfolio', '$50M | βₚ = 1.25 | Target βₜ = 0.80'],
              ['Index Futures', 'F = 4,500 | Multiplier = 50 | βf = 1.00'],
              ['European Sleeve FX', 'σFC = 10% | σFX = 8% | ρ = +0.25']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l3-risk-q1',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: { vi: '**Calculate** the exact number of index futures contracts NordCap must trade (state long or short) to lower Beta from 1.25 to 0.80.', en: '**Calculate** the exact number of index futures contracts (specify long or short) to lower NordCap’s Beta from 1.25 to 0.80.' },
          rubric: [
            { point: { vi: 'Tính quy mô hợp đồng = $4,500 × 50 = $225,000', en: 'Contract size = $225,000' }, marks: 1 },
            { point: { vi: 'Tính đúng $N_f = -100$ hợp đồng', en: 'Computes $N_f = -100$' }, marks: 2 },
            { point: { vi: 'Nêu rõ hành động **Bán khống (Short) 100** hợp đồng', en: 'States **SHORT 100** contracts' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Contract Notional:** $4{,}500 \\times 50 = \\$225{,}000$.\n- **Contracts:** $N_f = \\frac{0.80 - 1.25}{1.00} \\times \\frac{50{,}000{,}000}{225{,}000} = \\mathbf{-100}$.\n- **Action:** **Short 100** index futures contracts.',
            en: '- **Notional:** $4{,}500 \\times 50 = \\$225{,}000$.\n- **Contracts:** $(-0.45) \\times 222.22 = \\mathbf{-100}$.\n- **Action:** **Short 100** contracts.'
          },
          answer: 'Short 100 contracts',
          why: { vi: 'Bán 100 hợp đồng giảm Beta đúng 0.45 đơn vị.', en: 'Shorting 100 contracts removes 0.45 Beta.' },
          hint: { vi: 'Dùng $\\frac{\\beta_T - \\beta_P}{\\beta_f} \\times \\frac{MV}{F \\times m}$.', en: 'Use the Beta overlay formula.' }
        },
        {
          id: 'l3-risk-q2',
          type: 'constructed',
          difficulty: 'standard',
          errorCategory: 'formula',
          prompt: { vi: '**Calculate** the optimal minimum-variance FX hedge ratio ($h^*$) for NordCap’s European sleeve and **determine** whether it is an over-hedge or under-hedge.', en: '**Calculate** the minimum-variance FX hedge ratio ($h^*$) for NordCap’s European sleeve and **determine** over-hedge vs under-hedge.' },
          rubric: [
            { point: { vi: 'Tính đúng $h^* = 1 + 0.25(0.10/0.08) = 1.3125$ (131.25%)', en: 'Computes $h^* = 131.25\\%$' }, marks: 2 },
            { point: { vi: 'Kết luận đúng là **Over-hedge** vì $\\rho > 0$', en: 'Identifies **over-hedge** due to positive correlation' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Calculate:** $h^* = 1 + 0.25 \\times (0.10 / 0.08) = \\mathbf{1.3125}$ (**131.25%**).\n- **Determine:** **Over-hedge** (do tương quan dương giữa tài sản ngoại và ngoại tệ làm khuếch đại rủi ro).',
            en: '- **Calculate:** $h^* = 1 + 0.25(0.10/0.08) = \\mathbf{131.25\\%}$.\n- **Determine:** **Over-hedge** because positive correlation amplifies unhedged risk.'
          },
          answer: '131.25% (over-hedge)',
          why: { vi: 'Tương quan dương đòi hỏi bán khống FX nhiều hơn 100% giá trị tài sản.', en: 'Positive correlation requires hedging more than 100%.' },
          hint: { vi: 'Công thức $1 + \\rho(\\sigma_{FC}/\\sigma_{FX})$.', en: 'Apply $1 + \\rho(\\sigma_{FC}/\\sigma_{FX})$.' }
        },
        {
          id: 'l3-risk-q3',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'calculation',
          prompt: { vi: 'Một nhà đầu tư giữ cổ phiếu tại $100 và thiết lập Zero-Cost Collar (Mua Put $95 @ $3, Bán Call $110 @ $3). Nếu giá đóng cửa $85, tổng giá trị vị thế (cổ phiếu + quyền chọn) là bao nhiêu USD?', en: 'With stock at $100, investor creates a zero-cost collar (buy $95 put @ $3, sell $110 call @ $3). At $S_T = \\$85$, what is total ending value ($)?' },
          answer: 95,
          tolerance: 0.5,
          why: { vi: 'Cổ phiếu \\$85 + lãi Put $(95 - 85) = 10$ + Call hết hạn 0 = **\\$95**.', en: 'Stock \\$85 + Put payoff \\$10 = **\\$95**.' },
          hint: { vi: 'Put bảo vệ mức sàn đúng bằng giá thực hiện của Put.', en: 'The put locks in the strike floor.' }
        },
        {
          id: 'l3-risk-q4',
          type: 'truefalse',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Đúng hay Sai: Khi $\\rho(R_{FC}, R_{FX}) < 0$, tỷ lệ phòng vệ FX tối thiểu phương sai ($h^*$) sẽ nhỏ hơn 100% (under-hedge).', en: 'True or False: When $\\rho(R_{FC}, R_{FX}) < 0$, the minimum-variance FX hedge ratio ($h^*$) is below 100% (under-hedge).' },
          answer: true,
          why: { vi: 'Đúng. Khi tương quan âm, $1 + \\rho(\\sigma_{FC}/\\sigma_{FX}) < 1$ vì ngoại tệ tự nhiên bù trừ rủi ro cho tài sản ngoại.', en: 'True. Negative correlation provides natural diversification, lowering $h^*$ below 100%.' },
          hint: { vi: 'Nhìn dấu của số hạng thứ hai trong công thức $h^*$.', en: 'Check the sign of the second term in $h^*$.' }
        }
      ],
      flashcards: [
        { id: 'l3-risk-f1', front: { vi: 'Công thức MVHR?', en: 'Minimum-Variance Hedge Ratio?' }, back: { vi: '$\\rho (\\sigma_S / \\sigma_F)$.', en: '$\\rho(\\sigma_S/\\sigma_F)$.' }, tag: 'RISK' },
        { id: 'l3-risk-f2', front: { vi: 'Công thức FX Optimal Hedge Ratio?', en: 'Optimal FX Hedge Ratio?' }, back: { vi: '$h^* = 1 + \\rho_{FC,FX}(\\sigma_{FC}/\\sigma_{FX})$ (theo DC/FC).', en: '$h^* = 1 + \\rho_{FC,FX}(\\sigma_{FC}/\\sigma_{FX})$.' }, tag: 'RISK' },
        { id: 'l3-risk-f3', front: { vi: 'Cấu tạo Zero-Cost Collar trên cổ phiếu đang giữ?', en: 'How to construct a Zero-Cost Collar?' }, back: { vi: 'Giữ cổ phiếu + Mua Put (sàn) + Bán Call (trần) cùng mức phí.', en: 'Long stock + Long Put + Short Call with equal premiums.' }, tag: 'RISK' },
        { id: 'l3-risk-f4', front: { vi: 'Beta hedging: muốn hạ Beta thì Long hay Short futures?', en: 'To reduce portfolio Beta: long or short futures?' }, back: { vi: 'SHORT futures (vì $\\beta_T < \\beta_P$).', en: 'SHORT futures (since $\\beta_T < \\beta_P$).' }, tag: 'RISK' }
      ]
    },

    // =========================================================================
    // 7. L3 BEHAVIORAL, PERFORMANCE EVALUATION & ETHICS/GIPS
    // =========================================================================
    {
      id: 'l3-behav',
      level: 'L3',
      code: 'ETH',
      order: 7,
      weight: '10–15%',
      studyMinutes: 95,
      prerequisites: ['l2-ethics', 'l2-pm'],
      labId: null,
      title: {
        vi: 'Tài chính Hành vi, Phân rã Hiệu quả (Brinson) & GIPS/AMC',
        en: 'Behavioral Finance, Performance Attribution (Brinson) & GIPS/AMC'
      },
      summary: {
        vi: 'Nhận diện thiên lệch nhận thức vs cảm xúc (Cognitive vs Emotional), phân rã hiệu quả Brinson-Fachler (Allocation, Selection, Interaction), Sortino/Appraisal Ratios và Asset Manager Code.',
        en: 'Cognitive vs emotional biases, Brinson-Fachler attribution (Allocation, Selection, Interaction), Sortino/Appraisal Ratios, and Asset Manager Code (AMC).'
      },
      los: [
        { vi: 'Phân biệt thiên lệch nhận thức (có thể giáo dục/moderate) và cảm xúc (thường phải thích nghi/adapt).', en: 'Distinguish cognitive biases (educate/moderate) from emotional biases (often adapt to).' },
        { vi: 'Tính chính xác 3 thành phần phân rã Brinson-Fachler: Allocation, Selection và Interaction.', en: 'Calculate Allocation, Selection, and Interaction under Brinson-Fachler attribution.' },
        { vi: 'Tính và diễn giải Sortino Ratio và Appraisal Ratio.', en: 'Compute and interpret Sortino Ratio and Appraisal Ratio.' }
      ],
      sections: [
        {
          id: 'l3-behav-sec1',
          title: { vi: 'Brinson-Fachler, Thiên lệch Hành vi & Chỉ số Hiệu quả', en: 'Brinson-Fachler, Biases & Performance Ratios' },
          intuition: {
            vi: '**Brinson-Fachler** trả lời câu hỏi tối thượng của hội đồng đầu tư: "Quản lý quỹ thắng thị trường nhờ **chọn đúng ngành (Allocation)** hay **chọn đúng cổ phiếu trong ngành (Selection)**?". Còn với **hành vi**, hãy nhớ: lỗi tư duy (cognitive) sửa bằng giáo dục, còn cảm xúc sâu (emotional) nhiều khi phải **thích nghi (adapt)** chứ không ép được!',
            en: '**Brinson-Fachler** tells the board whether alpha came from **picking the right sectors (Allocation)** or **picking the right stocks inside each sector (Selection)**. In **behavioral finance**, moderate cognitive errors via education, while often **adapting** to deep emotional biases for high-wealth clients.'
          },
          eli5: {
            vi: 'Sortino chỉ phạt biến động xấu (dưới mức MAR) chứ không phạt lúc cổ phiếu tăng vọt. Còn Appraisal Ratio hỏi: "Quản lý tạo ra bao nhiêu Alpha trên mỗi đơn vị rủi ro đặc thù (không hệ thống) họ tự gánh?"',
            en: 'Sortino only penalizes bad downside swings below your target (MAR), never joyful upside spikes. Appraisal Ratio measures pure Alpha per unit of unsystematic residual risk.'
          },
          standard: {
            vi: '**Brinson-Fachler** cho từng ngành $i$: **Allocation** $= (w_{p,i} - w_{b,i})(R_{b,i} - R_B)$; **Selection** $= w_{b,i}(R_{p,i} - R_{b,i})$; **Interaction** $= (w_{p,i} - w_{b,i})(R_{p,i} - R_{b,i})$. Tổng cả 3 luôn bằng đúng **Active Return** ($R_P - R_B$). **Sortino Ratio** $= \\frac{R_p - \\text{MAR}}{\\sigma_D}$. **Appraisal Ratio** $= \\frac{\\alpha}{\\sigma_e}$. **Thiên lệch nhận thức** (Anchoring, Confirmation, Framing, Availability) → **moderate**; **Thiên lệch cảm xúc** (Loss Aversion, Endowment, Status Quo, Regret) → **adapt** (khi khả năng chịu rủi ro cho phép).',
            en: '**Brinson-Fachler**: Allocation $= (w_{p,i}-w_{b,i})(R_{b,i}-R_B)$; Selection $= w_{b,i}(R_{p,i}-R_{b,i})$; Interaction $= (w_{p,i}-w_{b,i})(R_{p,i}-R_{b,i})$. Total equals $R_P - R_B$. **Sortino** $= (R_p - \\text{MAR})/\\sigma_D$; **Appraisal** $= \\alpha/\\sigma_e$. **Cognitive** biases → typically moderate; **Emotional** biases → often adapt when wealth level permits.'
          },
          expert: {
            vi: 'Theo **Asset Manager Code (AMC)**, người quản lý phải đảm bảo: hành động vì lợi ích khách hàng, minh bạch phí, tuân thủ giao dịch công bằng, cấm nhận hoa hồng ẩn, và định kỳ báo cáo độc lập từ bên lưu ký thứ ba (third-party custodian).',
            en: 'Under the **Asset Manager Code (AMC)**, managers must uphold independent custodial statements, full fee transparency, fair trading allocation, and strict client-first loyalty.'
          },
          keyPoints: [
            { vi: 'Allocation + Selection + Interaction = Tổng Active Return ($R_P - R_B$).', en: 'Allocation + Selection + Interaction = Total Active Return ($R_P - R_B$).' },
            { vi: 'Allocation dương khi **overweight ngành thắng thị trường** ($R_{b,i} > R_B$) hoặc **underweight ngành thua**.', en: 'Allocation is positive when overweighting outperforming sectors or underweighting laggards.' },
            { vi: 'Cognitive → Moderate (giáo dục); Emotional → Adapt (thích nghi, đặc biệt khách hàng giàu).', en: 'Cognitive → Moderate; Emotional → Adapt (when high ability permits).' }
          ]
        }
      ],
      formulas: [
        {
          name: { vi: 'Phân rã Hiệu quả Brinson-Fachler', en: 'Brinson-Fachler Attribution' },
          tex: 'A_i = (w_{p,i}-w_{b,i})(R_{b,i}-R_B), \\quad S_i = w_{b,i}(R_{p,i}-R_{b,i}), \\quad I_i = (w_{p,i}-w_{b,i})(R_{p,i}-R_{b,i})',
          say: { vi: 'Allocation nhân chênh lệch tỷ trọng với lợi suất ngành trừ lợi suất chung; Selection nhân tỷ trọng chuẩn với lợi suất chọn mã; Interaction là tích hai chênh lệch', en: 'Allocation multiplies weight diff by sector minus total benchmark; Selection multiplies benchmark weight by return diff; Interaction multiplies both diffs' },
          variables: [
            { sym: 'R_B', desc: { vi: 'Tổng lợi suất benchmark toàn danh mục', en: 'Total benchmark return' } }
          ]
        },
        {
          name: { vi: 'Sortino & Appraisal Ratios', en: 'Sortino & Appraisal Ratios' },
          tex: '\\text{Sortino} = \\frac{R_p - \\text{MAR}}{\\sigma_D}, \\quad \\text{Appraisal} = \\frac{\\alpha}{\\sigma_e}',
          say: { vi: 'Sortino chia lợi suất vượt MAR cho độ lệch chuẩn giảm giá; Appraisal chia alpha cho rủi ro phi hệ thống', en: 'Sortino divides excess return over MAR by downside deviation; Appraisal divides alpha by unsystematic risk' },
          variables: [
            { sym: 'MAR, \\sigma_D', desc: { vi: 'Lợi suất tối thiểu chấp nhận được và độ lệch chuẩn phía dưới', en: 'Minimum acceptable return and downside deviation' } }
          ]
        }
      ],
      examples: [
        {
          difficulty: 'basic',
          title: { vi: 'Tính Sortino & Appraisal Ratios', en: 'Sortino & Appraisal Calculation' },
          problem: { vi: 'Danh mục đạt $R_p = 10\\%$, $\\text{MAR} = 4\\%$, downside deviation $\\sigma_D = 6\\%$. Đồng thời $\\alpha = 1.8\\%$, rủi ro phần dư $\\sigma_e = 3.6\\%$. Tính Sortino và Appraisal.', en: 'Portfolio returns $R_p = 10\\%, \\text{MAR} = 4\\%, \\sigma_D = 6\\%, \\alpha = 1.8\\%, \\sigma_e = 3.6\\%$. Compute Sortino and Appraisal Ratios.' },
          steps: [{ text: { vi: 'Sortino $= (10\\% - 4\\%)/6\\% = 1.00$; Appraisal $= 1.8\\%/3.6\\% = 0.50$.', en: 'Sortino $= 1.00$; Appraisal $= 0.50$.' }, why: { vi: 'Áp dụng trực tiếp công thức chuẩn.', en: 'Direct formula substitution.' } }],
          answer: { vi: 'Sortino $= 1.00$; Appraisal $= 0.50$', en: 'Sortino $= 1.00$; Appraisal $= 0.50$' }
        },
        {
          difficulty: 'standard',
          title: { vi: 'Phân rã Brinson-Fachler 3 Ngành', en: '3-Sector Brinson-Fachler' },
          problem: {
            vi: 'Tech ($w_p=50\\%, w_b=40\\%, R_p=12\\%, R_b=10\\%$); Health ($w_p=30\\%, w_b=35\\%, R_p=6\\%, R_b=5\\%$); Cons ($w_p=20\\%, w_b=25\\%, R_p=2\\%, R_b=4\\%$). Tính $R_P, R_B$, Allocation, Selection và Interaction.',
            en: 'Tech ($50/40\\%, 12/10\\%$); Health ($30/35\\%, 6/5\\%$); Cons ($20/25\\%, 2/4\\%$). Compute $R_P, R_B$, Allocation, Selection, and Interaction.'
          },
          steps: [
            { text: { vi: '$R_P = 0.50(12) + 0.30(6) + 0.20(2) = 8.20\\%$; $R_B = 0.40(10) + 0.35(5) + 0.25(4) = 6.75\\%$. Active $= +1.45\\%$.', en: '$R_P = 8.20\\%$; $R_B = 6.75\\%$; Active $= +1.45\\%$.' }, why: { vi: 'Chênh lệch lợi suất tổng.', en: 'Total active return.' } },
            { text: { vi: 'Allocation $= 0.10(10-6.75) - 0.05(5-6.75) - 0.05(4-6.75) = 0.325 + 0.0875 + 0.1375 = +0.55\\%$.', en: 'Allocation $= +0.55\\%$ (+55 bps).' }, why: { vi: 'Overweight Tech (+3.25% above benchmark) đóng góp lớn nhất.', en: 'Overweighting Tech contributed most.' } },
            { text: { vi: 'Selection $= 0.40(2) + 0.35(1) + 0.25(-2) = +0.65\\%$. Interaction $= 0.10(2) - 0.05(1) - 0.05(-2) = +0.25\\%$.', en: 'Selection $= +0.65\\%$; Interaction $= +0.25\\%$.' }, why: { vi: 'Kiểm tra chéo: $0.55 + 0.65 + 0.25 = +1.45\\%$.', en: 'Check: $0.55 + 0.65 + 0.25 = 1.45\\%$.' } }
          ],
          answer: { vi: 'Alloc $= +55$ bps; Sel $= +65$ bps; Inter $= +25$ bps (tổng $+145$ bps).', en: 'Alloc $= +55$ bps; Sel $= +65$ bps; Inter $= +25$ bps.' }
        },
        {
          difficulty: 'exam',
          title: { vi: 'Khuyến nghị Xử lý Thiên lệch Hành vi', en: 'Moderate vs Adapt to Biases' },
          problem: { vi: 'Một khách hàng rất giàu (rủi ro thấp so với tài sản) bị thiên lệch cảm xúc *Endowment Bias* với cổ phiếu thừa kế gia đình. Nên **adapt** hay **moderate**?', en: 'A very wealthy client (low standard-of-living risk) exhibits emotional *Endowment Bias* toward inherited stock. Should you **adapt** or **moderate**?' },
          steps: [{ text: { vi: 'Endowment là **emotional bias** + khách hàng giàu (high wealth cushion) → ưu tiên **adapt** (thích nghi và xây danh mục an toàn bao quanh).', en: 'Emotional bias + high wealth cushion → **adapt** to it by structuring safe assets around it.' }, why: { vi: 'Ép bán dễ gây căng thẳng cảm xúc mà không cần thiết cho mục tiêu tài chính.', en: 'Forcing liquidation causes distress when lifestyle risk is negligible.' } }],
          answer: { vi: '**Adapt** (thích nghi).', en: '**Adapt**.' }
        }
      ],
      callouts: [
        {
          type: 'trap',
          title: { vi: 'Bẫy công thức Allocation Brinson-Fachler', en: 'Trap: Brinson-Fachler vs Brinson-Hood-Beebower' },
          body: { vi: 'Brinson-Fachler luôn trừ **$R_B$** trong ngoặc $(R_{b,i} - R_B)$! Nếu quên trừ $R_B$, bạn không thể nhận diện đúng việc overweight ngành kém vẫn bị phạt âm.', en: 'Always subtract **$R_B$** inside $(R_{b,i}-R_B)$ for Brinson-Fachler!' }
        },
        {
          type: 'pattern',
          title: { vi: 'Quy tắc Moderating vs Adapting', en: 'Rule: Moderate vs Adapt' },
          body: { vi: '**Cognitive + High Risk/Low Wealth** → **Moderate**. **Emotional + High Wealth/Low Risk** → **Adapt**.', en: 'Cognitive or tight wealth → **Moderate**. Emotional + ample wealth → **Adapt**.' }
        }
      ],
      vignette: {
        title: { vi: 'Tình huống: Đánh giá Hiệu quả Quỹ Horizon', en: 'Vignette: Horizon Equity Attribution' },
        context: {
          vi: 'Hội đồng đầu tư xem xét phân rã lợi suất quý của Quỹ Horizon ($R_P = 8.20\\%$ vs Benchmark $R_B = 6.75\\%$) gồm 3 ngành: Tech ($w_p=50\\%, w_b=40\\%, R_p=12\\%, R_b=10\\%$); Health ($30/35\\%, 6/5\\%$); Cons ($20/25\\%, 2/4\\%$).',
          en: 'The board reviews Horizon Fund ($R_P = 8.20\\%$ vs $R_B = 6.75\\%$) across three sectors: Tech ($50/40\\%, 12/10\\%$); Health ($30/35\\%, 6/5\\%$); Cons ($20/25\\%, 2/4\\%$).'
        },
        exhibits: [
          {
            title: { vi: 'Bảng 1: Tỷ trọng & Lợi suất Ngành Quỹ Horizon', en: 'Exhibit 1: Sector Weights & Returns' },
            headers: [{ vi: 'Ngành', en: 'Sector' }, { vi: 'wₚ / w_b', en: 'wₚ / w_b' }, { vi: 'Rₚ / R_b', en: 'Rₚ / R_b' }],
            rows: [
              ['Technology', '50% / 40%', '12.0% / 10.0%'],
              ['Healthcare', '30% / 35%', '6.0% / 5.0%'],
              ['Consumer', '20% / 25%', '2.0% / 4.0%']
            ]
          }
        ]
      },
      questions: [
        {
          id: 'l3-behav-q1',
          type: 'constructed',
          difficulty: 'exam',
          errorCategory: 'formula',
          prompt: { vi: '**Calculate** Horizon Fund’s *Allocation*, *Selection*, and *Interaction* effects using Brinson-Fachler attribution.', en: '**Calculate** Horizon Fund’s *Allocation*, *Selection*, and *Interaction* effects under Brinson-Fachler.' },
          rubric: [
            { point: { vi: 'Tính đúng Allocation = +55 bps (+0.55%)', en: 'Allocation = +0.55%' }, marks: 2 },
            { point: { vi: 'Tính đúng Selection = +65 bps (+0.65%)', en: 'Selection = +0.65%' }, marks: 2 },
            { point: { vi: 'Tính đúng Interaction = +25 bps (+0.25%) và đối chiếu tổng = +145 bps', en: 'Interaction = +0.25%, total = +1.45%' }, marks: 1 }
          ],
          modelAnswer: {
            vi: '- **Allocation:** $0.10(10-6.75) - 0.05(5-6.75) - 0.05(4-6.75) = \\mathbf{+0.55\\%}$ (+55 bps).\n- **Selection:** $0.40(12-10) + 0.35(6-5) + 0.25(2-4) = \\mathbf{+0.65\\%}$ (+65 bps).\n- **Interaction:** $0.10(2) - 0.05(1) - 0.05(-2) = \\mathbf{+0.25\\%}$ (+25 bps).\n- **Total Active:** $0.55 + 0.65 + 0.25 = \\mathbf{+1.45\\%}$ ($8.20 - 6.75$).',
            en: '- **Allocation:** **+0.55%** (+55 bps).\n- **Selection:** **+0.65%** (+65 bps).\n- **Interaction:** **+0.25%** (+25 bps).\n- **Total:** **+1.45%** ($8.20\\% - 6.75\\%$).'
          },
          answer: 'Alloc +55 bps, Sel +65 bps, Inter +25 bps',
          why: { vi: 'Tổng 3 thành phần khớp tuyệt đối lợi suất chủ động +145 bps.', en: 'All three components sum exactly to +145 bps.' },
          hint: { vi: 'Kiểm tra chéo tổng phải bằng $8.20\\% - 6.75\\% = 1.45\\%$.', en: 'Check that the three terms sum to 1.45%.' }
        },
        {
          id: 'l3-behav-q2',
          type: 'constructed',
          difficulty: 'standard',
          errorCategory: 'conceptual',
          prompt: { vi: '**Determine** the primary source of Horizon’s outperformance (sector allocation vs stock selection) and **identify** the sector that detracted from security selection.', en: '**Determine** Horizon’s primary source of outperformance and **identify** which sector hurt security selection.' },
          rubric: [
            { point: { vi: 'Xác định Security Selection (+65 bps) đóng góp lớn nhất', en: 'Identifies Security Selection (+65 bps) as largest driver' }, marks: 2 },
            { point: { vi: 'Chỉ ra ngành Consumer (−50 bps đóng góp chọn mã) kéo lùi kết quả', en: 'Identifies Consumer (2% vs 4%) detracted from selection' }, marks: 2 }
          ],
          modelAnswer: {
            vi: '- **Primary driver:** **Security Selection** (+65 bps, vượt Allocation +55 bps).\n- **Detractor:** **Consumer** (chỉ đạt 2.0% so với benchmark 4.0%, đóng góp âm $0.25 \\times (-2\\%) = -50$ bps).',
            en: '- **Primary Driver:** **Security Selection** (+65 bps > +55 bps Allocation).\n- **Selection Detractor:** **Consumer** (2.0% vs 4.0%, subtracting 50 bps).'
          },
          answer: 'Selection; Consumer detracted',
          why: { vi: 'Chọn mã tốt trong Tech và Health bù đắp dư phần kém ở Consumer.', en: 'Strong Tech and Health picks offset weak Consumer selection.' },
          hint: { vi: 'So sánh $R_p$ và $R_b$ trong từng ngành.', en: 'Compare $R_p$ vs $R_b$ inside each sector.' }
        },
        {
          id: 'l3-behav-q3',
          type: 'numeric',
          difficulty: 'basic',
          errorCategory: 'formula',
          prompt: { vi: 'Tính Sortino Ratio nếu $R_p = 10\\%$, $\\text{MAR} = 4\\%$, downside deviation $= 6\\%$.', en: 'Compute Sortino Ratio if $R_p = 10\\%$, $\\text{MAR} = 4\\%$, and downside deviation $= 6\\%$.' },
          answer: 1,
          tolerance: 0.02,
          why: { vi: '$(10 - 4) / 6 = 1.00$.', en: '$(10 - 4)/6 = 1.00$.' },
          hint: { vi: 'Lấy $(R_p - \\text{MAR}) / \\sigma_D$.', en: 'Divide excess over MAR by downside dev.' }
        },
        {
          id: 'l3-behav-q4',
          type: 'mcq',
          difficulty: 'basic',
          errorCategory: 'conceptual',
          prompt: { vi: 'Thiên lệch nào dưới đây là thiên lệch **cảm xúc (emotional bias)**?', en: 'Which of the following is an **emotional bias**?' },
          options: [
            { id: 'a', text: { vi: 'Loss Aversion / Endowment Bias', en: 'Loss Aversion / Endowment Bias' }, wrong: null },
            { id: 'b', text: { vi: 'Framing Bias', en: 'Framing Bias' }, wrong: { vi: 'Framing là thiên lệch nhận thức (thông tin bị trình bày khác nhau).', en: 'Framing is a cognitive information-processing bias.' } },
            { id: 'c', text: { vi: 'Availability Bias', en: 'Availability Bias' }, wrong: { vi: 'Availability là thiên lệch nhận thức về trí nhớ.', en: 'Availability is a cognitive heuristic bias.' } },
            { id: 'd', text: { vi: 'Confirmation Bias', en: 'Confirmation Bias' }, wrong: { vi: 'Confirmation là thiên lệch nhận thức (tìm thông tin ủng hộ quan điểm sẵn có).', en: 'Confirmation is a cognitive belief-perseverance bias.' } }
          ],
          answer: 'a',
          why: { vi: 'Loss Aversion và Endowment bắt nguồn từ cảm xúc đau đớn khi mất mát/sở hữu, không đơn thuần là lỗi tính toán.', en: 'Loss Aversion and Endowment stem from feelings and attachment rather than calculation errors.' },
          hint: { vi: 'Chọn thiên lệch gắn liền với cảm giác đau khi mất tiền hoặc gắn bó tài sản cũ.', en: 'Pick the bias rooted in feelings of loss or attachment.' }
        }
      ],
      flashcards: [
        { id: 'l3-behav-f1', front: { vi: 'Công thức Allocation trong Brinson-Fachler?', en: 'Brinson-Fachler Allocation formula?' }, back: { vi: '$(w_{p,i} - w_{b,i})(R_{b,i} - R_B)$.', en: '$(w_{p,i} - w_{b,i})(R_{b,i} - R_B)$.' }, tag: 'ETH' },
        { id: 'l3-behav-f2', front: { vi: 'Cognitive bias vs Emotional bias: xử lý thế nào?', en: 'How to handle cognitive vs emotional bias?' }, back: { vi: 'Cognitive → Moderate (giáo dục); Emotional → thường Adapt (nếu khách hàng đủ giàu).', en: 'Cognitive → Moderate; Emotional → often Adapt.' }, tag: 'ETH' },
        { id: 'l3-behav-f3', front: { vi: 'Công thức Sortino Ratio?', en: 'Sortino Ratio formula?' }, back: { vi: '$(R_p - \\text{MAR}) / \\sigma_D$.', en: '$(R_p - \\text{MAR}) / \\sigma_D$.' }, tag: 'ETH' },
        { id: 'l3-behav-f4', front: { vi: 'Công thức Appraisal Ratio?', en: 'Appraisal Ratio formula?' }, back: { vi: '$\\alpha / \\sigma_e$ (Alpha chia rủi ro đặc thù).', en: '$\\alpha / \\sigma_e$.' }, tag: 'ETH' }
      ]
    }
  ]
};
