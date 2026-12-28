import { defineModule, dir, flow, code, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { REG, line } from './model';

// Mọi kết quả in ra dưới đây lấy từ lần chạy thật với NumPy 2.0.2, pandas 2.3.3, statsmodels 0.14.6 (check.ts tính lại phần OLS bằng mã riêng). Khối vẽ hình đã chạy với Matplotlib 3.9.4, không in ra chữ.
export default defineModule({
  id: 12, title: 'Tự chạy hồi quy bằng Python', refs: 'LSE EC1C1 (2026/27): lập trình và xử lý dữ liệu cơ bản · Tài liệu chính thức của NumPy và statsmodels',
  goal: 'Từ một bảng số liệu tới một bảng hồi quy đọc được, và hiểu từng dòng mã.',
  lessons: [
    { title: 'Chuẩn bị số liệu', idea: 'Ta dùng lại 400 nhân viên giả định, và lần này bạn tự tạo ra họ trên máy mình.', blocks: [
      p('Cần Python và bốn thư viện: NumPy, pandas, Matplotlib, statsmodels. Chưa có thì dùng Google Colab trên trình duyệt, khỏi cài gì. App này không chạy mã, nhưng mọi kết quả "In ra" ở đây lấy từ lần chạy thật.'),
      code(
        "import numpy as np\n" +
        "\n" +
        "r = np.random.default_rng(7)      # hạt giống 7\n" +
        "n = 400\n" +
        "diem = r.normal(60, 12, n).round().clip(20, 100)\n" +
        "hoc = 14 + 0.07 * (diem - 60) + r.normal(0, 1.8, n)\n" +
        "hoc = hoc.round().clip(9, 20)\n" +
        "kn = r.integers(0, 31, n)\n" +
        "nu = r.integers(0, 2, n)\n" +
        "tp = (r.random(n) < 0.35 + 0.04 * (hoc - 14)).astype(int)\n" +
        "log_luong = (1.55 + 0.06 * hoc + 0.006 * diem\n" +
        "             + 0.036 * kn - 0.0007 * kn * kn\n" +
        "             - 0.02 * nu - 0.005 * nu * kn + 0.08 * tp)\n" +
        "luong = np.exp(log_luong + r.normal(0, 0.22, n)).round(2)\n" +
        "\n" +
        "print(\"số người:\", n)\n" +
        "print(\"lương 3 người đầu:\", luong[:3])",
        "số người: 400\nlương 3 người đầu: [23.71 34.44 21.97]"),
      p('**r.normal** bốc số theo đường chuông, **clip** cắt cho nằm trong khoảng hợp lý, **np.exp** là hàm mũ. **Hạt giống** 7 giữ cho lần nào chạy cũng ra đúng 400 người này.'),
      p('Dữ liệu thật thường nằm trong một tệp CSV. Thử luôn: ghi 400 người này ra tệp, rồi đọc lại bằng pandas.'),
      code(
        "import pandas as pd          # đọc bảng số liệu\n" +
        "\n" +
        "d = pd.DataFrame(dict(luong=luong, hoc=hoc, kn=kn,\n" +
        "                      diem=diem, nu=nu, tp=tp))\n" +
        "d.to_csv(\"luong.csv\", index=False)\n" +
        "d = pd.read_csv(\"luong.csv\")\n" +
        "print(d.head())              # xem 5 dòng đầu\n" +
        "print(\"ô trống:\", d.isna().sum().sum())\n" +
        "d = d.dropna()               # bỏ dòng thiếu, nhớ ghi lại số dòng\n" +
        "print(\"còn\", len(d), \"dòng\")",
        "   luong   hoc  kn  diem  nu  tp\n" +
        "0  23.71  14.0  12  60.0   0   0\n" +
        "1  34.44  15.0  13  64.0   0   1\n" +
        "2  21.97  13.0   6  57.0   0   1\n" +
        "3  21.33  15.0  11  49.0   0   0\n" +
        "4  28.45  14.0   3  55.0   1   1\n" +
        "ô trống: 0\n" +
        "còn 400 dòng"),
      p('Vì ta tự tạo dữ liệu nên biết trước sự thật: lương do số năm học, điểm thi, kinh nghiệm và vài thứ khác quyết định. Ngoài đời không ai cho bạn xem đoạn mã đó.'),
    ] },
    { title: 'Nhìn trước khi tính', idea: 'Năm phút xem số nhỏ nhất, lớn nhất và một hình vẽ cứu được cả tuần làm lại.', blocks: [
      code(
        "ten = [\"luong\", \"hoc\", \"kn\", \"diem\", \"nu\", \"tp\"]\n" +
        "cot = [luong, hoc, kn, diem, nu, tp]\n" +
        "for t, c in zip(ten, cot):\n" +
        "    print(f\"{t:6} tb {c.mean():6.2f}  \"\n" +
        "          f\"nhỏ {c.min():6.2f}  lớn {c.max():6.2f}\")",
        "luong  tb  21.63  nhỏ   7.83  lớn  45.72\nhoc    tb  13.72  nhỏ   9.00  lớn  19.00\nkn     tb  15.16  nhỏ   0.00  lớn  30.00\ndiem   tb  58.74  nhỏ  21.00  lớn  87.00\nnu     tb   0.52  nhỏ   0.00  lớn   1.00\ntp     tb   0.34  nhỏ   0.00  lớn   1.00"),
      p('Hỏi từng dòng: có hợp lý không? Lương từ $7,83 tới $45,72, được. Nếu thấy số năm học bằng 99 hay lương âm thì đó thường là mã "không trả lời", phải xử lý trước.'),
      code("import matplotlib.pyplot as plt\n\nplt.scatter(hoc, luong, s=8, alpha=0.5)\nplt.xlabel(\"Số năm học\")\nplt.ylabel(\"Lương giờ ($)\")\nplt.show()"),
      pic('pyplot'),
      p('Mỗi cột chấm là một mức năm học. Hình đã rung nhẹ các chấm cho khỏi đè nhau. Xem luôn trung bình của ba nhóm (12 năm trở xuống, 13–15, 16 trở lên):'),
      code(
        "nho = luong[hoc <= 12].mean()\n" +
        "vua = luong[(hoc > 12) & (hoc < 16)].mean()\n" +
        "lon = luong[hoc >= 16].mean()\n" +
        "print(round(nho, 2), round(vua, 2), round(lon, 2))",
        "17.05 21.87 26.9"),
      p('Trung bình đi lên khá đều nên đường thẳng là khởi đầu hợp lý.'),
    ] },
    { title: 'Hồi quy một biến', idea: 'Hai dòng mã làm đúng việc bạn đã làm bằng tay với năm nhân viên.', blocks: [
      p('Độ dốc là hiệp phương sai chia phương sai. Điểm cắt giữ cho đường đi qua điểm trung bình.'),
      code(
        "b = np.cov(hoc, luong)[0, 1] / hoc.var(ddof=1)\n" +
        "a = luong.mean() - b * hoc.mean()\n" +
        "print(\"độ dốc\", round(b, 3), \" điểm cắt\", round(a, 3))",
        "độ dốc 1.725  điểm cắt -2.038"),
      steps('Từ mã tới lời', 'Độ dốc 1,725: hơn nhau một năm học thì lương hơn nhau trung bình khoảng $1,73 mỗi giờ.', 'Điểm cắt −2,04: lương của người 0 năm học. Ít nhất trong mẫu là 9 năm, nên bỏ qua.', 'Người học 16 năm: −2,038 + 1,725 × 16 = $25,56.'),
      warn('**np.cov** chia cho n − 1, còn **hoc.var()** mặc định chia cho n. Quên **ddof=1** thì độ dốc sai đi một chút mà máy không hề báo lỗi.'),
    ] },
    { title: 'Một hàm OLS đủ dùng', idea: 'Công thức ma trận ở chương 6 và SE vững ở chương 10 gói vừa trong mười dòng.', blocks: [
      code(
        "def ols(y, *xs):\n" +
        "    X = np.column_stack([np.ones(len(y)), *xs])\n" +
        "    b = np.linalg.solve(X.T @ X, X.T @ y)\n" +
        "    e = y - X @ b                      # phần dư\n" +
        "    n, k = X.shape\n" +
        "    XX = np.linalg.inv(X.T @ X)\n" +
        "    V = XX @ (X.T * e * e) @ X @ XX * n / (n - k)\n" +
        "    se = np.sqrt(np.diag(V))           # SE vững (HC1)\n" +
        "    r2 = 1 - (e @ e) / np.square(y - y.mean()).sum()\n" +
        "    return b, se, r2\n" +
        "\n" +
        "b, se, r2 = ols(luong, hoc)\n" +
        "print(\"b \", b.round(3))\n" +
        "print(\"se\", se.round(3), \" R2\", round(r2, 3))",
        "b  [-2.038  1.725]\nse [2.32  0.174]  R2 0.229"),
      table(['Dòng', 'Làm gì'], ['np.column_stack', 'Ghép cột toàn số 1 (hằng số) với các cột X'], ['np.linalg.solve', 'Giải hệ phương trình để ra các hệ số'], ['e = y − X @ b', 'Phần dư. Dấu @ là nhân ma trận'], ['V = …', 'SE vững: tính nặng những điểm có phần dư lớn']),
      p('Không tin công thức SE? Hãy để máy tự lấy mẫu lại. **Bootstrap**: bốc 400 người từ chính 400 người đó, có hoàn lại, tính lại độ dốc, lặp 2.000 lần, rồi đo xem các độ dốc dao động cỡ nào.'),
      code(
        "r = np.random.default_rng(1)\n" +
        "doc = []\n" +
        "for _ in range(2000):\n" +
        "    i = r.integers(0, n, n)        # bốc lại 400 người\n" +
        "    doc.append(ols(luong[i], hoc[i])[0][1])\n" +
        "print(\"SE bằng bốc lại:\", round(np.std(doc, ddof=1), 3))",
        "SE bằng bốc lại: 0.169"),
      p('0,169 so với 0,174 của công thức. Hai đường khác nhau dẫn tới gần cùng một chỗ.'),
    ] },
    { title: 'Thêm biến và bắt quả tang phần lệch', idea: 'Chạy lại cột (3) của bảng, rồi kiểm công thức bỏ sót biến bằng số.', blocks: [
      code(
        "b, se, r2 = ols(luong, hoc, kn, diem)\n" +
        "for t, bi, s in zip([\"hằng số\", \"hoc\", \"kn\", \"diem\"], b, se):\n" +
        "    print(f\"{t:8}{bi:8.3f}  ({s:.3f})  t = {bi / s:5.1f}\")\n" +
        "print(\"R2\", round(r2, 3))",
        "hằng số   -9.571  (2.158)  t =  -4.4\nhoc        1.357  (0.166)  t =   8.2\nkn         0.281  (0.029)  t =   9.8\ndiem       0.142  (0.025)  t =   5.7\nR2 0.415"),
      p('So với bảng ở chương 5: 1,36 (0,17), 0,28 (0,03), 0,14 (0,03). Khớp. Giờ thử quên điểm thi:'),
      code(
        "ngan = ols(luong, hoc)[0][1]\n" +
        "_, dai, b_diem = ols(luong, hoc, diem)[0]\n" +
        "delta = ols(diem, hoc)[0][1]\n" +
        "print(\"ngắn\", round(ngan, 3), \" dài\", round(dai, 3))\n" +
        "print(\"lệch\", round(ngan - dai, 3),\n" +
        "      \"= b_diem x delta =\", round(b_diem * delta, 3))",
        "ngắn 1.725  dài 1.418\nlệch 0.307 = b_diem x delta = 0.307"),
      p('Dấu gạch dưới trong mã nghĩa là "có giá trị này nhưng tôi không dùng". Hai con số 0,307 bằng nhau tới từng chữ số vì công thức lệch là phép tính chính xác.'),
    ] },
    { title: 'Log, bình phương, biến giả', idea: 'Dạng nào cũng chỉ là tạo thêm cột rồi đưa vào cùng một hàm.', blocks: [
      code(
        "b, se, r2 = ols(np.log(luong), hoc, diem, kn, kn * kn, nu, tp)\n" +
        "ten = [\"hằng số\", \"hoc\", \"diem\", \"kn\", \"kn^2\", \"nu\", \"tp\"]\n" +
        "for t, bi, s in zip(ten, b, se):\n" +
        "    print(f\"{t:8}{bi:9.4f}  ({s:.4f})\")\n" +
        "print(\"đỉnh kinh nghiệm: năm\", round(-b[3] / (2 * b[4]), 1))",
        "hằng số    1.5153  (0.0935)\nhoc        0.0580  (0.0064)\ndiem       0.0072  (0.0010)\nkn         0.0376  (0.0047)\nkn^2      -0.0008  (0.0002)\nnu        -0.1236  (0.0215)\ntp         0.1041  (0.0237)\nđỉnh kinh nghiệm: năm 23.7"),
      steps('Đọc thành lời', 'Thêm một năm học: lương cao hơn khoảng 5,8%, giữ các biến khác cố định.', 'Nữ: e mũ −0,1236 − 1 = −11,6%. Thành phố lớn: khoảng +11,0%.', 'Kinh nghiệm: tăng chậm dần, đỉnh quanh năm 24. Chương 9 ra năm 26 vì ở đó Y là lương chứ không phải log, và ít biến hơn.'),
      p('Đây là chỗ vui của dữ liệu tự tạo: trong mã ở bài 1, sự thật là 0,06 cho mỗi năm học và 0,08 cho thành phố lớn. Ước lượng 0,058 và 0,104 (SE 0,024) đều cách sự thật khoảng một sai số chuẩn trở lại.'),
      warn('Kinh nghiệm bình phương hiện −0,0008 vì chỉ in 4 số lẻ. Đừng làm tròn rồi mới tính đỉnh: dùng 0,0008 sẽ ra năm 23,5 thay vì 23,7.'),
    ] },
    { title: 'Dùng thư viện statsmodels', idea: 'Khi làm việc thật, dùng thư viện: viết hồi quy gần giống như viết phương trình.', blocks: [
      p('Dòng công thức dưới đây đọc là: lương **theo** năm học, kinh nghiệm và điểm thi. Dấu ~ là chữ "theo". Hằng số được tự thêm vào.'),
      code(
        "import statsmodels.formula.api as smf\n" +
        "\n" +
        "m3 = smf.ols(\"luong ~ hoc + kn + diem\", d).fit(cov_type=\"HC1\")\n" +
        "print(m3.summary().tables[1])",
        "==============================================================================\n" +
        "                 coef    std err          z      P>|z|      [0.025      0.975]\n" +
        "------------------------------------------------------------------------------\n" +
        "Intercept     -9.5711      2.158     -4.434      0.000     -13.801      -5.341\n" +
        "hoc            1.3567      0.166      8.178      0.000       1.032       1.682\n" +
        "kn             0.2808      0.029      9.755      0.000       0.224       0.337\n" +
        "diem           0.1419      0.025      5.686      0.000       0.093       0.191\n" +
        "=============================================================================="),
      p('Đúng cột (3) của chương 5 và đúng hàm tự viết ở bài 5. Dạng khác thì chỉ đổi phần chữ trong ngoặc kép:'),
      code(
        "# nu * kn tự thêm nu, kn và tích của chúng\n" +
        "m5 = smf.ols(\"luong ~ nu * kn\", d).fit(cov_type=\"HC1\")\n" +
        "print(m5.params.round(2))\n" +
        "\n" +
        "# np.log, I(...) cho bình phương, C(...) cho biến giả từng nhóm\n" +
        "m6 = smf.ols(\"np.log(luong) ~ hoc + diem + kn + I(kn * kn)\"\n" +
        "             \" + nu + C(tp)\", d).fit(cov_type=\"HC1\")\n" +
        "print(\"hoc:\", round(m6.params[\"hoc\"], 3))\n" +
        "\n" +
        "# thử hai hệ số cùng bằng 0\n" +
        "m4 = smf.ols(\"luong ~ hoc + kn + diem + nu + tp\", d).fit()\n" +
        "f = m4.f_test(\"nu = 0, tp = 0\")\n" +
        "print(\"F =\", round(float(f.fvalue), 1))",
        "Intercept    17.25\n" +
        "nu           -0.11\n" +
        "kn            0.37\n" +
        "nu:kn        -0.15\n" +
        "dtype: float64\n" +
        "hoc: 0.058\n" +
        "F = 24.4"),
      p('Tương tác khớp chương 8, 0,058 khớp bài 6, F = 24,4 khớp chương 11. Cuối cùng là SE theo cụm, trên một bộ số liệu giả định mới: 40 lớp, học kiểu mới giúp thật 2 điểm.'),
      code(
        "r = np.random.default_rng(5)\n" +
        "lop = np.repeat(np.arange(40), 20)       # 40 lớp, mỗi lớp 20 bạn\n" +
        "moi = lop % 2                            # nửa số lớp học kiểu mới\n" +
        "chung = r.normal(0, 4, 40)[lop]          # phần cả lớp giống nhau\n" +
        "thi = 70 + 2 * moi + chung + r.normal(0, 8, 800)\n" +
        "e = pd.DataFrame(dict(lop=lop, moi=moi, thi=thi))\n" +
        "\n" +
        "cu = smf.ols(\"thi ~ moi\", e).fit()\n" +
        "cum = smf.ols(\"thi ~ moi\", e).fit(cov_type=\"cluster\",\n" +
        "                                  cov_kwds={\"groups\": e[\"lop\"]})\n" +
        "print(\"hệ số:\", round(cu.params[\"moi\"], 2), round(cum.params[\"moi\"], 2))\n" +
        "print(\"SE thường:\", round(cu.bse[\"moi\"], 2))\n" +
        "print(\"SE theo cụm:\", round(cum.bse[\"moi\"], 2))",
        "hệ số: 2.16 2.16\n" +
        "SE thường: 0.61\n" +
        "SE theo cụm: 1.26"),
      p('Hệ số y nguyên, SE theo cụm lớn gấp đôi. Với SE thường, t = 3,5; đếm đúng theo lớp thì t chỉ còn 1,7.'),
      list('**coef** là hệ số, **std err** là SE, **z** hoặc **t** là hệ số chia SE.', '**P>|z|** là P-value, **[0.025 0.975]** là khoảng 95%.', 'Không ghi **cov_type** thì thư viện dùng SE kiểu cũ.'),
      flow(['data', 'Đọc và làm sạch'], ['eye', 'Nhìn số và hình'], ['chart', 'Hồi quy, SE đúng loại'], ['search', 'Kiểm vài cách khác'], ['doc', 'Viết ra thành lời']),
      p('Giữ mọi bước trong một tệp mã, từ dữ liệu gốc tới bảng cuối. Sáu tháng sau, chính bạn sẽ là người cần chạy lại nó.'),
    ] },
  ],
  quiz: [
    mcq('Vì sao phải ghép một cột toàn số 1 vào X?', 'Để có hằng số, cho đường khỏi bị ép đi qua gốc 0', ['Để số cột của X bằng số dòng của Y', 'Để máy biết mỗi dòng là dữ liệu của một người khác nhau', 'Để phần dư nào cũng nhỏ hơn 1'], 'Hệ số của cột 1 chính là điểm cắt.'),
    num('In ra: hoc 1.357 (0.166). t bằng bao nhiêu? (làm tròn 1 chữ số)', 1.357 / 0.166, '', '1,357 ÷ 0,166.', 0.05),
    num('In ra: hằng số −2,038, hoc 1,725. Lương dự đoán của người học 12 năm là bao nhiêu $? (làm tròn 2 chữ số)', -2.038 + 1.725 * 12, '$', '−2,038 + 20,7.'),
    mcq('Bảng tóm tắt cho thấy tuổi: nhỏ nhất 18, lớn nhất 999. Nên làm gì trước?', 'Tra xem 999 có phải mã "không trả lời" rồi xử lý', ['Chạy hồi quy luôn, vì OLS tự bỏ các số lạ', 'Đổi 999 thành tuổi trung bình của cả mẫu', 'Lấy log của tuổi để số 999 nhỏ lại'], 'Một dòng tuổi 999 ở rìa X sẽ kéo cả đường. OLS không tự biết đó là số rác.'),
    mcq('Dòng mã nào của statsmodels cho lương theo giới, kinh nghiệm và tương tác của chúng?', 'luong ~ nu * kn', ['luong ~ nu + kn', 'nu * kn ~ luong', 'luong = nu × kn'], 'Dấu * tự thêm cả nu, kn lẫn tích. Dấu + chỉ thêm hai biến rời. Y đứng bên trái dấu ~.'),
    num('Trong mã, kinh nghiệm có hệ số 0,03 và kinh nghiệm bình phương −0,0005. Đỉnh ở năm thứ mấy?', 0.03 / (2 * 0.0005), 'năm', '0,03 ÷ 0,001.'),
    mcq('Đoạn mã sinh dữ liệu không ghi hạt giống. Hai người cùng chạy mà ra số khác nhau. Vì sao?', 'Mỗi lần chạy, máy bốc một dãy số khác', ['Một người dùng máy chậm hơn', 'OLS cho đáp số khác nhau mỗi lần chạy', 'Một người có nhiều quan sát thật hơn'], 'Cùng hạt giống thì cùng dãy số. OLS trên cùng dữ liệu luôn cho cùng đáp số.'),
    mcq('Bootstrap 2.000 lần cho độ lệch chuẩn của độ dốc là 0,169. Con số đó ước lượng cái gì?', 'Sai số chuẩn của độ dốc', ['Độ dốc thật của cả tổng thể', 'Độ lệch chuẩn của lương trong mẫu', 'P-value của độ dốc'], 'Bốc lại mẫu nhiều lần để xem độ dốc dao động cỡ nào, đúng nghĩa của SE.'),
    dir('Trong hàm ols, bạn đổi từ SE vững sang SE kiểu cũ. Kết quả in ra đổi thế nào?', [['Hệ số b', 'same'], ['R²', 'same']], 'Chỉ V và se đổi. Đường và phần dư vẫn vậy.'),
    multi('Việc nào giúp người khác chạy lại được kết quả của bạn?', ['Ghi hạt giống ngẫu nhiên trong mã', 'Giữ tệp dữ liệu gốc, sửa gì thì sửa bằng mã'], ['Sửa tay vài ô trong bảng tính cho gọn', 'Chỉ lưu bảng kết quả cuối cùng'], 'Sửa tay không để lại dấu vết. Chỉ có bảng cuối thì không ai kiểm được.'),
    num('X = 1, 2, 3 và Y = 2, 2, 5. Hàm ols sẽ trả về độ dốc bao nhiêu?', line([1, 2, 3], [2, 2, 5]).b, '', 'Tử: (−1)(−1) + 0 + (1)(2) = 3. Mẫu: 2.'),
    num('In ra: thành phố 0,1041 trong hồi quy log lương. Người ở thành phố lớn có lương cao hơn đúng bao nhiêu %? (e mũ 0,1041 = 1,1097, làm tròn 1 chữ số)', 100 * (Math.exp(REG.ln.b[6]) - 1), '%', '1,1097 − 1.', 0.05),
  ],
  study: { title: 'Kiểm bài của một đồng nghiệp', story: 'Ben gửi bạn mã phân tích 1.000 căn hộ cho thuê, kết quả là tiền thuê ($/tháng). Hồi quy theo diện tích (m²) in ra: hằng số 310,0 (25,0), dien_tich 14,0 (0,5), R2 0,44. Có 60 căn ghi diện tích bằng 0. (Số liệu giả định.)', steps: [
    mcq('60 căn diện tích 0 m² nên được hiểu là gì?', 'Rất có thể là ô bị bỏ trống khi nhập', ['Căn hộ quá nhỏ nên được làm tròn xuống', 'Căn hộ cho thuê với giá bằng 0', 'Bình thường, OLS cần có điểm tại X = 0'], 'Không có căn hộ 0 m². Phải tra nguồn, rồi thường là coi như thiếu dữ liệu.'),
    dir('Các căn ghi 0 m² thật ra rộng cỡ trung bình và có tiền thuê cỡ trung bình. Bỏ chúng đi thì hồi quy đổi thế nào?', [['Độ dốc', 'up'], ['Hằng số', 'down']], '60 điểm giả ở X = 0 với Y cao nâng đầu trái của đường, làm đường thoải đi.'),
    num('Sau khi bỏ 60 căn, in ra: hằng số 120, dien_tich 17,5 (0,5). Dự đoán tiền thuê căn 60 m²?', 120 + 17.5 * 60, '$', '120 + 1.050.'),
    num('Khoảng 95% của độ dốc mới, cận dưới là bao nhiêu? (dùng 1,96)', 17.5 - 1.96 * 0.5, '$', '17,5 − 0,98. Con số cũ 14 nằm hẳn bên ngoài.'),
    mcq('Ben nên ghi gì trong báo cáo?', 'Nói rõ đã bỏ 60 căn, vì sao, và kết quả nếu giữ lại', ['Không cần ghi, vì đó là lỗi nhập liệu nhỏ', 'Chỉ ghi kết quả mới, vì nó có hệ số cao hơn hẳn kết quả cũ', 'Chỉ ghi kết quả cũ, vì dùng đủ 1.000 căn'], 'Người đọc phải biết dữ liệu đã bị đụng vào ở đâu.'),
  ] },
  terms: [
    ['Hạt giống ngẫu nhiên', 'Random seed', 'Con số khởi động để máy sinh lại đúng dãy số cũ.'],
    ['Thống kê mô tả', 'Summary statistics', 'Trung bình, nhỏ nhất, lớn nhất của từng biến, xem trước khi phân tích.'],
    ['Dữ liệu thiếu', 'Missing data', 'Ô trống hoặc mã thay cho "không trả lời".'],
    ['Lấy mẫu lại', 'Bootstrap', 'Bốc lại từ chính mẫu nhiều lần để đo độ dao động.'],
    ['Công thức mô hình', 'Model formula', 'Cách viết hồi quy trong phần mềm: Y ~ X1 + X2.'],
    ['Chạy lại được', 'Reproducible', 'Người khác dùng mã và dữ liệu của bạn thì ra đúng kết quả đó.'],
  ],
});
