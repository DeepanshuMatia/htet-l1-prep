/* HTET Level 1 — General Studies: Quantitative Aptitude, Reasoning, Haryana GK */
HTET.register({
  id: "gs",
  en: "General Studies (Quant, Reasoning, Haryana GK)",
  hi: "सामान्य अध्ययन (गणितीय अभियोग्यता, तर्कशक्ति, हरियाणा सामान्य ज्ञान)",
  icon: "🧠",
  marks: 30,
  intro: `
<div class="en"><p><b>30 marks = Quantitative Aptitude (10) + Reasoning (10) + Haryana GK &amp; Awareness (10).</b> These are the most "scoring" marks of the paper: questions are short, factual or formula-based, and need no pedagogy. Revise formulas until they are automatic, practise mental shortcuts (unit digit, LCM, percentage-fraction table), and memorise Haryana facts in tables (districts, rivers, battles, dances, personalities).</p>
<p><b>HTET 2024 pattern:</b> Quant = arithmetic (percentage, profit, SI, LCM, ratio) <b>plus mensuration and trigonometry</b> (4 of 10). Reasoning = mixed series, letter series, analogy, substitution coding, odd one out, dictionary order, calendar, direction, ranking, blood relation. GK = <b>entirely Haryana and very specific</b> — first office-holders, new districts, 1857 local leaders, Mahabharata-era towns, fairs with their place and year, sanctuaries by district, state institutions and their counts.</p>
<p><b>Strategy:</b> attempt Haryana GK first (fast, 20–30 s each), then reasoning, then quant. Never spend more than 90 seconds on one numerical question — mark and move on.</p></div>
<div class="hi"><p><b>HTET 2024 पैटर्न:</b> गणित में अंकगणित के साथ <b>क्षेत्रमिति और त्रिकोणमिति</b> (10 में 4); GK <b>पूर्णतः हरियाणा</b> पर और बहुत विशिष्ट।</p>
<p><b>30 अंक = गणितीय अभियोग्यता (10) + तर्कशक्ति (10) + हरियाणा सामान्य ज्ञान (10)।</b> ये प्रश्नपत्र के सबसे "स्कोरिंग" अंक हैं — प्रश्न छोटे, तथ्य या सूत्र आधारित होते हैं। सूत्रों को इतना दोहराएँ कि वे स्वतः याद आएँ, शॉर्टकट (इकाई अंक, LCM, प्रतिशत-भिन्न तालिका) का अभ्यास करें और हरियाणा के तथ्य तालिकाओं में याद करें।</p>
<p><b>रणनीति:</b> पहले हरियाणा GK (हर प्रश्न 20–30 सेकंड), फिर तर्कशक्ति, फिर गणित। किसी एक गणना पर 90 सेकंड से अधिक न लगाएँ।</p></div>
`,
  topics: [
    {
      id: "gs-number-system", group: "quant",
      en: "Number System, HCF/LCM, Simplification, Squares & Cubes",
      hi: "संख्या पद्धति, HCF/LCM, सरलीकरण, वर्ग और घन",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> 2–3 of the 10 quant questions usually come from numbers, HCF/LCM and BODMAS. They are the fastest marks if the rules are fresh.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> गणित के 10 में से 2–3 प्रश्न प्रायः संख्या, HCF/LCM और BODMAS से आते हैं। नियम याद हों तो ये सबसे तेज़ अंक हैं।</p></div>

<h3><span class="en">Types of numbers</span><span class="hi">संख्याओं के प्रकार</span></h3>
<table>
<tr><th>Type / प्रकार</th><th>Meaning / अर्थ</th><th>Example</th></tr>
<tr><td>Natural (प्राकृत)</td><td>1, 2, 3 …</td><td>0 is NOT natural</td></tr>
<tr><td>Whole (पूर्ण)</td><td>0, 1, 2, 3 …</td><td>smallest = 0</td></tr>
<tr><td>Integers (पूर्णांक)</td><td>… −2, −1, 0, 1, 2 …</td><td></td></tr>
<tr><td>Prime (अभाज्य)</td><td>exactly 2 factors</td><td>2 = only even prime; 1 is neither</td></tr>
<tr><td>Co-prime (सह-अभाज्य)</td><td>HCF = 1</td><td>(8, 15)</td></tr>
<tr><td>Rational (परिमेय)</td><td>p/q, q ≠ 0</td><td>0.333…, 3/4</td></tr>
<tr><td>Irrational (अपरिमेय)</td><td>non-terminating, non-repeating</td><td>√2, π</td></tr>
</table>
<p>Primes up to 50 (15): 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. Primes up to 100 = 25.</p>

<h3><span class="en">Divisibility rules</span><span class="hi">विभाज्यता के नियम</span></h3>
<table>
<tr><th>By</th><th>Rule / नियम</th></tr>
<tr><td>2 / 5 / 10</td><td>last digit even / 0 or 5 / 0</td></tr>
<tr><td>3 / 9</td><td>sum of digits divisible by 3 / 9</td></tr>
<tr><td>4 / 8</td><td>last 2 / last 3 digits divisible by 4 / 8</td></tr>
<tr><td>6</td><td>by 2 and 3 both</td></tr>
<tr><td>11</td><td>(sum of odd-place digits) − (sum of even-place digits) = 0 or multiple of 11</td></tr>
</table>

<h3><span class="en">HCF &amp; LCM formulas</span><span class="hi">HCF और LCM सूत्र</span></h3>
<div class="box key">
<p>• HCF × LCM = Product of the two numbers (only for TWO numbers)</p>
<p>• HCF of fractions = HCF of numerators ÷ LCM of denominators</p>
<p>• LCM of fractions = LCM of numerators ÷ HCF of denominators</p>
<p>• Greatest number dividing a, b, c leaving same remainder r = HCF(a−r, b−r, c−r)</p>
<p>• Smallest number which on dividing by a, b, c leaves remainder r = LCM(a, b, c) + r</p>
<p>• Bells/lights together again → LCM; cutting into largest equal pieces → HCF</p>
</div>

<div class="box example">
<p><b>Worked example 1:</b> HCF and LCM of 36 and 84.</p>
<p>36 = 2² × 3², 84 = 2² × 3 × 7 → HCF = 2² × 3 = <b>12</b> (lowest powers of common primes); LCM = 2² × 3² × 7 = <b>252</b> (highest powers of all primes). Check: 12 × 252 = 3024 = 36 × 84 ✔</p>
</div>

<h3><span class="en">BODMAS (simplification)</span><span class="hi">BODMAS (सरलीकरण)</span></h3>
<div class="en"><p>Order: <b>B</b>rackets → <b>O</b>f → <b>D</b>ivision → <b>M</b>ultiplication → <b>A</b>ddition → <b>S</b>ubtraction. Brackets order: ( ) → { } → [ ]. Division and multiplication are done left-to-right when they occur together.</p></div>
<div class="hi"><p>क्रम: कोष्ठक → का (of) → भाग → गुणा → जोड़ → घटाना। कोष्ठक का क्रम: छोटा ( ) → मझला { } → बड़ा [ ]।</p></div>
<div class="box example">
<p><b>Worked example 2:</b> 18 + 6 ÷ 3 × 2 − 4 = 18 + 2 × 2 − 4 = 18 + 4 − 4 = <b>18</b></p>
</div>

<h3><span class="en">Squares, cubes, unit digit</span><span class="hi">वर्ग, घन, इकाई अंक</span></h3>
<table>
<tr><th>n</th><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>25</td></tr>
<tr><th>n²</th><td>121</td><td>144</td><td>169</td><td>196</td><td>225</td><td>256</td><td>289</td><td>324</td><td>361</td><td>400</td><td>625</td></tr>
</table>
<table>
<tr><th>n</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td></tr>
<tr><th>n³</th><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td><td>1331</td><td>1728</td><td>2197</td></tr>
</table>
<div class="box tip">
<p><b>Shortcuts:</b> a² − b² = (a+b)(a−b); (a+b)² = a² + 2ab + b². Square of a number ending in 5: 35² → 3×4 = 12, append 25 → 1225.</p>
<p><b>Unit digit cycle (power):</b> 2 → 2,4,8,6; 3 → 3,9,7,1; 7 → 7,9,3,1; 8 → 8,4,2,6 (cycle of 4). 0,1,5,6 always repeat themselves. Divide power by 4, use remainder (remainder 0 → 4th term).</p>
<p><b>Sums:</b> 1+2+…+n = n(n+1)/2; sum of first n odd numbers = n²; 1²+…+n² = n(n+1)(2n+1)/6.</p>
</div>
<div class="box example">
<p><b>Worked example 3:</b> Unit digit of 7²³ → 23 ÷ 4 remainder 3 → 3rd term of (7, 9, 3, 1) = <b>3</b>.</p>
<p><b>Worked example 4:</b> √1764: ends in 4 → root ends in 2 or 8; 40² = 1600, 45² = 2025 → between 40 and 45 → <b>42</b>.</p>
</div>
<div class="box trap">
<p><b>Traps:</b> 1 is neither prime nor composite. HCF × LCM = product works only for two numbers. In BODMAS, "of" is solved before division (½ of 8 ÷ 2 = 4 ÷ 2 = 2).</p>
</div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> 15 primes ≤ 50 • HCF = lowest common powers, LCM = highest powers • Remainder problem → LCM + r • BODMAS • unit-digit cycle of 4 • n(n+1)/2.</p></div>
`,
      questions: [
        { q: "What is the HCF of 36 and 84?", qh: "36 और 84 का महत्तम समापवर्तक (HCF) क्या है?", o: ["6","12","18","24"], a: 1, e: "36 = 2²×3², 84 = 2²×3×7. Common lowest powers: 2²×3 = 12.", eh: "36 = 2²×3², 84 = 2²×3×7। उभयनिष्ठ न्यूनतम घात: 2²×3 = 12।" },
        { q: "The product of two numbers is 2160 and their HCF is 12. Their LCM is:", qh: "दो संख्याओं का गुणनफल 2160 और HCF 12 है। उनका LCM है:", o: ["120","150","180","216"], a: 2, e: "LCM = Product ÷ HCF = 2160 ÷ 12 = 180.", eh: "LCM = गुणनफल ÷ HCF = 2160 ÷ 12 = 180।" },
        { q: "Simplify: 18 + 6 ÷ 3 × 2 − 4", qh: "सरल कीजिए: 18 + 6 ÷ 3 × 2 − 4", o: ["14","16","10","18"], a: 3, e: "Division first: 6÷3 = 2; then ×2 = 4. So 18 + 4 − 4 = 18.", eh: "पहले भाग: 6÷3 = 2; फिर ×2 = 4। अतः 18 + 4 − 4 = 18।" },
        { q: "What is the square root of 1764?", qh: "1764 का वर्गमूल क्या है?", o: ["38","42","44","48"], a: 1, e: "Ends in 4 → root ends in 2 or 8. 40² = 1600 < 1764 < 2025 = 45², so root is 42. Check 42² = 1764.", eh: "अंतिम अंक 4 → मूल का अंतिम अंक 2 या 8। 40² = 1600 और 45² = 2025 के बीच, अतः 42। जाँच: 42² = 1764।" },
        { q: "The smallest number which when divided by 6, 8 and 12 leaves remainder 3 in each case is:", qh: "वह सबसे छोटी संख्या कौन-सी है जिसे 6, 8 और 12 से भाग देने पर हर बार 3 शेष बचे?", o: ["27","24","51","99"], a: 0, e: "LCM(6, 8, 12) = 24. Required number = 24 + 3 = 27.", eh: "LCM(6, 8, 12) = 24। अभीष्ट संख्या = 24 + 3 = 27।" },
        { q: "Which of the following numbers is divisible by 11?", qh: "निम्नलिखित में से कौन-सी संख्या 11 से विभाज्य है?", o: ["123456","234567","345678","918082"], a: 3, e: "918082: odd places 9+8+8 = 25, even places 1+0+2 = 3; difference 22 is a multiple of 11. Others give a difference of 3.", eh: "918082: विषम स्थान 9+8+8 = 25, सम स्थान 1+0+2 = 3; अंतर 22, जो 11 का गुणज है। अन्य में अंतर 3 आता है।" },
        { q: "What is the unit digit of 7²³?", qh: "7²³ का इकाई अंक क्या है?", o: ["1","3","7","9"], a: 1, e: "Cycle of 7: 7, 9, 3, 1. 23 ÷ 4 leaves remainder 3 → 3rd term = 3.", eh: "7 का चक्र: 7, 9, 3, 1। 23 ÷ 4 का शेषफल 3 → तीसरा पद = 3।" },
        { q: "The LCM of 2/3, 4/9 and 8/15 is:", qh: "2/3, 4/9 और 8/15 का LCM है:", o: ["8/3","2/45","8/45","4/3"], a: 0, e: "LCM of fractions = LCM of numerators (2,4,8) ÷ HCF of denominators (3,9,15) = 8 ÷ 3 = 8/3.", eh: "भिन्नों का LCM = अंशों (2,4,8) का LCM ÷ हरों (3,9,15) का HCF = 8/3।" },
        { q: "Three bells ring at intervals of 12, 18 and 30 minutes. If they ring together at 8:00 AM, when will they next ring together?", qh: "तीन घंटियाँ 12, 18 और 30 मिनट के अंतराल पर बजती हैं। यदि वे सुबह 8:00 बजे एक साथ बजें, तो अगली बार एक साथ कब बजेंगी?", o: ["10:00 AM","10:30 AM","12:00 noon","11:00 AM"], oh: ["सुबह 10:00","सुबह 10:30","दोपहर 12:00","सुबह 11:00"], a: 3, e: "LCM(12, 18, 30) = 180 minutes = 3 hours. 8:00 + 3 h = 11:00 AM.", eh: "LCM(12, 18, 30) = 180 मिनट = 3 घंटे। 8:00 + 3 घंटे = सुबह 11:00।" },
        { q: "The least number which is exactly divisible by 8, 15, 21 and 35 is:", qh: "वह सबसे छोटी संख्या जो 8, 15, 21 और 35 से पूर्णतः विभाज्य हो, है:", o: ["420","840","1680","2520"], a: 1, e: "8 = 2³, 15 = 3×5, 21 = 3×7, 35 = 5×7. LCM = 2³ × 3 × 5 × 7 = 840. (420 is not divisible by 8.)", eh: "8 = 2³, 15 = 3×5, 21 = 3×7, 35 = 5×7। LCM = 2³ × 3 × 5 × 7 = 840। (420, 8 से विभाज्य नहीं।)" },
        { q: "The greatest number which divides 43, 91 and 183 leaving the same remainder in each case is:", qh: "वह सबसे बड़ी संख्या कौन-सी है जिससे 43, 91 और 183 को भाग देने पर हर बार समान शेषफल बचे?", o: ["4","7","9","13"], a: 0, e: "Take differences: 91 − 43 = 48, 183 − 91 = 92, 183 − 43 = 140. HCF(48, 92, 140) = 4. Check: each number leaves remainder 3 on division by 4.", eh: "अंतर लें: 91 − 43 = 48, 183 − 91 = 92, 183 − 43 = 140। HCF(48, 92, 140) = 4। जाँच: प्रत्येक को 4 से भाग देने पर शेष 3।" },
        { q: "The least 4-digit number exactly divisible by 12, 15 and 20 is:", qh: "12, 15 और 20 से पूर्णतः विभाज्य 4 अंकों की सबसे छोटी संख्या है:", o: ["1080","1060","1020","1200"], a: 2, e: "LCM(12, 15, 20) = 60. 1000 ÷ 60 = 16 remainder 40, so next multiple = 60 × 17 = 1020.", eh: "LCM(12, 15, 20) = 60। 1000 ÷ 60 = 16 शेष 40, अतः अगला गुणज = 60 × 17 = 1020।" },
        { q: "The greatest 4-digit number exactly divisible by 15, 25, 40 and 75 is:", qh: "15, 25, 40 और 75 से पूर्णतः विभाज्य 4 अंकों की सबसे बड़ी संख्या है:", o: ["9000","9800","9900","9600"], a: 3, e: "LCM = 2³ × 3 × 5² = 600. 9999 ÷ 600 = 16 remainder 399 → 9999 − 399 = 9600.", eh: "LCM = 2³ × 3 × 5² = 600। 9999 ÷ 600 = 16 शेष 399 → 9999 − 399 = 9600।" },
        { q: "The HCF of two numbers is 11 and their LCM is 693. If one number is 77, the other is:", qh: "दो संख्याओं का HCF 11 और LCM 693 है। यदि एक संख्या 77 है, तो दूसरी है:", o: ["63","121","99","143"], a: 2, e: "Other = HCF × LCM ÷ 77 = 11 × 693 ÷ 77 = 99. Check: HCF(77, 99) = 11 ✔", eh: "दूसरी = HCF × LCM ÷ 77 = 11 × 693 ÷ 77 = 99। जाँच: HCF(77, 99) = 11 ✔" },
        { q: "How many numbers between 100 and 300 are divisible by both 6 and 8?", qh: "100 और 300 के बीच कितनी संख्याएँ 6 और 8 दोनों से विभाज्य हैं?", o: ["6","7","9","8"], a: 3, e: "Divisible by both ⇒ divisible by LCM(6, 8) = 24. Multiples: 24×5 = 120 … 24×12 = 288 → 12 − 5 + 1 = 8.", eh: "दोनों से विभाज्य ⇒ LCM(6, 8) = 24 से विभाज्य। गुणज: 24×5 = 120 … 24×12 = 288 → 12 − 5 + 1 = 8।" },
        { q: "The unit digit of 3<sup>65</sup> × 6<sup>59</sup> × 7<sup>71</sup> is:", qh: "3<sup>65</sup> × 6<sup>59</sup> × 7<sup>71</sup> का इकाई अंक है:", o: ["1","2","4","6"], a: 2, e: "3⁶⁵: 65 ÷ 4 rem 1 → 3. 6 always → 6. 7⁷¹: 71 ÷ 4 rem 3 → 3. Product of unit digits 3 × 6 × 3 = 54 → 4.", eh: "3⁶⁵: 65 ÷ 4 शेष 1 → 3। 6 सदा → 6। 7⁷¹: 71 ÷ 4 शेष 3 → 3। 3 × 6 × 3 = 54 → इकाई अंक 4।" },
        { q: "If √(1 + x/144) = 13/12, then x equals:", qh: "यदि √(1 + x/144) = 13/12, तो x बराबर है:", o: ["25","13","1","144"], a: 0, e: "Square both sides: 1 + x/144 = 169/144 → x/144 = 25/144 → x = 25.", eh: "दोनों पक्षों का वर्ग: 1 + x/144 = 169/144 → x/144 = 25/144 → x = 25।" }
      ]
    },
    {
      id: "gs-percentage", group: "quant",
      en: "Percentage, Profit & Loss, Simple & Compound Interest",
      hi: "प्रतिशत, लाभ-हानि, साधारण और चक्रवृद्धि ब्याज",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Percentage is the backbone of profit-loss, discount, interest and population questions. Usually 2–3 questions. Learning the fraction ⇄ percentage table turns most of them into mental maths.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> प्रतिशत ही लाभ-हानि, छूट, ब्याज और जनसंख्या प्रश्नों का आधार है। प्रायः 2–3 प्रश्न। भिन्न ⇄ प्रतिशत तालिका याद हो तो अधिकांश प्रश्न मौखिक हल हो जाते हैं।</p></div>

<h3><span class="en">Fraction ⇄ Percentage table</span><span class="hi">भिन्न ⇄ प्रतिशत तालिका</span></h3>
<table>
<tr><td>1/2 = 50%</td><td>1/3 = 33⅓%</td><td>1/4 = 25%</td><td>1/5 = 20%</td><td>1/6 = 16⅔%</td></tr>
<tr><td>1/7 ≈ 14.28%</td><td>1/8 = 12.5%</td><td>1/9 = 11.11%</td><td>1/10 = 10%</td><td>1/11 = 9.09%</td></tr>
<tr><td>1/12 = 8⅓%</td><td>1/16 = 6.25%</td><td>1/20 = 5%</td><td>3/8 = 37.5%</td><td>5/8 = 62.5%</td></tr>
</table>

<h3><span class="en">Percentage formulas</span><span class="hi">प्रतिशत सूत्र</span></h3>
<div class="box key">
<p>• x% of y = y% of x (8% of 50 = 50% of 8 = 4)</p>
<p>• If A is r% more than B, then B is less than A by r/(100 + r) × 100 %</p>
<p>• If A is r% less than B, then B is more than A by r/(100 − r) × 100 %</p>
<p>• Price rises by r% → reduce consumption by r/(100 + r) × 100 % to keep expense same</p>
<p>• Successive changes a% and b%: net = a + b + ab/100 (use minus sign for decrease)</p>
<p>• Population after n years = P(1 + r/100)ⁿ</p>
</div>

<h3><span class="en">Profit &amp; Loss</span><span class="hi">लाभ और हानि</span></h3>
<div class="box key">
<p>• Profit = SP − CP; Loss = CP − SP (CP = cost price/क्रय मूल्य, SP = selling price/विक्रय मूल्य)</p>
<p>• Profit % = Profit/CP × 100 (always on CP!)</p>
<p>• SP = CP × (100 + P%)/100; CP = SP × 100/(100 + P%) — for loss use (100 − L%)</p>
<p>• Discount is always on Marked Price (MP / अंकित मूल्य): SP = MP × (100 − D%)/100</p>
<p>• False weight: Gain % = Error/(True value − Error) × 100</p>
</div>
<div class="box example">
<p><b>Worked example 1:</b> By selling an article for Rs. 720 a man loses 10%. Find CP.</p>
<p>SP = 90% of CP → CP = 720 × 100/90 = <b>Rs. 800</b>.</p>
<p><b>Worked example 2:</b> Successive discounts of 20% and 10% = 20 + 10 − (20×10)/100 = <b>28%</b> (not 30%).</p>
</div>

<h3><span class="en">Simple &amp; Compound Interest</span><span class="hi">साधारण और चक्रवृद्धि ब्याज</span></h3>
<div class="box key">
<p>• SI = P × R × T / 100; Amount A = P + SI</p>
<p>• CI: A = P(1 + R/100)ᵀ; CI = A − P</p>
<p>• Half-yearly: rate R/2, time 2T. Quarterly: R/4, 4T</p>
<p>• CI − SI for 2 years = P(R/100)²; for 3 years = P(R/100)²(3 + R/100)</p>
<p>• Sum becomes n times at SI in T years → R = (n − 1) × 100 / T</p>
</div>
<div class="box example">
<p><b>Worked example 3:</b> CI on Rs. 10,000 at 10% p.a. for 2 years.</p>
<p>A = 10000 × 1.1 × 1.1 = 12,100 → CI = <b>Rs. 2,100</b>. SI would be 2,000; difference = 10000 × (0.1)² = 100 ✔</p>
<p><b>Tip:</b> 10% CI for 2 years = 21% effective; 20% for 2 years = 44%; successive formula a + b + ab/100 works for CI too.</p>
</div>
<div class="box trap">
<p><b>Traps:</b> Profit % is on CP, discount % is on MP. "Loss of 10% on SP" type wording is rare — read carefully. Two successive 10% increases ≠ 20% (it is 21%). An increase of 20% followed by a decrease of 20% gives a net 4% LOSS.</p>
</div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> r/(100+r) • a+b+ab/100 • P% on CP, D% on MP • SI = PRT/100 • A = P(1+R/100)ᵀ • CI−SI (2 yrs) = P(R/100)².</p></div>
`,
      questions: [
        { q: "20% of 35% of 400 is:", qh: "400 के 35% का 20% है:", o: ["28","56","70","14"], a: 0, e: "35% of 400 = 140; 20% of 140 = 28.", eh: "400 का 35% = 140; 140 का 20% = 28।" },
        { q: "If the price of sugar rises by 25%, by what percent must a family reduce consumption to keep the expense unchanged?", qh: "चीनी का मूल्य 25% बढ़ जाए, तो खर्च समान रखने के लिए खपत कितने प्रतिशत घटानी होगी?", o: ["25%","16.67%","20%","15%"], a: 2, e: "Reduction = 25/(100+25) × 100 = 25/125 × 100 = 20%.", eh: "कमी = 25/(100+25) × 100 = 20%।" },
        { q: "By selling an article for Rs. 720, a man loses 10%. The cost price is:", qh: "एक वस्तु Rs. 720 में बेचने पर 10% हानि होती है। क्रय मूल्य है:", o: ["Rs. 780","Rs. 792","Rs. 820","Rs. 800"], a: 3, e: "SP = 90% of CP → CP = 720 × 100/90 = 800.", eh: "विक्रय मूल्य = क्रय मूल्य का 90% → क्रय मूल्य = 720 × 100/90 = 800।" },
        { q: "Simple interest on Rs. 5000 at 8% per annum for 3 years is:", qh: "Rs. 5000 पर 8% वार्षिक दर से 3 वर्ष का साधारण ब्याज है:", o: ["Rs. 1000","Rs. 1200","Rs. 1500","Rs. 1800"], a: 1, e: "SI = PRT/100 = 5000 × 8 × 3 / 100 = 1200.", eh: "SI = PRT/100 = 5000 × 8 × 3 / 100 = 1200।" },
        { q: "Compound interest on Rs. 10,000 at 10% per annum for 2 years (compounded annually) is:", qh: "Rs. 10,000 पर 10% वार्षिक दर से 2 वर्ष का चक्रवृद्धि ब्याज (वार्षिक संयोजन) है:", o: ["Rs. 2000","Rs. 2200","Rs. 2010","Rs. 2100"], a: 3, e: "A = 10000 × 1.1 × 1.1 = 12100. CI = 12100 − 10000 = 2100.", eh: "A = 10000 × 1.1 × 1.1 = 12100। CI = 12100 − 10000 = 2100।" },
        { q: "The difference between CI and SI on Rs. 5000 at 10% per annum for 2 years is:", qh: "Rs. 5000 पर 10% वार्षिक दर से 2 वर्ष के चक्रवृद्धि और साधारण ब्याज का अंतर है:", o: ["Rs. 50","Rs. 25","Rs. 100","Rs. 500"], a: 0, e: "Difference = P(R/100)² = 5000 × (1/10)² = 50.", eh: "अंतर = P(R/100)² = 5000 × (1/10)² = 50।" },
        { q: "Two successive discounts of 20% and 10% are equivalent to a single discount of:", qh: "20% और 10% की दो क्रमागत छूटें किस एकल छूट के बराबर हैं?", o: ["30%","28%","27%","25%"], a: 1, e: "Net = 20 + 10 − (20×10)/100 = 28%.", eh: "कुल = 20 + 10 − (20×10)/100 = 28%।" },
        { q: "A sum doubles itself in 8 years at simple interest. The rate of interest per annum is:", qh: "कोई राशि साधारण ब्याज पर 8 वर्ष में दोगुनी हो जाती है। वार्षिक ब्याज दर है:", o: ["10%","8%","12.5%","15%"], a: 2, e: "Interest = P in 8 years → R = 100/8 = 12.5%. Formula: (n−1)×100/T = 1×100/8.", eh: "8 वर्ष में ब्याज = मूलधन → R = 100/8 = 12.5%।" },
        { q: "A's salary is 25% more than B's. By what percent is B's salary less than A's?", qh: "A का वेतन B से 25% अधिक है। B का वेतन A से कितने प्रतिशत कम है?", o: ["25%","15%","30%","20%"], a: 3, e: "r/(100+r) × 100 = 25/125 × 100 = 20%.", eh: "r/(100+r) × 100 = 25/125 × 100 = 20%।" },
        { q: "The population of a village is 10,000 and grows at 10% per year. What will it be after 2 years?", qh: "एक गाँव की जनसंख्या 10,000 है जो 10% प्रति वर्ष बढ़ती है। 2 वर्ष बाद जनसंख्या कितनी होगी?", o: ["12000","12210","12100","11000"], a: 2, e: "10000 × 1.1 × 1.1 = 12100.", eh: "10000 × 1.1 × 1.1 = 12100।" },
        { q: "A dishonest shopkeeper sells goods at cost price but uses a weight of 900 g instead of 1 kg. His gain percent is:", qh: "एक बेईमान दुकानदार क्रय मूल्य पर सामान बेचता है पर 1 किग्रा के स्थान पर 900 ग्राम तौलता है। उसका लाभ प्रतिशत है:", o: ["10%","11.11%","9.09%","12.5%"], a: 1, e: "Gain % = Error/(True − Error) × 100 = 100/900 × 100 = 11.11%.", eh: "लाभ % = त्रुटि/(सही − त्रुटि) × 100 = 100/900 × 100 = 11.11%।" },
        { q: "A student needs 33% marks to pass. He gets 125 marks and fails by 40 marks. Maximum marks are:", qh: "उत्तीर्ण होने के लिए 33% अंक चाहिए। एक छात्र को 125 अंक मिले और वह 40 अंकों से अनुत्तीर्ण हुआ। पूर्णांक हैं:", o: ["400","450","500","550"], a: 2, e: "Pass marks = 125 + 40 = 165 = 33% of max → max = 165 × 100/33 = 500.", eh: "उत्तीर्णांक = 125 + 40 = 165 = पूर्णांक का 33% → पूर्णांक = 165 × 100/33 = 500।" },
        { q: "Pencils are bought at 6 for Rs. 5 and sold at 5 for Rs. 6. The profit percent is:", qh: "पेंसिलें Rs. 5 में 6 की दर से खरीदी गईं और Rs. 6 में 5 की दर से बेची गईं। लाभ प्रतिशत है:", o: ["20%","22%","36%","44%"], a: 3, e: "CP of 1 = 5/6, SP of 1 = 6/5. SP/CP = (6/5) ÷ (5/6) = 36/25 = 1.44 → profit 44%. (20% is the trap.)", eh: "1 का क्रय मूल्य = 5/6, विक्रय मूल्य = 6/5। SP/CP = 36/25 = 1.44 → लाभ 44%। (20% जाल है।)" },
        { q: "A sum of money at simple interest amounts to Rs. 1380 in 3 years and to Rs. 1500 in 5 years. The sum is:", qh: "कोई राशि साधारण ब्याज पर 3 वर्ष में Rs. 1380 और 5 वर्ष में Rs. 1500 हो जाती है। मूलधन है:", o: ["Rs. 1100","Rs. 1200","Rs. 1150","Rs. 1250"], a: 1, e: "Interest for 2 years = 1500 − 1380 = 120 → 60 per year. Interest for 3 years = 180 → P = 1380 − 180 = 1200 (rate = 60/1200 = 5%).", eh: "2 वर्ष का ब्याज = 120 → प्रति वर्ष 60। 3 वर्ष का ब्याज = 180 → मूलधन = 1380 − 180 = 1200 (दर 5%)।" },
        { q: "By selling 33 metres of cloth, a shopkeeper gains the selling price of 11 metres. His gain percent is:", qh: "33 मीटर कपड़ा बेचकर एक दुकानदार को 11 मीटर के विक्रय मूल्य के बराबर लाभ होता है। उसका लाभ प्रतिशत है:", o: ["33⅓%","25%","50%","40%"], a: 2, e: "SP(33) − CP(33) = SP(11) → CP(33) = SP(22). Gain on 22 m worth = 11 m → 11/22 × 100 = 50%.", eh: "SP(33) − CP(33) = SP(11) → CP(33) = SP(22)। लाभ = 11/22 × 100 = 50%।" },
        { q: "A candidate who scores 30% marks fails by 50 marks, while another who scores 45% gets 25 marks more than the pass marks. The pass marks are:", qh: "30% अंक पाने वाला अभ्यर्थी 50 अंकों से अनुत्तीर्ण होता है, जबकि 45% अंक पाने वाले को उत्तीर्णांक से 25 अंक अधिक मिलते हैं। उत्तीर्णांक हैं:", o: ["200","180","225","250"], a: 0, e: "45% − 30% = 15% of max = 50 + 25 = 75 → max = 500. Pass = 30% of 500 + 50 = 150 + 50 = 200.", eh: "45% − 30% = 15% = 50 + 25 = 75 → पूर्णांक = 500। उत्तीर्णांक = 150 + 50 = 200।" },
        { q: "In an election between two candidates, the winner gets 58% of the valid votes and wins by 1120 votes. The total number of valid votes is:", qh: "दो प्रत्याशियों के चुनाव में विजेता को 58% वैध मत मिले और वह 1120 मतों से जीता। कुल वैध मत हैं:", o: ["6000","7500","8000","7000"], a: 3, e: "Loser gets 42%. Margin = 58 − 42 = 16% = 1120 → total = 1120 × 100/16 = 7000.", eh: "पराजित को 42%। अंतर = 16% = 1120 → कुल = 1120 × 100/16 = 7000।" },
        { q: "A sum amounts to Rs. 8820 in 2 years at 5% per annum compound interest (compounded annually). The sum is:", qh: "कोई राशि 5% वार्षिक चक्रवृद्धि ब्याज (वार्षिक संयोजन) पर 2 वर्ष में Rs. 8820 हो जाती है। मूलधन है:", o: ["Rs. 8000","Rs. 7500","Rs. 8200","Rs. 8400"], a: 0, e: "P × (21/20)² = 8820 → P = 8820 × 400/441 = 20 × 400 = 8000.", eh: "P × (21/20)² = 8820 → P = 8820 × 400/441 = 8000।" }
      ]
    },
    {
      id: "gs-ratio-average", group: "quant",
      en: "Ratio & Proportion, Average, Problems on Ages",
      hi: "अनुपात-समानुपात, औसत, आयु संबंधी प्रश्न",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Ratio thinking solves partnership, mixture, ages and average questions in one line. Expect 2–3 questions; almost all can be solved by "assume x" or by options-checking.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> अनुपात की सोच से साझेदारी, मिश्रण, आयु और औसत के प्रश्न एक पंक्ति में हल होते हैं। 2–3 प्रश्न अपेक्षित; अधिकांश "x मान लें" या विकल्प-जाँच से हल हो जाते हैं।</p></div>

<h3><span class="en">Ratio &amp; Proportion</span><span class="hi">अनुपात और समानुपात</span></h3>
<div class="box key">
<p>• Divide N in ratio a : b → parts = N·a/(a+b) and N·b/(a+b)</p>
<p>• a : b = c : d (proportion) → ad = bc (product of extremes = product of means)</p>
<p>• Fourth proportional to a, b, c = bc/a; Third proportional to a, b = b²/a</p>
<p>• Mean proportional between a and b = √(ab)</p>
<p>• Combine A:B = p:q and B:C = r:s → A:B:C = pr : qr : qs</p>
</div>
<div class="box example">
<p><b>Worked example 1:</b> A:B = 2:3 and B:C = 4:5. Find A:B:C.</p>
<p>Make B equal: multiply first by 4, second by 3 → A:B = 8:12, B:C = 12:15 → <b>8 : 12 : 15</b>.</p>
</div>

<h3><span class="en">Average</span><span class="hi">औसत</span></h3>
<div class="box key">
<p>• Average = Sum of observations ÷ Number of observations; Sum = Average × Number</p>
<p>• Average of first n natural numbers = (n+1)/2; of first n odd numbers = n; of first n even numbers = n+1</p>
<p>• Average of consecutive numbers (AP) = (first + last)/2 = middle term</p>
<p>• New person joins: his value = new avg × new count − old avg × old count</p>
<p>• Average speed for equal distances = 2xy/(x+y)</p>
</div>
<div class="box example">
<p><b>Worked example 2:</b> Average age of 30 students is 10 years. When the teacher's age is included, the average becomes 11. Teacher's age?</p>
<p>New total = 31 × 11 = 341; old total = 30 × 10 = 300 → teacher = <b>41 years</b>. Shortcut: 10 + 31 × 1 = 41.</p>
</div>

<h3><span class="en">Problems on Ages</span><span class="hi">आयु संबंधी प्रश्न</span></h3>
<div class="en"><p>Let present age = x. "n years ago" → x − n; "after n years" → x + n. The age DIFFERENCE between two people never changes. When ratios are given, take ages as 4x and 5x, etc.</p></div>
<div class="hi"><p>वर्तमान आयु = x मानें। "n वर्ष पहले" → x − n; "n वर्ष बाद" → x + n। दो व्यक्तियों की आयु का अंतर कभी नहीं बदलता। अनुपात दिया हो तो आयु 4x, 5x आदि मानें।</p></div>
<div class="box example">
<p><b>Worked example 3:</b> Present ages are in ratio 4:5. After 6 years ratio becomes 5:6. Find ages.</p>
<p>(4x+6)/(5x+6) = 5/6 → 24x + 36 = 25x + 30 → x = 6 → ages <b>24 and 30</b>.</p>
<p><b>Shortcut:</b> Difference in ratio parts is 1 in both (5−4 and 6−5), so 1 part changed from 4→5 for the younger, i.e. 1 part = 6 years.</p>
</div>
<div class="box tip"><p><b>Option-check trick:</b> In age and ratio questions, substitute options into the condition — usually faster than algebra.</p></div>
<div class="box trap"><p><b>Traps:</b> Average speed is NOT (x+y)/2. "Ratio 3:4" does not mean the numbers are 3 and 4. Adding the same number to both terms of a ratio changes it.</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> N·a/(a+b) • ad = bc • √(ab) • Sum = Avg × n • (n+1)/2 • 2xy/(x+y) • age difference is constant.</p></div>
`,
      questions: [
        { q: "Rs. 1200 is divided between A and B in the ratio 3:5. B's share is:", qh: "Rs. 1200 को A और B में 3:5 के अनुपात में बाँटा गया। B का हिस्सा है:", o: ["Rs. 450","Rs. 750","Rs. 600","Rs. 800"], a: 1, e: "B = 1200 × 5/8 = 750.", eh: "B = 1200 × 5/8 = 750।" },
        { q: "The mean proportional between 9 and 16 is:", qh: "9 और 16 का मध्यानुपाती है:", o: ["13","12.5","144","12"], a: 3, e: "√(9 × 16) = √144 = 12.", eh: "√(9 × 16) = √144 = 12।" },
        { q: "If A:B = 2:3 and B:C = 4:5, then A:B:C is:", qh: "यदि A:B = 2:3 और B:C = 4:5, तो A:B:C है:", o: ["2:3:5","6:9:10","8:12:15","8:12:5"], a: 2, e: "A:B = 8:12, B:C = 12:15 → A:B:C = 8:12:15.", eh: "A:B = 8:12, B:C = 12:15 → A:B:C = 8:12:15।" },
        { q: "The average of 5 numbers is 20. If one number is removed, the average of the rest becomes 18. The removed number is:", qh: "5 संख्याओं का औसत 20 है। एक संख्या हटाने पर शेष का औसत 18 हो जाता है। हटाई गई संख्या है:", o: ["22","26","30","28"], a: 3, e: "Total = 100; remaining 4 total = 72 → removed = 28.", eh: "कुल = 100; शेष 4 का योग = 72 → हटाई गई संख्या = 28।" },
        { q: "The average age of 30 students is 10 years. Including the teacher, the average becomes 11 years. The teacher's age is:", qh: "30 छात्रों की औसत आयु 10 वर्ष है। शिक्षक को सम्मिलित करने पर औसत 11 वर्ष हो जाती है। शिक्षक की आयु है:", o: ["40 years","41 years","42 years","31 years"], oh: ["40 वर्ष","41 वर्ष","42 वर्ष","31 वर्ष"], a: 1, e: "31 × 11 − 30 × 10 = 341 − 300 = 41.", eh: "31 × 11 − 30 × 10 = 341 − 300 = 41।" },
        { q: "A father is 3 times as old as his son. After 15 years he will be twice as old as his son. The father's present age is:", qh: "पिता की आयु पुत्र की 3 गुनी है। 15 वर्ष बाद वह पुत्र की आयु का दोगुना होगा। पिता की वर्तमान आयु है:", o: ["45 years","40 years","50 years","60 years"], oh: ["45 वर्ष","40 वर्ष","50 वर्ष","60 वर्ष"], a: 0, e: "Son = x, father = 3x. 3x + 15 = 2(x + 15) → x = 15 → father = 45.", eh: "पुत्र = x, पिता = 3x। 3x + 15 = 2(x + 15) → x = 15 → पिता = 45।" },
        { q: "The sum of the present ages of A and B is 50 years. Five years ago their ages were in the ratio 3:2. B's present age is:", qh: "A और B की वर्तमान आयु का योग 50 वर्ष है। 5 वर्ष पहले उनकी आयु का अनुपात 3:2 था। B की वर्तमान आयु है:", o: ["16 years","19 years","21 years","24 years"], oh: ["16 वर्ष","19 वर्ष","21 वर्ष","24 वर्ष"], a: 2, e: "5 years ago sum = 50 − 10 = 40. B then = 40 × 2/5 = 16 → now 21.", eh: "5 वर्ष पहले योग = 50 − 10 = 40। तब B = 40 × 2/5 = 16 → अब 21।" },
        { q: "Two numbers are in the ratio 3:4. If 5 is added to each, the ratio becomes 4:5. The larger number is:", qh: "दो संख्याएँ 3:4 के अनुपात में हैं। प्रत्येक में 5 जोड़ने पर अनुपात 4:5 हो जाता है। बड़ी संख्या है:", o: ["15","20","25","30"], a: 1, e: "(3x+5)/(4x+5) = 4/5 → 15x + 25 = 16x + 20 → x = 5 → numbers 15, 20.", eh: "(3x+5)/(4x+5) = 4/5 → 15x + 25 = 16x + 20 → x = 5 → संख्याएँ 15, 20।" },
        { q: "The average of three consecutive odd numbers is 15. The largest of them is:", qh: "तीन क्रमागत विषम संख्याओं का औसत 15 है। उनमें सबसे बड़ी संख्या है:", o: ["13","15","19","17"], a: 3, e: "Average = middle number = 15 → numbers 13, 15, 17 → largest 17.", eh: "औसत = बीच की संख्या = 15 → 13, 15, 17 → सबसे बड़ी 17।" },
        { q: "A 20-litre mixture has milk and water in the ratio 3:1. How much water must be added to make the ratio 3:2?", qh: "20 लीटर मिश्रण में दूध और पानी 3:1 में हैं। अनुपात 3:2 करने के लिए कितना पानी मिलाना होगा?", o: ["5 L","10 L","4 L","6 L"], oh: ["5 लीटर","10 लीटर","4 लीटर","6 लीटर"], a: 0, e: "Milk = 15 L, water = 5 L. For 3:2, water must be 10 L → add 5 L.", eh: "दूध = 15 लीटर, पानी = 5 लीटर। 3:2 के लिए पानी 10 लीटर चाहिए → 5 लीटर मिलाएँ।" },
        { q: "A person goes to a place at 60 km/h and returns at 40 km/h. His average speed for the whole journey is:", qh: "एक व्यक्ति किसी स्थान पर 60 किमी/घंटा से जाता है और 40 किमी/घंटा से लौटता है। पूरी यात्रा की औसत चाल है:", o: ["50 km/h","45 km/h","48 km/h","52 km/h"], oh: ["50 किमी/घंटा","45 किमी/घंटा","48 किमी/घंटा","52 किमी/घंटा"], a: 2, e: "Equal distances → 2xy/(x+y) = 2 × 60 × 40/100 = 48 km/h.", eh: "समान दूरी → 2xy/(x+y) = 2 × 60 × 40/100 = 48 किमी/घंटा।" },
        { q: "The present ages of two brothers are in the ratio 4:5. After 6 years the ratio will be 5:6. The elder brother's present age is:", qh: "दो भाइयों की वर्तमान आयु 4:5 में है। 6 वर्ष बाद अनुपात 5:6 होगा। बड़े भाई की वर्तमान आयु है:", o: ["20 years","24 years","36 years","30 years"], oh: ["20 वर्ष","24 वर्ष","36 वर्ष","30 वर्ष"], a: 3, e: "(4x+6)/(5x+6) = 5/6 → 24x + 36 = 25x + 30 → x = 6 → ages 24 and 30.", eh: "(4x+6)/(5x+6) = 5/6 → 24x + 36 = 25x + 30 → x = 6 → आयु 24 और 30।" },
        { q: "Rs. 1950 is divided among A, B and C in the ratio 1/2 : 1/3 : 1/4. B's share is:", qh: "Rs. 1950 को A, B, C में 1/2 : 1/3 : 1/4 के अनुपात में बाँटा गया। B का हिस्सा है:", o: ["Rs. 450","Rs. 650","Rs. 600","Rs. 900"], a: 2, e: "Multiply by LCM 12: 6 : 4 : 3 (total 13). B = 1950 × 4/13 = 600.", eh: "LCM 12 से गुणा: 6 : 4 : 3 (योग 13)। B = 1950 × 4/13 = 600।" },
        { q: "Two numbers are in the ratio 5 : 7. If 9 is subtracted from each, the ratio becomes 7 : 11. The smaller number is:", qh: "दो संख्याएँ 5 : 7 में हैं। प्रत्येक में से 9 घटाने पर अनुपात 7 : 11 हो जाता है। छोटी संख्या है:", o: ["25","30","35","40"], a: 1, e: "(5x − 9)/(7x − 9) = 7/11 → 55x − 99 = 49x − 63 → 6x = 36 → x = 6. Numbers 30 and 42.", eh: "(5x − 9)/(7x − 9) = 7/11 → 55x − 99 = 49x − 63 → x = 6। संख्याएँ 30 और 42।" },
        { q: "The average of 11 results is 50. The average of the first six is 49 and that of the last six is 52. The sixth result is:", qh: "11 परिणामों का औसत 50 है। पहले छह का औसत 49 और अंतिम छह का औसत 52 है। छठा परिणाम है:", o: ["50","52","58","56"], a: 3, e: "First six + last six = 294 + 312 = 606 counts the 6th result twice. Total of 11 = 550 → 6th = 606 − 550 = 56.", eh: "पहले छह + अंतिम छह = 294 + 312 = 606 (छठा दो बार गिना)। 11 का योग = 550 → छठा = 56।" },
        { q: "The average weight of 8 persons increases by 2.5 kg when a new person replaces one who weighs 65 kg. The weight of the new person is:", qh: "8 व्यक्तियों का औसत भार 2.5 किग्रा बढ़ जाता है जब 65 किग्रा वाले व्यक्ति के स्थान पर नया व्यक्ति आता है। नए व्यक्ति का भार है:", o: ["85 kg","80 kg","75 kg","90 kg"], oh: ["85 किग्रा","80 किग्रा","75 किग्रा","90 किग्रा"], a: 0, e: "Total increase = 8 × 2.5 = 20 kg → new person = 65 + 20 = 85 kg.", eh: "कुल वृद्धि = 8 × 2.5 = 20 किग्रा → नया व्यक्ति = 65 + 20 = 85 किग्रा।" }
      ]
    },
    {
      id: "gs-time-work-speed", group: "quant",
      en: "Time & Work, Speed–Distance–Time",
      hi: "समय और कार्य, चाल–दूरी–समय",
      priority: "medium",
      html: `
<div class="en"><p><b>Why it matters:</b> 1–2 questions usually come from work or trains/speed. The LCM (unit) method makes work problems mechanical, and the 5/18 conversion handles most speed questions.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> प्रायः 1–2 प्रश्न कार्य या रेलगाड़ी/चाल से आते हैं। LCM (इकाई) विधि से कार्य के प्रश्न यांत्रिक हो जाते हैं और 5/18 रूपांतरण से अधिकांश चाल के प्रश्न।</p></div>

<h3><span class="en">Time &amp; Work</span><span class="hi">समय और कार्य</span></h3>
<div class="box key">
<p>• If A does a work in a days, A's one-day work = 1/a</p>
<p>• A and B together: time = ab/(a + b)</p>
<p>• M₁ × D₁ × H₁ / W₁ = M₂ × D₂ × H₂ / W₂ (men × days × hours ÷ work)</p>
<p>• Efficiency ∝ 1/time. If A is twice as efficient as B, A takes half the time</p>
<p>• Pipes: filling pipe = +, emptying pipe = −. Net = 1/a − 1/b</p>
</div>
<div class="box example">
<p><b>Worked example 1 (LCM method):</b> A can do a work in 10 days, B in 15 days. Together?</p>
<p>Total work = LCM(10, 15) = 30 units. A = 3 units/day, B = 2 units/day → together 5 units/day → 30/5 = <b>6 days</b>.</p>
</div>

<h3><span class="en">Speed, Distance, Time</span><span class="hi">चाल, दूरी, समय</span></h3>
<div class="box key">
<p>• Distance = Speed × Time</p>
<p>• km/h → m/s: × 5/18; m/s → km/h: × 18/5 (72 km/h = 20 m/s; 54 km/h = 15 m/s; 36 km/h = 10 m/s)</p>
<p>• Train crossing a pole/man: distance = length of train</p>
<p>• Train crossing platform/bridge: distance = train length + platform length</p>
<p>• Relative speed: opposite directions = u + v; same direction = u − v</p>
<p>• Boats: downstream = b + s, upstream = b − s; b = (D + U)/2, s = (D − U)/2</p>
<p>• Same distance → speed ratio a:b means time ratio b:a</p>
</div>
<div class="box example">
<p><b>Worked example 2:</b> A 200 m train at 36 km/h crosses a 300 m platform. Time?</p>
<p>Speed = 36 × 5/18 = 10 m/s; distance = 200 + 300 = 500 m → time = <b>50 s</b>.</p>
<p><b>Worked example 3 (late/early):</b> At 5 km/h a boy is 10 min late; at 6 km/h he is 5 min early. Distance?</p>
<p>Time difference = 15 min = 1/4 h. d/5 − d/6 = 1/4 → d/30 = 1/4 → d = <b>7.5 km</b>. Shortcut: d = (product of speeds/difference of speeds) × time diff = (30/1) × 1/4.</p>
</div>
<div class="box example">
<p><b>Worked example 4 (efficiency):</b> A is twice as efficient as B and together they finish a job in 14 days. A alone?</p>
<p>Let B = 1 unit/day, A = 2 units/day → total work = 3 × 14 = 42 units → A alone = 42 ÷ 2 = <b>21 days</b>, B alone = 42 days.</p>
<p><b>Worked example 5 (boats):</b> Downstream speed 12 km/h, upstream 8 km/h. Boat speed = (12 + 8)/2 = <b>10 km/h</b>; stream = (12 − 8)/2 = <b>2 km/h</b>.</p>
</div>
<div class="hi"><p><b>हिंदी सार:</b> कार्य = दक्षता × समय। कुल कार्य को LCM इकाइयों में मानें, फिर प्रत्येक की प्रतिदिन इकाइयाँ निकालें। चाल के प्रश्नों में पहले इकाइयाँ (किमी/घंटा ↔ मी/से) बराबर करें। रेलगाड़ी द्वारा प्लेटफॉर्म पार करने पर दोनों लंबाइयाँ जोड़ें; विपरीत दिशा में सापेक्ष चाल जोड़ें, समान दिशा में घटाएँ।</p></div>
<div class="box trap"><p><b>Traps:</b> Always convert units before calculating (m with m/s, km with km/h, minutes to hours). When a train crosses a platform, add BOTH lengths. Pipe that empties has a negative rate.</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> ab/(a+b) • MDH/W • LCM-unit method • ×5/18 • crossing = sum of lengths • opposite u+v, same u−v • speed ratio a:b → time b:a.</p></div>
`,
      questions: [
        { q: "A can do a work in 10 days and B in 15 days. Working together they will finish it in:", qh: "A एक कार्य 10 दिन में और B 15 दिन में कर सकता है। दोनों मिलकर कार्य पूरा करेंगे:", o: ["5 days","6 days","8 days","12.5 days"], oh: ["5 दिन","6 दिन","8 दिन","12.5 दिन"], a: 1, e: "ab/(a+b) = 150/25 = 6 days.", eh: "ab/(a+b) = 150/25 = 6 दिन।" },
        { q: "12 men can complete a work in 18 days. In how many days can 27 men complete it?", qh: "12 आदमी एक कार्य 18 दिन में पूरा करते हैं। 27 आदमी उसे कितने दिन में पूरा करेंगे?", o: ["8","6","9","12"], a: 0, e: "M₁D₁ = M₂D₂ → 12 × 18 = 27 × D → D = 216/27 = 8.", eh: "M₁D₁ = M₂D₂ → 12 × 18 = 27 × D → D = 8।" },
        { q: "A 150 m long train crosses a pole in 10 seconds. Its speed in km/h is:", qh: "150 मीटर लंबी रेलगाड़ी एक खंभे को 10 सेकंड में पार करती है। उसकी चाल किमी/घंटा में है:", o: ["45","54","60","15"], a: 1, e: "Speed = 150/10 = 15 m/s = 15 × 18/5 = 54 km/h.", eh: "चाल = 150/10 = 15 मी/से = 15 × 18/5 = 54 किमी/घंटा।" },
        { q: "A 200 m long train running at 36 km/h crosses a 300 m long platform in:", qh: "36 किमी/घंटा से चलती 200 मीटर लंबी रेलगाड़ी 300 मीटर लंबे प्लेटफॉर्म को कितने समय में पार करेगी?", o: ["20 s","30 s","50 s","60 s"], oh: ["20 सेकंड","30 सेकंड","50 सेकंड","60 सेकंड"], a: 2, e: "36 km/h = 10 m/s; distance = 500 m → 50 s.", eh: "36 किमी/घंटा = 10 मी/से; दूरी = 500 मी → 50 सेकंड।" },
        { q: "Pipe A fills a tank in 20 hours and pipe B empties it in 30 hours. If both are opened together, the empty tank fills in:", qh: "नल A टंकी को 20 घंटे में भरता है और नल B उसे 30 घंटे में खाली करता है। दोनों एक साथ खोलने पर खाली टंकी भरेगी:", o: ["12 hours","50 hours","10 hours","60 hours"], oh: ["12 घंटे","50 घंटे","10 घंटे","60 घंटे"], a: 3, e: "Net = 1/20 − 1/30 = (3 − 2)/60 = 1/60 → 60 hours.", eh: "शुद्ध = 1/20 − 1/30 = 1/60 → 60 घंटे।" },
        { q: "A and B together finish a work in 12 days; A alone in 20 days. B alone will take:", qh: "A और B मिलकर एक कार्य 12 दिन में, A अकेला 20 दिन में करता है। B अकेला कितने दिन लेगा?", o: ["30 days","25 days","32 days","8 days"], oh: ["30 दिन","25 दिन","32 दिन","8 दिन"], a: 0, e: "B = 1/12 − 1/20 = (5 − 3)/60 = 1/30 → 30 days.", eh: "B = 1/12 − 1/20 = 2/60 = 1/30 → 30 दिन।" },
        { q: "Two trains 120 m and 80 m long run in opposite directions at 40 km/h and 32 km/h. Time taken to cross each other is:", qh: "120 मी और 80 मी लंबी दो रेलगाड़ियाँ विपरीत दिशाओं में 40 किमी/घंटा और 32 किमी/घंटा से चल रही हैं। एक-दूसरे को पार करने में समय:", o: ["12 s","10 s","20 s","8 s"], oh: ["12 सेकंड","10 सेकंड","20 सेकंड","8 सेकंड"], a: 1, e: "Relative speed = 72 km/h = 20 m/s; total length = 200 m → 10 s.", eh: "सापेक्ष चाल = 72 किमी/घंटा = 20 मी/से; कुल लंबाई = 200 मी → 10 सेकंड।" },
        { q: "Walking at 5 km/h a boy reaches school 10 minutes late; at 6 km/h he is 5 minutes early. Distance to school is:", qh: "5 किमी/घंटा से चलकर एक लड़का स्कूल 10 मिनट देर से पहुँचता है; 6 किमी/घंटा से 5 मिनट पहले। स्कूल की दूरी है:", o: ["6 km","8 km","10 km","7.5 km"], oh: ["6 किमी","8 किमी","10 किमी","7.5 किमी"], a: 3, e: "Time difference = 15 min = 1/4 h. d/5 − d/6 = 1/4 → d/30 = 1/4 → d = 7.5 km.", eh: "समय अंतर = 15 मिनट = 1/4 घंटा। d/5 − d/6 = 1/4 → d = 7.5 किमी।" },
        { q: "A boat's speed in still water is 10 km/h and the stream flows at 2 km/h. Time to go 30 km downstream is:", qh: "शांत जल में नाव की चाल 10 किमी/घंटा और धारा की चाल 2 किमी/घंटा है। धारा के अनुकूल 30 किमी जाने में समय:", o: ["2 h","2.5 h","3 h","3.75 h"], oh: ["2 घंटे","2.5 घंटे","3 घंटे","3.75 घंटे"], a: 1, e: "Downstream speed = 10 + 2 = 12 km/h → 30/12 = 2.5 h.", eh: "अनुकूल चाल = 12 किमी/घंटा → 30/12 = 2.5 घंटे।" },
        { q: "A is twice as efficient as B. Together they finish a work in 14 days. A alone will finish it in:", qh: "A, B से दोगुना कुशल है। दोनों मिलकर कार्य 14 दिन में करते हैं। A अकेला कार्य पूरा करेगा:", o: ["21 days","28 days","42 days","14 days"], oh: ["21 दिन","28 दिन","42 दिन","14 दिन"], a: 0, e: "A = 2 units/day, B = 1 → total = 3 × 14 = 42 units → A alone = 42/2 = 21 days.", eh: "A = 2 इकाई/दिन, B = 1 → कुल = 42 इकाई → A अकेला = 21 दिन।" },
        { q: "A and B can do a work in 12 days, B and C in 15 days, and C and A in 20 days. A, B and C together will finish it in:", qh: "A और B एक कार्य 12 दिन में, B और C 15 दिन में, तथा C और A 20 दिन में कर सकते हैं। A, B, C मिलकर कार्य पूरा करेंगे:", o: ["8 days","12 days","10 days","15 days"], oh: ["8 दिन","12 दिन","10 दिन","15 दिन"], a: 2, e: "2(A+B+C) = 1/12 + 1/15 + 1/20 = (5+4+3)/60 = 1/5 → A+B+C = 1/10 → 10 days.", eh: "2(A+B+C) = 1/12 + 1/15 + 1/20 = 12/60 = 1/5 → A+B+C = 1/10 → 10 दिन।" },
        { q: "A can do a work in 15 days and B in 20 days. If they work together for 4 days, the fraction of work left is:", qh: "A एक कार्य 15 दिन में और B 20 दिन में कर सकता है। दोनों 4 दिन साथ काम करें, तो शेष कार्य का भाग है:", o: ["1/4","7/15","1/10","8/15"], a: 3, e: "One day = 1/15 + 1/20 = 7/60. In 4 days = 28/60 = 7/15. Left = 1 − 7/15 = 8/15.", eh: "एक दिन = 7/60। 4 दिन में = 28/60 = 7/15। शेष = 8/15।" },
        { q: "A train passes a pole in 15 seconds and a 100 m long platform in 25 seconds. The length of the train is:", qh: "एक रेलगाड़ी खंभे को 15 सेकंड में और 100 मीटर लंबे प्लेटफॉर्म को 25 सेकंड में पार करती है। रेलगाड़ी की लंबाई है:", o: ["50 m","100 m","150 m","200 m"], oh: ["50 मी","100 मी","150 मी","200 मी"], a: 2, e: "Speed same: L/15 = (L + 100)/25 → 25L = 15L + 1500 → L = 150 m.", eh: "चाल समान: L/15 = (L + 100)/25 → 10L = 1500 → L = 150 मी।" },
        { q: "A man walks to a place at 3 km/h and returns at 2 km/h, taking 5 hours in all. The distance of the place is:", qh: "एक व्यक्ति किसी स्थान तक 3 किमी/घंटा से जाता है और 2 किमी/घंटा से लौटता है; कुल 5 घंटे लगते हैं। स्थान की दूरी है:", o: ["6 km","5 km","7.5 km","10 km"], oh: ["6 किमी","5 किमी","7.5 किमी","10 किमी"], a: 0, e: "d/3 + d/2 = 5 → 5d/6 = 5 → d = 6 km.", eh: "d/3 + d/2 = 5 → 5d/6 = 5 → d = 6 किमी।" },
        { q: "A thief is spotted by a policeman 200 m away. The thief runs at 10 km/h and the policeman chases at 12 km/h. How far will the thief have run before being caught?", qh: "एक सिपाही 200 मीटर दूर चोर को देखता है। चोर 10 किमी/घंटा से भागता है और सिपाही 12 किमी/घंटा से पीछा करता है। पकड़े जाने से पहले चोर कितनी दूरी भाग चुका होगा?", o: ["800 m","1.2 km","1 km","1.5 km"], oh: ["800 मी","1.2 किमी","1 किमी","1.5 किमी"], a: 2, e: "Relative speed = 2 km/h; gap 0.2 km → time = 0.1 h. Thief runs 10 × 0.1 = 1 km.", eh: "सापेक्ष चाल = 2 किमी/घंटा; अंतर 0.2 किमी → समय 0.1 घंटा। चोर = 10 × 0.1 = 1 किमी।" },
        { q: "10 men working 8 hours a day finish a work in 15 days. In how many days will 12 men working 10 hours a day finish it?", qh: "10 आदमी प्रतिदिन 8 घंटे काम करके एक कार्य 15 दिन में पूरा करते हैं। 12 आदमी प्रतिदिन 10 घंटे काम करके उसे कितने दिन में पूरा करेंगे?", o: ["8","12","15","10"], a: 3, e: "M₁D₁H₁ = M₂D₂H₂ → 10 × 15 × 8 = 12 × D × 10 → D = 1200/120 = 10.", eh: "M₁D₁H₁ = M₂D₂H₂ → 10 × 15 × 8 = 12 × D × 10 → D = 10।" }
      ]
    },
    {
      id: "gs-mensuration-trig", group: "quant",
      en: "Mensuration (2-D & 3-D) and Trigonometry, Heights & Distances",
      hi: "क्षेत्रमिति (2-D और 3-D) तथा त्रिकोणमिति, ऊँचाई और दूरी",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> In the HTET 2024 paper, <b>4 of the 10 quant questions</b> came from here — melting a sphere into small balls, square perimeter = circle circumference, cylinder from curved surface + volume, shadow and angle of elevation, and a trig-ratio expression. Learn the formula table and the standard angle values; every question then becomes a 2-step calculation.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> HTET 2024 में गणित के <b>10 में से 4 प्रश्न</b> यहीं से थे — गोले को पिघलाकर छोटी गेंदें, वर्ग का परिमाप = वृत्त की परिधि, बेलन का वक्र पृष्ठ + आयतन, छाया और उन्नयन कोण, तथा त्रिकोणमितीय व्यंजक। सूत्र तालिका और मानक कोणों के मान याद करें।</p></div>

<h3><span class="en">2-D figures</span><span class="hi">द्वि-विमीय आकृतियाँ</span></h3>
<table>
<tr><th>Figure / आकृति</th><th>Perimeter / परिमाप</th><th>Area / क्षेत्रफल</th></tr>
<tr><td>Square (side a)</td><td>4a</td><td>a² = (diagonal)²/2</td></tr>
<tr><td>Rectangle (l, b)</td><td>2(l + b)</td><td>l × b; diagonal = √(l² + b²)</td></tr>
<tr><td>Circle (radius r)</td><td>2πr (circumference)</td><td>πr²</td></tr>
<tr><td>Semicircle</td><td>πr + 2r</td><td>πr²/2</td></tr>
<tr><td>Triangle</td><td>a + b + c</td><td>½ × base × height; equilateral = (√3/4)a²</td></tr>
</table>
<div class="box tip"><p>Use π = 22/7 when the radius is a multiple of 7 (or 3.5, 10.5, 24.5 …). A wheel covers its circumference in one revolution → revolutions = distance ÷ (2πr). Side increased by x% → area increases by (2x + x²/100)%.</p></div>

<h3><span class="en">3-D solids</span><span class="hi">त्रि-विमीय ठोस</span></h3>
<table>
<tr><th>Solid / ठोस</th><th>Curved / lateral surface</th><th>Total surface</th><th>Volume / आयतन</th></tr>
<tr><td>Cube (a)</td><td>4a²</td><td>6a²</td><td>a³</td></tr>
<tr><td>Cuboid (l, b, h)</td><td>2h(l + b)</td><td>2(lb + bh + hl)</td><td>lbh</td></tr>
<tr><td>Cylinder (r, h)</td><td>2πrh</td><td>2πr(r + h)</td><td>πr²h</td></tr>
<tr><td>Cone (r, h, slant l = √(r² + h²))</td><td>πrl</td><td>πr(l + r)</td><td>⅓πr²h</td></tr>
<tr><td>Sphere (r)</td><td>4πr²</td><td>4πr²</td><td>⁴⁄₃πr³</td></tr>
<tr><td>Hemisphere (r)</td><td>2πr²</td><td>3πr²</td><td>⅔πr³</td></tr>
</table>
<div class="box key">
<p>• <b>Melting / recasting:</b> volume stays the same. Number of small spheres = (R/r)³ (8 cm → 1 cm balls: 8³ = 512).</p>
<p>• <b>Cylinder trick:</b> Volume ÷ Curved surface = πr²h ÷ 2πrh = r/2 → r = 2V/CSA.</p>
<p>• Sphere into cylinder/wire: ⁴⁄₃πR³ = πr²h.</p>
</div>
<div class="box example">
<p><b>Worked example 1 (sample type):</b> Perimeter of a square = circumference of a circle of radius 24.5 cm. Side? 2 × 22/7 × 24.5 = 154 → side = 154/4 = <b>38.5 cm</b>.</p>
<p><b>Worked example 2:</b> Cylinder: CSA 264 m², volume 924 m³ → r = 2 × 924/264 = 7 m → diameter <b>14 m</b> (h = 264/(2 × 22/7 × 7) = 6 m).</p>
</div>

<h3><span class="en">Trigonometry</span><span class="hi">त्रिकोणमिति</span></h3>
<table>
<tr><th>θ</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr>
<tr><td>sin θ</td><td>0</td><td>1/2</td><td>1/√2</td><td>√3/2</td><td>1</td></tr>
<tr><td>cos θ</td><td>1</td><td>√3/2</td><td>1/√2</td><td>1/2</td><td>0</td></tr>
<tr><td>tan θ</td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>not defined</td></tr>
</table>
<div class="box key">
<p>• tan θ = sin θ / cos θ; sec θ = 1/cos θ; cosec θ = 1/sin θ; cot θ = 1/tan θ</p>
<p>• sin²θ + cos²θ = 1; sec²θ − tan²θ = 1 (so sec θ − tan θ = 1/(sec θ + tan θ)); cosec²θ − cot²θ = 1</p>
<p>• <b>Expression trick:</b> if tan θ is given, divide numerator and denominator by cos θ. E.g. (p sin θ − q cos θ)/(p sin θ + q cos θ) with tan θ = p/q → (p·p/q − q)/(p·p/q + q) = (p² − q²)/(p² + q²).</p>
</div>

<h3><span class="en">Heights &amp; distances</span><span class="hi">ऊँचाई और दूरी</span></h3>
<div class="en"><p>Angle of elevation θ: tan θ = height ÷ horizontal distance (or shadow). A ladder/kite string is the hypotenuse: sin θ = height ÷ length, cos θ = base ÷ length.</p></div>
<div class="hi"><p>उन्नयन कोण θ: tan θ = ऊँचाई ÷ क्षैतिज दूरी (या छाया)। सीढ़ी/पतंग की डोर कर्ण है: sin θ = ऊँचाई ÷ लंबाई, cos θ = आधार ÷ लंबाई।</p></div>
<div class="box example">
<p><b>Shadow rule:</b> shadow = √3 × height → tan θ = 1/√3 → <b>30°</b>; shadow = height → <b>45°</b>; shadow = height/√3 → <b>60°</b>. Longer shadow = lower Sun.</p>
</div>
<div class="box trap"><p><b>Traps:</b> Asked for diameter, not radius (multiply by 2). Total surface of a hemisphere is 3πr², not 2πr². In height questions check whether the given length is the base (use tan) or the hypotenuse (use sin/cos). Keep units the same (cm vs m).</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> (R/r)³ balls • r = 2V/CSA • 2πr = 4a • revolutions = distance/2πr • sin 30 = cos 60 = 1/2 • tan 30 = 1/√3, tan 60 = √3 • divide by cos θ when tan θ is given • sec − tan = 1/(sec + tan).</p></div>
`,
      questions: [
        { q: "How many solid spheres of radius 2 cm can be made by melting a solid sphere of radius 6 cm?", qh: "6 सेमी त्रिज्या वाले ठोस गोले को पिघलाकर 2 सेमी त्रिज्या के कितने ठोस गोले बनाए जा सकते हैं?", o: ["9","18","27","36"], a: 2, e: "Number = (R/r)³ = (6/2)³ = 27 (volume is conserved).", eh: "संख्या = (R/r)³ = (6/2)³ = 27 (आयतन समान रहता है)।" },
        { q: "A solid sphere of radius 6 cm is melted and recast into a cylinder of radius 4 cm. The height of the cylinder is:", qh: "6 सेमी त्रिज्या का ठोस गोला पिघलाकर 4 सेमी त्रिज्या का बेलन बनाया गया। बेलन की ऊँचाई है:", o: ["18 cm","12 cm","16 cm","24 cm"], oh: ["18 सेमी","12 सेमी","16 सेमी","24 सेमी"], a: 0, e: "⁴⁄₃π × 6³ = π × 4² × h → 288π = 16πh → h = 18 cm.", eh: "⁴⁄₃π × 6³ = π × 4² × h → 288 = 16h → h = 18 सेमी।" },
        { q: "The perimeter of a square is equal to the circumference of a circle of radius 14 cm. The side of the square is:", qh: "एक वर्ग का परिमाप 14 सेमी त्रिज्या वाले वृत्त की परिधि के बराबर है। वर्ग की भुजा है:", o: ["21 cm","28 cm","24 cm","22 cm"], oh: ["21 सेमी","28 सेमी","24 सेमी","22 सेमी"], a: 3, e: "Circumference = 2 × 22/7 × 14 = 88 cm = 4a → a = 22 cm.", eh: "परिधि = 2 × 22/7 × 14 = 88 सेमी = 4a → a = 22 सेमी।" },
        { q: "The curved surface area of a cylinder is 440 m² and its volume is 1540 m³. Its height is:", qh: "एक बेलन का वक्र पृष्ठीय क्षेत्रफल 440 मी² और आयतन 1540 मी³ है। उसकी ऊँचाई है:", o: ["7 m","10 m","14 m","20 m"], oh: ["7 मी","10 मी","14 मी","20 मी"], a: 1, e: "V/CSA = r/2 → r = 2 × 1540/440 = 7 m. Then 2πrh = 440 → 2 × 22/7 × 7 × h = 44h = 440 → h = 10 m.", eh: "V/CSA = r/2 → r = 7 मी। 2πrh = 440 → 44h = 440 → h = 10 मी।" },
        { q: "A wheel of diameter 70 cm covers a distance of 1.1 km. How many revolutions does it make?", qh: "70 सेमी व्यास का एक पहिया 1.1 किमी दूरी तय करता है। वह कितने चक्कर लगाता है?", o: ["250","400","550","500"], a: 3, e: "Circumference = π × 70 = 22/7 × 70 = 220 cm. 1.1 km = 110000 cm → 110000/220 = 500.", eh: "परिधि = 22/7 × 70 = 220 सेमी। 1.1 किमी = 110000 सेमी → 500 चक्कर।" },
        { q: "If each side of a square is increased by 20%, its area increases by:", qh: "यदि वर्ग की प्रत्येक भुजा 20% बढ़ा दी जाए, तो उसका क्षेत्रफल कितना बढ़ेगा?", o: ["44%","40%","20%","48%"], a: 0, e: "Successive 20% and 20%: 20 + 20 + (20×20)/100 = 44%. (1.2² = 1.44.)", eh: "20 + 20 + 400/100 = 44%। (1.2² = 1.44)" },
        { q: "The length and breadth of a rectangle are in the ratio 5 : 3 and its perimeter is 64 cm. Its area is:", qh: "एक आयत की लंबाई और चौड़ाई 5 : 3 में है और परिमाप 64 सेमी है। उसका क्षेत्रफल है:", o: ["192 cm²","240 cm²","256 cm²","300 cm²"], oh: ["192 सेमी²","240 सेमी²","256 सेमी²","300 सेमी²"], a: 1, e: "l + b = 32 → 8 parts = 32 → l = 20, b = 12 → area = 240 cm².", eh: "l + b = 32 → l = 20, b = 12 → क्षेत्रफल = 240 सेमी²।" },
        { q: "The volume of a cone of radius 7 cm and height 12 cm is:", qh: "7 सेमी त्रिज्या और 12 सेमी ऊँचाई वाले शंकु का आयतन है:", o: ["1848 cm³","924 cm³","616 cm³","462 cm³"], oh: ["1848 सेमी³","924 सेमी³","616 सेमी³","462 सेमी³"], a: 2, e: "⅓ × 22/7 × 7 × 7 × 12 = 22 × 7 × 4 = 616 cm³. (1848 is the cylinder of same r, h.)", eh: "⅓ × 22/7 × 49 × 12 = 616 सेमी³। (1848 समान r, h वाले बेलन का आयतन है।)" },
        { q: "The volume of a cube is 343 cm³. Its total surface area is:", qh: "एक घन का आयतन 343 सेमी³ है। उसका संपूर्ण पृष्ठीय क्षेत्रफल है:", o: ["196 cm²","245 cm²","343 cm²","294 cm²"], oh: ["196 सेमी²","245 सेमी²","343 सेमी²","294 सेमी²"], a: 3, e: "a³ = 343 → a = 7. TSA = 6a² = 6 × 49 = 294 cm². (196 = lateral surface 4a².)", eh: "a = 7। संपूर्ण पृष्ठ = 6a² = 294 सेमी²। (196 = पार्श्व पृष्ठ 4a²)" },
        { q: "The difference between the circumference and the diameter of a circle is 30 cm. Its radius is:", qh: "एक वृत्त की परिधि और व्यास का अंतर 30 सेमी है। उसकी त्रिज्या है:", o: ["7 cm","14 cm","3.5 cm","10.5 cm"], oh: ["7 सेमी","14 सेमी","3.5 सेमी","10.5 सेमी"], a: 0, e: "2πr − 2r = 30 → 2r(22/7 − 1) = 2r × 15/7 = 30 → r = 7 cm.", eh: "2πr − 2r = 30 → 2r × 15/7 = 30 → r = 7 सेमी।" },
        { q: "The angle of elevation of the Sun when the shadow of a pole is 1/√3 times its height is:", qh: "जब किसी खंभे की छाया उसकी ऊँचाई की 1/√3 गुनी हो, तब सूर्य का उन्नयन कोण है:", o: ["30°","45°","60°","90°"], a: 2, e: "tan θ = height/shadow = h ÷ (h/√3) = √3 → θ = 60°.", eh: "tan θ = ऊँचाई/छाया = √3 → θ = 60°।" },
        { q: "A kite is flying at a height of 60 m. Its string makes an angle of 60° with the ground. Assuming the string is straight, its length is:", qh: "एक पतंग 60 मी की ऊँचाई पर उड़ रही है। उसकी डोर भूमि से 60° का कोण बनाती है। डोर को सीधी मानें तो उसकी लंबाई है:", o: ["40√3 m","60√3 m","120 m","30√3 m"], oh: ["40√3 मी","60√3 मी","120 मी","30√3 मी"], a: 0, e: "sin 60° = 60/L → L = 60 × 2/√3 = 120/√3 = 40√3 m.", eh: "sin 60° = 60/L → L = 120/√3 = 40√3 मी।" },
        { q: "A 10 m long ladder leans against a wall making an angle of 60° with the ground. The distance of its foot from the wall is:", qh: "10 मी लंबी सीढ़ी दीवार से टिकी है और भूमि से 60° का कोण बनाती है। सीढ़ी के पाद की दीवार से दूरी है:", o: ["5√3 m","5 m","10√3 m","8 m"], oh: ["5√3 मी","5 मी","10√3 मी","8 मी"], a: 1, e: "cos 60° = base/10 → base = 10 × 1/2 = 5 m. (5√3 m is the height it reaches.)", eh: "cos 60° = आधार/10 → आधार = 5 मी। (5√3 मी दीवार पर ऊँचाई है।)" },
        { q: "If tan θ = 3/4, then (4 sin θ − cos θ)/(4 sin θ + cos θ) equals:", qh: "यदि tan θ = 3/4, तो (4 sin θ − cos θ)/(4 sin θ + cos θ) बराबर है:", o: ["2/3","1/3","3/4","1/2"], a: 3, e: "Divide by cos θ: (4 tan θ − 1)/(4 tan θ + 1) = (3 − 1)/(3 + 1) = 2/4 = 1/2.", eh: "cos θ से भाग: (4 tan θ − 1)/(4 tan θ + 1) = 2/4 = 1/2।" },
        { q: "The value of sin²30° + cos²60° + tan²45° is:", qh: "sin²30° + cos²60° + tan²45° का मान है:", o: ["1","3/2","2","5/4"], a: 1, e: "1/4 + 1/4 + 1 = 3/2.", eh: "1/4 + 1/4 + 1 = 3/2।" },
        { q: "If sec θ + tan θ = 2, then sec θ − tan θ equals:", qh: "यदि sec θ + tan θ = 2, तो sec θ − tan θ बराबर है:", o: ["2","1","1/2","4"], a: 2, e: "sec²θ − tan²θ = 1 → (sec θ + tan θ)(sec θ − tan θ) = 1 → sec θ − tan θ = 1/2.", eh: "sec²θ − tan²θ = 1 → (sec θ − tan θ) = 1/2।" },
        { q: "From a point 30 m away from the foot of a tower, the angle of elevation of its top is 30°. The height of the tower is:", qh: "एक मीनार के पाद से 30 मी दूर स्थित बिंदु से उसके शिखर का उन्नयन कोण 30° है। मीनार की ऊँचाई है:", o: ["10√3 m","30√3 m","15 m","10 m"], oh: ["10√3 मी","30√3 मी","15 मी","10 मी"], a: 0, e: "tan 30° = h/30 → h = 30/√3 = 10√3 m (≈ 17.3 m).", eh: "tan 30° = h/30 → h = 30/√3 = 10√3 मी।" }
      ]
    },
    {
      id: "gs-series-analogy", group: "reasoning",
      en: "Series, Analogy, Classification (Odd One Out)",
      hi: "श्रृंखला, सादृश्यता, वर्गीकरण (विषम को चुनें)",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Series, analogy and odd-one-out are the most frequent reasoning questions (3–4 of 10). They test pattern spotting — learn the common patterns and the alphabet positions.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> श्रृंखला, सादृश्यता और विषम चुनें — तर्कशक्ति के सबसे अधिक पूछे जाने वाले प्रश्न (10 में 3–4)। सामान्य पैटर्न और वर्णमाला के क्रमांक याद रखें।</p></div>

<h3><span class="en">Alphabet positions (must know)</span><span class="hi">वर्णमाला क्रमांक (अनिवार्य)</span></h3>
<table>
<tr><td>A1</td><td>B2</td><td>C3</td><td>D4</td><td>E5</td><td>F6</td><td>G7</td><td>H8</td><td>I9</td><td>J10</td><td>K11</td><td>L12</td><td>M13</td></tr>
<tr><td>N14</td><td>O15</td><td>P16</td><td>Q17</td><td>R18</td><td>S19</td><td>T20</td><td>U21</td><td>V22</td><td>W23</td><td>X24</td><td>Y25</td><td>Z26</td></tr>
</table>
<div class="box tip"><p><b>Mnemonic "EJOTY":</b> E = 5, J = 10, O = 15, T = 20, Y = 25. <b>Opposite letters</b> add to 27: A–Z, B–Y, C–X, D–W, E–V, F–U, G–T, H–S, I–R, J–Q, K–P, L–O, M–N.</p></div>

<h3><span class="en">Common number-series patterns</span><span class="hi">सामान्य संख्या श्रृंखला पैटर्न</span></h3>
<table>
<tr><th>Pattern</th><th>Example</th></tr>
<tr><td>Constant difference (+d)</td><td>3, 7, 11, 15, 19</td></tr>
<tr><td>Increasing difference (+2, +4, +6…)</td><td>2, 4, 8, 14, 22</td></tr>
<tr><td>n(n+1)</td><td>2, 6, 12, 20, 30, 42</td></tr>
<tr><td>Squares / cubes</td><td>1, 4, 9, 16 / 1, 8, 27, 64</td></tr>
<tr><td>Multiply (× r)</td><td>3, 9, 27, 81, 243</td></tr>
<tr><td>× 2 + 1 type</td><td>5, 11, 23, 47, 95</td></tr>
<tr><td>Alternate (two series mixed)</td><td>7, 10, 8, 11, 9, 12, 10</td></tr>
<tr><td><b>Mixed powers</b> (odd places one rule, even places another)</td><td>1, 4, 27, 16, 125, 36 → n³ at odd places, n² at even places</td></tr>
<tr><td>n³ ± n, n² ± 1</td><td>2, 9, 28, 65 (n³ + 1); 0, 6, 24, 60 (n³ − n)</td></tr>
<tr><td><b>Letter pairs with a fixed jump</b></td><td>AD, HK, OR, VY (each letter +7)</td></tr>
<tr><td>Primes</td><td>2, 3, 5, 7, 11, 13</td></tr>
</table>
<div class="box example">
<p><b>Worked example 1:</b> 2, 6, 12, 20, 30, ?</p>
<p>Differences: 4, 6, 8, 10 → next 12 → <b>42</b>. Also = 1×2, 2×3, 3×4, 4×5, 5×6, 6×7.</p>
<p><b>Worked example 2:</b> A, C, F, J, O, ? → gaps +2, +3, +4, +5 → next +6 → O(15) + 6 = 21 = <b>U</b>.</p>
</div>

<h3><span class="en">Analogy (सादृश्यता)</span><span class="hi">सादृश्यता</span></h3>
<div class="en"><p>Find the relation in the first pair and apply it to the second. Common relations: worker–tool (Carpenter : Saw), worker–place (Doctor : Hospital), product–raw material (Paper : Wood), animal–young one (Cow : Calf), animal–sound (Lion : Roar), unit (Length : Metre), country–capital, number operations (3 : 27 → cube).</p></div>
<div class="hi"><p>पहले जोड़े का संबंध पहचानें और दूसरे पर लागू करें। सामान्य संबंध: कार्यकर्ता–औज़ार (बढ़ई : आरी), कार्यकर्ता–स्थान (डॉक्टर : अस्पताल), उत्पाद–कच्चा माल (कागज़ : लकड़ी), पशु–बच्चा (गाय : बछड़ा), पशु–ध्वनि (शेर : दहाड़), मात्रक (लंबाई : मीटर), संख्या संक्रिया (3 : 27 → घन)।</p></div>
<div class="box example"><p><b>Worked example 3:</b> ACE : BDF :: GIK : ? → each letter +1 → <b>HJL</b>.</p>
<p><b>Worked example 3a (product : place where made — HTET 2024 type):</b> Newspaper : Press :: Cloth : <b>Mill</b> (not Tailor — a tailor stitches, the mill manufactures). Similar: Coin : Mint, Car : Garage (kept), Aeroplane : Hangar (kept).</p>
<p><b>Worked example 3b (odd one out — months):</b> July, January, August have 31 days; November has 30 → November. Remember: 30 days — April, June, September, November.</p></div>

<h3><span class="en">Classification (Odd one out)</span><span class="hi">वर्गीकरण (विषम चुनें)</span></h3>
<div class="en"><p>Three items share a property; one does not. Check: prime/composite, even/odd, perfect square/cube, vowels, category (flowers vs fruits), living/non-living, digit-sum.</p></div>
<div class="hi"><p>तीन वस्तुओं में एक समान गुण होता है, एक में नहीं। जाँचें: अभाज्य/भाज्य, सम/विषम, पूर्ण वर्ग/घन, स्वर, श्रेणी (फूल बनाम फल), अंकों का योग।</p></div>
<div class="box example">
<p><b>Worked example 4 (odd one out):</b> 8, 27, 64, 100, 125 → 8 = 2³, 27 = 3³, 64 = 4³, 125 = 5³, but 100 is not a cube → <b>100</b>.</p>
<p><b>Worked example 5 (letter analogy with opposites):</b> AZ : BY :: CX : ? → first letter +1, second letter −1 (opposite pairs) → <b>DW</b>.</p>
</div>
<div class="hi"><p><b>हिंदी सार:</b> श्रृंखला में पहले अंतर देखें, फिर गुणा/भाग, फिर वर्ग/घन, फिर एकांतर पद। सादृश्यता में पहले जोड़े का संबंध एक वाक्य में बोलें ("डॉक्टर अस्पताल में काम करता है") और वही वाक्य दूसरे जोड़े पर लगाएँ। वर्गीकरण में सबसे विशिष्ट अंतर चुनें।</p></div>
<div class="box trap"><p><b>Traps:</b> Check the WHOLE series, not just first two terms. In analogy, the order of the pair matters (Calf : Cow is reverse of Cow : Calf). In odd-one-out, choose the MOST specific difference.</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> EJOTY • opposite letters sum 27 • check differences, then ratios, then squares/cubes, then alternate terms.</p></div>
`,
      questions: [
        { q: "Find the next term: 2, 6, 12, 20, 30, ?", qh: "अगला पद ज्ञात कीजिए: 2, 6, 12, 20, 30, ?", o: ["40","42","44","36"], a: 1, e: "Differences 4, 6, 8, 10, 12 → 30 + 12 = 42 (n × (n+1)).", eh: "अंतर 4, 6, 8, 10, 12 → 30 + 12 = 42 (n × (n+1))।" },
        { q: "Find the next term: 5, 11, 23, 47, ?", qh: "अगला पद ज्ञात कीजिए: 5, 11, 23, 47, ?", o: ["94","96","97","95"], a: 3, e: "Each term × 2 + 1: 47 × 2 + 1 = 95.", eh: "प्रत्येक पद × 2 + 1: 47 × 2 + 1 = 95।" },
        { q: "Find the next letter: A, C, F, J, O, ?", qh: "अगला अक्षर ज्ञात कीजिए: A, C, F, J, O, ?", o: ["T","U","V","S"], a: 1, e: "Gaps +2, +3, +4, +5, +6 → O(15) + 6 = 21 = U.", eh: "अंतर +2, +3, +4, +5, +6 → O(15) + 6 = 21 = U।" },
        { q: "Find the next term: AZ, BY, CX, ?", qh: "अगला पद ज्ञात कीजिए: AZ, BY, CX, ?", o: ["EW","DV","DW","EV"], a: 2, e: "First letters A, B, C → D; second letters Z, Y, X → W (opposite pairs). Answer DW.", eh: "पहले अक्षर A, B, C → D; दूसरे Z, Y, X → W (विपरीत अक्षर)। उत्तर DW।" },
        { q: "Find the next term: 7, 10, 8, 11, 9, 12, ?", qh: "अगला पद ज्ञात कीजिए: 7, 10, 8, 11, 9, 12, ?", o: ["10","13","7","11"], a: 0, e: "Pattern +3, −2 repeating: 12 − 2 = 10. (Or alternate series 7, 8, 9, 10 and 10, 11, 12.)", eh: "पैटर्न +3, −2: 12 − 2 = 10। (या एकांतर श्रृंखला 7, 8, 9, 10।)" },
        { q: "Find the missing term: 1, 8, 9, 64, 25, ?, 49", qh: "लुप्त पद ज्ञात कीजिए: 1, 8, 9, 64, 25, ?, 49", o: ["125","216","36","343"], a: 1, e: "Odd places: 1², 3², 5², 7² (1, 9, 25, 49). Even places: 2³, 4³, 6³ (8, 64, ?) → 6³ = 216.", eh: "विषम स्थान: 1², 3², 5², 7²। सम स्थान: 2³, 4³, 6³ → 6³ = 216।" },
        { q: "Find the next term: 2, 9, 28, 65, 126, ?", qh: "अगला पद ज्ञात कीजिए: 2, 9, 28, 65, 126, ?", o: ["215","216","218","217"], a: 3, e: "n³ + 1: 1+1, 8+1, 27+1, 64+1, 125+1 → 6³ + 1 = 217.", eh: "n³ + 1: 1+1, 8+1, 27+1, 64+1, 125+1 → 6³ + 1 = 217।" },
        { q: "Find the next term: 0, 6, 24, 60, 120, ?", qh: "अगला पद ज्ञात कीजिए: 0, 6, 24, 60, 120, ?", o: ["180","200","210","216"], a: 2, e: "n³ − n: 1−1, 8−2, 27−3, 64−4, 125−5 → 216 − 6 = 210.", eh: "n³ − n: 1−1, 8−2, 27−3, 64−4, 125−5 → 216 − 6 = 210।" },
        { q: "Find the next term of the letter series: BF, GK, LP, ?", qh: "अक्षर श्रृंखला का अगला पद: BF, GK, LP, ?", o: ["QU","PT","QV","RU"], a: 0, e: "Each letter moves +5: B→G→L→Q and F→K→P→U → QU.", eh: "प्रत्येक अक्षर +5: B→G→L→Q और F→K→P→U → QU।" },
        { q: "Find the next term: AZB, CYD, EXF, ?", qh: "अगला पद ज्ञात कीजिए: AZB, CYD, EXF, ?", o: ["GVH","GWH","HWI","FWG"], a: 1, e: "1st letters A, C, E → G (+2); middle Z, Y, X → W (−1); last B, D, F → H (+2). Answer GWH.", eh: "पहले अक्षर A, C, E → G; मध्य Z, Y, X → W; अंतिम B, D, F → H। उत्तर GWH।" },
        { q: "Car : Garage :: Aeroplane : ?", qh: "कार : गैराज :: हवाई जहाज़ : ?", o: ["Airport","Runway","Hangar","Pilot"], oh: ["हवाई अड्डा","रनवे","हैंगर","पायलट"], a: 2, e: "A car is parked/kept in a garage; an aeroplane is kept in a hangar.", eh: "कार गैराज में रखी जाती है; हवाई जहाज़ हैंगर में।" },
        { q: "Ornithologist : Birds :: Entomologist : ?", qh: "पक्षी विज्ञानी : पक्षी :: कीट विज्ञानी : ?", o: ["Fossils","Coins","Plants","Insects"], oh: ["जीवाश्म","सिक्के","पौधे","कीट"], a: 3, e: "Specialist : subject studied. An entomologist studies insects.", eh: "विशेषज्ञ : अध्ययन विषय। कीट विज्ञानी कीटों का अध्ययन करता है।" },
        { q: "7 : 50 :: 9 : ?", qh: "7 : 50 :: 9 : ?", o: ["82","81","80","90"], a: 0, e: "7² + 1 = 50, so 9² + 1 = 82.", eh: "7² + 1 = 50, अतः 9² + 1 = 82।" },
        { q: "BOARD : DRAOB :: SLATE : ?", qh: "BOARD : DRAOB :: SLATE : ?", o: ["ETASL","ETALS","ELATS","TEALS"], a: 1, e: "The word is written in reverse: SLATE → ETALS.", eh: "शब्द को उल्टा लिखा गया है: SLATE → ETALS।" },
        { q: "Find the odd one: March, May, October, June", qh: "विषम चुनिए: मार्च, मई, अक्टूबर, जून", o: ["March","May","October","June"], oh: ["मार्च","मई","अक्टूबर","जून"], a: 3, e: "March, May and October have 31 days; June has 30.", eh: "मार्च, मई, अक्टूबर में 31 दिन; जून में 30।" },
        { q: "Find the odd one: 17, 29, 37, 51", qh: "विषम चुनिए: 17, 29, 37, 51", o: ["17","29","51","37"], a: 2, e: "17, 29 and 37 are prime; 51 = 3 × 17.", eh: "17, 29, 37 अभाज्य हैं; 51 = 3 × 17।" },
        { q: "Find the odd one: BDF, HJL, NPR, TVY", qh: "विषम चुनिए: BDF, HJL, NPR, TVY", o: ["TVY","BDF","HJL","NPR"], a: 0, e: "BDF, HJL, NPR each have gaps +2, +2. TVY has +2, +3 (T→V→X would fit).", eh: "BDF, HJL, NPR में अंतर +2, +2। TVY में +2, +3।" }
      ]
    },
    {
      id: "gs-coding-blood", group: "reasoning",
      en: "Coding–Decoding, Blood Relations",
      hi: "कूट लेखन (कोडिंग–डिकोडिंग), रक्त संबंध",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> 2–3 questions are almost guaranteed. Coding needs the alphabet positions; blood relations need a quick family-tree sketch with gender symbols.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> 2–3 प्रश्न लगभग निश्चित। कोडिंग के लिए वर्णमाला क्रमांक और रक्त संबंध के लिए लिंग-चिह्नों के साथ परिवार वृक्ष बनाना आवश्यक है।</p></div>

<h3><span class="en">Types of coding</span><span class="hi">कोडिंग के प्रकार</span></h3>
<table>
<tr><th>Type / प्रकार</th><th>Example / उदाहरण</th></tr>
<tr><td>Letter shift (+1, −1, +2 …)</td><td>CAT → DBU (+1); TEACHER → SDZBGDQ (−1)</td></tr>
<tr><td>Reverse order</td><td>MANGO → OGNAM</td></tr>
<tr><td>Opposite letter (sum 27)</td><td>ABC → ZYX</td></tr>
<tr><td>Letter → number (position)</td><td>BAD → 2+1+4 = 7</td></tr>
<tr><td>Substitution</td><td>sky = sea, sea = water … (answer with the CODE word)</td></tr>
<tr><td>Letter–digit matching</td><td>ROSE = 6821, CHAIR = 73456 → match each letter</td></tr>
<tr><td><b>Letter-to-letter substitution</b> (HTET 2024 type)</td><td>FIRE = QHOE, MOVE = ZMWE → F→Q, I→H, R→O, E→E, M→Z, O→M, V→W; so OVER = MWEO. No uniform shift — just map letters from the given words.</td></tr>
<tr><td>Symbol-coded relations</td><td>A + B = A is mother of B, A − B = A is brother of B …</td></tr>
<tr><td>Mathematical operation coding</td><td>2 × 3 = 13 means 2² + 3²</td></tr>
</table>
<div class="box example">
<p><b>Worked example 1:</b> ROSE = 6821, CHAIR = 73456, PREACH = 961473. Code SEARCH?</p>
<p>From ROSE: R6, O8, S2, E1. CHAIR: C7, H3, A4, I5, R6. So SEARCH = S2 E1 A4 R6 C7 H3 = <b>214673</b>.</p>
</div>
<div class="box trap"><p><b>Substitution trap:</b> "If sky is called sea, sea is called water, water is called air — where do fish live?" Fish live in water, and water is called <b>air</b>. Always answer with the new name.</p></div>

<h3><span class="en">Blood Relations</span><span class="hi">रक्त संबंध</span></h3>
<table>
<tr><th>Relation (English)</th><th>हिंदी</th></tr>
<tr><td>Father's / mother's father</td><td>दादा / नाना</td></tr>
<tr><td>Father's brother</td><td>चाचा / ताऊ (Uncle)</td></tr>
<tr><td>Father's sister</td><td>बुआ (Aunt)</td></tr>
<tr><td>Mother's brother</td><td>मामा (Uncle)</td></tr>
<tr><td>Mother's sister</td><td>मौसी (Aunt)</td></tr>
<tr><td>Uncle's/aunt's son or daughter</td><td>चचेरा/ममेरा/फुफेरा/मौसेरा भाई-बहन (Cousin)</td></tr>
<tr><td>Brother's son / daughter</td><td>भतीजा / भतीजी (Nephew / Niece)</td></tr>
<tr><td>Sister's son / daughter</td><td>भांजा / भांजी (Nephew / Niece)</td></tr>
<tr><td>Son's wife</td><td>पुत्रवधू (Daughter-in-law)</td></tr>
<tr><td>Wife's/husband's brother</td><td>साला / देवर-जेठ (Brother-in-law)</td></tr>
</table>
<div class="box tip"><p><b>Method:</b> Draw a tree — males as square/+, females as circle/−, a horizontal line for siblings, = for couples, vertical line for generations. Start from the LAST person named ("my grandfather's only son" = my father).</p></div>
<div class="box example">
<p><b>Worked example 2:</b> "A is the father of B. B is the sister of C. C is the husband of D." How is D related to A?</p>
<p>B and C are A's children; C is male (husband). D is C's wife → A's son's wife → <b>daughter-in-law</b>.</p>
</div>
<div class="box example">
<p><b>Worked example 3 (shift coding):</b> If GOLD is written as HPME, how is SILVER written? Each letter +1 → S→T, I→J, L→M, V→W, E→F, R→S = <b>TJMWFS</b>.</p>
<p><b>Worked example 4 (opposite-letter coding):</b> If BAT = YZG, then CAT = ? Opposite letters (sum 27): C→X, A→Z, T→G = <b>XZG</b>.</p>
<p><b>Worked example 4a (chain relation — HTET 2024 type):</b> "A is the brother of the son of B's son." Son of B's son = B's grandson; his brother is also B's grandson → A is B's <b>grandson</b>.</p>
<p><b>Worked example 5 (blood relation):</b> "Pointing to a photo, Aman says: 'Her mother is the only daughter of my mother.'" The only daughter of Aman's mother is Aman's sister → the girl in the photo is Aman's <b>niece</b> (भांजी).</p>
</div>
<div class="hi"><p><b>हिंदी सार:</b> कोडिंग में पहले अक्षरों की संख्या और क्रम मिलाएँ, फिर +/− अंतर देखें। रक्त संबंध में वाक्य के अंतिम भाग से शुरू करें — "मेरे दादा का इकलौता पुत्र" = मेरे पिता। लिंग स्पष्ट न हो तो उत्तर "निर्धारित नहीं" हो सकता है।</p></div>
<div class="box trap"><p><b>Traps:</b> Don't assume gender from names. "Only son of my father" = the speaker himself (if male). If gender is not given, the answer may be "cannot be determined" or a gender-neutral term (child/grandchild).</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> Identify the shift (+/−, reverse, opposite) • answer substitution with the code word • draw tree • start from the end of the sentence • check gender.</p></div>
`,
      questions: [
        { q: "If ROSE is coded 6821, CHAIR is 73456 and PREACH is 961473, what is the code for SEARCH?", qh: "यदि ROSE = 6821, CHAIR = 73456 और PREACH = 961473, तो SEARCH का कूट क्या होगा?", o: ["214763","216473","241673","214673"], a: 3, e: "S = 2, E = 1, A = 4, R = 6, C = 7, H = 3 → 214673.", eh: "S = 2, E = 1, A = 4, R = 6, C = 7, H = 3 → 214673।" },
        { q: "Pointing to a man, Rita says, 'He is the son of my grandfather's only son.' How is the man related to Rita?", qh: "एक व्यक्ति की ओर संकेत करते हुए रीता कहती है, 'वह मेरे दादा के इकलौते पुत्र का पुत्र है।' वह व्यक्ति रीता का क्या लगता है?", o: ["Cousin","Brother","Uncle","Nephew"], oh: ["चचेरा भाई","भाई","चाचा","भतीजा"], a: 1, e: "Grandfather's only son = Rita's father. Father's son = Rita's brother.", eh: "दादा का इकलौता पुत्र = रीता के पिता। पिता का पुत्र = रीता का भाई।" },
        { q: "A is the father of B. B is the sister of C. C is the husband of D. How is D related to A?", qh: "A, B का पिता है। B, C की बहन है। C, D का पति है। D का A से क्या संबंध है?", o: ["Daughter","Niece","Daughter-in-law","Sister"], oh: ["पुत्री","भतीजी","पुत्रवधू","बहन"], a: 2, e: "C is A's son; D is C's wife → A's daughter-in-law.", eh: "C, A का पुत्र है; D, C की पत्नी → A की पुत्रवधू।" },
        { q: "How is my mother's only brother's son related to me?", qh: "मेरी माँ के इकलौते भाई का पुत्र मेरा क्या लगता है?", o: ["Brother","Nephew","Uncle","Cousin"], oh: ["भाई","भतीजा","चाचा","ममेरा भाई (कज़िन)"], a: 3, e: "Mother's brother = maternal uncle (mama); his son = cousin.", eh: "माँ का भाई = मामा; मामा का पुत्र = ममेरा भाई (कज़िन)।" },
        { q: "Introducing a woman, a man says, 'She is the wife of my father's only son.' How is the woman related to the man?", qh: "एक महिला का परिचय देते हुए एक पुरुष कहता है, 'वह मेरे पिता के इकलौते पुत्र की पत्नी है।' महिला का पुरुष से संबंध है:", o: ["Sister","Mother","Wife","Daughter"], oh: ["बहन","माँ","पत्नी","पुत्री"], a: 2, e: "Father's only son = the man himself. So she is his wife.", eh: "पिता का इकलौता पुत्र = वह स्वयं। अतः वह उसकी पत्नी है।" },
        { q: "P is the brother of Q. R is the father of P. S is the mother of R. How is Q related to S?", qh: "P, Q का भाई है। R, P का पिता है। S, R की माँ है। Q का S से क्या संबंध है?", o: ["Grandson","Granddaughter","Grandchild (gender not known)","Son"], oh: ["पोता","पोती","पोता या पोती (लिंग अज्ञात)","पुत्र"], a: 2, e: "Q is R's child and S is R's mother, so Q is S's grandchild. Q's gender is not given.", eh: "Q, R की संतान है और S, R की माँ — अतः Q, S का पोता/पोती है। Q का लिंग नहीं दिया।" },
        { q: "If 2 × 3 = 13 and 3 × 4 = 25, then 4 × 5 = ?", qh: "यदि 2 × 3 = 13 और 3 × 4 = 25, तो 4 × 5 = ?", o: ["20","41","45","9"], a: 1, e: "Rule a² + b²: 4 + 9 = 13, 9 + 16 = 25, so 16 + 25 = 41.", eh: "नियम a² + b²: 4 + 9 = 13, 9 + 16 = 25, अतः 16 + 25 = 41।" },
        { q: "If 'sky' is called 'sea', 'sea' is called 'water', and 'water' is called 'air', where do fish live?", qh: "यदि 'आकाश' को 'समुद्र', 'समुद्र' को 'पानी' और 'पानी' को 'हवा' कहा जाए, तो मछली कहाँ रहती है?", o: ["Sea","Water","Sky","Air"], oh: ["समुद्र","पानी","आकाश","हवा"], a: 3, e: "Fish live in water, and water is called 'air'.", eh: "मछली पानी में रहती है, और पानी को 'हवा' कहा जाता है।" },
        { q: "In a code, PAINT is written as 74128 and EXCEL as 93596. How is ACCEPT written in that code?", qh: "एक कूट में PAINT को 74128 और EXCEL को 93596 लिखा जाता है। उसी कूट में ACCEPT कैसे लिखा जाएगा?", o: ["455978","547978","554978","455987"], a: 0, e: "From PAINT: P=7, A=4, I=1, N=2, T=8. From EXCEL: E=9, X=3, C=5, L=6. ACCEPT = 4 5 5 9 7 8.", eh: "PAINT से: P=7, A=4, I=1, N=2, T=8। EXCEL से: E=9, X=3, C=5, L=6। ACCEPT = 455978।" },
        { q: "If TABLE is written as GZYOV, how is CHAIR written in the same code?", qh: "यदि TABLE को GZYOV लिखा जाता है, तो उसी कूट में CHAIR कैसे लिखेंगे?", o: ["XSZIR","XSZRI","WSZRI","XTZRI"], a: 1, e: "Each letter is replaced by its opposite (positions add to 27): T↔G, A↔Z … So C→X, H→S, A→Z, I→R, R→I = XSZRI.", eh: "प्रत्येक अक्षर का विपरीत अक्षर (क्रमांक योग 27): C→X, H→S, A→Z, I→R, R→I = XSZRI।" },
        { q: "If COME is coded as DQPI, how is GOLD coded?", qh: "यदि COME को DQPI लिखा जाता है, तो GOLD को कैसे लिखेंगे?", o: ["HPOH","HQNH","HQOH","IQOH"], a: 2, e: "Shifts +1, +2, +3, +4: C→D, O→Q, M→P, E→I. GOLD: G+1 = H, O+2 = Q, L+3 = O, D+4 = H → HQOH.", eh: "+1, +2, +3, +4: GOLD → H, Q, O, H = HQOH।" },
        { q: "In a code language, 'pit na ho' means 'sun is hot', 'ho ja ki' means 'hot and cold' and 'na ki ra' means 'is cold weather'. What is the code for 'sun'?", qh: "एक कूट भाषा में 'pit na ho' का अर्थ 'sun is hot', 'ho ja ki' का अर्थ 'hot and cold' और 'na ki ra' का अर्थ 'is cold weather' है। 'sun' का कूट क्या है?", o: ["na","ho","ra","pit"], a: 3, e: "Common words: 'hot' = ho (1 & 2), 'is' = na (1 & 3), 'cold' = ki (2 & 3). Remaining word in sentence 1: sun = pit.", eh: "उभयनिष्ठ: hot = ho, is = na, cold = ki। वाक्य 1 में शेष: sun = pit।" },
        { q: "If MOTHER is written as OMHTRE, how is FATHER written?", qh: "यदि MOTHER को OMHTRE लिखा जाता है, तो FATHER को कैसे लिखेंगे?", o: ["AFHTRE","AFTHER","FAHTER","AFHTER"], a: 0, e: "Letters are swapped in pairs: MO→OM, TH→HT, ER→RE. FATHER: FA→AF, TH→HT, ER→RE = AFHTRE.", eh: "जोड़ों में अदला-बदली: FA→AF, TH→HT, ER→RE = AFHTRE।" },
        { q: "If CAT = 24 and DOG = 26, then COW = ?", qh: "यदि CAT = 24 और DOG = 26, तो COW = ?", o: ["39","43","41","45"], a: 2, e: "Sum of positions: C3 + A1 + T20 = 24; D4 + O15 + G7 = 26. COW = 3 + 15 + 23 = 41.", eh: "क्रमांकों का योग: COW = 3 + 15 + 23 = 41।" },
        { q: "In a certain code, GATE is written as NXQB and TIME as QYEB. How is MEAT written in that code?", qh: "एक कूट में GATE को NXQB और TIME को QYEB लिखा जाता है। उसी कूट में MEAT कैसे लिखेंगे?", o: ["EBXQ","EBQX","BEXQ","EXBQ"], a: 0, e: "Match letter to letter: G→N, A→X, T→Q, E→B; I→Y, M→E. So M E A T → E B X Q.", eh: "अक्षर-से-अक्षर: G→N, A→X, T→Q, E→B, I→Y, M→E। MEAT → EBXQ।" },
        { q: "If X is the sister of the son of Y's son, how is X related to Y?", qh: "यदि X, Y के पुत्र के पुत्र की बहन है, तो X का Y से क्या संबंध है?", o: ["Daughter","Niece","Granddaughter","Sister"], oh: ["पुत्री","भतीजी","पोती","बहन"], a: 2, e: "Son of Y's son = Y's grandson. His sister is also a child of Y's son → Y's granddaughter.", eh: "Y के पुत्र का पुत्र = Y का पोता। उसकी बहन = Y की पोती।" },
        { q: "Pointing to a girl, Rakesh says, 'She is the daughter of the only son of my father's mother.' How is the girl related to Rakesh?", qh: "एक लड़की की ओर संकेत करके राकेश कहता है, 'वह मेरे पिता की माँ के इकलौते पुत्र की पुत्री है।' लड़की राकेश की क्या लगती है?", o: ["Cousin","Sister","Niece","Aunt"], oh: ["चचेरी बहन","बहन","भतीजी","बुआ"], a: 1, e: "Father's mother = grandmother; her only son = Rakesh's father. Father's daughter = Rakesh's sister.", eh: "पिता की माँ = दादी; उनका इकलौता पुत्र = राकेश के पिता। पिता की पुत्री = बहन।" },
        { q: "If 'A + B' means A is the mother of B, 'A − B' means A is the brother of B and 'A × B' means A is the father of B, then in 'P + Q − R', how is P related to R?", qh: "यदि 'A + B' का अर्थ A, B की माँ है, 'A − B' का अर्थ A, B का भाई है और 'A × B' का अर्थ A, B का पिता है, तो 'P + Q − R' में P का R से क्या संबंध है?", o: ["Aunt","Sister","Grandmother","Mother"], oh: ["चाची/मौसी","बहन","दादी","माँ"], a: 3, e: "P + Q: P is Q's mother. Q − R: Q is R's brother. So R is also P's child → P is R's mother.", eh: "P, Q की माँ; Q, R का भाई → R भी P की संतान → P, R की माँ।" },
        { q: "A and B are brothers. C and D are sisters. A's son is D's brother. How is B related to C?", qh: "A और B भाई हैं। C और D बहनें हैं। A का पुत्र D का भाई है। B का C से क्या संबंध है?", o: ["Uncle","Father","Brother","Grandfather"], oh: ["चाचा","पिता","भाई","दादा"], a: 0, e: "A's son is D's brother → D (and her sister C) are A's daughters. B is A's brother → B is C's uncle (chacha).", eh: "A का पुत्र D का भाई → D और C, A की पुत्रियाँ। B, A का भाई → B, C का चाचा।" }
      ]
    },
    {
      id: "gs-direction-calendar", group: "reasoning",
      en: "Direction Sense, Ranking/Order, Calendar & Clock",
      hi: "दिशा ज्ञान, क्रम/रैंकिंग, कैलेंडर और घड़ी",
      priority: "medium",
      html: `
<div class="en"><p><b>Why it matters:</b> 1–2 questions. Direction needs a rough sketch; ranking needs one formula; calendar and clock need the "odd days" idea and the angle formula.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> 1–2 प्रश्न। दिशा के लिए कच्चा चित्र, रैंकिंग के लिए एक सूत्र, कैलेंडर व घड़ी के लिए "विषम दिन" और कोण सूत्र।</p></div>

<h3><span class="en">Direction sense</span><span class="hi">दिशा ज्ञान</span></h3>
<div class="box key">
<p>• Facing North: right = East, left = West. Facing South: right = West, left = East.</p>
<p>• Right turn = 90° clockwise; left turn = 90° anticlockwise; about-turn = 180°.</p>
<p>• Shortest distance (displacement) = √(x² + y²) — Pythagoras (3-4-5, 6-8-10, 5-12-13).</p>
<p>• Shadows: sunrise (morning) → sun in East → shadow falls West; evening → shadow falls East; at noon there is (almost) no shadow.</p>
</div>
<div class="box example">
<p><b>Worked example 1:</b> Walk 3 km North, then 4 km East. Distance from start = √(9 + 16) = <b>5 km</b>, direction North-East.</p>
<p><b>Worked example 2:</b> In the morning, Ravi's shadow falls to his right. Which way is he facing? Shadow is West = his right → he faces <b>South</b>.</p>
</div>

<h3><span class="en">Ranking / Order</span><span class="hi">क्रम / रैंकिंग</span></h3>
<div class="box key">
<p>• Total = (rank from top) + (rank from bottom) − 1</p>
<p>• Rank from other end = Total − given rank + 1</p>
<p>• Persons between two (non-overlapping) = Total − (sum of their ranks from opposite ends)</p>
<p>• <b>Rank + composition</b> (HTET 2024 type): first find boys and girls from the ratio, then split the people ahead of the person into boys and girls, and do not forget the person himself/herself.</p>
</div>
<div class="box example"><p><b>Worked example (rank + ratio):</b> 60 students, girls = 2 × boys → 40 girls, 20 boys. Nitin is 17th, with 9 girls ahead → 16 ahead = 9 girls + 7 boys. Nitin is a boy, so boys after him = 20 − 7 − 1 = <b>12</b>.</p></div>

<h3><span class="en">Dictionary / directory order</span><span class="hi">शब्दकोश / निर्देशिका क्रम</span></h3>
<div class="en"><p>Compare letter by letter from the left; the first differing letter decides. A shorter word that is the beginning of a longer one comes first (Ram before Ramesh). Example: Mahendra, Mahender, Mahindra, Mahinder → 5th letter e/i puts the "Mahe…" names first; then "Mahinde…" vs "Mahindr…" → e before r → order: Mahender, Mahendra, Mahinder, <b>Mahindra (last)</b>.</p></div>
<div class="hi"><p>बाएँ से अक्षर-दर-अक्षर तुलना करें; पहला भिन्न अक्षर क्रम तय करता है। छोटा शब्द जो लंबे शब्द का आरंभ है, पहले आता है (Ram, Ramesh से पहले)।</p></div>

<h3><span class="en">Calendar</span><span class="hi">कैलेंडर</span></h3>
<div class="box key">
<p>• Odd days = days left after dividing by 7. Ordinary year = 365 days = 1 odd day; leap year = 2 odd days.</p>
<p>• 100 years = 5 odd days; 200 = 3; 300 = 1; 400 = 0.</p>
<p>• Leap year: divisible by 4; a century year must be divisible by 400 (2000 ✔, 1900 ✘, 2100 ✘).</p>
<p>• Day after n days = today + (n mod 7). Odd days of months: 31-day month = 3, 30-day month = 2, Feb = 0 (or 1 in leap year).</p>
</div>
<div class="box example"><p><b>Worked example 3:</b> Today is Monday. Day after 61 days? 61 = 8 × 7 + 5 → Monday + 5 = <b>Saturday</b>.</p></div>

<h3><span class="en">Clock</span><span class="hi">घड़ी</span></h3>
<div class="box key">
<p>• Angle between hands = |30H − 5.5M| (if more than 180°, subtract from 360°)</p>
<p>• Minute hand moves 6° per minute; hour hand 0.5° per minute.</p>
<p>• In 12 hours hands coincide 11 times (22 times in 24 h); at right angles 22 times in 12 h (44 in 24 h); opposite 11 times in 12 h.</p>
<p>• Mirror image of time = 11:60 − given time (for times between 1:00 and 11:00).</p>
</div>
<div class="box example"><p><b>Worked example 4:</b> Angle at 3:30 = |30×3 − 5.5×30| = |90 − 165| = <b>75°</b>.</p></div>
<div class="box example">
<p><b>Worked example 5 (persons between):</b> In a row of 30, A is 10th from the left and B is 12th from the right. Persons between them = 30 − (10 + 12) = <b>8</b>.</p>
<p><b>Worked example 6 (calendar):</b> If 1 January of a non-leap year is Sunday, 31 December of that year is also <b>Sunday</b> (365 days = 52 weeks + 1 day, so the last day repeats the first day).</p>
</div>
<div class="hi"><p><b>हिंदी सार:</b> दिशा में कच्चा चित्र बनाएँ — ऊपर उत्तर, दाएँ पूर्व। सुबह छाया पश्चिम की ओर। कुल व्यक्ति = ऊपर से स्थान + नीचे से स्थान − 1। विषम दिन: साधारण वर्ष 1, लीप वर्ष 2। घड़ी कोण = |30H − 5.5M|; दर्पण समय = 11:60 − दिया समय।</p></div>
<div class="box trap"><p><b>Traps:</b> At 3:30 the angle is NOT 90° (hour hand has moved halfway to 4). 1900 was NOT a leap year. In ranking, don't forget the "− 1".</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> Morning shadow → West • T = top + bottom − 1 • odd days: year 1, leap 2, 400 yrs 0 • |30H − 5.5M| • mirror = 11:60 − time.</p></div>
`,
      questions: [
        { q: "Ram walks 5 km North, turns right and walks 3 km, then turns right again and walks 5 km. How far and in which direction is he from the start?", qh: "राम 5 किमी उत्तर चलता है, दाएँ मुड़कर 3 किमी चलता है, फिर दाएँ मुड़कर 5 किमी चलता है। वह प्रारंभ बिंदु से कितनी दूर और किस दिशा में है?", o: ["3 km East","3 km West","13 km North","5 km East"], oh: ["3 किमी पूर्व","3 किमी पश्चिम","13 किमी उत्तर","5 किमी पूर्व"], a: 0, e: "North 5 → right = East 3 → right = South 5. The North and South legs cancel; he is 3 km East.", eh: "उत्तर 5 → दाएँ = पूर्व 3 → दाएँ = दक्षिण 5। उत्तर-दक्षिण कट जाते हैं; वह 3 किमी पूर्व में है।" },
        { q: "A person walks 3 km North and then 4 km East. His shortest distance from the starting point is:", qh: "एक व्यक्ति 3 किमी उत्तर और फिर 4 किमी पूर्व चलता है। प्रारंभ बिंदु से उसकी न्यूनतम दूरी है:", o: ["7 km","5 km","1 km","6 km"], oh: ["7 किमी","5 किमी","1 किमी","6 किमी"], a: 1, e: "√(3² + 4²) = √25 = 5 km.", eh: "√(3² + 4²) = √25 = 5 किमी।" },
        { q: "In the morning after sunrise, Ravi's shadow falls exactly to his right. Which direction is he facing?", qh: "सुबह सूर्योदय के बाद रवि की छाया ठीक उसके दाईं ओर पड़ती है। उसका मुख किस दिशा में है?", o: ["North","East","West","South"], oh: ["उत्तर","पूर्व","पश्चिम","दक्षिण"], a: 3, e: "Morning sun is in the East, so the shadow falls West. West on the right means he faces South.", eh: "सुबह सूर्य पूर्व में, छाया पश्चिम में। पश्चिम दाईं ओर है तो मुख दक्षिण की ओर।" },
        { q: "In a class, Mohan is 7th from the top and 26th from the bottom. How many students are in the class?", qh: "एक कक्षा में मोहन ऊपर से 7वाँ और नीचे से 26वाँ है। कक्षा में कितने छात्र हैं?", o: ["32","33","31","34"], a: 0, e: "Total = 7 + 26 − 1 = 32.", eh: "कुल = 7 + 26 − 1 = 32।" },
        { q: "If today is Monday, what day of the week will it be after 61 days?", qh: "यदि आज सोमवार है, तो 61 दिन बाद कौन-सा दिन होगा?", o: ["Friday","Saturday","Sunday","Thursday"], oh: ["शुक्रवार","शनिवार","रविवार","गुरुवार"], a: 1, e: "61 ÷ 7 leaves remainder 5. Monday + 5 = Saturday.", eh: "61 ÷ 7 का शेषफल 5। सोमवार + 5 = शनिवार।" },
        { q: "Which of the following is a leap year?", qh: "निम्नलिखित में से कौन-सा लीप वर्ष है?", o: ["1900","2100","2200","2000"], a: 3, e: "Century years must be divisible by 400. Only 2000 qualifies.", eh: "शताब्दी वर्ष 400 से विभाज्य होना चाहिए। केवल 2000।" },
        { q: "What is the angle between the hour and minute hands at 3:30?", qh: "3:30 बजे घंटे और मिनट की सुइयों के बीच कोण क्या है?", o: ["75°","90°","60°","105°"], a: 0, e: "|30×3 − 5.5×30| = |90 − 165| = 75°.", eh: "|30×3 − 5.5×30| = |90 − 165| = 75°।" },
        { q: "What is the angle between the hands of a clock at 4:20?", qh: "4:20 बजे घड़ी की सुइयों के बीच कोण क्या है?", o: ["5°","20°","10°","0°"], a: 2, e: "|30×4 − 5.5×20| = |120 − 110| = 10°.", eh: "|30×4 − 5.5×20| = |120 − 110| = 10°।" },
        { q: "A clock seen in a mirror shows 3:15. What is the actual time?", qh: "दर्पण में एक घड़ी 3:15 दिखाती है। वास्तविक समय क्या है?", o: ["9:45","8:15","9:15","8:45"], a: 3, e: "Actual = 11:60 − 3:15 = 8:45.", eh: "वास्तविक = 11:60 − 3:15 = 8:45।" },
        { q: "If 15 August of a year is a Friday, what day will 15 September of the same year be?", qh: "यदि किसी वर्ष 15 अगस्त शुक्रवार है, तो उसी वर्ष 15 सितंबर को कौन-सा दिन होगा?", o: ["Sunday","Monday","Tuesday","Wednesday"], oh: ["रविवार","सोमवार","मंगलवार","बुधवार"], a: 1, e: "August has 31 days → 31 days later; 31 mod 7 = 3 → Friday + 3 = Monday.", eh: "अगस्त में 31 दिन → 31 mod 7 = 3 → शुक्रवार + 3 = सोमवार।" },
        { q: "Kavita is facing East. She turns left, then left again, and then turns right. Which direction is she facing now?", qh: "कविता पूर्व की ओर मुख किए है। वह बाएँ मुड़ती है, फिर दोबारा बाएँ, और फिर दाएँ मुड़ती है। अब उसका मुख किस दिशा में है?", o: ["South","North","East","West"], oh: ["दक्षिण","उत्तर","पूर्व","पश्चिम"], a: 1, e: "East → left = North → left = West → right = North.", eh: "पूर्व → बाएँ = उत्तर → बाएँ = पश्चिम → दाएँ = उत्तर।" },
        { q: "If 1 March of a year is Tuesday, what day of the week will 1 May of that year be?", qh: "यदि किसी वर्ष 1 मार्च को मंगलवार है, तो उसी वर्ष 1 मई को कौन-सा दिन होगा?", o: ["Saturday","Monday","Sunday","Friday"], oh: ["शनिवार","सोमवार","रविवार","शुक्रवार"], a: 2, e: "Days from 1 March to 1 May = 31 (March) + 30 (April) = 61; 61 mod 7 = 5 → Tuesday + 5 = Sunday.", eh: "1 मार्च से 1 मई = 31 + 30 = 61 दिन; 61 mod 7 = 5 → मंगलवार + 5 = रविवार।" },
        { q: "26 January 2025 was a Sunday. On which day did 26 January 2026 fall?", qh: "26 जनवरी 2025 को रविवार था। 26 जनवरी 2026 को कौन-सा दिन था?", o: ["Sunday","Tuesday","Saturday","Monday"], oh: ["रविवार","मंगलवार","शनिवार","सोमवार"], a: 3, e: "The period includes Feb 2025 (28 days) — 2025 is not a leap year, so 365 days = 1 odd day → Sunday + 1 = Monday.", eh: "बीच में फरवरी 2025 (28 दिन); 365 दिन = 1 विषम दिन → रविवार + 1 = सोमवार।" },
        { q: "In a class of 45 students the number of boys is twice the number of girls. Seema ranks 16th from the top and there are 6 girls ahead of her. How many girls are after her in rank?", qh: "45 विद्यार्थियों की कक्षा में लड़कों की संख्या लड़कियों की दोगुनी है। सीमा ऊपर से 16वें स्थान पर है और उससे आगे 6 लड़कियाँ हैं। उसके बाद कितनी लड़कियाँ हैं?", o: ["8","7","9","29"], a: 0, e: "Girls = 45/3 = 15. Ahead 6 + Seema herself 1 → girls after her = 15 − 7 = 8.", eh: "लड़कियाँ = 15। आगे 6 + स्वयं सीमा 1 → बाद में = 15 − 7 = 8।" },
        { q: "Which name will come LAST in a telephone directory?", qh: "टेलीफोन निर्देशिका में कौन-सा नाम सबसे अंत में आएगा?", o: ["Rajender","Rajindra","Rajendra","Rajinder"], a: 1, e: "Raj-e… comes before Raj-i…. Between Rajinder and Rajindra, the 7th letters are e and r; r comes later → Rajindra is last.", eh: "Raj-e… पहले, Raj-i… बाद में। Rajinder और Rajindra में 7वाँ अक्षर e और r; r बाद में → Rajindra अंतिम।" },
        { q: "Arrange in dictionary order: 1. Science 2. Scissors 3. Scene 4. School 5. Scheme", qh: "शब्दकोश क्रम में लगाइए: 1. Science 2. Scissors 3. Scene 4. School 5. Scheme", o: ["3, 4, 5, 1, 2","5, 3, 4, 1, 2","3, 5, 4, 1, 2","3, 5, 4, 2, 1"], a: 2, e: "Third letters: Sc-e (Scene), Sc-h (Scheme, School), Sc-i (Science, Scissors). Sche- before Scho-; Scie- before Scis-. Order: Scene, Scheme, School, Science, Scissors = 3, 5, 4, 1, 2.", eh: "तीसरा अक्षर: e (Scene), h (Scheme, School), i (Science, Scissors)। Sche- पहले Scho-; Scie- पहले Scis-। क्रम 3, 5, 4, 1, 2।" },
        { q: "In a row, A is 12th from the left and B is 17th from the right. When they interchange positions, A becomes 20th from the left. How many persons are in the row?", qh: "एक पंक्ति में A बाएँ से 12वाँ और B दाएँ से 17वाँ है। स्थान बदलने पर A बाएँ से 20वाँ हो जाता है। पंक्ति में कितने व्यक्ति हैं?", o: ["34","35","37","36"], a: 3, e: "A's new place is B's old place: 20th from left and 17th from right → total = 20 + 17 − 1 = 36.", eh: "A का नया स्थान = B का पुराना स्थान: बाएँ से 20वाँ, दाएँ से 17वाँ → कुल = 36।" },
        { q: "Ravi walks 10 m South, turns left and walks 20 m, turns left and walks 10 m, then turns right and walks 5 m. Where is he now from the starting point?", qh: "रवि 10 मी दक्षिण चलता है, बाएँ मुड़कर 20 मी, फिर बाएँ मुड़कर 10 मी, फिर दाएँ मुड़कर 5 मी चलता है। अब वह प्रारंभ बिंदु से कहाँ है?", o: ["25 m East","15 m West","25 m West","5 m North"], oh: ["25 मी पूर्व","15 मी पश्चिम","25 मी पश्चिम","5 मी उत्तर"], a: 0, e: "Facing South, left = East (20 m). Facing East, left = North (10 m) — back on the starting line. Facing North, right = East (5 m). Total 25 m East.", eh: "दक्षिण की ओर मुख, बाएँ = पूर्व (20)। पूर्व की ओर, बाएँ = उत्तर (10) — प्रारंभ रेखा पर। उत्तर की ओर, दाएँ = पूर्व (5)। कुल 25 मी पूर्व।" }
      ]
    },
    {
      id: "gs-syllogism-images", group: "reasoning",
      en: "Syllogism, Statement–Conclusion, Mirror/Water Image, Figure Counting",
      hi: "न्याय निगमन (सिलोजिज़्म), कथन–निष्कर्ष, दर्पण/जल प्रतिबिंब, आकृति गणना",
      priority: "medium",
      html: `
<div class="en"><p><b>Why it matters:</b> 1–2 questions. Syllogism is solved reliably with Venn diagrams; mirror/water images and figure counting need a few fixed rules and systematic counting.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> 1–2 प्रश्न। सिलोजिज़्म वेन आरेख से हल होता है; दर्पण/जल प्रतिबिंब और आकृति गणना के कुछ निश्चित नियम हैं।</p></div>

<h3><span class="en">Syllogism (Venn method)</span><span class="hi">न्याय निगमन (वेन विधि)</span></h3>
<div class="box key">
<p>• Treat statements as TRUE even if they sound absurd ("All cats are dogs").</p>
<p>• All A are B → A circle fully inside B. Then "Some B are A" is true, "All B are A" is NOT certain.</p>
<p>• Some A are B → circles overlap. "Some B are A" also true.</p>
<p>• No A is B → separate circles. "No B is A" also true.</p>
<p>• A conclusion follows only if it is true in EVERY possible diagram.</p>
<p>• <b>Either–or case:</b> if two conclusions about the same two terms are "Some A are C" and "No A is C" (and neither definitely follows), then "Either I or II follows".</p>
</div>
<div class="box example">
<p><b>Worked example 1:</b> All cats are dogs. All dogs are animals. I: All cats are animals. II: All animals are cats.</p>
<p>Cats ⊂ Dogs ⊂ Animals → I is certain; II is not → <b>Only I follows</b>.</p>
<p><b>Worked example 2:</b> No teacher is a doctor. All doctors are singers. I: No teacher is a singer. II: Some singers are not teachers.</p>
<p>Teachers may or may not be singers → I does not follow. All doctors are singers and no doctor is a teacher → those singers (doctors) are not teachers → <b>Only II follows</b>.</p>
</div>

<h3><span class="en">Statement – Conclusion</span><span class="hi">कथन – निष्कर्ष</span></h3>
<div class="en"><p>A conclusion follows only if it is directly supported by the statement, without outside knowledge or extreme words (always, only, never, all) that the statement does not justify.</p></div>
<div class="hi"><p>निष्कर्ष तभी सही है जब कथन से सीधे निकले — बाहरी ज्ञान या "सदैव, केवल, कभी नहीं" जैसे अतिशय शब्दों के बिना।</p></div>

<h3><span class="en">Mirror and water images</span><span class="hi">दर्पण और जल प्रतिबिंब</span></h3>
<table>
<tr><th></th><th>Mirror image (vertical mirror) / दर्पण</th><th>Water image / जल प्रतिबिंब</th></tr>
<tr><td>Effect</td><td>Left ↔ right reversed (order of letters reversed)</td><td>Top ↔ bottom inverted (order unchanged)</td></tr>
<tr><td>Letters unchanged</td><td>A H I M O T U V W X Y</td><td>B C D E H I K O X</td></tr>
<tr><td>Clock</td><td>Actual time = 11:60 − mirror time</td><td>Water image of clock: 18:30 − time (exam shortcut)</td></tr>
</table>
<div class="box tip"><p><b>Mnemonic:</b> Mirror-safe letters "<b>MOTH WAXY UVI</b>" (M O T H W A X Y U V I). Water-safe letters "<b>BECKHOXID</b>" (B E C K H O X I D).</p></div>

<h3><span class="en">Figure counting (from description)</span><span class="hi">आकृति गणना (विवरण से)</span></h3>
<div class="box key">
<p>• Triangle with n lines from the top vertex to the base (base cut into n+1 parts) → triangles = (n+1)(n+2)/2.</p>
<p>• Square with both diagonals → 8 triangles.</p>
<p>• Squares in an n × n grid = 1² + 2² + … + n² (2×2 → 5; 3×3 → 14; 4×4 → 30).</p>
<p>• Rectangles (incl. squares) in an m × n grid = C(m+1, 2) × C(n+1, 2) (2×2 → 9).</p>
</div>
<div class="box trap"><p><b>Traps:</b> In syllogism never use real-world knowledge. "Some A are B" does NOT imply "Some A are not B". Water image does NOT reverse left-right order. Count big figures too (the whole square/triangle).</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> Venn every case • either-or pair • MOTH WAXY UVI • BECKHOXID • mirror clock 11:60 − t • squares 1²+2²+…</p></div>
`,
      questions: [
        { q: "Statements: All cats are dogs. All dogs are animals. Conclusions: I. All cats are animals. II. All animals are cats.", qh: "कथन: सभी बिल्लियाँ कुत्ते हैं। सभी कुत्ते जानवर हैं। निष्कर्ष: I. सभी बिल्लियाँ जानवर हैं। II. सभी जानवर बिल्लियाँ हैं।", o: ["Only I follows","Only II follows","Both follow","Neither follows"], oh: ["केवल I अनुसरण करता है","केवल II अनुसरण करता है","दोनों अनुसरण करते हैं","कोई अनुसरण नहीं करता"], a: 0, e: "Cats ⊂ Dogs ⊂ Animals, so I is certain. Animals may include non-cats, so II does not follow.", eh: "बिल्ली ⊂ कुत्ता ⊂ जानवर, अतः I निश्चित। सभी जानवर बिल्ली हों, यह आवश्यक नहीं।" },
        { q: "Statements: Some pens are books. All books are bags. Conclusions: I. Some pens are bags. II. All bags are pens.", qh: "कथन: कुछ पेन किताबें हैं। सभी किताबें थैले हैं। निष्कर्ष: I. कुछ पेन थैले हैं। II. सभी थैले पेन हैं।", o: ["Both follow","Only I follows","Only II follows","Neither follows"], oh: ["दोनों अनुसरण करते हैं","केवल I अनुसरण करता है","केवल II अनुसरण करता है","कोई अनुसरण नहीं करता"], a: 1, e: "The pens that are books are also bags → I follows. II is not certain.", eh: "जो पेन किताबें हैं वे थैले भी हैं → I सही। II निश्चित नहीं।" },
        { q: "Statements: No teacher is a doctor. All doctors are singers. Conclusions: I. No teacher is a singer. II. Some singers are not teachers.", qh: "कथन: कोई शिक्षक डॉक्टर नहीं है। सभी डॉक्टर गायक हैं। निष्कर्ष: I. कोई शिक्षक गायक नहीं है। II. कुछ गायक शिक्षक नहीं हैं।", o: ["Only I follows","Neither follows","Both follow","Only II follows"], oh: ["केवल I अनुसरण करता है","कोई अनुसरण नहीं करता","दोनों अनुसरण करते हैं","केवल II अनुसरण करता है"], a: 3, e: "Doctors are singers and no doctor is a teacher, so those singers are not teachers (II). Teachers may still be singers, so I is not certain.", eh: "डॉक्टर गायक हैं और कोई डॉक्टर शिक्षक नहीं — अतः ये गायक शिक्षक नहीं (II)। शिक्षक गायक हो भी सकते हैं, अतः I निश्चित नहीं।" },
        { q: "Statements: Some A are B. Some B are C. Conclusions: I. Some A are C. II. No A is C.", qh: "कथन: कुछ A, B हैं। कुछ B, C हैं। निष्कर्ष: I. कुछ A, C हैं। II. कोई A, C नहीं है।", o: ["Only I follows","Either I or II follows","Neither follows","Both follow"], oh: ["केवल I अनुसरण करता है","या तो I या II अनुसरण करता है","कोई अनुसरण नहीं करता","दोनों अनुसरण करते हैं"], a: 1, e: "Neither is certain alone, but they are a complementary pair about A and C — one of them must be true. So 'Either I or II'.", eh: "अकेले कोई निश्चित नहीं, पर A और C के बारे में ये पूरक युग्म हैं — एक अवश्य सत्य। अतः 'या तो I या II'।" },
        { q: "Statement: Regular exercise keeps the body fit. Conclusions: I. People should exercise regularly to stay fit. II. Exercise is harmful.", qh: "कथन: नियमित व्यायाम शरीर को स्वस्थ रखता है। निष्कर्ष: I. स्वस्थ रहने के लिए लोगों को नियमित व्यायाम करना चाहिए। II. व्यायाम हानिकारक है।", o: ["Only II follows","Neither follows","Only I follows","Both follow"], oh: ["केवल II अनुसरण करता है","कोई अनुसरण नहीं करता","केवल I अनुसरण करता है","दोनों अनुसरण करते हैं"], a: 2, e: "I is directly supported; II contradicts the statement.", eh: "I कथन से सीधे निकलता है; II कथन के विपरीत है।" },
        { q: "Which word will look exactly the same in a vertical mirror placed beside it?", qh: "बगल में रखे ऊर्ध्वाधर दर्पण में कौन-सा शब्द बिल्कुल वैसा ही दिखेगा?", o: ["DAD","NUN","BOB","MOM"], a: 3, e: "Mirror reverses order and flips letters. M and O are vertically symmetric and MOM is a palindrome. D, N, B change shape.", eh: "दर्पण क्रम उलटता है और अक्षर पलटता है। M और O सममित हैं और MOM पैलिंड्रोम है। D, N, B का आकार बदलता है।" },
        { q: "Which word will look the same in its water image?", qh: "कौन-सा शब्द अपने जल प्रतिबिंब में वैसा ही दिखेगा?", o: ["CHOICE","MANGO","PAPER","TABLE"], a: 0, e: "C, H, O, I, E are symmetric about a horizontal axis, and water image keeps the order. The other words contain M, A, N, G, P, R, T, L.", eh: "C, H, O, I, E क्षैतिज अक्ष के सापेक्ष सममित हैं और जल प्रतिबिंब क्रम नहीं बदलता।" },
        { q: "The mirror image of a clock shows 2:30. What is the actual time?", qh: "घड़ी का दर्पण प्रतिबिंब 2:30 दिखाता है। वास्तविक समय क्या है?", o: ["10:30","9:30","8:30","9:00"], a: 1, e: "Actual = 11:60 − 2:30 = 9:30.", eh: "वास्तविक = 11:60 − 2:30 = 9:30।" },
        { q: "In a triangle, two lines are drawn from the top vertex to the base, dividing the base into three parts. How many triangles are there in total?", qh: "एक त्रिभुज में शीर्ष से आधार तक दो रेखाएँ खींची जाती हैं जो आधार को तीन भागों में बाँटती हैं। कुल कितने त्रिभुज हैं?", o: ["3","4","5","6"], a: 3, e: "3 small + 2 made of two parts + 1 whole = 6. Formula (n+1)(n+2)/2 with n = 2 → 3×4/2 = 6.", eh: "3 छोटे + 2 (दो भागों वाले) + 1 पूरा = 6। सूत्र (n+1)(n+2)/2, n = 2 → 6।" },
        { q: "A square has both its diagonals drawn. How many triangles are formed?", qh: "एक वर्ग में दोनों विकर्ण खींचे गए हैं। कितने त्रिभुज बनते हैं?", o: ["4","6","8","10"], a: 2, e: "4 small triangles + 4 larger triangles (each half of the square) = 8.", eh: "4 छोटे त्रिभुज + 4 बड़े (वर्ग का आधा) = 8।" },
        { q: "How many squares are there in a 2 × 2 grid (a square divided into 4 equal small squares)?", qh: "2 × 2 ग्रिड (4 बराबर छोटे वर्गों में बँटा वर्ग) में कुल कितने वर्ग हैं?", o: ["4","5","8","9"], a: 1, e: "4 small + 1 big = 5 (1² + 2²).", eh: "4 छोटे + 1 बड़ा = 5 (1² + 2²)।" },
        { q: "How many squares are there in a 3 × 3 grid?", qh: "3 × 3 ग्रिड में कुल कितने वर्ग हैं?", o: ["9","13","14","16"], a: 2, e: "1² + 2² + 3² = 1 + 4 + 9 = 14.", eh: "1² + 2² + 3² = 14।" },
        { q: "Statements: All roses are flowers. Some flowers are red. Conclusions: I. Some roses are red. II. All flowers are roses.", qh: "कथन: सभी गुलाब फूल हैं। कुछ फूल लाल हैं। निष्कर्ष: I. कुछ गुलाब लाल हैं। II. सभी फूल गुलाब हैं।", o: ["Only I follows","Only II follows","Neither follows","Both follow"], oh: ["केवल I अनुसरण करता है","केवल II अनुसरण करता है","कोई अनुसरण नहीं करता","दोनों अनुसरण करते हैं"], a: 2, e: "The red flowers may lie outside the rose circle, so I is not certain; II reverses 'All roses are flowers'. Neither follows.", eh: "लाल फूल गुलाब से बाहर भी हो सकते हैं — I निश्चित नहीं; II उल्टा कथन है। कोई अनुसरण नहीं करता।" },
        { q: "Statements: All pencils are erasers. No eraser is a ruler. Conclusions: I. No pencil is a ruler. II. Some erasers are pencils.", qh: "कथन: सभी पेंसिलें रबड़ हैं। कोई रबड़ रूलर नहीं है। निष्कर्ष: I. कोई पेंसिल रूलर नहीं है। II. कुछ रबड़ पेंसिलें हैं।", o: ["Only I follows","Only II follows","Both follow","Neither follows"], oh: ["केवल I अनुसरण करता है","केवल II अनुसरण करता है","दोनों अनुसरण करते हैं","कोई अनुसरण नहीं करता"], a: 2, e: "Pencils lie inside erasers, which are fully separate from rulers → I follows. 'All pencils are erasers' gives 'Some erasers are pencils' → II follows.", eh: "पेंसिल ⊂ रबड़, रबड़ और रूलर अलग → I सही। 'सभी पेंसिलें रबड़' से 'कुछ रबड़ पेंसिलें' → II सही।" },
        { q: "Statements: Some doctors are teachers. No teacher is a lawyer. Conclusions: I. Some doctors are not lawyers. II. No doctor is a lawyer.", qh: "कथन: कुछ डॉक्टर शिक्षक हैं। कोई शिक्षक वकील नहीं है। निष्कर्ष: I. कुछ डॉक्टर वकील नहीं हैं। II. कोई डॉक्टर वकील नहीं है।", o: ["Only II follows","Both follow","Neither follows","Only I follows"], oh: ["केवल II अनुसरण करता है","दोनों अनुसरण करते हैं","कोई अनुसरण नहीं करता","केवल I अनुसरण करता है"], a: 3, e: "The doctors who are teachers can never be lawyers → I follows. Other doctors may be lawyers → II is not certain.", eh: "जो डॉक्टर शिक्षक हैं वे वकील नहीं हो सकते → I सही। अन्य डॉक्टर वकील हो सकते हैं → II निश्चित नहीं।" },
        { q: "In a triangle, three lines are drawn from the top vertex to the base, dividing the base into four parts. How many triangles are there in all?", qh: "एक त्रिभुज में शीर्ष से आधार तक तीन रेखाएँ खींची जाती हैं जो आधार को चार भागों में बाँटती हैं। कुल कितने त्रिभुज हैं?", o: ["10","6","8","12"], a: 0, e: "Base has 5 points; any 2 of them with the vertex form a triangle → C(5,2) = 10. Formula (n+1)(n+2)/2 with n = 3 → 4×5/2 = 10.", eh: "आधार पर 5 बिंदु; कोई 2 चुनें → C(5,2) = 10। सूत्र (n+1)(n+2)/2, n = 3 → 10।" }
      ]
    },
    {
      id: "gs-haryana-history", group: "hgk",
      en: "Haryana: History & Formation",
      hi: "हरियाणा: इतिहास और गठन",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> HTET always asks 2–4 Haryana history questions: formation date, Harappan sites, the three battles of Panipat, Harsha of Thanesar, and heroes of 1857. These are pure memory marks — learn the tables.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> HTET में हरियाणा इतिहास के 2–4 प्रश्न सदैव आते हैं: गठन तिथि, हड़प्पा स्थल, पानीपत के तीन युद्ध, थानेसर के हर्ष और 1857 के नायक। ये शुद्ध स्मृति के अंक हैं।</p></div>

<h3><span class="en">Formation of Haryana</span><span class="hi">हरियाणा का गठन</span></h3>
<div class="box key">
<p>• Formed on <b>1 November 1966</b> (Haryana Day / हरियाणा दिवस) as the <b>17th state</b> of India, carved out of Punjab under the <b>Punjab Reorganisation Act, 1966</b>.</p>
<p>• Boundaries recommended by the <b>Shah Commission</b> (headed by Justice J. C. Shah), 1966.</p>
<p>• Capital: <b>Chandigarh</b> (a Union Territory, shared with Punjab).</p>
<p>• Districts at formation: <b>7</b> — Ambala, Karnal, Rohtak, Hisar, Gurgaon, Mahendragarh, Jind. 22 by 2016; <b>Hansi</b> approved/notified as the <b>23rd</b> in December 2025 (as of 2025; verify latest).</p>
<p>• First Chief Minister: <b>Pt. Bhagwat Dayal Sharma</b>; first Governor: <b>Dharma Vira</b>.</p>
<p>• Name: commonly explained as "Hari + Ayana" (abode of God). The region is referred to as "Bahudhanyaka" (land of plenty of grain) in the Mahabharata.</p>
</div>
<div class="hi"><p>हरियाणा <b>1 नवंबर 1966</b> को पंजाब पुनर्गठन अधिनियम, 1966 के तहत भारत का <b>17वाँ राज्य</b> बना। सीमाएँ <b>शाह आयोग</b> (न्यायमूर्ति जे.सी. शाह) की सिफारिश पर तय हुईं। राजधानी <b>चंडीगढ़</b> (केंद्रशासित प्रदेश, पंजाब के साथ साझा)। गठन के समय 7 ज़िले, अब 22। प्रथम मुख्यमंत्री <b>पं. भगवत दयाल शर्मा</b>, प्रथम राज्यपाल <b>धर्मवीर</b>।</p></div>

<h3><span class="en">Ancient Haryana</span><span class="hi">प्राचीन हरियाणा</span></h3>
<table>
<tr><th>Site / Topic</th><th>District / Fact</th></tr>
<tr><td>Rakhigarhi (राखीगढ़ी)</td><td>Hisar — one of the largest Harappan (Indus) sites, often called the largest in India</td></tr>
<tr><td>Banawali, Kunal, Bhirrana</td><td>Fatehabad — Harappan sites</td></tr>
<tr><td>Mitathal</td><td>Bhiwani — Harappan site</td></tr>
<tr><td>Kurukshetra</td><td>Battle of Mahabharata; Bhagavad Gita delivered at <b>Jyotisar</b>; Brahma Sarovar; called "Dharmakshetra"</td></tr>
<tr><td>Thanesar (Sthanvishvara)</td><td>Capital of Pushyabhuti/Vardhana dynasty — Prabhakarvardhana, <b>Harshavardhana</b> (came to throne 606 CE, later shifted capital to Kannauj). Banabhatta wrote <i>Harshacharita</i>; Chinese pilgrim Hiuen Tsang (Xuanzang) visited.</td></tr>
<tr><td>Agroha (Hisar)</td><td>Associated with Maharaja Agrasen</td></tr>
<tr><td>Sugh (Yamunanagar, near Jagadhri)</td><td>Ancient <b>Srughna</b>, described by Hiuen Tsang</td></tr>
<tr><td>Pehowa (Kurukshetra)</td><td>Ancient <b>Prithudak</b>; rites for ancestors</td></tr>
</table>

<h3><span class="en">Medieval battles fought in Haryana</span><span class="hi">हरियाणा में लड़े गए मध्यकालीन युद्ध</span></h3>
<table>
<tr><th>Battle</th><th>Year</th><th>Winner vs Loser</th></tr>
<tr><td>First Battle of Tarain (Taraori, Karnal)</td><td>1191</td><td>Prithviraj Chauhan defeated Muhammad Ghori</td></tr>
<tr><td>Second Battle of Tarain</td><td>1192</td><td>Muhammad Ghori defeated Prithviraj Chauhan</td></tr>
<tr><td><b>First Battle of Panipat</b></td><td><b>1526</b></td><td>Babur defeated Ibrahim Lodi → Mughal Empire founded</td></tr>
<tr><td><b>Second Battle of Panipat</b></td><td><b>1556</b></td><td>Akbar (led by Bairam Khan) defeated Hemu (Hemchandra Vikramaditya of Rewari)</td></tr>
<tr><td>Battle of Karnal</td><td>1739</td><td>Nadir Shah defeated Mughal emperor Muhammad Shah</td></tr>
<tr><td><b>Third Battle of Panipat</b></td><td><b>1761</b></td><td>Ahmad Shah Abdali defeated the Marathas (Sadashivrao Bhau)</td></tr>
</table>
<h3><span class="en">Mahabharata-era and medieval towns</span><span class="hi">महाभारतकालीन और मध्यकालीन नगर</span></h3>
<table>
<tr><th>Town</th><th>Tradition / origin</th></tr>
<tr><td><b>Panipat, Sonipat</b></td><td>Panprastha and Sonprastha — among the five villages (prasthas) the Pandavas asked from Duryodhana</td></tr>
<tr><td>Kurukshetra, Thanesar, Jyotisar</td><td>Battlefield of the Mahabharata; Gita sermon at Jyotisar</td></tr>
<tr><td>Gurugram</td><td>Traditionally linked with Guru Dronacharya</td></tr>
<tr><td><b>Hisar</b> (Hisar-e-Firoza), Fatehabad</td><td>Founded by <b>Firoz Shah Tughlaq</b> (Hisar in 1354) — medieval, not Mahabharata-era</td></tr>
</table>
<div class="box tip"><p><b>Mnemonic for Panipat:</b> "<b>26 – 56 – 61</b>" → <b>B</b>abur, <b>A</b>kbar, <b>A</b>bdali ("BAA"). Gap 30 years, then about 200 years.</p></div>
<div class="en"><p>Banda Singh Bahadur established his stronghold at <b>Lohgarh</b> (Yamunanagar district) in the early 18th century.</p></div>
<div class="hi"><p>बंदा सिंह बहादुर ने 18वीं सदी के आरंभ में <b>लोहगढ़</b> (यमुनानगर ज़िला) को अपना गढ़ बनाया।</p></div>

<h3><span class="en">1857 and the freedom struggle</span><span class="hi">1857 और स्वतंत्रता संग्राम</span></h3>
<table>
<tr><th>Person / Place</th><th>Role</th></tr>
<tr><td>Ambala Cantonment</td><td>Saw early signs of unrest among sepoys in 1857</td></tr>
<tr><td><b>Rao Tula Ram</b> (Rewari)</td><td>Led the revolt in south Haryana; fought the British at Nasibpur (near Narnaul), 1857</td></tr>
<tr><td><b>Raja Nahar Singh</b> (Ballabhgarh)</td><td>Joined the revolt; hanged by the British</td></tr>
<tr><td>Nawab Abdur Rahman Khan (Jhajjar)</td><td>Hanged for supporting the revolt</td></tr>
<tr><td>Lala Hukumchand Jain (Hansi)</td><td>Hanged for supporting the revolt</td></tr>
<tr><td><b>Sadruddin</b> (Pinangwan, Mewat)</td><td>Meo peasant who led the rebellious <b>Mewatis (Meos)</b>; risings at Sohna, Tauru, Nuh, Punhana</td></tr>
<tr><td><b>Bisarat Ali</b> (Kharkhoda, Rohtak area)</td><td>Led the Rohtak-area rebels; killed fighting the British</td></tr>
<tr><td>Gopal Dev</td><td>Cousin of Rao Tula Ram, co-leader at Rewari</td></tr>
<tr><td>Muhammad Azim (Hisar–Hansi)</td><td>Led rebels in the Hisar region</td></tr>
<tr><td>Battle of <b>Nasibpur</b> (near Narnaul), November 1857</td><td>Rao Tula Ram's forces vs the British</td></tr>
<tr><td>After 1857</td><td>As punishment, the region was taken from the North-Western Provinces and transferred to the Punjab province (1858)</td></tr>
<tr><td><b>Sir Chhotu Ram</b></td><td>Born Garhi Sampla (Rohtak); peasant leader, called "Deenbandhu"</td></tr>
<tr><td>Pt. Neki Ram Sharma</td><td>Bhiwani; known as "Haryana Kesari"</td></tr>
<tr><td>Lala Lajpat Rai</td><td>Practised law at Hisar and was active in public life there</td></tr>
</table>
<div class="box trap"><p><b>Traps:</b> Haryana Day is 1 Nov 1966 (not 1956 — that was the States Reorganisation of many other states). Shah Commission ≠ Sarkaria Commission (Centre-state relations) ≠ Fazl Ali Commission (1953–55 States Reorganisation). Hemu belonged to Rewari, not Panipat. Tarain = Taraori in Karnal district.</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> 1-11-1966, 17th state, Shah Commission, 7 → 22 → 23 districts (Hansi, Dec 2025) • Sadruddin = Mewatis, Bisarat Ali = Kharkhoda, Hukum Chand = Hansi, Nasibpur = Narnaul • Panipat = Panprastha, Sugh = Srughna, Pehowa = Prithudak • Rakhigarhi = Hisar, Banawali = Fatehabad • Harsha = Thanesar • Panipat 1526/1556/1761 (BAA) • Tarain 1191/1192 • Karnal 1739 • Rao Tula Ram (Rewari), Nahar Singh (Ballabhgarh) • Chhotu Ram = Deenbandhu.</p></div>
`,
      questions: [
        { q: "Haryana came into existence as a separate state on:", qh: "हरियाणा एक अलग राज्य के रूप में कब अस्तित्व में आया?", o: ["1 November 1956","26 January 1950","1 November 1966","15 August 1966"], oh: ["1 नवंबर 1956","26 जनवरी 1950","1 नवंबर 1966","15 अगस्त 1966"], a: 2, e: "Haryana was carved out of Punjab on 1 November 1966 under the Punjab Reorganisation Act, 1966.", eh: "पंजाब पुनर्गठन अधिनियम, 1966 के तहत 1 नवंबर 1966 को हरियाणा बना।" },
        { q: "At the time of its formation, Haryana became which state of the Indian Union?", qh: "गठन के समय हरियाणा भारतीय संघ का कौन-सा राज्य बना?", o: ["17th","16th","15th","18th"], oh: ["17वाँ","16वाँ","15वाँ","18वाँ"], a: 0, e: "Haryana became the 17th state of India in 1966.", eh: "1966 में हरियाणा भारत का 17वाँ राज्य बना।" },
        { q: "Which commission recommended the boundaries of Haryana in 1966?", qh: "1966 में हरियाणा की सीमाओं की सिफारिश किस आयोग ने की?", o: ["Sarkaria Commission","Shah Commission","Fazl Ali Commission","Dhar Commission"], oh: ["सरकारिया आयोग","शाह आयोग","फज़ल अली आयोग","धर आयोग"], a: 1, e: "The Shah Commission headed by Justice J. C. Shah (1966) recommended the boundaries.", eh: "न्यायमूर्ति जे.सी. शाह की अध्यक्षता वाले शाह आयोग (1966) ने सीमाओं की सिफारिश की।" },
        { q: "The Harappan site Rakhigarhi is located in which district of Haryana?", qh: "हड़प्पा स्थल राखीगढ़ी हरियाणा के किस ज़िले में स्थित है?", o: ["Fatehabad","Jind","Hisar","Sirsa"], oh: ["फतेहाबाद","जींद","हिसार","सिरसा"], a: 2, e: "Rakhigarhi is in Hisar district and is among the largest Harappan sites.", eh: "राखीगढ़ी हिसार ज़िले में है और सबसे बड़े हड़प्पा स्थलों में से एक है।" },
        { q: "The Harappan site Banawali is in which district?", qh: "हड़प्पा स्थल बनावली किस ज़िले में है?", o: ["Fatehabad","Hisar","Rohtak","Kurukshetra"], oh: ["फतेहाबाद","हिसार","रोहतक","कुरुक्षेत्र"], a: 0, e: "Banawali (and Kunal, Bhirrana) are in Fatehabad district.", eh: "बनावली (और कुणाल, भिरड़ाना) फतेहाबाद ज़िले में हैं।" },
        { q: "The First Battle of Panipat (1526) was fought between:", qh: "पानीपत का प्रथम युद्ध (1526) किनके बीच लड़ा गया?", o: ["Akbar and Hemu","Ahmad Shah Abdali and the Marathas","Prithviraj Chauhan and Muhammad Ghori","Babur and Ibrahim Lodi"], oh: ["अकबर और हेमू","अहमद शाह अब्दाली और मराठा","पृथ्वीराज चौहान और मुहम्मद गौरी","बाबर और इब्राहिम लोदी"], a: 3, e: "Babur defeated Ibrahim Lodi in 1526 and founded the Mughal Empire.", eh: "1526 में बाबर ने इब्राहिम लोदी को हराकर मुग़ल साम्राज्य की नींव रखी।" },
        { q: "Hemu (Hemchandra Vikramaditya), defeated in the Second Battle of Panipat, belonged to:", qh: "पानीपत के दूसरे युद्ध में पराजित हेमू (हेमचंद्र विक्रमादित्य) कहाँ के थे?", o: ["Rohtak","Rewari","Jind","Ambala"], oh: ["रोहतक","रेवाड़ी","जींद","अंबाला"], a: 1, e: "Hemu is associated with Rewari. He was defeated by Akbar's forces under Bairam Khan in 1556.", eh: "हेमू रेवाड़ी से संबंधित थे। 1556 में बैरम खाँ के नेतृत्व में अकबर की सेना ने उन्हें हराया।" },
        { q: "Harshavardhana's dynasty initially ruled from which capital in present-day Haryana?", qh: "हर्षवर्धन के वंश की प्रारंभिक राजधानी वर्तमान हरियाणा में कहाँ थी?", o: ["Kannauj","Pataliputra","Thanesar","Ujjain"], oh: ["कन्नौज","पाटलिपुत्र","थानेसर","उज्जैन"], a: 2, e: "Thanesar (Sthanvishvara) in Kurukshetra district; Harsha later moved his capital to Kannauj.", eh: "थानेसर (स्थाण्वीश्वर), कुरुक्षेत्र ज़िला; बाद में हर्ष ने राजधानी कन्नौज स्थानांतरित की।" },
        { q: "The battles of Tarain (1191 and 1192) were fought near Taraori in which present district?", qh: "तराइन के युद्ध (1191 और 1192) वर्तमान किस ज़िले के तरावड़ी के निकट लड़े गए?", o: ["Karnal","Panipat","Kurukshetra","Kaithal"], oh: ["करनाल","पानीपत","कुरुक्षेत्र","कैथल"], a: 0, e: "Tarain = Taraori, Karnal district (Prithviraj Chauhan vs Muhammad Ghori).", eh: "तराइन = तरावड़ी, करनाल ज़िला (पृथ्वीराज चौहान बनाम मुहम्मद गौरी)।" },
        { q: "Rao Tula Ram, a hero of the 1857 revolt, was associated with:", qh: "1857 के विद्रोह के नायक राव तुलाराम किससे संबंधित थे?", o: ["Hansi","Ballabhgarh","Jhajjar","Rewari"], oh: ["हांसी","बल्लभगढ़","झज्जर","रेवाड़ी"], a: 3, e: "Rao Tula Ram of Rewari led the revolt in south Haryana and fought at Nasibpur near Narnaul.", eh: "रेवाड़ी के राव तुलाराम ने दक्षिण हरियाणा में विद्रोह का नेतृत्व किया और नारनौल के पास नसीबपुर में लड़े।" },
        { q: "Raja Nahar Singh, who was hanged for his role in the 1857 revolt, was the ruler of:", qh: "1857 के विद्रोह में भूमिका के लिए फाँसी पाने वाले राजा नाहर सिंह कहाँ के शासक थे?", o: ["Rewari","Ballabhgarh","Jhajjar","Hisar"], oh: ["रेवाड़ी","बल्लभगढ़","झज्जर","हिसार"], a: 1, e: "Raja Nahar Singh was the ruler of Ballabhgarh (now in Faridabad district).", eh: "राजा नाहर सिंह बल्लभगढ़ (अब फरीदाबाद ज़िला) के शासक थे।" },
        { q: "Sir Chhotu Ram, the peasant leader born in Garhi Sampla (Rohtak), is popularly known as:", qh: "गढ़ी सांपला (रोहतक) में जन्मे किसान नेता सर छोटूराम को किस नाम से जाना जाता है?", o: ["Deenbandhu","Haryana Kesari","Sher-e-Punjab","Lokmanya"], oh: ["दीनबंधु","हरियाणा केसरी","शेर-ए-पंजाब","लोकमान्य"], a: 0, e: "Chhotu Ram is called 'Deenbandhu' (friend of the poor). 'Haryana Kesari' refers to Pt. Neki Ram Sharma.", eh: "छोटूराम को 'दीनबंधु' कहा जाता है। 'हरियाणा केसरी' पं. नेकीराम शर्मा को कहा जाता है।" },
        { q: "Who was the first Chief Minister of Haryana?", qh: "हरियाणा के प्रथम मुख्यमंत्री कौन थे?", o: ["Rao Birender Singh","Bansi Lal","Devi Lal","Pt. Bhagwat Dayal Sharma"], oh: ["राव बीरेंद्र सिंह","बंसीलाल","देवीलाल","पं. भगवत दयाल शर्मा"], a: 3, e: "Pt. Bhagwat Dayal Sharma became the first CM on 1 November 1966.", eh: "पं. भगवत दयाल शर्मा 1 नवंबर 1966 को प्रथम मुख्यमंत्री बने।" },
        { q: "In 1739, Nadir Shah defeated the Mughal emperor Muhammad Shah in the battle of:", qh: "1739 में नादिर शाह ने मुग़ल बादशाह मुहम्मद शाह को किस युद्ध में हराया?", o: ["Panipat","Karnal","Tarain","Thanesar"], oh: ["पानीपत","करनाल","तराइन","थानेसर"], a: 1, e: "The Battle of Karnal (1739); Nadir Shah then sacked Delhi.", eh: "करनाल का युद्ध (1739); इसके बाद नादिर शाह ने दिल्ली लूटी।" },
        { q: "During the revolt of 1857, the rebellious Meos (Mewatis) of the Mewat region were led by:", qh: "1857 के विद्रोह के दौरान मेवात क्षेत्र के विद्रोही मेवों (मेवातियों) का नेतृत्व किसने किया?", o: ["Rao Tula Ram","Sadruddin","Raja Nahar Singh","Gopal Dev"], oh: ["राव तुलाराम","सदरुद्दीन","राजा नाहर सिंह","गोपाल देव"], a: 1, e: "Sadruddin, a Meo peasant of Pinangwan, led the Mewatis; they rose at places such as Sohna, Tauru, Nuh and Punhana. Rao Tula Ram and his cousin Gopal Dev led the Rewari rebels.", eh: "पिनगवाँ के मेव किसान सदरुद्दीन ने मेवातियों का नेतृत्व किया। राव तुलाराम और उनके चचेरे भाई गोपाल देव ने रेवाड़ी में नेतृत्व किया।" },
        { q: "Risaldar Bisarat Ali, who led the 1857 rebels and died fighting the British, belonged to:", qh: "1857 में विद्रोहियों का नेतृत्व करने वाले और अंग्रेज़ों से लड़ते हुए शहीद हुए रिसालदार बिसारत अली कहाँ के थे?", o: ["Hansi (Hisar)","Ballabhgarh (Faridabad)","Kharkhoda (Rohtak region)","Narnaul (Mahendragarh)"], oh: ["हांसी (हिसार)","बल्लभगढ़ (फरीदाबाद)","खरखौदा (रोहतक क्षेत्र)","नारनौल (महेंद्रगढ़)"], a: 2, e: "Bisarat Ali of Kharkhoda led the rebels of the Rohtak area in 1857 and was killed in the fighting.", eh: "खरखौदा के बिसारत अली ने 1857 में रोहतक क्षेत्र के विद्रोहियों का नेतृत्व किया और लड़ाई में शहीद हुए।" },
        { q: "Lala Hukum Chand Jain, who was hanged by the British for his role in the 1857 revolt, belonged to:", qh: "1857 के विद्रोह में भूमिका के लिए अंग्रेज़ों द्वारा फाँसी दिए गए लाला हुकुमचंद जैन कहाँ के थे?", o: ["Jhajjar","Rewari","Ballabhgarh","Hansi"], oh: ["झज्जर","रेवाड़ी","बल्लभगढ़","हांसी"], a: 3, e: "Lala Hukum Chand Jain of Hansi was hanged for supporting the rebels.", eh: "हांसी के लाला हुकुमचंद जैन को विद्रोहियों का साथ देने पर फाँसी दी गई।" },
        { q: "The Battle of Nasibpur (November 1857), in which Rao Tula Ram's forces fought the British, took place near:", qh: "नसीबपुर का युद्ध (नवंबर 1857), जिसमें राव तुलाराम की सेना अंग्रेज़ों से लड़ी, किसके निकट हुआ?", o: ["Narnaul","Rohtak","Panipat","Ambala"], oh: ["नारनौल","रोहतक","पानीपत","अंबाला"], a: 0, e: "Nasibpur is near Narnaul (Mahendragarh district).", eh: "नसीबपुर नारनौल (महेंद्रगढ़ ज़िला) के निकट है।" },
        { q: "The ancient town of Srughna, described by the Chinese pilgrim Hiuen Tsang, is identified with which present-day site near Jagadhri (Yamunanagar)?", qh: "चीनी यात्री ह्वेनसांग द्वारा वर्णित प्राचीन नगर स्रुघ्न की पहचान जगाधरी (यमुनानगर) के पास किस वर्तमान स्थल से की जाती है?", o: ["Sugh","Agroha","Banawali","Pehowa"], oh: ["सुघ","अग्रोहा","बनावली","पिहोवा"], a: 0, e: "Sugh (ancient Srughna) near Jagadhri in Yamunanagar district.", eh: "सुघ (प्राचीन स्रुघ्न) यमुनानगर ज़िले में जगाधरी के निकट है।" },
        { q: "Which town of Haryana is traditionally identified with 'Panprastha', one of the five villages the Pandavas asked from Duryodhana in the Mahabharata?", qh: "महाभारत में पांडवों द्वारा दुर्योधन से माँगे गए पाँच गाँवों में से एक 'पानप्रस्थ' की पहचान परंपरागत रूप से हरियाणा के किस नगर से की जाती है?", o: ["Hisar","Fatehabad","Panipat","Ballabhgarh"], oh: ["हिसार","फतेहाबाद","पानीपत","बल्लभगढ़"], a: 2, e: "Panipat = Panprastha (Sonipat = Sonprastha). Hisar and Fatehabad were founded by Firoz Shah Tughlaq in the 14th century; Ballabhgarh in the 18th century.", eh: "पानीपत = पानप्रस्थ (सोनीपत = सोनप्रस्थ)। हिसार व फतेहाबाद 14वीं सदी में फ़िरोज़ शाह तुगलक ने बसाए; बल्लभगढ़ 18वीं सदी में।" },
        { q: "The city of Hisar (Hisar-e-Firoza) was founded in 1354 by:", qh: "हिसार नगर (हिसार-ए-फ़िरोज़ा) की स्थापना 1354 में किसने की?", o: ["Alauddin Khalji","Sher Shah Suri","Akbar","Firoz Shah Tughlaq"], oh: ["अलाउद्दीन खिलजी","शेरशाह सूरी","अकबर","फ़िरोज़ शाह तुगलक"], a: 3, e: "Firoz Shah Tughlaq founded Hisar-e-Firoza in 1354.", eh: "फ़िरोज़ शाह तुगलक ने 1354 में हिसार-ए-फ़िरोज़ा की स्थापना की।" },
        { q: "As a punishment for its role in the 1857 revolt, the Haryana region was transferred in 1858 to:", qh: "1857 के विद्रोह में भूमिका के दंडस्वरूप 1858 में हरियाणा क्षेत्र को किसमें मिला दिया गया?", o: ["Punjab province","North-Western Provinces","Rajputana Agency","Bengal Presidency"], oh: ["पंजाब प्रांत","उत्तर-पश्चिमी प्रांत","राजपूताना एजेंसी","बंगाल प्रेसीडेंसी"], a: 0, e: "In 1858 the region was taken from the North-Western Provinces and merged with Punjab.", eh: "1858 में यह क्षेत्र उत्तर-पश्चिमी प्रांत से अलग कर पंजाब में मिला दिया गया।" },
        { q: "Pehowa (Kurukshetra district), famous for rites performed for ancestors, is known in ancient texts as:", qh: "पूर्वजों के श्राद्ध-कर्म के लिए प्रसिद्ध पिहोवा (कुरुक्षेत्र ज़िला) प्राचीन ग्रंथों में किस नाम से जाना जाता है?", o: ["Sthanvishvara","Prithudak","Kapisthal","Srughna"], oh: ["स्थाण्वीश्वर","पृथूदक","कपिस्थल","स्रुघ्न"], a: 1, e: "Pehowa = Prithudak. Sthanvishvara = Thanesar; Srughna = Sugh.", eh: "पिहोवा = पृथूदक। स्थाण्वीश्वर = थानेसर; स्रुघ्न = सुघ।" }
      ]
    },
    {
      id: "gs-haryana-geography", group: "hgk",
      en: "Haryana: Geography, Rivers, Wildlife, Agriculture",
      hi: "हरियाणा: भूगोल, नदियाँ, वन्यजीव, कृषि",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> District facts, rivers, hills, lakes, national parks and state symbols are asked almost every year. Learn them as "place → district" pairs.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> ज़िले, नदियाँ, पहाड़ियाँ, झीलें, राष्ट्रीय उद्यान और राजकीय प्रतीक लगभग हर वर्ष पूछे जाते हैं। इन्हें "स्थान → ज़िला" जोड़ियों में याद करें।</p></div>

<h3><span class="en">Basic facts</span><span class="hi">मूल तथ्य</span></h3>
<table>
<tr><th>Item / विषय</th><th>Fact / तथ्य</th></tr>
<tr><td>Area / क्षेत्रफल</td><td>about 44,212 sq km (≈ 1.34% of India) — a small, landlocked state</td></tr>
<tr><td>Population (Census 2011)</td><td>about 2.54 crore; sex ratio 879 (among the lowest in India)</td></tr>
<tr><td>Districts / ज़िले</td><td><b>22</b> till 2025 — 22nd: <b>Charkhi Dadri</b> (2016, from Bhiwani). <b>Hansi</b> (from Hisar) approved by the Cabinet on 17 Dec 2025 and notified as the <b>23rd</b> district (as of 2025; verify latest)</td></tr>
<tr><td>Divisions / मंडल</td><td>6 — Ambala, Rohtak, Gurugram, Hisar, Karnal, Faridabad (Karnal &amp; Faridabad added in 2017)</td></tr>
<tr><td>Neighbours / पड़ोसी</td><td>Punjab, Himachal Pradesh (N), Uttarakhand &amp; Uttar Pradesh (E, across the Yamuna), Rajasthan (S–W); surrounds Delhi on three sides; Chandigarh UT</td></tr>
<tr><td>Highest point / सर्वोच्च शिखर</td><td><b>Karoh peak</b>, Morni Hills (Panchkula) — about 1,467 m</td></tr>
<tr><td>Renamed (2016)</td><td>Gurgaon → <b>Gurugram</b>; Mewat → <b>Nuh</b></td></tr>
</table>
<p><b>22 districts (A–Z, before Hansi):</b> Ambala, Bhiwani, Charkhi Dadri, Faridabad, Fatehabad, Gurugram, Hisar, Jhajjar, Jind, Kaithal, Karnal, Kurukshetra, Mahendragarh, Nuh, Palwal, Panchkula, Panipat, Rewari, Rohtak, Sirsa, Sonipat, Yamunanagar.</p>
<div class="box tip"><p><b>Order of new districts:</b> Nuh/Mewat (2005, 20th) → Palwal (2008, 21st) → Charkhi Dadri (2016, 22nd) → Hansi (Dec 2025, 23rd). Mnemonic "<b>N-P-C-H</b>".</p></div>

<h3><span class="en">Physical divisions</span><span class="hi">भौतिक विभाग</span></h3>
<table>
<tr><th>Region</th><th>Where</th></tr>
<tr><td><b>Shivalik hills</b> (शिवालिक)</td><td>North-east — Panchkula, Yamunanagar (Morni hills, Kalesar)</td></tr>
<tr><td>Ghaggar–Yamuna plain (मैदान)</td><td>Largest part; fertile alluvial soil (Khadar = new alluvium near rivers, Bangar = older alluvium)</td></tr>
<tr><td>Semi-desert sandy plain</td><td>South-west — Sirsa, Hisar, Bhiwani, Charkhi Dadri (sand dunes)</td></tr>
<tr><td><b>Aravalli hills</b> (अरावली)</td><td>South — Gurugram, Faridabad, Nuh, Rewari, Mahendragarh (Dhosi hill), Bhiwani (Tosham hills)</td></tr>
</table>

<h3><span class="en">Rivers</span><span class="hi">नदियाँ</span></h3>
<table>
<tr><th>River</th><th>Key facts</th></tr>
<tr><td><b>Yamuna</b></td><td>Only perennial river; forms eastern boundary with UP; enters at Hathnikund/Tajewala (Yamunanagar); Western Yamuna Canal starts here</td></tr>
<tr><td><b>Ghaggar</b></td><td>Seasonal; rises in the Shivaliks of Himachal Pradesh; flows via Panchkula, Ambala, Kaithal, Fatehabad, Sirsa into Rajasthan; Ottu barrage (Sirsa)</td></tr>
<tr><td>Markanda</td><td>Rises in the Shivaliks; tributary of the Ghaggar; flows through Ambala–Kurukshetra</td></tr>
<tr><td>Saraswati</td><td>Sacred; associated with Adi Badri (Yamunanagar)</td></tr>
<tr><td>Tangri</td><td>Seasonal stream of Ambala area, joins the Ghaggar system</td></tr>
<tr><td><b>Sahibi</b></td><td>Rises in the Aravallis of Rajasthan; flows through Rewari–Jhajjar into Delhi (Najafgarh drain)</td></tr>
<tr><td>Krishnavati, Dohan</td><td>Small seasonal streams of Mahendragarh area (from Rajasthan)</td></tr>
</table>

<h3><span class="en">Lakes, wetlands, parks &amp; sanctuaries</span><span class="hi">झीलें, उद्यान और अभयारण्य</span></h3>
<table>
<tr><th>Place</th><th>District</th></tr>
<tr><td><b>Sultanpur National Park</b> (birds; Ramsar site 2021)</td><td>Gurugram</td></tr>
<tr><td><b>Kalesar National Park</b> (Shivalik sal forest)</td><td>Yamunanagar</td></tr>
<tr><td><b>Bhindawas Wildlife Sanctuary</b> (Ramsar site 2021), Khaparwas WLS</td><td>Jhajjar</td></tr>
<tr><td>Abubshahar WLS</td><td>Sirsa</td></tr>
<tr><td>Chhilchhila WLS</td><td>Kurukshetra</td></tr>
<tr><td>Nahar WLS</td><td>Rewari</td></tr>
<tr><td>Bir Bara Ban WLS</td><td>Jind</td></tr>
<tr><td>Khol Hi-Raitan WLS; Jatayu Conservation Breeding Centre (vultures), Pinjore</td><td>Panchkula</td></tr>
<tr><td>Kalesar WLS (besides Kalesar National Park); Hathnikund barrage on the Yamuna</td><td>Yamunanagar</td></tr>
<tr><td>Dhosi hill (Chyavan Rishi)</td><td>Mahendragarh</td></tr>
<tr><td>Bir Shikargah WLS, Morni Hills, Pinjore (Yadavindra) Gardens</td><td>Panchkula</td></tr>
<tr><td>Badkhal Lake, Surajkund</td><td>Faridabad</td></tr>
<tr><td>Damdama Lake</td><td>Gurugram</td></tr>
<tr><td>Tilyar Lake</td><td>Rohtak</td></tr>
<tr><td>Blue Bird Lake</td><td>Hisar</td></tr>
<tr><td>Karna Lake</td><td>Karnal</td></tr>
<tr><td>Brahma Sarovar, Sannihit Sarovar</td><td>Kurukshetra</td></tr>
</table>
<div class="box key"><p><b>Haryana has only 2 national parks:</b> Sultanpur and Kalesar. <b>State symbols:</b> Animal — <b>Blackbuck</b> (काला हिरण); Bird — <b>Black francolin</b> (काला तीतर); Tree — <b>Peepal</b>; Flower — <b>Lotus</b>.</p></div>

<h3><span class="en">Climate &amp; agriculture</span><span class="hi">जलवायु और कृषि</span></h3>
<div class="en"><p>Continental climate — very hot summers (hot "loo" winds), cold winters. Most rain comes from the south-west monsoon (July–September); western disturbances bring some winter rain. Rainfall decreases from the Shivalik north-east (highest) to the sandy south-west around Sirsa (lowest).</p>
<p>Agriculture: Rabi — wheat, mustard, gram, barley; Kharif — rice (Basmati in the Karnal–Kurukshetra–Kaithal belt), bajra (south), cotton (Sirsa–Hisar–Fatehabad), sugarcane. Haryana was a leading state of the Green Revolution and contributes heavily to the central food-grain pool. Famous livestock: <b>Murrah buffalo</b> and <b>Hariana</b> cattle.</p></div>
<div class="hi"><p>महाद्वीपीय जलवायु — बहुत गर्म ग्रीष्म (लू), ठंडी सर्दी। अधिकांश वर्षा दक्षिण-पश्चिम मानसून (जुलाई–सितंबर) से; पश्चिमी विक्षोभ से कुछ शीतकालीन वर्षा। वर्षा उत्तर-पूर्व (शिवालिक, सर्वाधिक) से दक्षिण-पश्चिम (सिरसा, न्यूनतम) की ओर घटती है।</p>
<p>कृषि: रबी — गेहूँ, सरसों, चना, जौ; खरीफ — धान (करनाल–कुरुक्षेत्र–कैथल में बासमती), बाजरा (दक्षिण), कपास (सिरसा–हिसार–फतेहाबाद), गन्ना। हरित क्रांति में अग्रणी राज्य। प्रसिद्ध पशु: <b>मुर्रा भैंस</b> और <b>हरियाणा नस्ल</b> की गाय।</p></div>
<div class="box trap"><p><b>Traps:</b> Haryana had 22 districts till 2025; Hansi is the 23rd (Dec 2025) — read the year in the question. Yamuna is the only perennial river — Ghaggar is seasonal. Shivalik = north-east; Aravalli = south. Bhindawas is in Jhajjar (not Bhiwani). Haryana does not touch any international border.</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> 22 → 23 districts (Hansi, Dec 2025), 6 divisions • Sanctuaries: Nahar (Rewari), Bir Bara Ban (Jind), Khol Hi-Raitan &amp; Bir Shikargah (Panchkula), Abubshahar (Sirsa), Chhilchhila (Kurukshetra), Kalesar (Yamunanagar) • Karoh peak (Panchkula) • Yamuna perennial, Ghaggar from HP Shivaliks, Sahibi from Rajasthan • Sultanpur (Gurugram) &amp; Kalesar (Yamunanagar) NPs • Bhindawas (Jhajjar) • Blackbuck–Black francolin–Peepal–Lotus • Murrah buffalo.</p></div>
`,
      questions: [
        { q: "Which is the only perennial river of Haryana?", qh: "हरियाणा की एकमात्र बारहमासी नदी कौन-सी है?", o: ["Yamuna","Ghaggar","Markanda","Sahibi"], oh: ["यमुना","घग्गर","मारकंडा","साहिबी"], a: 0, e: "The Yamuna is perennial; the others are seasonal.", eh: "यमुना बारहमासी है; अन्य मौसमी नदियाँ हैं।" },
        { q: "The highest peak of Haryana, located in the Morni Hills (Panchkula), is:", qh: "मोरनी पहाड़ियों (पंचकूला) में स्थित हरियाणा की सबसे ऊँची चोटी है:", o: ["Dhosi","Tosham","Madhogarh","Karoh"], oh: ["ढोसी","तोशाम","माधोगढ़","करोह"], a: 3, e: "Karoh peak (about 1,467 m) in the Morni Hills is the highest point.", eh: "मोरनी पहाड़ियों में करोह चोटी (लगभग 1,467 मी) सर्वोच्च बिंदु है।" },
        { q: "Sultanpur National Park is located in which district?", qh: "सुल्तानपुर राष्ट्रीय उद्यान किस ज़िले में स्थित है?", o: ["Jhajjar","Gurugram","Faridabad","Rewari"], oh: ["झज्जर","गुरुग्राम","फरीदाबाद","रेवाड़ी"], a: 1, e: "Sultanpur National Park (a bird habitat and Ramsar site) is in Gurugram district.", eh: "सुल्तानपुर राष्ट्रीय उद्यान (पक्षी स्थल, रामसर स्थल) गुरुग्राम ज़िले में है।" },
        { q: "Kalesar National Park is located in which district?", qh: "कलेसर राष्ट्रीय उद्यान किस ज़िले में है?", o: ["Panchkula","Ambala","Yamunanagar","Kurukshetra"], oh: ["पंचकूला","अंबाला","यमुनानगर","कुरुक्षेत्र"], a: 2, e: "Kalesar National Park lies in the Shivalik foothills of Yamunanagar district.", eh: "कलेसर राष्ट्रीय उद्यान यमुनानगर ज़िले की शिवालिक तलहटी में है।" },
        { q: "The Shivalik hills of Haryana are mainly found in which district?", qh: "हरियाणा में शिवालिक पहाड़ियाँ मुख्यतः किस ज़िले में हैं?", o: ["Mahendragarh","Rewari","Sirsa","Panchkula"], oh: ["महेंद्रगढ़","रेवाड़ी","सिरसा","पंचकूला"], a: 3, e: "The Shivaliks lie in north-east Haryana — Panchkula and Yamunanagar.", eh: "शिवालिक उत्तर-पूर्व हरियाणा — पंचकूला और यमुनानगर में हैं।" },
        { q: "The Ghaggar river originates in:", qh: "घग्गर नदी का उद्गम कहाँ से होता है?", o: ["Shivalik hills of Himachal Pradesh","Aravalli hills of Rajasthan","Yamunotri glacier","Morni lake"], oh: ["हिमाचल प्रदेश की शिवालिक पहाड़ियाँ","राजस्थान की अरावली पहाड़ियाँ","यमुनोत्री हिमनद","मोरनी झील"], a: 0, e: "The Ghaggar rises in the Shivaliks of Himachal Pradesh and flows through Haryana into Rajasthan.", eh: "घग्गर हिमाचल प्रदेश की शिवालिक पहाड़ियों से निकलकर हरियाणा होते हुए राजस्थान जाती है।" },
        { q: "Bhindawas Wildlife Sanctuary, a Ramsar site, is in which district?", qh: "रामसर स्थल भिंडावास वन्यजीव अभयारण्य किस ज़िले में है?", o: ["Rohtak","Sonipat","Jhajjar","Bhiwani"], oh: ["रोहतक","सोनीपत","झज्जर","भिवानी"], a: 2, e: "Bhindawas is in Jhajjar district (declared a Ramsar site in 2021).", eh: "भिंडावास झज्जर ज़िले में है (2021 में रामसर स्थल घोषित)।" },
        { q: "Badkhal Lake and Surajkund are located in:", qh: "बड़खल झील और सूरजकुंड कहाँ स्थित हैं?", o: ["Gurugram","Faridabad","Palwal","Nuh"], oh: ["गुरुग्राम","फरीदाबाद","पलवल","नूंह"], a: 1, e: "Both are in Faridabad district.", eh: "दोनों फरीदाबाद ज़िले में हैं।" },
        { q: "What is the state animal of Haryana?", qh: "हरियाणा का राजकीय पशु क्या है?", o: ["Blackbuck","Nilgai","Leopard","Sambar"], oh: ["काला हिरण","नीलगाय","तेंदुआ","सांभर"], a: 0, e: "The Blackbuck (Krishna mrig) is the state animal.", eh: "काला हिरण (कृष्ण मृग) राजकीय पशु है।" },
        { q: "The famous 'Murrah' breed of Haryana is a breed of:", qh: "हरियाणा की प्रसिद्ध 'मुर्रा' नस्ल किस पशु की है?", o: ["Cow","Goat","Buffalo","Camel"], oh: ["गाय","बकरी","भैंस","ऊँट"], a: 2, e: "Murrah is a high-milk-yield buffalo breed of Haryana.", eh: "मुर्रा अधिक दूध देने वाली भैंस की नस्ल है।" },
        { q: "The Sahibi river enters Haryana from which state?", qh: "साहिबी नदी किस राज्य से हरियाणा में प्रवेश करती है?", o: ["Rajasthan","Himachal Pradesh","Punjab","Uttarakhand"], oh: ["राजस्थान","हिमाचल प्रदेश","पंजाब","उत्तराखंड"], a: 0, e: "The Sahibi rises in the Aravallis of Rajasthan, flows through Rewari and Jhajjar, and enters Delhi.", eh: "साहिबी राजस्थान की अरावली से निकलकर रेवाड़ी-झज्जर होते हुए दिल्ली जाती है।" },
        { q: "Which district was carved out of Bhiwani in 2016 to become Haryana's 22nd district?", qh: "2016 में भिवानी से अलग करके कौन-सा ज़िला हरियाणा का 22वाँ ज़िला बना?", o: ["Palwal","Charkhi Dadri","Nuh","Panchkula"], oh: ["पलवल","चरखी दादरी","नूंह","पंचकूला"], a: 1, e: "Charkhi Dadri (2016). Earlier: Nuh/Mewat 2005, Palwal 2008. Hansi was approved as the 23rd in December 2025.", eh: "चरखी दादरी (2016)। पहले: नूंह/मेवात 2005, पलवल 2008। दिसंबर 2025 में हांसी 23वें ज़िले के रूप में स्वीकृत।" },
        { q: "Hansi, approved by the Haryana Cabinet in December 2025 as the state's 23rd district, has been carved out of which district? (as of 2025; verify latest)", qh: "दिसंबर 2025 में हरियाणा मंत्रिमंडल द्वारा राज्य के 23वें ज़िले के रूप में स्वीकृत हांसी किस ज़िले से अलग करके बनाया गया है? (2025 तक; नवीनतम जाँचें)", o: ["Bhiwani","Jind","Hisar","Fatehabad"], oh: ["भिवानी","जींद","हिसार","फतेहाबाद"], a: 2, e: "Hansi district was carved out of Hisar (sub-divisions Hansi and Narnaund; tehsils Hansi, Narnaund, Bass).", eh: "हांसी ज़िला हिसार से बना (उपमंडल हांसी और नारनौंद; तहसीलें हांसी, नारनौंद, बास)।" },
        { q: "Which wildlife sanctuary is located in Rewari district?", qh: "रेवाड़ी ज़िले में कौन-सा वन्यजीव अभयारण्य स्थित है?", o: ["Abubshahar","Chhilchhila","Khaparwas","Nahar"], oh: ["अबूबशहर","छिलछिला","खापरवास","नाहड़"], a: 3, e: "Nahar WLS is in Rewari. Abubshahar — Sirsa; Chhilchhila — Kurukshetra; Khaparwas — Jhajjar.", eh: "नाहड़ अभयारण्य रेवाड़ी में। अबूबशहर — सिरसा; छिलछिला — कुरुक्षेत्र; खापरवास — झज्जर।" },
        { q: "Khol Hi-Raitan Wildlife Sanctuary is located in which district?", qh: "खोल ही-रैतान वन्यजीव अभयारण्य किस ज़िले में है?", o: ["Panchkula","Yamunanagar","Mahendragarh","Gurugram"], oh: ["पंचकूला","यमुनानगर","महेंद्रगढ़","गुरुग्राम"], a: 0, e: "Khol Hi-Raitan (like Bir Shikargah) is in Panchkula district.", eh: "खोल ही-रैतान (बीर शिकारगाह की तरह) पंचकूला ज़िले में है।" },
        { q: "Bir Bara Ban Wildlife Sanctuary is located in:", qh: "बीर बड़ा बन वन्यजीव अभयारण्य कहाँ स्थित है?", o: ["Kaithal","Jind","Sonipat","Hisar"], oh: ["कैथल","जींद","सोनीपत","हिसार"], a: 1, e: "Bir Bara Ban WLS is in Jind district.", eh: "बीर बड़ा बन अभयारण्य जींद ज़िले में है।" },
        { q: "The Jatayu Conservation Breeding Centre for vultures in Haryana is located at:", qh: "हरियाणा में गिद्धों के लिए जटायु संरक्षण प्रजनन केंद्र कहाँ स्थित है?", o: ["Sultanpur (Gurugram)","Bhindawas (Jhajjar)","Pinjore (Panchkula)","Kalesar (Yamunanagar)"], oh: ["सुल्तानपुर (गुरुग्राम)","भिंडावास (झज्जर)","पिंजौर (पंचकूला)","कलेसर (यमुनानगर)"], a: 2, e: "The Jatayu Conservation Breeding Centre is at Pinjore, Panchkula.", eh: "जटायु संरक्षण प्रजनन केंद्र पिंजौर, पंचकूला में है।" },
        { q: "Dhosi hill, associated with Chyavan Rishi, is located in which district?", qh: "च्यवन ऋषि से संबंधित ढोसी पहाड़ी किस ज़िले में है?", o: ["Bhiwani","Rewari","Nuh","Mahendragarh"], oh: ["भिवानी","रेवाड़ी","नूंह","महेंद्रगढ़"], a: 3, e: "Dhosi hill (in the Aravallis) is in Mahendragarh district, near Narnaul.", eh: "ढोसी पहाड़ी (अरावली) महेंद्रगढ़ ज़िले में नारनौल के पास है।" },
        { q: "The Hathnikund barrage on the Yamuna, from where the Western Yamuna Canal takes off, is in which district?", qh: "यमुना पर हथनीकुंड बैराज, जहाँ से पश्चिमी यमुना नहर निकलती है, किस ज़िले में है?", o: ["Yamunanagar","Karnal","Panipat","Sonipat"], oh: ["यमुनानगर","करनाल","पानीपत","सोनीपत"], a: 0, e: "Hathnikund (replacing the old Tajewala headworks) is in Yamunanagar district.", eh: "हथनीकुंड (पुराने ताजेवाला हेडवर्क्स के स्थान पर) यमुनानगर ज़िले में है।" }
      ]
    },
    {
      id: "gs-haryana-polity-economy", group: "hgk",
      en: "Haryana: Polity, Administration, Schemes, Economy & Institutions",
      hi: "हरियाणा: राजव्यवस्था, प्रशासन, योजनाएँ, अर्थव्यवस्था और संस्थान",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Questions on seats in the legislature, the High Court, industrial towns and famous institutions are frequent and stable. Avoid memorising "current office-holders" — they change; learn the permanent structure and "firsts".</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> विधानसभा सीटें, उच्च न्यायालय, औद्योगिक नगर और प्रसिद्ध संस्थानों पर प्रश्न बार-बार आते हैं। "वर्तमान पदधारी" बदलते रहते हैं — स्थायी संरचना और "प्रथम" याद करें।</p></div>

<h3><span class="en">Polity at a glance</span><span class="hi">राजव्यवस्था एक दृष्टि में</span></h3>
<table>
<tr><th>Item / विषय</th><th>Fact / तथ्य</th></tr>
<tr><td>Legislature / विधानमंडल</td><td><b>Unicameral</b> (only Vidhan Sabha) — <b>90</b> seats</td></tr>
<tr><td>Reserved seats</td><td>Vidhan Sabha: <b>17</b> of 90 for SCs (none for STs); Lok Sabha: <b>Ambala and Sirsa</b> (SC)</td></tr>
<tr><td>Lok Sabha seats</td><td><b>10</b></td></tr>
<tr><td>Rajya Sabha seats</td><td><b>5</b></td></tr>
<tr><td>High Court</td><td><b>Punjab and Haryana High Court</b>, Chandigarh (common for Punjab, Haryana &amp; Chandigarh UT)</td></tr>
<tr><td>Capital</td><td>Chandigarh (shared)</td></tr>
<tr><td>First Governor / CM</td><td>Dharma Vira / Pt. Bhagwat Dayal Sharma</td></tr>
<tr><td>First Speaker</td><td>Shanno Devi (also the first woman Speaker of the House)</td></tr>
<tr><td>Official language</td><td>Hindi; <b>Punjabi</b> given second-language status (2010)</td></tr>
<tr><td>Panchayati Raj</td><td>Three tiers — Gram Panchayat, Panchayat Samiti (block), Zila Parishad (district); Haryana Panchayati Raj Act, 1994</td></tr>
<tr><td>Administration</td><td>6 divisions (Commissioner) → 22 districts, 23 with Hansi from Dec 2025 (Deputy Commissioner) → sub-divisions (SDM) → tehsils / sub-tehsils → blocks. Counts of sub-divisions, tehsils and blocks change often — check the latest official figure before the exam.</td></tr>
<tr><td>Cooperative credit</td><td>Haryana State Cooperative Agriculture &amp; Rural Development Bank → <b>19</b> District Primary Cooperative Agriculture &amp; Rural Development Banks (as of 2024–25; verify latest)</td></tr>
</table>
<div class="box key">
<p><b>Education bodies (important for HTET aspirants):</b> <b>Board of School Education Haryana (BSEH)</b> — Bhiwani (conducts HTET); <b>SCERT Haryana</b> — Gurugram; DIETs at district level.</p>
</div>

<h3><span class="en">Notable schemes (timeless facts)</span><span class="hi">प्रमुख योजनाएँ (स्थायी तथ्य)</span></h3>
<div class="en"><ul>
<li><b>Beti Bachao Beti Padhao</b> — national scheme launched by the Prime Minister at <b>Panipat</b> on 22 January 2015 (Haryana chosen because of its low child sex ratio).</li>
<li><b>Parivar Pehchan Patra (PPP)</b> — a family ID used to link families to welfare schemes.</li>
<li><b>Mera Pani Meri Virasat</b> — encourages farmers to shift from water-intensive paddy to other crops.</li>
</ul></div>
<div class="hi"><ul>
<li><b>बेटी बचाओ बेटी पढ़ाओ</b> — प्रधानमंत्री द्वारा 22 जनवरी 2015 को <b>पानीपत</b> से शुरू की गई राष्ट्रीय योजना (हरियाणा का बाल लिंगानुपात कम होने के कारण)।</li>
<li><b>परिवार पहचान पत्र (PPP)</b> — परिवारों को कल्याण योजनाओं से जोड़ने वाली पारिवारिक पहचान।</li>
<li><b>मेरा पानी मेरी विरासत</b> — अधिक पानी वाले धान से अन्य फसलों की ओर बदलाव को प्रोत्साहन।</li>
</ul></div>

<h3><span class="en">Economy &amp; industrial towns</span><span class="hi">अर्थव्यवस्था और औद्योगिक नगर</span></h3>
<table>
<tr><th>Town</th><th>Known for / प्रसिद्ध</th></tr>
<tr><td><b>Gurugram</b></td><td>Maruti Udyog car plant (production began 1983), automobiles, IT/BPO hub; Manesar industrial area</td></tr>
<tr><td><b>Faridabad</b></td><td>Largest industrial city — engineering goods, tractors, machinery</td></tr>
<tr><td><b>Panipat</b></td><td>"City of Weavers" — handloom, blankets, carpets, textile recycling; IOCL oil refinery; thermal power station</td></tr>
<tr><td>Yamunanagar</td><td>Plywood industry; Jagadhri — metal (brass/steel) utensils; paper mill</td></tr>
<tr><td>Ambala</td><td>Scientific instruments ("Science city"); Ambala Cantonment</td></tr>
<tr><td>Hisar</td><td>Steel (stainless steel) — "City of Steel"</td></tr>
<tr><td>Bahadurgarh</td><td>Footwear industry</td></tr>
<tr><td>Rewari</td><td>Brass work; Dharuhera industrial area</td></tr>
<tr><td>Fatehabad (Gorakhpur)</td><td>Gorakhpur Haryana Anu Vidyut Pariyojana — nuclear power project</td></tr>
<tr><td>Hisar (Khedar), Yamunanagar</td><td>Thermal power plants (Rajiv Gandhi TPS; Deenbandhu Chhotu Ram TPS)</td></tr>
</table>

<h3><span class="en">Notable institutions</span><span class="hi">प्रमुख संस्थान</span></h3>
<table>
<tr><th>Institution</th><th>Location</th></tr>
<tr><td>National Dairy Research Institute (NDRI)</td><td>Karnal</td></tr>
<tr><td>Indian Institute of Wheat &amp; Barley Research; Central Soil Salinity Research Institute</td><td>Karnal</td></tr>
<tr><td>Chaudhary Charan Singh Haryana Agricultural University (CCS HAU, 1970)</td><td>Hisar</td></tr>
<tr><td>Central Institute for Research on Buffaloes; LUVAS (veterinary university)</td><td>Hisar</td></tr>
<tr><td>Kurukshetra University (1956); NIT Kurukshetra</td><td>Kurukshetra</td></tr>
<tr><td>Maharshi Dayanand University (MDU); PGIMS; IIM Rohtak</td><td>Rohtak</td></tr>
<tr><td>National Brain Research Centre</td><td>Manesar (Gurugram)</td></tr>
<tr><td>NIFTEM (food technology)</td><td>Kundli (Sonipat)</td></tr>
</table>
<div class="box tip"><p><b>Mnemonic — "Karnal Khaata Doodh-Gehun":</b> Karnal = NDRI (doodh/milk) + Wheat (gehun) research. <b>"Hisar = Hal + Bhains + Steel":</b> Agricultural University, Buffalo research, Steel.</p></div>
<div class="box trap"><p><b>Traps:</b> Haryana has NO Legislative Council. The High Court is shared and located in Chandigarh, not in any Haryana city. Panipat refinery belongs to IOCL. NDRI is in Karnal, not Hisar. BSEH is at Bhiwani.</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> 90 / 10 / 5 • unicameral • P&amp;H HC Chandigarh • BSEH Bhiwani, SCERT Gurugram • BBBP Panipat 2015 • Maruti Gurugram • Panipat weavers + IOCL • Yamunanagar plywood • NDRI Karnal • HAU Hisar • Gorakhpur nuclear (Fatehabad) • Punjabi 2nd language.</p></div>
`,
      questions: [
        { q: "How many members are there in the Haryana Vidhan Sabha?", qh: "हरियाणा विधानसभा में कितने सदस्य हैं?", o: ["80","90","117","60"], a: 1, e: "The Haryana Vidhan Sabha has 90 members.", eh: "हरियाणा विधानसभा में 90 सदस्य हैं।" },
        { q: "The High Court for Haryana is located at:", qh: "हरियाणा का उच्च न्यायालय कहाँ स्थित है?", o: ["Chandigarh","Gurugram","Rohtak","Hisar"], oh: ["चंडीगढ़","गुरुग्राम","रोहतक","हिसार"], a: 0, e: "The Punjab and Haryana High Court sits at Chandigarh.", eh: "पंजाब एवं हरियाणा उच्च न्यायालय चंडीगढ़ में है।" },
        { q: "Who was the first Governor of Haryana?", qh: "हरियाणा के प्रथम राज्यपाल कौन थे?", o: ["B. N. Chakravarty","Dharma Vira","Ganpatrao Tapase","Jaisukh Lal Hathi"], oh: ["बी. एन. चक्रवर्ती","धर्मवीर","गणपतराव तपासे","जयसुख लाल हाथी"], a: 1, e: "Dharma Vira was the first Governor of Haryana (1966).", eh: "धर्मवीर हरियाणा के प्रथम राज्यपाल थे (1966)।" },
        { q: "Who was the first Speaker of the Haryana Vidhan Sabha?", qh: "हरियाणा विधानसभा की प्रथम अध्यक्ष (स्पीकर) कौन थीं?", o: ["Shanno Devi","Sushma Swaraj","Chandrawati","Kumari Selja"], oh: ["शन्नो देवी","सुषमा स्वराज","चंद्रावती","कुमारी सैलजा"], a: 0, e: "Shanno Devi was the first Speaker of the Haryana Vidhan Sabha (1966).", eh: "शन्नो देवी हरियाणा विधानसभा की प्रथम अध्यक्ष थीं (1966)।" },
        { q: "Panipat is famous as the 'City of Weavers' for its:", qh: "पानीपत 'बुनकरों का शहर' किसके लिए प्रसिद्ध है?", o: ["Brass utensils","Handloom textiles and blankets","Plywood","Footwear"], oh: ["पीतल के बर्तन","हथकरघा वस्त्र और कंबल","प्लाईवुड","जूते"], a: 1, e: "Panipat is known for handloom products, blankets, carpets and textile recycling.", eh: "पानीपत हथकरघा उत्पादों, कंबलों, कालीनों और वस्त्र पुनर्चक्रण के लिए प्रसिद्ध है।" },
        { q: "Yamunanagar district is especially known for which industry?", qh: "यमुनानगर ज़िला विशेष रूप से किस उद्योग के लिए जाना जाता है?", o: ["Cotton ginning","Footwear","Glass","Plywood"], oh: ["कपास ओटाई","जूते","काँच","प्लाईवुड"], a: 3, e: "Yamunanagar is a major plywood centre; Jagadhri is known for metal utensils.", eh: "यमुनानगर प्लाईवुड का प्रमुख केंद्र है; जगाधरी धातु के बर्तनों के लिए प्रसिद्ध है।" },
        { q: "The National Dairy Research Institute (NDRI) is located at:", qh: "राष्ट्रीय डेयरी अनुसंधान संस्थान (NDRI) कहाँ स्थित है?", o: ["Hisar","Karnal","Rohtak","Kurukshetra"], oh: ["हिसार","करनाल","रोहतक","कुरुक्षेत्र"], a: 1, e: "NDRI is at Karnal.", eh: "NDRI करनाल में है।" },
        { q: "Chaudhary Charan Singh Haryana Agricultural University is located at:", qh: "चौधरी चरण सिंह हरियाणा कृषि विश्वविद्यालय कहाँ स्थित है?", o: ["Hisar","Karnal","Kurukshetra","Rohtak"], oh: ["हिसार","करनाल","कुरुक्षेत्र","रोहतक"], a: 0, e: "CCS HAU is at Hisar (established 1970).", eh: "CCS HAU हिसार में है (स्थापना 1970)।" },
        { q: "The 'Beti Bachao Beti Padhao' scheme was launched in January 2015 at:", qh: "'बेटी बचाओ बेटी पढ़ाओ' योजना जनवरी 2015 में कहाँ से शुरू की गई?", o: ["Rohtak","Karnal","Panipat","Jind"], oh: ["रोहतक","करनाल","पानीपत","जींद"], a: 2, e: "The Prime Minister launched it at Panipat on 22 January 2015.", eh: "प्रधानमंत्री ने 22 जनवरी 2015 को पानीपत से इसे शुरू किया।" },
        { q: "Which language has the status of second language in Haryana?", qh: "हरियाणा में किस भाषा को द्वितीय भाषा का दर्जा प्राप्त है?", o: ["Urdu","Sanskrit","Punjabi","English"], oh: ["उर्दू","संस्कृत","पंजाबी","अंग्रेज़ी"], a: 2, e: "Punjabi was given second-language status in Haryana in 2010; Hindi is the official language.", eh: "2010 में पंजाबी को हरियाणा में द्वितीय भाषा का दर्जा मिला; राजभाषा हिंदी है।" },
        { q: "The Panipat oil refinery is owned by:", qh: "पानीपत तेल शोधनशाला का स्वामित्व किसके पास है?", o: ["BPCL","HPCL","ONGC","Indian Oil Corporation (IOCL)"], oh: ["BPCL","HPCL","ONGC","इंडियन ऑयल कॉर्पोरेशन (IOCL)"], a: 3, e: "The Panipat Refinery is an Indian Oil Corporation refinery.", eh: "पानीपत रिफाइनरी इंडियन ऑयल कॉर्पोरेशन की है।" },
        { q: "The Gorakhpur nuclear power project of Haryana is located in which district?", qh: "हरियाणा की गोरखपुर परमाणु विद्युत परियोजना किस ज़िले में स्थित है?", o: ["Hisar","Sirsa","Jind","Fatehabad"], oh: ["हिसार","सिरसा","जींद","फतेहाबाद"], a: 3, e: "Gorakhpur Haryana Anu Vidyut Pariyojana is in Fatehabad district.", eh: "गोरखपुर हरियाणा अणु विद्युत परियोजना फतेहाबाद ज़िले में है।" },
        { q: "How many seats of the 90-member Haryana Vidhan Sabha are reserved for Scheduled Castes?", qh: "90 सदस्यीय हरियाणा विधानसभा में अनुसूचित जातियों के लिए कितनी सीटें आरक्षित हैं?", o: ["15","19","17","21"], a: 2, e: "17 of the 90 Assembly seats are reserved for SCs. No seat is reserved for STs.", eh: "90 में से 17 सीटें अनुसूचित जातियों के लिए आरक्षित हैं। अनुसूचित जनजाति के लिए कोई सीट नहीं।" },
        { q: "Which two Lok Sabha constituencies of Haryana are reserved for Scheduled Castes?", qh: "हरियाणा की कौन-सी दो लोकसभा सीटें अनुसूचित जातियों के लिए आरक्षित हैं?", o: ["Karnal and Sonipat","Ambala and Sirsa","Hisar and Rohtak","Kurukshetra and Gurugram"], oh: ["करनाल और सोनीपत","अंबाला और सिरसा","हिसार और रोहतक","कुरुक्षेत्र और गुरुग्राम"], a: 1, e: "Of Haryana's 10 Lok Sabha seats, Ambala and Sirsa are reserved for SCs.", eh: "हरियाणा की 10 लोकसभा सीटों में अंबाला और सिरसा अनुसूचित जाति के लिए आरक्षित हैं।" },
        { q: "The Haryana State Cooperative Agriculture and Rural Development Bank gives long-term farm credit through how many District Primary Cooperative Agriculture and Rural Development Banks? (as of 2024–25; verify latest)", qh: "हरियाणा राज्य सहकारी कृषि एवं ग्रामीण विकास बैंक कितने ज़िला प्राथमिक सहकारी कृषि एवं ग्रामीण विकास बैंकों के माध्यम से दीर्घकालिक कृषि ऋण देता है? (2024–25 तक; नवीनतम जाँचें)", o: ["22","12","23","19"], a: 3, e: "HSCARDB works through 19 DPCARDBs (with about 70 branches at tehsil/sub-tehsil level).", eh: "HSCARDB 19 ज़िला प्राथमिक बैंकों (लगभग 70 शाखाएँ) के माध्यम से कार्य करता है।" },
        { q: "The three-tier Panchayati Raj system in Haryana is governed by the Haryana Panchayati Raj Act of:", qh: "हरियाणा में त्रिस्तरीय पंचायती राज व्यवस्था किस वर्ष के हरियाणा पंचायती राज अधिनियम से संचालित है?", o: ["1994","1992","1966","2001"], a: 0, e: "Haryana Panchayati Raj Act, 1994 (after the 73rd Constitutional Amendment of 1992).", eh: "हरियाणा पंचायती राज अधिनियम, 1994 (1992 के 73वें संविधान संशोधन के बाद)।" }
      ]
    },
    {
      id: "gs-haryana-culture", group: "hgk",
      en: "Haryana: Culture, Dances, Fairs, Language, Sports & Pilgrimage",
      hi: "हरियाणा: संस्कृति, लोकनृत्य, मेले, भाषा, खेल और तीर्थ",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Folk dances, fairs, dialects and sports stars are HTET favourites — and as a primary teacher you will use this cultural knowledge in EVS and language classes. Learn each item with its season or region.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> लोकनृत्य, मेले, बोलियाँ और खिलाड़ी HTET के प्रिय विषय हैं — और प्राथमिक शिक्षक के रूप में आप इनका उपयोग पर्यावरण अध्ययन व भाषा कक्षाओं में करेंगे। प्रत्येक को उसके मौसम या क्षेत्र के साथ याद करें।</p></div>

<h3><span class="en">Folk dances and folk theatre</span><span class="hi">लोकनृत्य और लोकनाट्य</span></h3>
<table>
<tr><th>Dance / नृत्य</th><th>Key feature / विशेषता</th></tr>
<tr><td><b>Phag</b> (फाग)</td><td>Performed in Phalgun (Feb–Mar, around Holi) by farmers, men and women, celebrating the ripening crop</td></tr>
<tr><td><b>Dhamal</b> (धमाल)</td><td>Vigorous dance by men, mainly in the Mahendragarh–Rewari–Gurugram (Ahirwal) belt, in Phalgun</td></tr>
<tr><td><b>Loor</b> (लूर)</td><td>Girls' dance in Phalgun, in the Bangar region, with question–answer songs</td></tr>
<tr><td><b>Ghoomar</b> (घूमर)</td><td>Girls dance in a circle, mainly in south Haryana near Rajasthan, on Holi, Gangaur, Teej</td></tr>
<tr><td><b>Khoria</b> (खोड़िया)</td><td>Group dance by women at weddings — performed in the groom's house after the baraat leaves</td></tr>
<tr><td>Chhathi (छठी)</td><td>Women's dance on the sixth day after the birth of a child</td></tr>
<tr><td>Gugga (गुग्गा)</td><td>Devotional dance of devotees of Gugga Pir, around Gugga Naumi</td></tr>
<tr><td><b>Saang / Swang</b> (सांग)</td><td>Folk theatre — musical drama performed in the open; greatest exponent <b>Pt. Lakhmi Chand</b> (called "Suryakavi" of Haryana)</td></tr>
</table>
<div class="box tip"><p><b>Mnemonic "PDL in Phalgun":</b> <b>P</b>hag, <b>D</b>hamal, <b>L</b>oor are all Phalgun (Holi season) dances. <b>Kh</b>oria = <b>Kh</b>ushi of wedding (women). <b>Chh</b>athi = <b>Chh</b>e (6th) day after birth.</p></div>

<h3><span class="en">Festivals and fairs</span><span class="hi">त्योहार और मेले</span></h3>
<table>
<tr><th>Festival / Fair</th><th>Place / Time</th></tr>
<tr><td><b>Surajkund International Crafts Mela</b></td><td>Surajkund, Faridabad — every February (started 1987); a "theme state" and a partner nation each year. <b>37th (2024):</b> partner nation Tanzania, theme state Gujarat. <b>38th (2025):</b> BIMSTEC partners, theme states Odisha &amp; Madhya Pradesh (as of 2024–25; verify latest)</td></tr>
<tr><td><b>Baldev Chhath fair</b></td><td>Palwal — Bhadrapada (around September)</td></tr>
<tr><td>Masani (Sheetla Mata) fair</td><td>Gurugram</td></tr>
<tr><td>Phalgu Tirth fair</td><td>Pharal (Kaithal)</td></tr>
<tr><td>International Gita Mahotsav (Gita Jayanti)</td><td>Kurukshetra — Margashirsha Shukla Ekadashi (Nov–Dec)</td></tr>
<tr><td>Solar eclipse bath</td><td>Brahma Sarovar, Kurukshetra</td></tr>
<tr><td>Kapal Mochan fair</td><td>Yamunanagar (near Bilaspur) — Kartik Purnima</td></tr>
<tr><td>Mango Mela, Pinjore Heritage Festival</td><td>Pinjore (Panchkula)</td></tr>
<tr><td><b>Teej</b> (Hariyali Teej)</td><td>Sawan (Shravan) — swings, girls' festival; major state festival</td></tr>
<tr><td>Gugga Naumi</td><td>Bhadrapada — worship of Gugga Pir (snake deity)</td></tr>
<tr><td><b>Sanjhi</b></td><td>Navratri — women make the image of goddess Sanjhi on walls with cow dung/clay and decorate it</td></tr>
</table>

<h3><span class="en">Language and dialects</span><span class="hi">भाषा और बोलियाँ</span></h3>
<table>
<tr><th>Dialect / बोली</th><th>Region / क्षेत्र</th></tr>
<tr><td><b>Bangru</b> (बांगरू) — "standard" Haryanvi</td><td>Central Haryana — Rohtak, Jind, Sonipat, Jhajjar, Hisar</td></tr>
<tr><td><b>Ahirwati</b> (अहीरवाटी)</td><td>Rewari, Mahendragarh, parts of Gurugram (Ahirwal)</td></tr>
<tr><td><b>Mewati</b> (मेवाती)</td><td>Nuh (Mewat)</td></tr>
<tr><td>Bagri (बागड़ी)</td><td>Sirsa, Fatehabad, western Hisar (near Rajasthan)</td></tr>
<tr><td>Braj (ब्रज)</td><td>Palwal, Faridabad (near Uttar Pradesh)</td></tr>
<tr><td>Kauravi (कौरवी)</td><td>North-east along the Yamuna (Ambala–Yamunanagar side)</td></tr>
</table>
<div class="en"><p><b>Music:</b> Ragini (folk song form), Saang songs, Teej songs. Instruments — Been, Dhol, Nagara, Dafli (Daf), Chimta, Ektara, Sarangi, Bansuri, Khartal. <b>Literature:</b> Pt. Lakhmi Chand (Saang), Banabhatta's <i>Harshacharita</i> (Thanesar). By one tradition, Surdas was born at Sihi village (Faridabad).</p></div>
<div class="hi"><p><b>संगीत:</b> रागनी, सांग गीत, तीज गीत। वाद्य — बीन, ढोल, नगाड़ा, डफली, चिमटा, इकतारा, सारंगी, बाँसुरी, खड़ताल। <b>साहित्य:</b> पं. लखमीचंद (सांग), बाणभट्ट का <i>हर्षचरित</i>। एक परंपरा के अनुसार सूरदास का जन्म सीही गाँव (फरीदाबाद) में हुआ।</p></div>

<h3><span class="en">Sports and personalities</span><span class="hi">खेल और व्यक्तित्व</span></h3>
<table>
<tr><th>Person</th><th>From</th><th>Achievement</th></tr>
<tr><td><b>Neeraj Chopra</b></td><td>Khandra, Panipat</td><td>Javelin — Olympic gold (Tokyo 2020), silver (Paris 2024)</td></tr>
<tr><td><b>Kalpana Chawla</b></td><td>Karnal</td><td>First woman of Indian origin in space (1997); died in the Columbia disaster (2003)</td></tr>
<tr><td>Sakshi Malik</td><td>Rohtak</td><td>Wrestling bronze, Rio 2016 — first Indian woman wrestler with an Olympic medal</td></tr>
<tr><td>Yogeshwar Dutt</td><td>Sonipat</td><td>Wrestling medal, London 2012</td></tr>
<tr><td>Ravi Kumar Dahiya</td><td>Sonipat</td><td>Wrestling silver, Tokyo 2020</td></tr>
<tr><td>Bajrang Punia</td><td>Jhajjar</td><td>Wrestling bronze, Tokyo 2020</td></tr>
<tr><td>Vijender Singh</td><td>Bhiwani</td><td>Boxing bronze, Beijing 2008 — first Indian boxer with an Olympic medal</td></tr>
<tr><td>Manu Bhaker</td><td>Jhajjar</td><td>Shooting — two bronze medals at Paris 2024</td></tr>
<tr><td>Saina Nehwal</td><td>born in Hisar</td><td>Badminton bronze, London 2012</td></tr>
<tr><td>Phogat sisters (Geeta, Babita)</td><td>Balali, Charkhi Dadri</td><td>Geeta — first Indian woman wrestler to win Commonwealth Games gold (2010)</td></tr>
<tr><td>Rani Rampal</td><td>Shahabad Markanda, Kurukshetra</td><td>Captain, Indian women's hockey team</td></tr>
<tr><td>Santosh Yadav</td><td>Rewari</td><td>First woman to climb Mount Everest twice</td></tr>
</table>
<div class="box key"><p><b>Bhiwani</b> is called "<b>Mini Cuba</b>" of India because it has produced many boxers.</p></div>

<h3><span class="en">Places of pilgrimage</span><span class="hi">तीर्थ स्थल</span></h3>
<table>
<tr><th>Place</th><th>District</th></tr>
<tr><td>Brahma Sarovar, Jyotisar, Sannihit Sarovar</td><td>Kurukshetra</td></tr>
<tr><td>Pehowa (Prithudak) — rites for ancestors</td><td>Kurukshetra</td></tr>
<tr><td>Kapal Mochan, Adi Badri (origin of Saraswati)</td><td>Yamunanagar</td></tr>
<tr><td>Mansa Devi temple, Gurdwara Nada Sahib, Bhima Devi temple (Pinjore)</td><td>Panchkula</td></tr>
<tr><td>Sheetla Mata (Masani) temple</td><td>Gurugram</td></tr>
<tr><td>Agroha Dham (Maharaja Agrasen)</td><td>Hisar</td></tr>
<tr><td>Phalgu Tirth</td><td>Kaithal</td></tr>
<tr><td>Sheikh Chehli's tomb</td><td>Thanesar (Kurukshetra)</td></tr>
<tr><td>Tomb of Ibrahim Lodi</td><td>Panipat</td></tr>
</table>
<div class="box trap"><p><b>Traps:</b> Haryana's Ghoomar is a girls' dance of the south — don't confuse with only Rajasthan's. Surajkund Mela is in February (Faridabad), not Kurukshetra. Saina Nehwal was born in Hisar though she trained in Hyderabad. Kalpana Chawla was the first woman of Indian origin in space (Rakesh Sharma was the first Indian man, 1984).</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> Phag-Dhamal-Loor = Phalgun • Khoria = wedding • Chhathi = 6th day • Saang = Lakhmi Chand • Surajkund = Feb, Faridabad • Teej = Sawan • Sanjhi = Navratri • Bangru centre, Ahirwati south, Mewati Nuh, Bagri west • Neeraj (Panipat), Kalpana (Karnal), Sakshi (Rohtak), Vijender (Bhiwani = Mini Cuba) • Mansa Devi Panchkula, Kapal Mochan Yamunanagar.</p></div>
`,
      questions: [
        { q: "The Phag dance of Haryana is performed in which month?", qh: "हरियाणा का फाग नृत्य किस महीने में किया जाता है?", o: ["Phalgun","Sawan","Kartik","Chaitra"], oh: ["फाल्गुन","सावन","कार्तिक","चैत्र"], a: 0, e: "Phag is performed in Phalgun (around Holi) by farmers celebrating the ripening crop.", eh: "फाग फाल्गुन (होली के आसपास) में किसानों द्वारा पकती फसल की खुशी में किया जाता है।" },
        { q: "Pandit Lakhmi Chand, called 'Suryakavi' of Haryana, is famous for:", qh: "हरियाणा के 'सूर्यकवि' कहे जाने वाले पं. लखमीचंद किसके लिए प्रसिद्ध हैं?", o: ["Kathak","Phulkari","Saang","Gidda"], oh: ["कथक","फुलकारी","सांग","गिद्दा"], a: 2, e: "Pt. Lakhmi Chand is the most celebrated composer-performer of Saang.", eh: "पं. लखमीचंद सांग के सबसे प्रसिद्ध रचनाकार-कलाकार हैं।" },
        { q: "The Surajkund International Crafts Mela is held every February in which district?", qh: "सूरजकुंड अंतरराष्ट्रीय शिल्प मेला हर फरवरी में किस ज़िले में आयोजित होता है?", o: ["Gurugram","Kurukshetra","Panchkula","Faridabad"], oh: ["गुरुग्राम","कुरुक्षेत्र","पंचकूला","फरीदाबाद"], a: 3, e: "Surajkund is in Faridabad district; the mela has been held since 1987.", eh: "सूरजकुंड फरीदाबाद ज़िले में है; मेला 1987 से आयोजित हो रहा है।" },
        { q: "The Mewati dialect is mainly spoken in:", qh: "मेवाती बोली मुख्य रूप से कहाँ बोली जाती है?", o: ["Nuh","Sirsa","Panchkula","Karnal"], oh: ["नूंह","सिरसा","पंचकूला","करनाल"], a: 0, e: "Mewati is spoken in the Mewat region — Nuh district.", eh: "मेवाती मेवात क्षेत्र — नूंह ज़िले में बोली जाती है।" },
        { q: "The Ahirwati dialect is spoken mainly in:", qh: "अहीरवाटी बोली मुख्य रूप से कहाँ बोली जाती है?", o: ["Sirsa–Fatehabad","Rewari–Mahendragarh","Ambala–Yamunanagar","Panipat–Karnal"], oh: ["सिरसा–फतेहाबाद","रेवाड़ी–महेंद्रगढ़","अंबाला–यमुनानगर","पानीपत–करनाल"], a: 1, e: "Ahirwati is the dialect of the Ahirwal belt — Rewari, Mahendragarh and parts of Gurugram.", eh: "अहीरवाटी अहीरवाल क्षेत्र — रेवाड़ी, महेंद्रगढ़ और गुरुग्राम के भागों की बोली है।" },
        { q: "Olympic javelin champion Neeraj Chopra belongs to which district?", qh: "ओलंपिक भाला फेंक चैंपियन नीरज चोपड़ा किस ज़िले से हैं?", o: ["Sonipat","Bhiwani","Panipat","Jhajjar"], oh: ["सोनीपत","भिवानी","पानीपत","झज्जर"], a: 2, e: "Neeraj Chopra is from Khandra village, Panipat. He won gold at Tokyo 2020.", eh: "नीरज चोपड़ा पानीपत के खंडरा गाँव से हैं। उन्होंने टोक्यो 2020 में स्वर्ण जीता।" },
        { q: "Astronaut Kalpana Chawla was born in:", qh: "अंतरिक्ष यात्री कल्पना चावला का जन्म कहाँ हुआ था?", o: ["Hisar","Ambala","Rohtak","Karnal"], oh: ["हिसार","अंबाला","रोहतक","करनाल"], a: 3, e: "Kalpana Chawla was born in Karnal; she was the first woman of Indian origin in space (1997).", eh: "कल्पना चावला का जन्म करनाल में हुआ; वह अंतरिक्ष में जाने वाली भारतीय मूल की पहली महिला थीं (1997)।" },
        { q: "Sakshi Malik won an Olympic bronze medal in wrestling at:", qh: "साक्षी मलिक ने कुश्ती में ओलंपिक कांस्य पदक कहाँ जीता?", o: ["London 2012","Rio 2016","Tokyo 2020","Beijing 2008"], oh: ["लंदन 2012","रियो 2016","टोक्यो 2020","बीजिंग 2008"], a: 1, e: "Rio 2016 — she became the first Indian woman wrestler to win an Olympic medal.", eh: "रियो 2016 — वह ओलंपिक पदक जीतने वाली पहली भारतीय महिला पहलवान बनीं।" },
        { q: "In Haryana, 'Sanjhi' (images of a goddess made on walls by women) is associated with:", qh: "हरियाणा में 'सांझी' (महिलाओं द्वारा दीवार पर बनाई जाने वाली देवी की आकृति) किससे संबंधित है?", o: ["Diwali","Holi","Lohri","Navratri"], oh: ["दीवाली","होली","लोहड़ी","नवरात्रि"], a: 3, e: "Sanjhi is made and worshipped during Navratri.", eh: "सांझी नवरात्रि में बनाई और पूजी जाती है।" },
        { q: "The Kapal Mochan fair, held on Kartik Purnima, takes place in which district?", qh: "कार्तिक पूर्णिमा पर लगने वाला कपाल मोचन मेला किस ज़िले में होता है?", o: ["Kurukshetra","Yamunanagar","Kaithal","Panchkula"], oh: ["कुरुक्षेत्र","यमुनानगर","कैथल","पंचकूला"], a: 1, e: "Kapal Mochan is near Bilaspur in Yamunanagar district.", eh: "कपाल मोचन यमुनानगर ज़िले में बिलासपुर के पास है।" },
        { q: "Which boxer from Bhiwani became the first Indian boxer to win an Olympic medal (Beijing 2008)?", qh: "भिवानी का कौन-सा मुक्केबाज़ ओलंपिक पदक (बीजिंग 2008) जीतने वाला पहला भारतीय मुक्केबाज़ बना?", o: ["Mary Kom","Amit Panghal","Vijender Singh","Akhil Kumar"], oh: ["मैरी कॉम","अमित पंघाल","विजेंदर सिंह","अखिल कुमार"], a: 2, e: "Vijender Singh won bronze at Beijing 2008.", eh: "विजेंदर सिंह ने बीजिंग 2008 में कांस्य जीता।" },
        { q: "Agroha in Hisar district is associated with:", qh: "हिसार ज़िले का अग्रोहा किससे संबंधित है?", o: ["Guru Gorakhnath","Maharishi Dayanand","Raja Harsha","Maharaja Agrasen"], oh: ["गुरु गोरखनाथ","महर्षि दयानंद","राजा हर्ष","महाराजा अग्रसेन"], a: 3, e: "Agroha is associated with Maharaja Agrasen (Agroha Dham).", eh: "अग्रोहा महाराजा अग्रसेन (अग्रोहा धाम) से संबंधित है।" },
        { q: "The Masani (Sheetla Mata) fair is held at which place in Haryana?", qh: "मसानी (शीतला माता) मेला हरियाणा में कहाँ लगता है?", o: ["Gurugram","Rewari","Palwal","Jind"], oh: ["गुरुग्राम","रेवाड़ी","पलवल","जींद"], a: 0, e: "The Sheetla Mata (Masani) temple and fair are at Gurugram.", eh: "शीतला माता (मसानी) मंदिर और मेला गुरुग्राम में है।" },
        { q: "Phalgu Tirth at Pharal village is in which district?", qh: "फरल गाँव का फल्गु तीर्थ किस ज़िले में है?", o: ["Kurukshetra","Kaithal","Jind","Karnal"], oh: ["कुरुक्षेत्र","कैथल","जींद","करनाल"], a: 1, e: "Phalgu Tirth (Pharal) is in Kaithal district.", eh: "फल्गु तीर्थ (फरल) कैथल ज़िले में है।" },
        { q: "The Khoria dance of Haryana is performed by women on which occasion?", qh: "हरियाणा का खोड़िया नृत्य महिलाएँ किस अवसर पर करती हैं?", o: ["Holi","Harvest festival","Weddings, after the baraat leaves","Sixth day after a child's birth"], oh: ["होली","फसल उत्सव","विवाह में, बारात जाने के बाद","शिशु जन्म के छठे दिन"], a: 2, e: "Khoria is performed by women in the groom's house after the baraat leaves. The 6th-day dance is Chhathi.", eh: "खोड़िया वर के घर बारात जाने के बाद महिलाएँ करती हैं। छठे दिन का नृत्य छठी है।" },
        { q: "The vigorous Dhamal dance, performed by men in Phalgun, belongs mainly to which region of Haryana?", qh: "फाल्गुन में पुरुषों द्वारा किया जाने वाला जोशीला धमाल नृत्य मुख्य रूप से हरियाणा के किस क्षेत्र का है?", o: ["Mewat","Bangar","Khadar","Ahirwal (Mahendragarh–Rewari–Gurugram)"], oh: ["मेवात","बांगर","खादर","अहीरवाल (महेंद्रगढ़–रेवाड़ी–गुरुग्राम)"], a: 3, e: "Dhamal is associated with the Ahirwal belt of south Haryana.", eh: "धमाल दक्षिण हरियाणा के अहीरवाल क्षेत्र से जुड़ा है।" }
      ]
    },
    {
      id: "gs-haryana-firsts-recent", group: "hgk",
      en: "Haryana: Firsts, Institutions & Recent Developments",
      hi: "हरियाणा: प्रथम, संस्थान और हालिया घटनाक्रम",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> All 10 GK questions of HTET 2024 were about Haryana, and they were <b>specific</b>: the first Governor, the proposed 23rd district, the partner nation of the 37th Surajkund Mela, the number of district agriculture &amp; rural development banks, the head of a state institute. This topic collects such "first", "where is it" and "latest" facts.</p></div>
<div class="hi"><p><b>क्यों महत्वपूर्ण:</b> HTET 2024 के सभी 10 GK प्रश्न हरियाणा पर थे और <b>विशिष्ट</b> थे: प्रथम राज्यपाल, प्रस्तावित 23वाँ ज़िला, 37वें सूरजकुंड मेले का भागीदार राष्ट्र, ज़िला कृषि एवं ग्रामीण विकास बैंकों की संख्या, राज्य संस्थान के अध्यक्ष। यह विषय ऐसे "प्रथम", "कहाँ है" और "नवीनतम" तथ्यों का संग्रह है।</p></div>

<h3><span class="en">Firsts of Haryana</span><span class="hi">हरियाणा के प्रथम</span></h3>
<table>
<tr><th>First / प्रथम</th><th>Person / व्यक्ति</th></tr>
<tr><td>Governor (1966)</td><td><b>Dharma Vira</b> (धर्मवीर)</td></tr>
<tr><td>Chief Minister (1 Nov 1966)</td><td><b>Pt. Bhagwat Dayal Sharma</b> (पं. भगवत दयाल शर्मा)</td></tr>
<tr><td>Speaker of Vidhan Sabha</td><td><b>Shanno Devi</b> (शन्नो देवी)</td></tr>
<tr><td>Deputy Prime Minister of India from Haryana</td><td>Chaudhary Devi Lal (1989)</td></tr>
<tr><td>Woman of Indian origin in space</td><td>Kalpana Chawla, Karnal (1997)</td></tr>
<tr><td>Woman to climb Everest twice</td><td>Santosh Yadav, Rewari (1992 and 1993)</td></tr>
<tr><td>Indian boxer with an Olympic medal</td><td>Vijender Singh, Bhiwani (Beijing 2008)</td></tr>
<tr><td>Indian woman wrestler with an Olympic medal</td><td>Sakshi Malik, Rohtak (Rio 2016)</td></tr>
<tr><td>Indian Olympic gold in athletics (track &amp; field)</td><td>Neeraj Chopra, Panipat (Tokyo 2020)</td></tr>
</table>

<h3><span class="en">Where is it? — institutions</span><span class="hi">कहाँ है? — संस्थान</span></h3>
<table>
<tr><th>Institution / संस्थान</th><th>Location / स्थान</th></tr>
<tr><td>Haryana Public Service Commission (HPSC); Haryana Staff Selection Commission (HSSC)</td><td>Panchkula</td></tr>
<tr><td>Haryana Institute of Public Administration (HIPA)</td><td>Gurugram</td></tr>
<tr><td>Haryana Police Academy</td><td>Madhuban (Karnal)</td></tr>
<tr><td>Board of School Education Haryana (BSEH) / SCERT</td><td>Bhiwani / Gurugram</td></tr>
<tr><td>Central University of Haryana</td><td>Jant-Pali (Mahendragarh)</td></tr>
<tr><td>Bhagat Phool Singh Mahila Vishwavidyalaya (women's university)</td><td>Khanpur Kalan (Sonipat)</td></tr>
<tr><td>Deenbandhu Chhotu Ram University of Science &amp; Technology</td><td>Murthal (Sonipat)</td></tr>
<tr><td>Sports University of Haryana</td><td>Rai (Sonipat)</td></tr>
<tr><td>NIFTEM (food technology)</td><td>Kundli (Sonipat)</td></tr>
<tr><td>Pt. Lakhmi Chand State University of Performing &amp; Visual Arts</td><td>Rohtak</td></tr>
<tr><td>Guru Jambheshwar University of Science &amp; Technology; LUVAS; CCS HAU</td><td>Hisar</td></tr>
<tr><td>National Institute of Design (NID) Haryana; NIT; Kurukshetra University</td><td>Kurukshetra</td></tr>
<tr><td>Maharana Pratap Horticultural University; NDRI; NBAGR</td><td>Karnal</td></tr>
<tr><td>Shri Vishwakarma Skill University</td><td>Dudhola (Palwal)</td></tr>
<tr><td>National Cancer Institute (AIIMS New Delhi second campus)</td><td>Badsa (Jhajjar)</td></tr>
<tr><td>Haryana State Cooperative Agriculture &amp; Rural Development Bank</td><td>works through <b>19</b> District Primary Cooperative Agriculture &amp; Rural Development Banks (about 70 branches)</td></tr>
</table>

<h3><span class="en">Recent developments</span><span class="hi">हालिया घटनाक्रम</span></h3>
<div class="box trap"><p><b>Note: as of 2024–25; verify latest.</b> Office-holders, district counts and fair partners change. In the exam, read the year written in the question. / <b>2024–25 तक; नवीनतम जाँचें।</b></p></div>
<table>
<tr><th>Item / विषय</th><th>Fact / तथ्य</th></tr>
<tr><td>Chief Minister</td><td><b>Nayab Singh Saini</b> — first sworn in March 2024 (replacing Manohar Lal), sworn in again in October 2024 after the Assembly election</td></tr>
<tr><td>Governor</td><td><b>Prof. Ashim Kumar Ghosh</b> — sworn in on 21 July 2025 as the 19th Governor (succeeding Bandaru Dattatreya)</td></tr>
<tr><td>Speaker</td><td>Harvinder Kalyan (elected October 2024)</td></tr>
<tr><td>23rd district</td><td><b>Hansi</b> — creation approved by the Cabinet on 17 December 2025 and notified in December 2025; carved out of Hisar (sub-divisions Hansi, Narnaund; tehsils Hansi, Narnaund, Bass; sub-tehsil Kheri Jalab). Before this Haryana had 22 districts — papers set before 2026 call Hansi the "proposed 23rd district".</td></tr>
<tr><td>37th Surajkund International Crafts Mela (Feb 2024)</td><td>Partner nation <b>Tanzania</b>; theme state <b>Gujarat</b>; inaugurated by President Droupadi Murmu</td></tr>
<tr><td>38th Surajkund Mela (Feb 2025)</td><td>Partner: <b>BIMSTEC</b> countries; theme states <b>Odisha and Madhya Pradesh</b></td></tr>
<tr><td>Paris Olympics 2024</td><td>Neeraj Chopra — silver (javelin); Manu Bhaker (Jhajjar) — two bronze medals in shooting (one with Sarabjot Singh of Ambala); Aman Sehrawat (Jhajjar) — bronze in wrestling</td></tr>
</table>
<div class="box tip"><p><b>Memory hook:</b> "<b>Dharma</b> first governs, <b>Bhagwat</b> first leads, <b>Shanno</b> first speaks." For 2024 Surajkund: "<b>T</b>anzania + <b>G</b>ujarat" (T-G). For 2025: "BIMSTEC + <b>O</b>disha + <b>M</b>P".</p></div>
<div class="box key"><p><b>Quick recall / त्वरित स्मरण:</b> Dharma Vira • Bhagwat Dayal Sharma • Shanno Devi • HPSC/HSSC Panchkula • HIPA Gurugram • Police Academy Madhuban • Central Univ. Mahendragarh • BPS Mahila Vishwavidyalaya Khanpur Kalan • Sports Univ. Rai • NCI Badsa • 19 DPCARDBs • Hansi = 23rd (Dec 2025, from Hisar) • Surajkund 37th Tanzania/Gujarat, 38th BIMSTEC/Odisha + MP.</p></div>
`,
      questions: [
        { q: "Which state was the theme state of the 37th Surajkund International Crafts Mela (2024)?", qh: "37वें सूरजकुंड अंतरराष्ट्रीय शिल्प मेले (2024) का थीम राज्य कौन-सा था?", o: ["Rajasthan","Gujarat","Odisha","Assam"], oh: ["राजस्थान","गुजरात","ओडिशा","असम"], a: 1, e: "Gujarat was the theme state of the 37th mela (Feb 2024); Tanzania was the partner nation.", eh: "37वें मेले (फरवरी 2024) का थीम राज्य गुजरात था; भागीदार राष्ट्र तंज़ानिया।" },
        { q: "Which states were the theme states of the 38th Surajkund International Crafts Mela (2025)?", qh: "38वें सूरजकुंड अंतरराष्ट्रीय शिल्प मेले (2025) के थीम राज्य कौन-से थे?", o: ["Odisha and Madhya Pradesh","Gujarat and Rajasthan","Assam and Meghalaya","Punjab and Himachal Pradesh"], oh: ["ओडिशा और मध्य प्रदेश","गुजरात और राजस्थान","असम और मेघालय","पंजाब और हिमाचल प्रदेश"], a: 0, e: "Odisha and Madhya Pradesh were the theme states in February 2025.", eh: "फरवरी 2025 में ओडिशा और मध्य प्रदेश थीम राज्य थे।" },
        { q: "The international partner of the 38th Surajkund International Crafts Mela (2025) was the group of countries called:", qh: "38वें सूरजकुंड अंतरराष्ट्रीय शिल्प मेले (2025) का अंतरराष्ट्रीय भागीदार कौन-सा देश-समूह था?", o: ["SCO","SAARC","BIMSTEC","ASEAN"], a: 2, e: "BIMSTEC nations (Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka, Thailand) were the partners in 2025.", eh: "2025 में BIMSTEC देश (बांग्लादेश, भूटान, भारत, म्यांमार, नेपाल, श्रीलंका, थाईलैंड) भागीदार थे।" },
        { q: "Which town was approved by the Haryana Cabinet in December 2025 to become the state's 23rd district? (as of 2025; verify latest)", qh: "दिसंबर 2025 में हरियाणा मंत्रिमंडल ने किस नगर को राज्य का 23वाँ ज़िला बनाने की स्वीकृति दी? (2025 तक; नवीनतम जाँचें)", o: ["Gohana","Assandh","Dabwali","Hansi"], oh: ["गोहाना","असंध","डबवाली","हांसी"], a: 3, e: "Hansi (carved out of Hisar) — Cabinet approval 17 December 2025, followed by notification.", eh: "हांसी (हिसार से अलग) — 17 दिसंबर 2025 को मंत्रिमंडल की स्वीकृति, फिर अधिसूचना।" },
        { q: "Nayab Singh Saini was FIRST sworn in as Chief Minister of Haryana in:", qh: "नायब सिंह सैनी ने पहली बार हरियाणा के मुख्यमंत्री पद की शपथ कब ली?", o: ["October 2023","March 2024","October 2024","January 2025"], oh: ["अक्टूबर 2023","मार्च 2024","अक्टूबर 2024","जनवरी 2025"], a: 1, e: "March 2024, replacing Manohar Lal. He took oath again in October 2024 after the Assembly election.", eh: "मार्च 2024 में, मनोहर लाल के स्थान पर। विधानसभा चुनाव के बाद अक्टूबर 2024 में पुनः शपथ ली।" },
        { q: "Who was sworn in as the 19th Governor of Haryana in July 2025? (as of 2025; verify latest)", qh: "जुलाई 2025 में हरियाणा के 19वें राज्यपाल के रूप में किसने शपथ ली? (2025 तक; नवीनतम जाँचें)", o: ["Bandaru Dattatreya","Kaptan Singh Solanki","Ashim Kumar Ghosh","Satyadev Narayan Arya"], oh: ["बंडारू दत्तात्रेय","कप्तान सिंह सोलंकी","असीम कुमार घोष","सत्यदेव नारायण आर्य"], a: 2, e: "Prof. Ashim Kumar Ghosh took oath on 21 July 2025, succeeding Bandaru Dattatreya.", eh: "प्रो. असीम कुमार घोष ने 21 जुलाई 2025 को बंडारू दत्तात्रेय के स्थान पर शपथ ली।" },
        { q: "The headquarters of the Haryana Public Service Commission (HPSC) is at:", qh: "हरियाणा लोक सेवा आयोग (HPSC) का मुख्यालय कहाँ है?", o: ["Panchkula","Chandigarh","Rohtak","Karnal"], oh: ["पंचकूला","चंडीगढ़","रोहतक","करनाल"], a: 0, e: "HPSC (and HSSC) are located at Panchkula.", eh: "HPSC (और HSSC) पंचकूला में हैं।" },
        { q: "The Haryana Institute of Public Administration (HIPA) is located at:", qh: "हरियाणा लोक प्रशासन संस्थान (HIPA) कहाँ स्थित है?", o: ["Panchkula","Karnal","Hisar","Gurugram"], oh: ["पंचकूला","करनाल","हिसार","गुरुग्राम"], a: 3, e: "HIPA, the state's training institute for officers, is in Gurugram.", eh: "अधिकारियों का राज्य प्रशिक्षण संस्थान HIPA गुरुग्राम में है।" },
        { q: "The Haryana Police Academy is located at:", qh: "हरियाणा पुलिस अकादमी कहाँ स्थित है?", o: ["Bhondsi (Gurugram)","Madhuban (Karnal)","Sunaria (Rohtak)","Nilokheri (Karnal)"], oh: ["भोंडसी (गुरुग्राम)","मधुबन (करनाल)","सुनारिया (रोहतक)","नीलोखेड़ी (करनाल)"], a: 1, e: "The Haryana Police Academy is at Madhuban in Karnal district.", eh: "हरियाणा पुलिस अकादमी करनाल ज़िले के मधुबन में है।" },
        { q: "The Central University of Haryana is located in which district?", qh: "हरियाणा केंद्रीय विश्वविद्यालय किस ज़िले में स्थित है?", o: ["Rohtak","Hisar","Mahendragarh","Sonipat"], oh: ["रोहतक","हिसार","महेंद्रगढ़","सोनीपत"], a: 2, e: "It is at Jant-Pali in Mahendragarh district.", eh: "यह महेंद्रगढ़ ज़िले के जांट-पाली में है।" },
        { q: "Bhagat Phool Singh Mahila Vishwavidyalaya, a university for women, is located at:", qh: "महिलाओं का विश्वविद्यालय भगत फूल सिंह महिला विश्वविद्यालय कहाँ स्थित है?", o: ["Khanpur Kalan (Sonipat)","Sirsa","Rewari","Kaithal"], oh: ["खानपुर कलां (सोनीपत)","सिरसा","रेवाड़ी","कैथल"], a: 0, e: "BPS Mahila Vishwavidyalaya is at Khanpur Kalan, Sonipat district.", eh: "भगत फूल सिंह महिला विश्वविद्यालय सोनीपत ज़िले के खानपुर कलां में है।" },
        { q: "The National Cancer Institute (second campus of AIIMS, New Delhi) is located at:", qh: "राष्ट्रीय कैंसर संस्थान (एम्स, नई दिल्ली का दूसरा परिसर) कहाँ स्थित है?", o: ["Rewari","Rohtak","Badsa (Jhajjar)","Gurugram"], oh: ["रेवाड़ी","रोहतक","बाढ़सा (झज्जर)","गुरुग्राम"], a: 2, e: "The National Cancer Institute is at Badsa in Jhajjar district.", eh: "राष्ट्रीय कैंसर संस्थान झज्जर ज़िले के बाढ़सा में है।" },
        { q: "The National Institute of Design (NID) Haryana is located at:", qh: "राष्ट्रीय डिज़ाइन संस्थान (NID) हरियाणा कहाँ स्थित है?", o: ["Panipat","Karnal","Hisar","Kurukshetra"], oh: ["पानीपत","करनाल","हिसार","कुरुक्षेत्र"], a: 3, e: "NID Haryana is at Kurukshetra (which also has NIT and Kurukshetra University).", eh: "NID हरियाणा कुरुक्षेत्र में है (जहाँ NIT और कुरुक्षेत्र विश्वविद्यालय भी हैं)।" },
        { q: "The Sports University of Haryana is located at:", qh: "हरियाणा खेल विश्वविद्यालय कहाँ स्थित है?", o: ["Rai (Sonipat)","Bhiwani","Rohtak","Hisar"], oh: ["राई (सोनीपत)","भिवानी","रोहतक","हिसार"], a: 0, e: "The Sports University of Haryana is at Rai, Sonipat district.", eh: "हरियाणा खेल विश्वविद्यालय सोनीपत ज़िले के राई में है।" },
        { q: "The State University of Performing and Visual Arts, named after Pt. Lakhmi Chand, is located at:", qh: "पं. लखमीचंद के नाम पर स्थापित प्रदर्शन एवं दृश्य कला राज्य विश्वविद्यालय कहाँ है?", o: ["Jind","Rohtak","Sonipat","Kurukshetra"], oh: ["जींद","रोहतक","सोनीपत","कुरुक्षेत्र"], a: 1, e: "Pt. Lakhmi Chand State University of Performing and Visual Arts is at Rohtak.", eh: "पं. लखमीचंद राज्य प्रदर्शन एवं दृश्य कला विश्वविद्यालय रोहतक में है।" },
        { q: "At the Paris Olympics 2024, Neeraj Chopra of Panipat won which medal in javelin throw?", qh: "पेरिस ओलंपिक 2024 में पानीपत के नीरज चोपड़ा ने भाला फेंक में कौन-सा पदक जीता?", o: ["Gold","Bronze","Silver","No medal"], oh: ["स्वर्ण","कांस्य","रजत","कोई पदक नहीं"], a: 2, e: "Silver at Paris 2024 (gold at Tokyo 2020).", eh: "पेरिस 2024 में रजत (टोक्यो 2020 में स्वर्ण)।" },
        { q: "The first woman in the world to climb Mount Everest twice, Santosh Yadav, belongs to which district of Haryana?", qh: "माउंट एवरेस्ट पर दो बार चढ़ने वाली विश्व की पहली महिला संतोष यादव हरियाणा के किस ज़िले से हैं?", o: ["Bhiwani","Jhajjar","Mahendragarh","Rewari"], oh: ["भिवानी","झज्जर","महेंद्रगढ़","रेवाड़ी"], a: 3, e: "Santosh Yadav is from Rewari district; she climbed Everest in 1992 and 1993.", eh: "संतोष यादव रेवाड़ी ज़िले से हैं; उन्होंने 1992 और 1993 में एवरेस्ट फतह किया।" }
      ]
    }
  ],
  revision: `
<h3><span class="en">Quant formulas</span><span class="hi">गणित सूत्र</span></h3>
<table>
<tr><th>Topic</th><th>Formula / Shortcut</th></tr>
<tr><td>HCF/LCM</td><td>HCF × LCM = a × b • fractions: HCF = HCF(num)/LCM(den), LCM = LCM(num)/HCF(den) • same remainder r → LCM + r</td></tr>
<tr><td>BODMAS</td><td>Brackets → Of → ÷ → × → + → −</td></tr>
<tr><td>Unit digit</td><td>cycle of 4 (2: 2486, 3: 3971, 7: 7931, 8: 8426); 0, 1, 5, 6 constant</td></tr>
<tr><td>Sums</td><td>1…n = n(n+1)/2 • first n odd = n² • squares = n(n+1)(2n+1)/6</td></tr>
<tr><td>Percentage</td><td>r% more → other is r/(100+r)×100 % less • successive a, b → a + b + ab/100</td></tr>
<tr><td>Profit/Loss</td><td>P% on CP • SP = CP(100+P)/100 • discount on MP • false weight gain = error/(true − error)×100</td></tr>
<tr><td>Interest</td><td>SI = PRT/100 • A = P(1 + R/100)ᵀ • CI − SI (2 yr) = P(R/100)² • doubles in T yrs at SI → R = 100/T</td></tr>
<tr><td>Ratio</td><td>part = N·a/(a+b) • 4th prop = bc/a • mean prop = √(ab) • A:B:C → make B common</td></tr>
<tr><td>Average</td><td>Sum = avg × n • (n+1)/2 • avg speed (equal distance) = 2xy/(x+y)</td></tr>
<tr><td>Work</td><td>together = ab/(a+b) • M₁D₁H₁/W₁ = M₂D₂H₂/W₂ • LCM-unit method • emptying pipe = −</td></tr>
<tr><td>Mensuration</td><td>recast spheres (R/r)³ • cylinder r = 2V/CSA • 2πr = 4a • cone ⅓πr²h • sphere ⁴⁄₃πr³, 4πr² • hemisphere TSA 3πr²</td></tr>
<tr><td>Trigonometry</td><td>sin 30 = 1/2, tan 30 = 1/√3, tan 45 = 1, tan 60 = √3 • shadow √3×h → 30° • tan θ given → divide by cos θ • sec² − tan² = 1</td></tr>
<tr><td>Speed</td><td>km/h × 5/18 = m/s • train + platform = sum of lengths • opposite u+v, same u−v • boat: down b+s, up b−s</td></tr>
</table>

<h3><span class="en">Reasoning rules</span><span class="hi">तर्कशक्ति नियम</span></h3>
<table>
<tr><th>Topic</th><th>Rule</th></tr>
<tr><td>Alphabet</td><td>EJOTY = 5, 10, 15, 20, 25 • opposite letters sum 27 (A–Z, M–N)</td></tr>
<tr><td>Series</td><td>differences → ratios → squares/cubes → n(n+1) → ×2+1 → alternate terms → mixed powers (n³ odd places, n² even places) • letter pairs with fixed jump (AD, HK, OR, VY)</td></tr>
<tr><td>Dictionary order</td><td>compare letter by letter; first differing letter decides (Mahender &lt; Mahendra &lt; Mahinder &lt; Mahindra)</td></tr>
<tr><td>Coding</td><td>shift ±n, reverse, opposite, position-sum, letter-to-letter mapping from given words; substitution → answer with the code word</td></tr>
<tr><td>Blood relation</td><td>draw tree, start from the end; father's only son = self (male speaker)</td></tr>
<tr><td>Direction</td><td>morning shadow → West; evening → East; displacement = √(x² + y²)</td></tr>
<tr><td>Ranking</td><td>Total = top + bottom − 1 • other end = total − rank + 1</td></tr>
<tr><td>Calendar</td><td>odd days: normal 1, leap 2, 100 yrs 5, 400 yrs 0 • century leap only if ÷ 400</td></tr>
<tr><td>Clock</td><td>angle = |30H − 5.5M| • coincide 22 times/day • right angle 44 times/day • mirror = 11:60 − t</td></tr>
<tr><td>Images</td><td>mirror-safe: A H I M O T U V W X Y • water-safe: B C D E H I K O X</td></tr>
<tr><td>Figures</td><td>squares in n×n grid = 1² + … + n² (2→5, 3→14, 4→30) • square + both diagonals = 8 triangles</td></tr>
<tr><td>Syllogism</td><td>Venn all cases • Some A–C + No A–C pair → "either or"</td></tr>
</table>

<h3><span class="en">Haryana fact sheet</span><span class="hi">हरियाणा तथ्य पत्र</span></h3>
<table>
<tr><th>Item</th><th>Fact</th></tr>
<tr><td>Formation</td><td>1 Nov 1966, 17th state, Punjab Reorganisation Act 1966, Shah Commission</td></tr>
<tr><td>Capital / HC</td><td>Chandigarh (shared) / Punjab &amp; Haryana High Court, Chandigarh</td></tr>
<tr><td>Districts</td><td>7 (1966) → 22 (2016) → 23 with Hansi (Dec 2025, from Hisar; verify latest); Nuh (2005) → Palwal (2008) → Charkhi Dadri (2016) → Hansi</td></tr>
<tr><td>Reserved seats / credit</td><td>17 SC seats in Assembly • Ambala &amp; Sirsa SC Lok Sabha seats • 19 DPCARDBs</td></tr>
<tr><td>Divisions</td><td>6 — Ambala, Rohtak, Gurugram, Hisar, Karnal, Faridabad</td></tr>
<tr><td>Seats</td><td>Vidhan Sabha 90 (unicameral) • Lok Sabha 10 • Rajya Sabha 5</td></tr>
<tr><td>Firsts</td><td>CM Pt. Bhagwat Dayal Sharma • Governor Dharma Vira • Speaker Shanno Devi</td></tr>
<tr><td>Symbols</td><td>Animal Blackbuck • Bird Black francolin • Tree Peepal • Flower Lotus</td></tr>
<tr><td>Highest peak</td><td>Karoh, Morni Hills (Panchkula)</td></tr>
<tr><td>Rivers</td><td>Yamuna (only perennial) • Ghaggar (from HP Shivaliks → Rajasthan) • Markanda • Saraswati (Adi Badri) • Sahibi (from Rajasthan)</td></tr>
<tr><td>National parks</td><td>Sultanpur (Gurugram) • Kalesar (Yamunanagar); Ramsar: Sultanpur, Bhindawas (Jhajjar)</td></tr>
<tr><td>Harappan sites</td><td>Rakhigarhi (Hisar) • Banawali, Kunal, Bhirrana (Fatehabad) • Mitathal (Bhiwani)</td></tr>
<tr><td>Battles</td><td>Tarain 1191/1192 • Panipat 1526 (Babur), 1556 (Akbar–Hemu), 1761 (Abdali–Marathas) • Karnal 1739 (Nadir Shah)</td></tr>
<tr><td>1857</td><td>Rao Tula Ram &amp; Gopal Dev (Rewari; Nasibpur near Narnaul) • Sadruddin (Mewatis) • Bisarat Ali (Kharkhoda) • Raja Nahar Singh (Ballabhgarh) • Nawab of Jhajjar • Hukumchand Jain (Hansi) • region merged with Punjab 1858</td></tr>
<tr><td>Leaders</td><td>Sir Chhotu Ram "Deenbandhu" (Garhi Sampla) • Neki Ram Sharma "Haryana Kesari" • Lala Lajpat Rai (Hisar)</td></tr>
<tr><td>Industry</td><td>Gurugram–Maruti • Faridabad–engineering • Panipat–handloom, IOCL refinery • Yamunanagar–plywood • Hisar–steel • Ambala–scientific instruments • Bahadurgarh–footwear • Gorakhpur (Fatehabad)–nuclear</td></tr>
<tr><td>Institutions</td><td>HPSC/HSSC Panchkula • HIPA Gurugram • Police Academy Madhuban • Central Univ. Mahendragarh • NCI Badsa (Jhajjar) • NDRI Karnal • HAU Hisar • KU Kurukshetra • MDU/IIM/PGIMS Rohtak • BSEH Bhiwani • SCERT Gurugram</td></tr>
<tr><td>Dances</td><td>Phag, Dhamal, Loor (Phalgun) • Ghoomar (girls, south) • Khoria (wedding, women) • Chhathi (6th day after birth) • Saang (folk theatre, Lakhmi Chand)</td></tr>
<tr><td>Fairs</td><td>Surajkund Crafts Mela (Feb, Faridabad; 2024 Tanzania + Gujarat, 2025 BIMSTEC + Odisha/MP) • Baldev Chhath (Palwal) • Masani (Gurugram) • Gita Mahotsav (Kurukshetra) • Kapal Mochan (Yamunanagar, Kartik Purnima) • Teej (Sawan) • Sanjhi (Navratri)</td></tr>
<tr><td>Dialects</td><td>Bangru (centre) • Ahirwati (Rewari–Mahendragarh) • Mewati (Nuh) • Bagri (Sirsa) • Braj (Palwal) • Punjabi 2nd language (2010)</td></tr>
<tr><td>Sports</td><td>Neeraj Chopra (Panipat) • Kalpana Chawla (Karnal) • Sakshi Malik (Rohtak) • Vijender Singh (Bhiwani, "Mini Cuba") • Manu Bhaker &amp; Bajrang Punia (Jhajjar) • Phogat sisters (Charkhi Dadri) • Santosh Yadav (Rewari)</td></tr>
<tr><td>Pilgrimage</td><td>Brahma Sarovar, Jyotisar, Pehowa (Kurukshetra) • Mansa Devi (Panchkula) • Sheetla Mata (Gurugram) • Agroha (Hisar) • Adi Badri, Kapal Mochan (Yamunanagar)</td></tr>
</table>
`
});
