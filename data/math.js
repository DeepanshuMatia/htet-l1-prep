HTET.register({
  id: "math",
  en: "Mathematics",
  hi: "गणित",
  icon: "➗",
  marks: 30,
  intro: `
<div class="en"><p><b>Mathematics = 30 marks</b> in HTET Level 1 (PRT). The real 2024 paper (Q91–120) had about <b>16 content questions</b> and <b>14 pedagogy / history / logic questions</b>. The content was <b>Class 8–10 / aptitude level</b>, not Class 1–5 arithmetic: surds and exponents, geometry theorems (equilateral-triangle altitude, tangent ⊥ radius), cube/sphere/cuboid mensuration, time &amp; work, trains, AP sums, number of divisors, number series and even banker's discount. Each item needs 2–3 steps and one formula.</p>
<p><b>Pedagogy</b> questions were mostly direct recall: history of maths (Aristotle, Galileo, Ramanujan, Euler), logic and proof (truth sets, implication, proof), inductive steps, Hilda Taba, co-operative learning, curriculum approaches (spiral), and types of evaluation.</p>
<p><b>Strategy:</b> master the formula boxes in each topic, practise converting units (km/h ↔ m/s) and use the options — distractors are built from typical slips (reciprocal, wrong power, n vs n − 1). For pedagogy pick the child-centred, activity-based, reasoning-focused answer.</p></div>
<div class="hi"><p>HTET लेवल 1 (PRT) में <b>गणित = 30 अंक</b>। वास्तविक 2024 प्रश्नपत्र (प्र. 91–120) में लगभग <b>16 विषय-वस्तु</b> और <b>14 शिक्षणशास्त्र / इतिहास / तर्क</b> के प्रश्न थे। विषय-वस्तु <b>कक्षा 8–10 / अभियोग्यता स्तर</b> की थी, कक्षा 1–5 का साधारण अंकगणित नहीं: करणी व घातांक, ज्यामिति प्रमेय (समबाहु त्रिभुज का शीर्षलंब, स्पर्श रेखा ⊥ त्रिज्या), घन/गोला/घनाभ, समय व कार्य, रेलगाड़ी, समांतर श्रेढ़ी योग, भाजकों की संख्या, संख्या श्रेणी और बैंकर बट्टा भी। हर प्रश्न में 2–3 चरण और एक सूत्र।</p>
<p><b>शिक्षणशास्त्र</b> के प्रश्न अधिकतर सीधे स्मरण-आधारित: गणित का इतिहास (अरस्तू, गैलीलियो, रामानुजन, ऑयलर), तर्क व उपपत्ति (सत्य समुच्चय, निहितार्थ, उपपत्ति), आगमन के चरण, हिल्डा टाबा, सहकारी अधिगम, पाठ्यक्रम उपागम (सर्पिल) और मूल्यांकन के प्रकार।</p>
<p><b>रणनीति:</b> हर प्रकरण के सूत्र-बॉक्स याद करें, इकाई रूपांतरण (km/h ↔ m/s) का अभ्यास करें और विकल्पों का उपयोग करें — गलत विकल्प सामान्य गलतियों (व्युत्क्रम, गलत घात, n बनाम n − 1) से बनते हैं। शिक्षणशास्त्र में बाल-केंद्रित, गतिविधि-आधारित, तर्क-केंद्रित उत्तर चुनें।</p></div>
`,
  topics: [
    {
      id: "math-number-system",
      en: "Number System, Place Value & Divisibility",
      hi: "संख्या पद्धति, स्थानीय मान एवं विभाज्यता",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> 2–4 questions every year come from place value, number types, Roman numerals and divisibility. These are the fastest marks in the paper.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> हर वर्ष 2–4 प्रश्न स्थानीय मान, संख्याओं के प्रकार, रोमन अंक और विभाज्यता से आते हैं। ये सबसे तेज़ी से मिलने वाले अंक हैं।</p></div>

<h3><span class="en">Place Value vs Face Value</span><span class="hi">स्थानीय मान बनाम अंकित मान</span></h3>
<div class="en"><ul><li><b>Face value</b> = the digit itself (face value of 7 in 4,73,592 is 7).</li><li><b>Place value</b> = digit × value of its place (7 × 10,000 = 70,000).</li><li>Place value of 0 is always 0.</li></ul></div>
<div class="hi"><ul><li><b>अंकित मान</b> = अंक स्वयं (4,73,592 में 7 का अंकित मान 7)।</li><li><b>स्थानीय मान</b> = अंक × उसके स्थान का मान (7 × 10,000 = 70,000)।</li><li>0 का स्थानीय मान सदैव 0 होता है।</li></ul></div>

<h3><span class="en">Indian vs International System</span><span class="hi">भारतीय बनाम अंतरराष्ट्रीय पद्धति</span></h3>
<table><tr><th>Indian / भारतीय</th><th>International / अंतरराष्ट्रीय</th></tr>
<tr><td>1 lakh = 1,00,000</td><td>100 thousand = 100,000</td></tr>
<tr><td>10 lakh = 10,00,000</td><td>1 million = 1,000,000</td></tr>
<tr><td>1 crore = 1,00,00,000</td><td>10 million = 10,000,000</td></tr>
<tr><td>100 crore = 1 arab</td><td>1 billion = 1,000,000,000</td></tr></table>
<div class="en"><p>Indian commas: after 3 digits from right, then every 2 digits (7,05,03,040). International: every 3 digits (70,503,040).</p></div>
<div class="hi"><p>भारतीय पद्धति में दाएँ से पहले 3 अंकों के बाद, फिर हर 2 अंकों पर अल्पविराम (7,05,03,040)। अंतरराष्ट्रीय में हर 3 अंकों पर (70,503,040)।</p></div>

<h3><span class="en">Roman Numerals</span><span class="hi">रोमन अंक</span></h3>
<table><tr><th>I</th><th>V</th><th>X</th><th>L</th><th>C</th><th>D</th><th>M</th></tr><tr><td>1</td><td>5</td><td>10</td><td>50</td><td>100</td><td>500</td><td>1000</td></tr></table>
<div class="en"><ul><li>A symbol can repeat at most 3 times (III = 3); V, L, D never repeat.</li><li>Smaller before larger = subtract, only these pairs: IV(4), IX(9), XL(40), XC(90), CD(400), CM(900).</li><li>There is no Roman symbol for zero.</li></ul></div>
<div class="hi"><ul><li>कोई संकेत अधिकतम 3 बार दोहराया जा सकता है; V, L, D कभी नहीं दोहराए जाते।</li><li>छोटा संकेत बड़े से पहले = घटाना, केवल: IV(4), IX(9), XL(40), XC(90), CD(400), CM(900)।</li><li>रोमन पद्धति में शून्य का कोई संकेत नहीं है।</li></ul></div>
<div class="box trap"><span class="en">49 = XLIX (40 + 9), NOT IL. 99 = XCIX, NOT IC.</span><span class="hi">49 = XLIX (40 + 9), IL नहीं। 99 = XCIX, IC नहीं।</span></div>

<h3><span class="en">Types of Numbers</span><span class="hi">संख्याओं के प्रकार</span></h3>
<div class="en"><ul>
<li><b>Natural</b>: 1, 2, 3, … (smallest 1). <b>Whole</b>: 0, 1, 2, … (smallest 0).</li>
<li><b>Prime</b>: exactly 2 factors (2, 3, 5, 7, 11…). 2 is the only even prime. <b>Composite</b>: more than 2 factors (4, 6, 8, 9…). <b>1 is neither prime nor composite.</b></li>
<li><b>Co-prime</b>: HCF = 1 (8 and 15) — need not be prime themselves. <b>Twin primes</b>: primes differing by 2 (3,5), (5,7), (11,13), (17,19), (29,31), (41,43).</li>
<li>Primes 1–100 = <b>25</b>; 1–50 = <b>15</b>; 1–25 = <b>9</b>.</li></ul></div>
<div class="hi"><ul>
<li><b>प्राकृत</b>: 1, 2, 3, … (सबसे छोटी 1)। <b>पूर्ण</b>: 0, 1, 2, … (सबसे छोटी 0)।</li>
<li><b>अभाज्य</b>: ठीक 2 गुणनखंड (2, 3, 5, 7…)। 2 एकमात्र सम अभाज्य। <b>भाज्य</b>: 2 से अधिक गुणनखंड। <b>1 न अभाज्य है, न भाज्य।</b></li>
<li><b>सह-अभाज्य</b>: म.स. = 1 (8 और 15)। <b>जुड़वाँ अभाज्य</b>: 2 के अंतर वाले अभाज्य (3,5), (17,19)…</li>
<li>1–100 में अभाज्य = <b>25</b>; 1–50 में = <b>15</b>।</li></ul></div>

<h3><span class="en">Divisibility Rules</span><span class="hi">विभाज्यता के नियम</span></h3>
<table><tr><th>By / से</th><th>Rule / नियम</th></tr>
<tr><td>2</td><td>Last digit even / अंतिम अंक सम</td></tr>
<tr><td>3</td><td>Sum of digits ÷ 3 / अंकों का योग 3 से विभाज्य</td></tr>
<tr><td>4</td><td>Last two digits ÷ 4 / अंतिम दो अंक 4 से विभाज्य</td></tr>
<tr><td>5</td><td>Last digit 0 or 5</td></tr>
<tr><td>6</td><td>Divisible by both 2 and 3 / 2 और 3 दोनों से</td></tr>
<tr><td>8</td><td>Last three digits ÷ 8 / अंतिम तीन अंक 8 से</td></tr>
<tr><td>9</td><td>Sum of digits ÷ 9 / अंकों का योग 9 से</td></tr>
<tr><td>10</td><td>Last digit 0</td></tr>
<tr><td>11</td><td>(Sum of odd-place digits) − (sum of even-place digits) = 0 or multiple of 11 / विषम स्थानों के अंकों का योग − सम स्थानों का योग = 0 या 11 का गुणज</td></tr></table>
<div class="box example"><span class="en"><b>Example:</b> Is 8,71,563 divisible by 11? From right: odd places 3+5+7 = 15; even places 6+1+8 = 15; difference 0 → Yes.</span><span class="hi"><b>उदाहरण:</b> क्या 8,71,563, 11 से विभाज्य है? दाएँ से विषम स्थान 3+5+7 = 15; सम स्थान 6+1+8 = 15; अंतर 0 → हाँ।</span></div>
<div class="box tip"><span class="en">Smallest/largest number from given digits: smallest → ascending order but never start with 0 (0,3,5,7,9 → 30579); largest → descending (97530).</span><span class="hi">दिए अंकों से सबसे छोटी संख्या: आरोही क्रम, पर 0 से शुरू नहीं (0,3,5,7,9 → 30579); सबसे बड़ी: अवरोही (97530)।</span></div>
<div class="box trap"><span class="en">Count of numbers BETWEEN a and b = b − a − 1 (between 32 and 53 → 20). FROM a TO b inclusive = b − a + 1.</span><span class="hi">a और b के <b>बीच</b> संख्याएँ = b − a − 1 (32 और 53 के बीच → 20)। a से b तक (सम्मिलित) = b − a + 1।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> PV = digit × place; 1 neither prime nor composite; 2 only even prime; 25 primes ≤ 100; no zero in Roman; 11-rule = alternate sum difference.</span><span class="hi"><b>त्वरित स्मरण:</b> स्थानीय मान = अंक × स्थान; 1 न अभाज्य न भाज्य; 2 एकमात्र सम अभाज्य; 100 तक 25 अभाज्य; रोमन में शून्य नहीं; 11 का नियम = एकांतर योग का अंतर।</span></div>
<h3><span class="en">Exam-level Extras: Unit Digits, Trailing Zeros, Recurring Decimals</span><span class="hi">परीक्षा-स्तर: इकाई अंक, अंत के शून्य, आवर्ती दशमलव</span></h3>
<div class="en"><ul>
<li><b>Unit-digit cycles</b> (period 4): 2 → 2,4,8,6; 3 → 3,9,7,1; 7 → 7,9,3,1; 8 → 8,4,2,6. Digits 0,1,5,6 never change; 4 and 9 have period 2. Divide the power by 4 and use the remainder (remainder 0 → last term of the cycle).</li>
<li><b>Trailing zeros of n!</b> = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ … (100! → 20 + 4 = 24).</li>
<li><b>Recurring decimals</b>: 0.ababab… = ab/99; 0.aaa… = a/9; for 2.3636… write 100x − x = 234 → 234/99 = 26/11.</li>
<li><b>Rational</b> = p/q (terminating or recurring decimal). <b>Irrational</b> = non-terminating non-recurring (√2, √12 = 2√3, π). 22/7 is rational — only an approximation of π.</li>
<li><b>Count multiples of k between A and B</b>: (last multiple − first multiple)/k + 1. Largest n-digit number divisible by d = (largest n-digit) − remainder; smallest = (smallest n-digit) + (d − remainder).</li>
<li>(10a + b) − (10b + a) = 9(a − b) → always divisible by 9; their sum = 11(a + b) → divisible by 11.</li>
<li>Remainder trick: if N = 56k + 29, then N ÷ 8 leaves 29 ÷ 8 → 5 (because 56 is a multiple of 8).</li></ul></div>
<div class="hi"><ul>
<li><b>इकाई अंक का चक्र</b> (अवधि 4): 2 → 2,4,8,6; 3 → 3,9,7,1; 7 → 7,9,3,1; 8 → 8,4,2,6। अंक 0,1,5,6 नहीं बदलते; 4 व 9 की अवधि 2। घात को 4 से भाग देकर शेषफल प्रयोग करें (शेष 0 → चक्र का अंतिम पद)।</li>
<li><b>n! के अंत में शून्य</b> = ⌊n/5⌋ + ⌊n/25⌋ + … (100! → 20 + 4 = 24)।</li>
<li><b>आवर्ती दशमलव</b>: 0.ababab… = ab/99; 0.aaa… = a/9; 2.3636… के लिए 100x − x = 234 → 234/99 = 26/11।</li>
<li><b>परिमेय</b> = p/q (सांत या आवर्ती दशमलव)। <b>अपरिमेय</b> = असांत अनावर्ती (√2, √12 = 2√3, π)। 22/7 परिमेय है — π का केवल सन्निकट मान।</li>
<li><b>A और B के बीच k के गुणज</b>: (अंतिम गुणज − प्रथम गुणज)/k + 1। d से विभाज्य सबसे बड़ी n-अंकीय संख्या = (सबसे बड़ी n-अंकीय) − शेषफल; सबसे छोटी = (सबसे छोटी n-अंकीय) + (d − शेषफल)।</li>
<li>(10a + b) − (10b + a) = 9(a − b) → सदैव 9 से विभाज्य; योग = 11(a + b) → 11 से विभाज्य।</li>
<li>शेषफल युक्ति: N = 56k + 29 हो तो N ÷ 8 का शेष = 29 ÷ 8 का शेष = 5 (क्योंकि 56, 8 का गुणज है)।</li></ul></div>
<div class="box trap"><span class="en">Exam options are built from slips: answering 9 instead of 3 for the unit digit (wrong remainder), 20 instead of 24 zeros (forgetting 25 = 5²), 45/100 instead of 45/99 for 0.4545…</span><span class="hi">विकल्प सामान्य गलतियों से बनते हैं: इकाई अंक में गलत शेषफल, 100! में 25 = 5² भूलकर 20 शून्य, 0.4545… को 45/99 के बजाय 45/100 लिखना।</span></div>
`,
      questions: [
        { q: "What is the difference between the place value and the face value of 6 in 56,321?", qh: "56,321 में 6 के स्थानीय मान और अंकित मान का अंतर क्या है?", o: ["6000", "5994", "5996", "6"], a: 1, e: "Place value = 6 × 1000 = 6000; face value = 6. Difference = 6000 − 6 = 5994.", eh: "स्थानीय मान = 6 × 1000 = 6000; अंकित मान = 6। अंतर = 6000 − 6 = 5994।" },
        { q: "Which number is divisible by 11?", qh: "कौन-सी संख्या 11 से विभाज्य है?", o: ["4,53,291", "3,21,547", "9,02,114", "8,71,563"], a: 3, e: "8,71,563: odd places from right 3+5+7 = 15, even places 6+1+8 = 15, difference 0 → divisible. Others give differences 8, 6, 7.", eh: "8,71,563: दाएँ से विषम स्थान 3+5+7 = 15, सम स्थान 6+1+8 = 15, अंतर 0 → विभाज्य। अन्य में अंतर 8, 6, 7 है।" },
        { q: "What is the unit digit of 7<sup>95</sup>?", qh: "7<sup>95</sup> का इकाई अंक क्या है?", o: ["1", "7", "3", "9"], a: 2, e: "Unit digits of powers of 7 repeat in a cycle of 4: 7, 9, 3, 1. 95 ÷ 4 leaves remainder 3 → 3rd term of the cycle = 3.", eh: "7 की घातों के इकाई अंक 4 के चक्र में दोहराते हैं: 7, 9, 3, 1। 95 ÷ 4 का शेषफल 3 → चक्र का तीसरा पद = 3।" },
        { q: "The unit digit of 3<sup>65</sup> × 6<sup>59</sup> × 7<sup>71</sup> is:", qh: "3<sup>65</sup> × 6<sup>59</sup> × 7<sup>71</sup> का इकाई अंक है:", o: ["6", "2", "4", "8"], a: 2, e: "3<sup>65</sup>: 65 ÷ 4 remainder 1 → 3. 6<sup>n</sup> always ends in 6. 7<sup>71</sup>: 71 ÷ 4 remainder 3 → 3. Product of unit digits 3 × 6 × 3 = 54 → unit digit 4.", eh: "3<sup>65</sup>: 65 ÷ 4 शेष 1 → 3। 6<sup>n</sup> का इकाई अंक सदैव 6। 7<sup>71</sup>: 71 ÷ 4 शेष 3 → 3। गुणनफल 3 × 6 × 3 = 54 → इकाई अंक 4।" },
        { q: "How many zeros are there at the end of 100! (factorial 100)?", qh: "100! (100 का क्रमगुणित) के अंत में कितने शून्य हैं?", o: ["20", "10", "24", "25"], a: 2, e: "Each zero needs a factor 2 × 5; 5s are fewer. Number of 5s = ⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24.", eh: "हर शून्य के लिए 2 × 5 चाहिए; 5 कम होते हैं। 5 की संख्या = ⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24।" },
        { q: "Which of the following is an irrational number?", qh: "निम्न में से कौन-सी अपरिमेय संख्या है?", o: ["&radic;12", "0.333…", "22/7", "&radic;(9/16)"], a: 0, e: "√(9/16) = 3/4, 0.333… = 1/3 and 22/7 are rational. √12 = 2√3, a non-terminating non-recurring decimal → irrational.", eh: "√(9/16) = 3/4, 0.333… = 1/3 और 22/7 परिमेय हैं। √12 = 2√3 असांत अनावर्ती दशमलव है → अपरिमेय।" },
        { q: "0.454545… (45 repeating) expressed as a fraction in lowest terms is:", qh: "0.454545… (45 आवर्ती) को न्यूनतम पदों में भिन्न रूप में लिखें:", o: ["5/11", "9/20", "45/100", "4/9"], a: 0, e: "Two digits repeat, so 0.4545… = 45/99 = 5/11 (divide by 9). 45/100 = 0.45 only (terminating).", eh: "दो अंक आवर्ती हैं, अतः 0.4545… = 45/99 = 5/11। 45/100 = केवल 0.45 (सांत)।" },
        { q: "1.222… (2 repeating) as a fraction is:", qh: "1.222… (2 आवर्ती) भिन्न रूप में है:", o: ["6/5", "12/9", "11/9", "111/90"], a: 2, e: "Let x = 1.222…; 10x = 12.222…; subtract: 9x = 11 → x = 11/9.", eh: "माना x = 1.222…; 10x = 12.222…; घटाएँ: 9x = 11 → x = 11/9।" },
        { q: "The largest 4-digit number exactly divisible by 88 is:", qh: "88 से पूर्णतः विभाज्य सबसे बड़ी 4-अंकीय संख्या है:", o: ["9988", "9966", "9944", "9900"], a: 2, e: "9999 ÷ 88 = 113, remainder 55 (88 × 113 = 9944). Largest = 9999 − 55 = 9944.", eh: "9999 ÷ 88 = 113, शेष 55 (88 × 113 = 9944)। सबसे बड़ी = 9999 − 55 = 9944।" },
        { q: "The smallest 6-digit number exactly divisible by 111 is:", qh: "111 से पूर्णतः विभाज्य सबसे छोटी 6-अंकीय संख्या है:", o: ["100002", "100100", "100111", "100011"], a: 3, e: "100000 ÷ 111 = 900, remainder 100 (111 × 900 = 99900). Add 111 − 100 = 11 → 100011 = 111 × 901.", eh: "100000 ÷ 111 = 900, शेष 100। इसमें 111 − 100 = 11 जोड़ें → 100011 = 111 × 901।" },
        { q: "If the 4-digit number 3k52 is divisible by 11, the digit k is:", qh: "यदि 4-अंकीय संख्या 3k52, 11 से विभाज्य है, तो अंक k है:", o: ["6", "4", "3", "9"], a: 0, e: "From the right: odd places 2 + k, even places 5 + 3 = 8. (2 + k) − 8 = 0 → k = 6. Check: 3652 = 11 × 332.", eh: "दाएँ से: विषम स्थान 2 + k, सम स्थान 5 + 3 = 8। (2 + k) − 8 = 0 → k = 6। जाँच: 3652 = 11 × 332।" },
        { q: "How many 3-digit numbers are divisible by 7?", qh: "कितनी 3-अंकीय संख्याएँ 7 से विभाज्य हैं?", o: ["127", "128", "129", "142"], a: 1, e: "First = 105 (7 × 15), last = 994 (7 × 142). Count = 142 − 15 + 1 = 128.", eh: "प्रथम = 105 (7 × 15), अंतिम = 994 (7 × 142)। संख्या = 142 − 15 + 1 = 128।" },
        { q: "The difference between a two-digit number and the number obtained by reversing its digits is always divisible by:", qh: "किसी दो-अंकीय संख्या और उसके अंकों को उलटने से बनी संख्या का अंतर सदैव किससे विभाज्य होता है?", o: ["11", "10", "9", "2"], a: 2, e: "(10a + b) − (10b + a) = 9(a − b) → always a multiple of 9. (The SUM 11(a + b) is a multiple of 11.)", eh: "(10a + b) − (10b + a) = 9(a − b) → सदैव 9 का गुणज। (योग 11(a + b), 11 का गुणज होता है।)" },
        { q: "A number leaves remainder 4 when divided by 6. What remainder will twice the number leave when divided by 6?", qh: "किसी संख्या को 6 से भाग देने पर शेषफल 4 आता है। उस संख्या के दोगुने को 6 से भाग देने पर शेषफल क्या होगा?", o: ["4", "8", "0", "2"], a: 3, e: "n = 6k + 4 → 2n = 12k + 8 = 6(2k + 1) + 2 → remainder 2. (8 cannot be a remainder when dividing by 6.)", eh: "n = 6k + 4 → 2n = 12k + 8 = 6(2k + 1) + 2 → शेषफल 2। (6 से भाग में शेष 8 नहीं हो सकता।)" },
        { q: "The Roman numeral MCMXCIV represents:", qh: "रोमन अंक MCMXCIV किस संख्या को दर्शाता है?", o: ["1994", "2014", "1996", "1904"], a: 0, e: "M = 1000, CM = 900, XC = 90, IV = 4 → 1000 + 900 + 90 + 4 = 1994.", eh: "M = 1000, CM = 900, XC = 90, IV = 4 → 1994।" },
        { q: "How many prime numbers lie between 50 and 100?", qh: "50 और 100 के बीच कितनी अभाज्य संख्याएँ हैं?", o: ["10", "12", "9", "15"], a: 0, e: "53, 59, 61, 67, 71, 73, 79, 83, 89, 97 → 10. (1–50 has 15, 1–100 has 25: 25 − 15 = 10.)", eh: "53, 59, 61, 67, 71, 73, 79, 83, 89, 97 → 10। (1–50 में 15, 1–100 में 25: 25 − 15 = 10।)" }
      ]
    },
    {
      id: "math-operations-hcf-lcm",
      en: "Four Operations, Factors, Multiples, HCF & LCM",
      hi: "चार संक्रियाएँ, गुणनखंड, गुणज, म.स. एवं ल.स.",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> HCF/LCM word problems (bells, tiles, remainders) and BODMAS simplification appear almost every year. Know which one to use: <b>HCF = largest that divides; LCM = smallest that is divisible.</b></p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> म.स./ल.स. के शाब्दिक प्रश्न (घंटियाँ, टाइल्स, शेषफल) और BODMAS सरलीकरण लगभग हर वर्ष आते हैं। <b>म.स. = सबसे बड़ी संख्या जो भाग दे; ल.स. = सबसे छोटी संख्या जो विभाज्य हो।</b></p></div>

<h3><span class="en">Four Operations & BODMAS</span><span class="hi">चार संक्रियाएँ एवं BODMAS</span></h3>
<div class="en"><ul><li>Order: <b>B</b>rackets → <b>O</b>f → <b>D</b>ivision → <b>M</b>ultiplication → <b>A</b>ddition → <b>S</b>ubtraction (D and M left-to-right, A and S left-to-right).</li>
<li>Division check: <b>Dividend = Divisor × Quotient + Remainder</b> (remainder &lt; divisor).</li>
<li>Properties: addition & multiplication are commutative and associative; subtraction and division are not. 0 is additive identity, 1 is multiplicative identity. Division by 0 is not defined.</li></ul></div>
<div class="hi"><ul><li>क्रम: कोष्ठक → का → भाग → गुणा → जोड़ → घटाना।</li>
<li>भाग की जाँच: <b>भाज्य = भाजक × भागफल + शेषफल</b> (शेषफल &lt; भाजक)।</li>
<li>जोड़ व गुणा क्रमविनिमेय व साहचर्य हैं; घटाना व भाग नहीं। 0 योज्य तत्समक, 1 गुणात्मक तत्समक। 0 से भाग परिभाषित नहीं।</li></ul></div>
<div class="box example"><span class="en">25 × 4 ÷ 5 + 3 − 2 → 100 ÷ 5 = 20 → 20 + 3 − 2 = <b>21</b>.</span><span class="hi">25 × 4 ÷ 5 + 3 − 2 → 100 ÷ 5 = 20 → 20 + 3 − 2 = <b>21</b>।</span></div>

<h3><span class="en">Factors & Multiples</span><span class="hi">गुणनखंड एवं गुणज</span></h3>
<div class="en"><ul><li><b>Factor</b> divides exactly; factors are finite; 1 is a factor of every number; every number is a factor of itself.</li><li><b>Multiple</b>: infinite; the first multiple of a number is the number itself.</li><li>Number of factors: write prime factorisation a<sup>p</sup> × b<sup>q</sup> → (p+1)(q+1). 36 = 2<sup>2</sup> × 3<sup>2</sup> → 3 × 3 = 9 factors.</li><li><b>Perfect number</b>: sum of factors (excluding itself) = number (6, 28).</li></ul></div>
<div class="hi"><ul><li><b>गुणनखंड</b> पूर्णतः भाग देता है; सीमित होते हैं; 1 हर संख्या का गुणनखंड है।</li><li><b>गुणज</b> अनंत होते हैं; पहला गुणज संख्या स्वयं होती है।</li><li>गुणनखंडों की संख्या: a<sup>p</sup> × b<sup>q</sup> → (p+1)(q+1)। 36 = 2<sup>2</sup> × 3<sup>2</sup> → 9 गुणनखंड।</li><li><b>पूर्ण संख्या (Perfect)</b>: स्वयं को छोड़ गुणनखंडों का योग = संख्या (6, 28)।</li></ul></div>

<h3><span class="en">HCF & LCM — Formulas</span><span class="hi">म.स. एवं ल.स. — सूत्र</span></h3>
<table><tr><th>Rule / नियम</th><th>Formula / सूत्र</th></tr>
<tr><td>Two numbers / दो संख्याएँ</td><td>HCF × LCM = Product of numbers</td></tr>
<tr><td>Co-primes / सह-अभाज्य</td><td>HCF = 1, LCM = product</td></tr>
<tr><td>Fractions / भिन्न</td><td>HCF = HCF(num)/LCM(den); LCM = LCM(num)/HCF(den)</td></tr>
<tr><td>Always / सदैव</td><td>HCF ≤ each number ≤ LCM; HCF divides LCM</td></tr></table>

<h3><span class="en">Word-problem Patterns</span><span class="hi">शाब्दिक प्रश्नों के प्रकार</span></h3>
<div class="en"><ul>
<li>Greatest number dividing a, b leaving <b>same remainder r</b> → HCF(a − r, b − r).</li>
<li>Smallest number which divided by a, b, c leaves <b>remainder r</b> → LCM(a,b,c) + r.</li>
<li>Bells/lights/runners meeting together again → <b>LCM</b>.</li>
<li>Largest tile / longest tape / maximum students in equal rows → <b>HCF</b>.</li>
<li>Least number to be <b>added</b> to N to be divisible by d → d − remainder; to be <b>subtracted</b> → remainder.</li></ul></div>
<div class="hi"><ul>
<li>a, b को भाग देकर <b>समान शेष r</b> छोड़ने वाली सबसे बड़ी संख्या → म.स.(a − r, b − r)।</li>
<li>a, b, c से भाग देने पर <b>शेष r</b> छोड़ने वाली सबसे छोटी संख्या → ल.स.(a,b,c) + r।</li>
<li>घंटियाँ/बत्तियाँ फिर एक साथ → <b>ल.स.</b>।</li>
<li>सबसे बड़ी टाइल / सबसे लंबा फीता → <b>म.स.</b>।</li>
<li>N में <b>जोड़ी</b> जाने वाली न्यूनतम संख्या → d − शेष; <b>घटाई</b> जाने वाली → शेष।</li></ul></div>
<div class="box example"><span class="en"><b>Example:</b> Greatest number dividing 43 and 91 leaving remainder 7 → HCF(36, 84). 36 = 2²×3², 84 = 2²×3×7 → HCF = 2²×3 = <b>12</b>.</span><span class="hi"><b>उदाहरण:</b> 43 और 91 को भाग देकर शेष 7 छोड़ने वाली सबसे बड़ी संख्या → म.स.(36, 84) = <b>12</b>।</span></div>
<div class="box tip"><span class="en">Shortcut: For HCF use repeated division (larger ÷ smaller, then divisor ÷ remainder) — fast for big numbers.</span><span class="hi">शॉर्टकट: म.स. के लिए लगातार भाग विधि (बड़ी ÷ छोटी, फिर भाजक ÷ शेष) — बड़ी संख्याओं में तेज़।</span></div>
<div class="box trap"><span class="en">HCF × LCM = product works only for TWO numbers, not three.</span><span class="hi">म.स. × ल.स. = गुणनफल केवल दो संख्याओं के लिए सही है, तीन के लिए नहीं।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> BODMAS; Dividend = Divisor × Quotient + Remainder; HCF divides, LCM is divided; together-again → LCM; largest-equal-piece → HCF; HCF×LCM = product (2 numbers).</span><span class="hi"><b>त्वरित स्मरण:</b> BODMAS; भाज्य = भाजक × भागफल + शेष; एक साथ फिर → ल.स.; सबसे बड़ा बराबर टुकड़ा → म.स.; म.स.×ल.स. = गुणनफल (2 संख्याएँ)।</span></div>
<h3><span class="en">Exam-level Extras: Divisor Counting, HCF/LCM of Fractions, Remainder Problems</span><span class="hi">परीक्षा-स्तर: भाजकों की संख्या, भिन्नों का म.स./ल.स., शेषफल प्रश्न</span></h3>
<div class="en"><ul>
<li>If N = p<sup>a</sup> × q<sup>b</sup> × r<sup>c</sup> (prime factorisation): <b>number of divisors</b> (including 1 and N) = (a+1)(b+1)(c+1). 120 = 2³·3·5 → 4·2·2 = 16. <b>Sum of divisors</b> = (1+p+…+p<sup>a</sup>)(1+q+…+q<sup>b</sup>)…</li>
<li><b>Even divisors</b>: fix at least one 2 → a × (b+1)(c+1). Odd divisors: drop the power of 2 → (b+1)(c+1).</li>
<li><b>HCF of fractions</b> = HCF of numerators / LCM of denominators. <b>LCM of fractions</b> = LCM of numerators / HCF of denominators.</li>
<li>Numbers in ratio a : b with HCF h → numbers ha, hb; LCM = h·a·b (a, b co-prime).</li>
<li>Greatest number dividing x, y, z leaving remainders r₁, r₂, r₃ = HCF(x − r₁, y − r₂, z − r₃). Leaving the <i>same</i> remainder = HCF of the differences.</li>
<li>Least number which, divided by a, b, c, leaves remainder r in each case = LCM + r. If it must also be divisible by d: test LCM·k + r for k = 1, 2, 3…</li>
<li>Smallest perfect square divisible by given numbers: take the LCM and make every prime power even.</li>
<li>Division: Dividend = Divisor × Quotient + Remainder. Bells/lights together in time T: (T ÷ LCM) + 1 times including the start.</li>
<li>BODMAS: "of" is done before ÷ and ×: 48 ÷ 12 × [6 − (4 − 2 of 3)] = 4 × 8 = 32.</li></ul></div>
<div class="hi"><ul>
<li>यदि N = p<sup>a</sup> × q<sup>b</sup> × r<sup>c</sup>: <b>भाजकों की संख्या</b> (1 व N सहित) = (a+1)(b+1)(c+1)। 120 = 2³·3·5 → 16। <b>भाजकों का योग</b> = (1+p+…+p<sup>a</sup>)(1+q+…+q<sup>b</sup>)…</li>
<li><b>सम भाजक</b>: कम-से-कम एक 2 लें → a × (b+1)(c+1)। विषम भाजक: 2 की घात हटा दें।</li>
<li><b>भिन्नों का म.स.</b> = अंशों का म.स. / हरों का ल.स.। <b>भिन्नों का ल.स.</b> = अंशों का ल.स. / हरों का म.स.।</li>
<li>a : b अनुपात व म.स. h → संख्याएँ ha, hb; ल.स. = h·a·b।</li>
<li>x, y, z को भाग देकर शेष r₁, r₂, r₃ छोड़ने वाली सबसे बड़ी संख्या = म.स.(x − r₁, y − r₂, z − r₃)।</li>
<li>a, b, c से भाग देने पर हर बार शेष r छोड़ने वाली सबसे छोटी संख्या = ल.स. + r। यदि d से विभाज्य भी हो: ल.स.·k + r को k = 1, 2, 3… पर जाँचें।</li>
<li>दी गई संख्याओं से विभाज्य सबसे छोटा पूर्ण वर्ग: ल.स. लेकर हर अभाज्य की घात सम बनाएँ।</li>
<li>भाज्य = भाजक × भागफल + शेषफल। घंटियाँ T समय में साथ बजें: (T ÷ ल.स.) + 1 बार (आरंभ सहित)।</li>
<li>BODMAS: "का (of)" ÷ और × से पहले।</li></ul></div>
`,
      questions: [
        { q: "The product of two numbers is 2160 and their HCF is 12. Their LCM is:", qh: "दो संख्याओं का गुणनफल 2160 और म.स. 12 है। उनका ल.स. है:", o: ["160", "216", "144", "180"], a: 3, e: "LCM = Product ÷ HCF = 2160 ÷ 12 = 180.", eh: "ल.स. = गुणनफल ÷ म.स. = 2160 ÷ 12 = 180।" },
        { q: "The greatest number that divides 43 and 91 leaving remainder 7 in each case is:", qh: "वह सबसे बड़ी संख्या जो 43 और 91 को भाग देने पर प्रत्येक में 7 शेष छोड़े:", o: ["6", "12", "7", "18"], a: 1, e: "Subtract remainder: 43 − 7 = 36, 91 − 7 = 84. HCF(36, 84) = 12. (Also 12 > 7, valid.)", eh: "शेष घटाएँ: 36 और 84। म.स.(36, 84) = 12। (12 > 7, अतः मान्य।)" },
        { q: "How many factors does 36 have?", qh: "36 के कितने गुणनखंड हैं?", o: ["9", "8", "6", "12"], a: 0, e: "36 = 2²×3² → (2+1)(2+1) = 9. List: 1, 2, 3, 4, 6, 9, 12, 18, 36.", eh: "36 = 2²×3² → (2+1)(2+1) = 9। सूची: 1, 2, 3, 4, 6, 9, 12, 18, 36।" },
        { q: "The number of divisors of 360, including 1 and 360, is:", qh: "1 और 360 सहित 360 के भाजकों की संख्या है:", o: ["12", "18", "24", "36"], a: 2, e: "360 = 2³ × 3² × 5¹ → (3+1)(2+1)(1+1) = 4 × 3 × 2 = 24.", eh: "360 = 2³ × 3² × 5¹ → (3+1)(2+1)(1+1) = 24।" },
        { q: "The sum of all the divisors of 36 is:", qh: "36 के सभी भाजकों का योग है:", o: ["55", "91", "90", "78"], a: 1, e: "36 = 2² × 3² → sum = (1 + 2 + 4)(1 + 3 + 9) = 7 × 13 = 91. Check: 1+2+3+4+6+9+12+18+36 = 91.", eh: "36 = 2² × 3² → योग = (1 + 2 + 4)(1 + 3 + 9) = 7 × 13 = 91।" },
        { q: "How many even divisors does 72 have?", qh: "72 के कितने सम भाजक हैं?", o: ["12", "6", "9", "8"], a: 2, e: "72 = 2³ × 3². Total divisors = 4 × 3 = 12. Odd divisors (no 2) = 3 (1, 3, 9). Even = 12 − 3 = 9.", eh: "72 = 2³ × 3²। कुल भाजक = 4 × 3 = 12। विषम भाजक = 3 (1, 3, 9)। सम = 12 − 3 = 9।" },
        { q: "The HCF of the fractions 2/3, 4/9 and 8/15 is:", qh: "भिन्नों 2/3, 4/9 और 8/15 का म.स. है:", o: ["8/3", "2/45", "2/3", "8/45"], a: 1, e: "HCF of fractions = HCF(2, 4, 8) / LCM(3, 9, 15) = 2/45. (8/3 is their LCM = LCM of numerators / HCF of denominators.)", eh: "भिन्नों का म.स. = म.स.(2, 4, 8) / ल.स.(3, 9, 15) = 2/45। (8/3 इनका ल.स. है।)" },
        { q: "Two numbers are in the ratio 3 : 4 and their HCF is 5. Their LCM is:", qh: "दो संख्याएँ 3 : 4 के अनुपात में हैं और उनका म.स. 5 है। उनका ल.स. है:", o: ["20", "35", "60", "12"], a: 2, e: "Numbers = 15 and 20. LCM = 5 × 3 × 4 = 60. Check: 15 × 20 = 300 = HCF × LCM = 5 × 60.", eh: "संख्याएँ = 15 और 20। ल.स. = 5 × 3 × 4 = 60। जाँच: 15 × 20 = 300 = 5 × 60।" },
        { q: "The LCM of two numbers is 14 times their HCF, and HCF + LCM = 600. If one number is 280, the other is:", qh: "दो संख्याओं का ल.स. उनके म.स. का 14 गुना है तथा म.स. + ल.स. = 600। यदि एक संख्या 280 है, तो दूसरी है:", o: ["40", "80", "120", "560"], a: 1, e: "HCF = h, LCM = 14h → 15h = 600 → h = 40, LCM = 560. Other = HCF × LCM / 280 = 40 × 560 / 280 = 80.", eh: "म.स. = h, ल.स. = 14h → 15h = 600 → h = 40, ल.स. = 560। दूसरी = 40 × 560 / 280 = 80।" },
        { q: "The least number which when divided by 12, 15, 20 and 54 leaves remainder 8 in each case is:", qh: "वह सबसे छोटी संख्या जिसे 12, 15, 20 और 54 से भाग देने पर प्रत्येक दशा में शेषफल 8 बचे:", o: ["540", "532", "548", "1088"], a: 2, e: "LCM(12, 15, 20, 54) = 2² × 3³ × 5 = 540. Required = 540 + 8 = 548.", eh: "ल.स.(12, 15, 20, 54) = 2² × 3³ × 5 = 540। अभीष्ट = 540 + 8 = 548।" },
        { q: "The greatest number which divides 1657 and 2037 leaving remainders 6 and 5 respectively is:", qh: "वह सबसे बड़ी संख्या जो 1657 और 2037 को भाग देने पर क्रमशः 6 और 5 शेष छोड़े:", o: ["123", "235", "305", "127"], a: 3, e: "Required = HCF(1657 − 6, 2037 − 5) = HCF(1651, 2032). 2032 − 1651 = 381; 1651 = 4 × 381 + 127; 381 = 3 × 127 → HCF = 127.", eh: "अभीष्ट = म.स.(1651, 2032)। 2032 − 1651 = 381; 1651 = 4 × 381 + 127; 381 = 3 × 127 → म.स. = 127।" },
        { q: "The least number which leaves remainder 3 when divided by 5, 6, 7 or 8, but is exactly divisible by 9, is:", qh: "वह सबसे छोटी संख्या जो 5, 6, 7 या 8 से भाग देने पर 3 शेष छोड़े परंतु 9 से पूर्णतः विभाज्य हो:", o: ["1677", "1683", "2523", "843"], a: 1, e: "LCM(5, 6, 7, 8) = 840. Numbers: 840k + 3. k = 1 → 843 (digit sum 15, not ÷ 9); k = 2 → 1683 (digit sum 18 ✓). Answer 1683.", eh: "ल.स. = 840। संख्याएँ 840k + 3। k = 1 → 843 (अंक-योग 15, 9 से नहीं); k = 2 → 1683 (अंक-योग 18 ✓)।" },
        { q: "The smallest perfect square that is divisible by each of 6, 9 and 15 is:", qh: "6, 9 और 15 प्रत्येक से विभाज्य सबसे छोटा पूर्ण वर्ग है:", o: ["900", "90", "3600", "8100"], a: 0, e: "LCM = 90 = 2 × 3² × 5. Make every exponent even: multiply by 2 × 5 = 10 → 900 = 30².", eh: "ल.स. = 90 = 2 × 3² × 5। हर घात सम करें: 2 × 5 = 10 से गुणा → 900 = 30²।" },
        { q: "Simplify: 48 ÷ 12 × [6 − (4 − 2 of 3)]", qh: "सरल करें: 48 ÷ 12 × [6 − (4 − 3 का 2)]", o: ["1/2", "16", "8", "32"], a: 3, e: "'of' first: 2 of 3 = 6. (4 − 6) = −2. [6 − (−2)] = 8. Then left to right: 48 ÷ 12 = 4; 4 × 8 = 32. (1/2 comes from wrongly doing 12 × 8 first.)", eh: "पहले 'का': 3 का 2 = 6। (4 − 6) = −2। [6 − (−2)] = 8। फिर बाएँ से दाएँ: 48 ÷ 12 = 4; 4 × 8 = 32।" },
        { q: "A number when divided by 56 leaves remainder 29. What remainder will it leave when divided by 8?", qh: "एक संख्या को 56 से भाग देने पर शेष 29 बचता है। उसे 8 से भाग देने पर शेषफल क्या होगा?", o: ["5", "3", "1", "7"], a: 0, e: "N = 56k + 29. 56k is divisible by 8, so remainder = 29 ÷ 8 → 5.", eh: "N = 56k + 29। 56k, 8 से विभाज्य है, अतः शेष = 29 ÷ 8 का शेष = 5।" },
        { q: "In a division sum the divisor is 10 times the quotient and 5 times the remainder. If the remainder is 46, the dividend is:", qh: "एक भाग के प्रश्न में भाजक, भागफल का 10 गुना और शेषफल का 5 गुना है। यदि शेषफल 46 है, तो भाज्य है:", o: ["4646", "5336", "5290", "2356"], a: 1, e: "Divisor = 5 × 46 = 230; quotient = 230 ÷ 10 = 23. Dividend = 230 × 23 + 46 = 5290 + 46 = 5336.", eh: "भाजक = 5 × 46 = 230; भागफल = 23। भाज्य = 230 × 23 + 46 = 5336।" },
        { q: "Six bells toll together and then at intervals of 2, 4, 6, 8, 10 and 12 seconds. In 30 minutes, how many times do they toll together (including the first time)?", qh: "छह घंटियाँ एक साथ बजती हैं, फिर 2, 4, 6, 8, 10 और 12 सेकंड के अंतराल पर बजती हैं। 30 मिनट में वे कितनी बार एक साथ बजेंगी (पहली बार सहित)?", o: ["15", "30", "16", "4"], a: 2, e: "LCM = 120 s = 2 min. In 30 min: 30 ÷ 2 = 15 times after the start, plus the first toll → 16.", eh: "ल.स. = 120 सेकंड = 2 मिनट। 30 मिनट में 15 बार, आरंभ वाली बार जोड़कर 16।" }
      ]
    },
    {
      id: "math-fractions",
      en: "Fractions & Decimals",
      hi: "भिन्न एवं दशमलव",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Fractions are the single biggest source of children's misconceptions, so HTET asks both computation (comparison, operations, conversion) and pedagogy-based error questions (e.g., 1/2 + 1/3 = 2/5).</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> भिन्न बच्चों की भ्रांतियों का सबसे बड़ा स्रोत है, इसलिए HTET में गणना (तुलना, संक्रियाएँ, रूपांतरण) तथा त्रुटि-आधारित प्रश्न (जैसे 1/2 + 1/3 = 2/5) दोनों पूछे जाते हैं।</p></div>

<h3><span class="en">Types of Fractions</span><span class="hi">भिन्नों के प्रकार</span></h3>
<table><tr><th>Type / प्रकार</th><th>Meaning / अर्थ</th><th>Example</th></tr>
<tr><td>Proper / उचित</td><td>Numerator &lt; Denominator</td><td>3/5</td></tr>
<tr><td>Improper / अनुचित</td><td>Numerator ≥ Denominator</td><td>7/4</td></tr>
<tr><td>Mixed / मिश्रित</td><td>Whole + proper</td><td>2 1/3</td></tr>
<tr><td>Unit / इकाई</td><td>Numerator = 1</td><td>1/9</td></tr>
<tr><td>Like / समान</td><td>Same denominator / समान हर</td><td>3/7, 5/7</td></tr>
<tr><td>Unlike / असमान</td><td>Different denominators</td><td>1/2, 2/3</td></tr>
<tr><td>Equivalent / तुल्य</td><td>Same value</td><td>2/3 = 4/6 = 10/15</td></tr>
<tr><td>Decimal fraction / दशमलव भिन्न</td><td>Denominator 10, 100, …</td><td>7/10</td></tr></table>

<h3><span class="en">Operations</span><span class="hi">संक्रियाएँ</span></h3>
<div class="en"><ul>
<li><b>Add/Subtract:</b> make denominators equal (LCM), then add numerators. 1/2 + 1/3 = 3/6 + 2/6 = 5/6.</li>
<li><b>Multiply:</b> numerator × numerator, denominator × denominator. "of" means ×.</li>
<li><b>Divide:</b> multiply by the reciprocal. 3/4 ÷ 1/2 = 3/4 × 2 = 3/2.</li>
<li><b>Mixed → improper:</b> (whole × den + num)/den. 5 2/7 = (35+2)/7 = 37/7.</li>
<li><b>Reciprocal</b> of a/b is b/a; convert mixed numbers first (3 1/3 = 10/3 → 3/10). 0 has no reciprocal.</li></ul></div>
<div class="hi"><ul>
<li><b>जोड़/घटाना:</b> हर समान करें (ल.स.), फिर अंश जोड़ें। 1/2 + 1/3 = 3/6 + 2/6 = 5/6।</li>
<li><b>गुणा:</b> अंश × अंश, हर × हर। "का" अर्थात् ×।</li>
<li><b>भाग:</b> व्युत्क्रम से गुणा। 3/4 ÷ 1/2 = 3/2।</li>
<li><b>मिश्रित → अनुचित:</b> (पूर्ण × हर + अंश)/हर। 5 2/7 = 37/7।</li>
<li>a/b का <b>व्युत्क्रम</b> b/a; मिश्रित को पहले अनुचित बनाएँ (3 1/3 = 10/3 → 3/10)। 0 का व्युत्क्रम नहीं।</li></ul></div>

<h3><span class="en">Comparing Fractions</span><span class="hi">भिन्नों की तुलना</span></h3>
<div class="en"><ul><li>Same denominator → bigger numerator is bigger. Same numerator → smaller denominator is bigger (1/3 > 1/5).</li><li>Otherwise cross-multiply: a/b vs c/d → compare a×d and b×c; or convert to decimals.</li></ul></div>
<div class="hi"><ul><li>समान हर → बड़ा अंश बड़ा। समान अंश → छोटा हर बड़ा (1/3 > 1/5)।</li><li>अन्यथा तिर्यक गुणा: a/b बनाम c/d → a×d और b×c की तुलना; या दशमलव में बदलें।</li></ul></div>
<div class="box example"><span class="en"><b>Example:</b> Largest of 3/5, 5/8, 2/3, 7/12 → 0.6, 0.625, 0.667, 0.583 → <b>2/3</b>.</span><span class="hi"><b>उदाहरण:</b> 3/5, 5/8, 2/3, 7/12 में सबसे बड़ी → 0.6, 0.625, 0.667, 0.583 → <b>2/3</b>।</span></div>

<h3><span class="en">Decimals</span><span class="hi">दशमलव</span></h3>
<div class="en"><ul>
<li><b>Add/Subtract:</b> line up the decimal points; fill blanks with zeros.</li>
<li><b>Multiply:</b> multiply as whole numbers; decimal places in answer = total places in both (0.2 × 0.03: 2 × 3 = 6, 3 places → 0.006).</li>
<li><b>Divide:</b> make the divisor whole by shifting both points equally (7.5 ÷ 0.25 = 750 ÷ 25 = 30).</li>
<li><b>Decimal → fraction:</b> 0.75 = 75/100 = 3/4. Fraction → decimal: divide (3/8 = 0.375).</li></ul></div>
<div class="hi"><ul>
<li><b>जोड़/घटाना:</b> दशमलव बिंदु एक सीध में रखें; रिक्त स्थानों में शून्य।</li>
<li><b>गुणा:</b> पूर्ण संख्या की तरह गुणा करें; उत्तर में दशमलव स्थान = दोनों के कुल स्थान (0.2 × 0.03 = 0.006)।</li>
<li><b>भाग:</b> भाजक को पूर्ण बनाने हेतु दोनों में बिंदु बराबर खिसकाएँ (7.5 ÷ 0.25 = 750 ÷ 25 = 30)।</li>
<li><b>दशमलव → भिन्न:</b> 0.75 = 75/100 = 3/4।</li></ul></div>
<table><tr><th>Fraction</th><td>1/2</td><td>1/4</td><td>3/4</td><td>1/5</td><td>1/8</td><td>3/8</td><td>1/3</td></tr><tr><th>Decimal</th><td>0.5</td><td>0.25</td><td>0.75</td><td>0.2</td><td>0.125</td><td>0.375</td><td>0.333…</td></tr></table>
<div class="box trap"><span class="en"><b>Common errors:</b> 1/2 + 1/3 = 2/5 (adding numerators & denominators); 0.25 > 0.5 "because 25 > 5" (treating decimals as whole numbers); 0.5 × 0.5 = 2.5 (wrong decimal places — it is 0.25).</span><span class="hi"><b>सामान्य त्रुटियाँ:</b> 1/2 + 1/3 = 2/5 (अंश व हर अलग जोड़ना); 0.25 > 0.5 "क्योंकि 25 > 5" (दशमलव को पूर्ण संख्या मानना); 0.5 × 0.5 = 2.5 (सही 0.25)।</span></div>
<div class="box tip"><span class="en">Teach fractions with paper folding, fraction strips and sharing food (roti/pizza) — part-of-whole and part-of-collection before symbols.</span><span class="hi">भिन्न को कागज़ मोड़ने, भिन्न पट्टियों और रोटी/पिज़्ज़ा बाँटने से पढ़ाएँ — चिह्नों से पहले पूर्ण का भाग व समूह का भाग।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> add → LCM of denominators; multiply → straight across; divide → flip & multiply; decimal places add in multiplication; compare by cross-multiplying.</span><span class="hi"><b>त्वरित स्मरण:</b> जोड़ → हरों का ल.स.; गुणा → सीधे; भाग → उलटकर गुणा; गुणा में दशमलव स्थान जुड़ते हैं; तुलना → तिर्यक गुणा।</span></div>
<h3><span class="en">Exam-level Simplification Tricks</span><span class="hi">परीक्षा-स्तर सरलीकरण युक्तियाँ</span></h3>
<div class="en"><ul>
<li><b>Continued fraction</b>: start from the bottom. 1 + 1/(1 + 1/(1 + 1/2)) → 3/2 → 5/3 → 8/5.</li>
<li><b>Identities with decimals</b>: (a² − b²)/(a − b) = a + b; (a³ + b³)/(a² − ab + b²) = a + b; (a³ − b³)/(a² + ab + b²) = a − b.</li>
<li><b>Telescoping</b>: 1/(n(n+1)) = 1/n − 1/(n+1) → 1/(1·2) + … + 1/(9·10) = 1 − 1/10 = 9/10. (1 − 1/2)(1 − 1/3)…(1 − 1/n) = 1/n.</li>
<li><b>Recurring decimals</b>: 0.aaa… = a/9; 0.abab… = ab/99; 2.3636… = (236 − 2)/99 = 26/11.</li>
<li><b>Decimal division</b>: make the divisor whole — 0.0036 ÷ 0.12 = 0.36 ÷ 12 = 0.03.</li>
<li><b>"Of" before ÷</b>: 3/4 ÷ 2/3 of 9/16 = 3/4 ÷ 3/8 = 2.</li>
<li><b>Successive parts</b>: spend 1/3, then 1/4 of the <i>remainder</i> → left = 2/3 × 3/4 = 1/2 (NOT 1 − 1/3 − 1/4).</li></ul></div>
<div class="hi"><ul>
<li><b>सतत भिन्न</b>: नीचे से शुरू करें। 1 + 1/(1 + 1/(1 + 1/2)) → 3/2 → 5/3 → 8/5।</li>
<li><b>सर्वसमिकाएँ</b>: (a² − b²)/(a − b) = a + b; (a³ + b³)/(a² − ab + b²) = a + b।</li>
<li><b>दूरबीनी योग</b>: 1/(n(n+1)) = 1/n − 1/(n+1) → 1/(1·2) + … + 1/(9·10) = 9/10। (1 − 1/2)(1 − 1/3)…(1 − 1/n) = 1/n।</li>
<li><b>आवर्ती दशमलव</b>: 0.aaa… = a/9; 0.abab… = ab/99; 2.3636… = 26/11।</li>
<li><b>दशमलव भाग</b>: भाजक को पूर्णांक बनाएँ — 0.0036 ÷ 0.12 = 0.36 ÷ 12 = 0.03।</li>
<li><b>"का" ÷ से पहले</b>: 3/4 ÷ 9/16 का 2/3 = 3/4 ÷ 3/8 = 2।</li>
<li><b>क्रमिक भाग</b>: 1/3 खर्च, फिर <i>शेष</i> का 1/4 → बचा = 2/3 × 3/4 = 1/2 (1 − 1/3 − 1/4 नहीं)।</li></ul></div>
`,
      questions: [
        { q: "Find 3/4 of 2/5 of 60.", qh: "60 के 2/5 का 3/4 ज्ञात कीजिए।", o: ["24", "18", "12", "20"], a: 1, e: "2/5 of 60 = 24; 3/4 of 24 = 18.", eh: "60 का 2/5 = 24; 24 का 3/4 = 18।" },
        { q: "7.5 ÷ 0.25 = ?", qh: "7.5 ÷ 0.25 = ?", o: ["3", "30", "0.3", "300"], a: 1, e: "Multiply both by 100: 750 ÷ 25 = 30.", eh: "दोनों को 100 से गुणा: 750 ÷ 25 = 30।" },
        { q: "Arrange in ascending order: 0.5, 0.05, 0.505, 0.055", qh: "आरोही क्रम में लिखें: 0.5, 0.05, 0.505, 0.055", o: ["0.5, 0.05, 0.505, 0.055", "0.055, 0.05, 0.5, 0.505", "0.505, 0.5, 0.055, 0.05", "0.05, 0.055, 0.5, 0.505"], a: 3, e: "Make 3 decimal places: 0.500, 0.050, 0.505, 0.055 → 0.050 < 0.055 < 0.500 < 0.505.", eh: "तीन दशमलव स्थान बनाएँ: 0.500, 0.050, 0.505, 0.055 → 0.050 < 0.055 < 0.500 < 0.505।" },
        { q: "The value of 1 + 1 / [1 + 1 / (1 + 1/2)] is:", qh: "1 + 1 / [1 + 1 / (1 + 1/2)] का मान है:", o: ["5/3", "3/2", "13/8", "8/5"], a: 3, e: "Innermost: 1 + 1/2 = 3/2. Next: 1 + 1/(3/2) = 1 + 2/3 = 5/3. Outer: 1 + 1/(5/3) = 1 + 3/5 = 8/5.", eh: "सबसे भीतर: 1 + 1/2 = 3/2। फिर 1 + 2/3 = 5/3। बाहर: 1 + 3/5 = 8/5।" },
        { q: "0.333… + 0.444… (both recurring) equals:", qh: "0.333… + 0.444… (दोनों आवर्ती) बराबर है:", o: ["7/9", "77/100", "7/10", "0.77"], a: 0, e: "0.333… = 3/9 and 0.444… = 4/9 → sum = 7/9 = 0.777… (0.77 and 77/100 are terminating, hence wrong).", eh: "0.333… = 3/9, 0.444… = 4/9 → योग = 7/9 = 0.777… (0.77 सांत है, अतः गलत)।" },
        { q: "(3.5 × 3.5 − 1.5 × 1.5) ÷ (3.5 − 1.5) = ?", qh: "(3.5 × 3.5 − 1.5 × 1.5) ÷ (3.5 − 1.5) = ?", o: ["2", "5", "4", "3.5"], a: 1, e: "(a² − b²)/(a − b) = a + b = 3.5 + 1.5 = 5.", eh: "(a² − b²)/(a − b) = a + b = 3.5 + 1.5 = 5।" },
        { q: "(0.75 × 0.75 × 0.75 + 0.25 × 0.25 × 0.25) ÷ (0.75 × 0.75 − 0.75 × 0.25 + 0.25 × 0.25) = ?", qh: "(0.75 × 0.75 × 0.75 + 0.25 × 0.25 × 0.25) ÷ (0.75 × 0.75 − 0.75 × 0.25 + 0.25 × 0.25) = ?", o: ["0.5", "0.25", "1", "1.5"], a: 2, e: "a³ + b³ = (a + b)(a² − ab + b²), so the expression = a + b = 0.75 + 0.25 = 1.", eh: "a³ + b³ = (a + b)(a² − ab + b²), अतः व्यंजक = a + b = 1।" },
        { q: "What fraction of an hour is 45 seconds?", qh: "45 सेकंड एक घंटे का कौन-सा भाग है?", o: ["3/4", "1/60", "3/400", "1/80"], a: 3, e: "1 hour = 3600 s. 45/3600 = 1/80. (3/4 is the fraction of a MINUTE.)", eh: "1 घंटा = 3600 सेकंड। 45/3600 = 1/80। (3/4 एक मिनट का भाग है।)" },
        { q: "If 2/5 of a number is 48, then 5/8 of that number is:", qh: "यदि किसी संख्या का 2/5 भाग 48 है, तो उसका 5/8 भाग है:", o: ["75", "120", "30", "60"], a: 0, e: "Number = 48 × 5/2 = 120. 5/8 of 120 = 75.", eh: "संख्या = 48 × 5/2 = 120। 120 का 5/8 = 75।" },
        { q: "A man spends 1/3 of his salary on rent and 1/4 of the remaining on food. He is left with ₹9,000. His salary is:", qh: "एक व्यक्ति वेतन का 1/3 किराए पर और शेष का 1/4 भोजन पर खर्च करता है। उसके पास ₹9,000 बचते हैं। उसका वेतन है:", o: ["₹27,000", "₹18,000", "₹36,000", "₹21,600"], a: 1, e: "After rent: 2/3 S. Food = 1/4 of that → left = 3/4 × 2/3 S = 1/2 S = 9000 → S = ₹18,000. (₹21,600 comes from wrongly using 1 − 1/3 − 1/4.)", eh: "किराए के बाद 2/3 S। उसका 1/4 भोजन → बचा = 3/4 × 2/3 S = S/2 = 9000 → S = ₹18,000।" },
        { q: "1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(9×10) = ?", qh: "1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(9×10) = ?", o: ["1/10", "1", "9/10", "10/11"], a: 2, e: "1/(n(n+1)) = 1/n − 1/(n+1). Sum telescopes: (1 − 1/2) + (1/2 − 1/3) + … + (1/9 − 1/10) = 1 − 1/10 = 9/10.", eh: "1/(n(n+1)) = 1/n − 1/(n+1)। बीच के पद कट जाते हैं: 1 − 1/10 = 9/10।" },
        { q: "(1 − 1/2)(1 − 1/3)(1 − 1/4) … (1 − 1/20) = ?", qh: "(1 − 1/2)(1 − 1/3)(1 − 1/4) … (1 − 1/20) = ?", o: ["1/20", "19/20", "1/2", "1/19"], a: 0, e: "= (1/2)(2/3)(3/4)…(19/20). Every numerator cancels the previous denominator → 1/20.", eh: "= (1/2)(2/3)(3/4)…(19/20)। सब कटकर 1/20 बचता है।" },
        { q: "0.0036 ÷ 0.12 = ?", qh: "0.0036 ÷ 0.12 = ?", o: ["0.3", "0.003", "0.03", "3"], a: 2, e: "Multiply both by 100: 0.36 ÷ 12 = 0.03.", eh: "दोनों को 100 से गुणा: 0.36 ÷ 12 = 0.03।" },
        { q: "2.3636… (36 repeating) as a fraction is:", qh: "2.3636… (36 आवर्ती) भिन्न रूप में है:", o: ["2 36/100", "26/11", "236/99", "13/6"], a: 1, e: "x = 2.3636…; 100x = 236.3636…; 99x = 234 → x = 234/99 = 26/11.", eh: "x = 2.3636…; 100x = 236.3636…; 99x = 234 → x = 234/99 = 26/11।" },
        { q: "Which is the largest: 5/8, 7/11, 9/14, 3/5?", qh: "सबसे बड़ी भिन्न कौन-सी है: 5/8, 7/11, 9/14, 3/5?", o: ["5/8", "7/11", "3/5", "9/14"], a: 3, e: "Decimals: 5/8 = 0.625, 7/11 ≈ 0.636, 9/14 ≈ 0.643, 3/5 = 0.6 → 9/14 is largest. (Each fraction = 1 − something: 3/8, 4/11, 5/14, 2/5; 5/14 is smallest gap.)", eh: "दशमलव: 0.625, 0.636, 0.643, 0.6 → 9/14 सबसे बड़ी।" },
        { q: "The difference between 3/4 of a number and 2/3 of the same number is 14. The number is:", qh: "किसी संख्या के 3/4 और 2/3 का अंतर 14 है। संख्या है:", o: ["168", "84", "196", "126"], a: 0, e: "3/4 − 2/3 = 9/12 − 8/12 = 1/12. Number/12 = 14 → number = 168.", eh: "3/4 − 2/3 = 1/12। संख्या/12 = 14 → संख्या = 168।" },
        { q: "Simplify: 3/4 ÷ 2/3 of 9/16", qh: "सरल करें: 3/4 ÷ 9/16 का 2/3", o: ["81/128", "2", "1/2", "9/8"], a: 1, e: "'of' first: 2/3 of 9/16 = 18/48 = 3/8. Then 3/4 ÷ 3/8 = 3/4 × 8/3 = 2. (81/128 results from wrongly dividing before 'of'.)", eh: "पहले 'का': 9/16 का 2/3 = 3/8। फिर 3/4 ÷ 3/8 = 2।" }
      ]
    },
    {
      id: "math-algebra-exponents",
      en: "Exponents, Surds, Squares & Roots, Identities & Linear Equations",
      hi: "घातांक, करणी, वर्ग व मूल, सर्वसमिकाएँ एवं रैखिक समीकरण",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> The real HTET Level 1 paper asks Class 8–9 algebra: simplify √(1 + 25/144), evaluate (2ⁿ + 2ⁿ⁻¹)/(2ⁿ⁺¹ − 2ⁿ), etc. These are 2-step questions if you know the laws below.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> वास्तविक HTET लेवल 1 प्रश्नपत्र में कक्षा 8–9 का बीजगणित आता है: √(1 + 25/144) सरल करना, (2ⁿ + 2ⁿ⁻¹)/(2ⁿ⁺¹ − 2ⁿ) का मान आदि। नीचे के नियम जानें तो ये 2-चरणीय प्रश्न हैं।</p></div>

<h3><span class="en">Laws of Exponents</span><span class="hi">घातांक के नियम</span></h3>
<table><tr><th>Law / नियम</th><th>Example / उदाहरण</th></tr>
<tr><td>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></td><td>2³ × 2⁴ = 2⁷</td></tr>
<tr><td>a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup></td><td>5⁶ ÷ 5² = 5⁴</td></tr>
<tr><td>(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></td><td>(3²)³ = 3⁶</td></tr>
<tr><td>a⁰ = 1; a<sup>−n</sup> = 1/a<sup>n</sup></td><td>(0.04)<sup>−1.5</sup> = 25<sup>1.5</sup> = 125</td></tr>
<tr><td>a<sup>p/q</sup> = (q-th root of a)<sup>p</sup></td><td>64<sup>2/3</sup> = 4² = 16</td></tr></table>
<div class="en"><ul><li><b>Common-factor trick</b>: take the smallest power out. (2ⁿ + 2ⁿ⁻¹)/(2ⁿ⁺¹ − 2ⁿ) = 2ⁿ⁻¹(2 + 1) / 2ⁿ(2 − 1) = 3/2 — the answer does not depend on n.</li>
<li><b>Equal bases</b>: 4<sup>x+1</sup> = 8<sup>x−1</sup> → 2<sup>2x+2</sup> = 2<sup>3x−3</sup> → x = 5.</li></ul></div>
<div class="hi"><ul><li><b>उभयनिष्ठ गुणनखंड युक्ति</b>: सबसे छोटी घात बाहर निकालें। (2ⁿ + 2ⁿ⁻¹)/(2ⁿ⁺¹ − 2ⁿ) = 3/2 — उत्तर n पर निर्भर नहीं।</li>
<li><b>समान आधार</b>: 4<sup>x+1</sup> = 8<sup>x−1</sup> → 2x + 2 = 3x − 3 → x = 5।</li></ul></div>

<h3><span class="en">Squares, Roots & Surds</span><span class="hi">वर्ग, मूल एवं करणी</span></h3>
<div class="en"><ul>
<li>√(1 + 25/144) = √(169/144) = 13/12 — convert to a single fraction first, then take the root of numerator and denominator.</li>
<li>Perfect square/cube by prime factorisation: every prime's exponent must be a multiple of 2 (square) or 3 (cube). 1323 = 3³ × 7² → multiply by 7 for a cube. 2400 = 2⁵ × 3 × 5² → divide by 2 × 3 = 6 for a square.</li>
<li>Unit digit of a square is never 2, 3, 7, 8. Number of digits in √N: n digits → ⌈n/2⌉.</li>
<li>Surds: √12 = 2√3, √27 = 3√3. Rationalise: 1/(√a − √b) = (√a + √b)/(a − b); 1/(√5 − 2) = √5 + 2.</li>
<li>Nested radical √(k + √(k + …)) = x where x² = k + x (√(6 + √(6 + …)) = 3).</li></ul></div>
<div class="hi"><ul>
<li>√(1 + 25/144) = √(169/144) = 13/12 — पहले एक भिन्न बनाएँ, फिर अंश-हर का मूल।</li>
<li>अभाज्य गुणनखंड से पूर्ण वर्ग/घन: हर अभाज्य की घात 2 (वर्ग) या 3 (घन) का गुणज हो। 1323 = 3³ × 7² → घन हेतु 7 से गुणा। 2400 = 2⁵ × 3 × 5² → वर्ग हेतु 6 से भाग।</li>
<li>पूर्ण वर्ग का इकाई अंक कभी 2, 3, 7, 8 नहीं।</li>
<li>करणी: √12 = 2√3। परिमेयकरण: 1/(√5 − 2) = √5 + 2।</li>
<li>नीडित मूल √(k + √(k + …)) = x जहाँ x² = k + x।</li></ul></div>

<h3><span class="en">Algebraic Identities</span><span class="hi">बीजीय सर्वसमिकाएँ</span></h3>
<div class="en"><ul>
<li>(a ± b)² = a² ± 2ab + b²; a² − b² = (a + b)(a − b) → 1002 × 998 = 1000² − 2² = 999996.</li>
<li>(a + b)³ = a³ + b³ + 3ab(a + b); a³ ± b³ = (a ± b)(a² ∓ ab + b²).</li>
<li>a² + b² = (a + b)² − 2ab. If x + 1/x = k: x² + 1/x² = k² − 2; x³ + 1/x³ = k³ − 3k.</li>
<li><b>If a + b + c = 0, then a³ + b³ + c³ = 3abc.</b></li></ul></div>
<div class="hi"><ul>
<li>(a ± b)² = a² ± 2ab + b²; a² − b² = (a + b)(a − b) → 1002 × 998 = 999996।</li>
<li>(a + b)³ = a³ + b³ + 3ab(a + b); a³ ± b³ = (a ± b)(a² ∓ ab + b²)।</li>
<li>यदि x + 1/x = k: x² + 1/x² = k² − 2; x³ + 1/x³ = k³ − 3k।</li>
<li><b>यदि a + b + c = 0, तो a³ + b³ + c³ = 3abc।</b></li></ul></div>

<h3><span class="en">Linear Equations & Word Problems</span><span class="hi">रैखिक समीकरण एवं शाब्दिक प्रश्न</span></h3>
<div class="en"><p>Translate words → equation → solve → <b>check in the original condition</b>. Ages: write present ages as x, 3x; "after 15 years" adds 15 to both. Fractions: let fraction = x/y and form two equations.</p></div>
<div class="hi"><p>शब्द → समीकरण → हल → <b>मूल शर्त में जाँच</b>। आयु: वर्तमान आयु x, 3x; "15 वर्ष बाद" दोनों में 15 जोड़ें। भिन्न: x/y मानकर दो समीकरण बनाएँ।</p></div>
<div class="box trap"><span class="en">Options are built from slips: the reciprocal (3/2 vs 2/3), forgetting the negative sign (5/3 vs −5/3), using k² instead of k² − 2, or picking the extraneous root (−2) of a nested radical.</span><span class="hi">विकल्प गलतियों से बनते हैं: व्युत्क्रम (3/2 बनाम 2/3), ऋण चिह्न भूलना, k² − 2 के स्थान पर k², नीडित मूल का ऋणात्मक मूल चुनना।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> take out the smallest power; equal bases → equal exponents; prime-factorise for squares/cubes; x + 1/x = k → k² − 2, k³ − 3k; a + b + c = 0 → a³ + b³ + c³ = 3abc.</span><span class="hi"><b>त्वरित स्मरण:</b> सबसे छोटी घात बाहर; समान आधार → समान घात; वर्ग/घन हेतु अभाज्य गुणनखंड; x + 1/x = k → k² − 2, k³ − 3k; a + b + c = 0 → a³ + b³ + c³ = 3abc।</span></div>
`,
      questions: [
        { q: "If &radic;(1 + 105/64) = 1 + x/8, then the value of x is:", qh: "यदि &radic;(1 + 105/64) = 1 + x/8, तो x का मान है:", o: ["3", "13", "7", "5"], a: 3, e: "1 + 105/64 = 169/64. √(169/64) = 13/8 = 1 + 5/8 → x = 5.", eh: "1 + 105/64 = 169/64। √(169/64) = 13/8 = 1 + 5/8 → x = 5।" },
        { q: "The value of (3<sup>n</sup> + 3<sup>n−1</sup>) / (3<sup>n+1</sup> − 3<sup>n</sup>) is:", qh: "(3<sup>n</sup> + 3<sup>n−1</sup>) / (3<sup>n+1</sup> − 3<sup>n</sup>) का मान है:", o: ["3/2", "4/3", "2/3", "3<sup>(n−1)/(n+1)</sup>"], a: 2, e: "Numerator = 3<sup>n−1</sup>(3 + 1) = 4·3<sup>n−1</sup>. Denominator = 3<sup>n</sup>(3 − 1) = 2·3<sup>n</sup>. Ratio = 4/(2 × 3) = 2/3.", eh: "अंश = 4·3<sup>n−1</sup>; हर = 2·3<sup>n</sup>। अनुपात = 4/(2 × 3) = 2/3।" },
        { q: "The value of (5<sup>n+2</sup> − 6 × 5<sup>n+1</sup>) / (13 × 5<sup>n</sup> − 2 × 5<sup>n+1</sup>) is:", qh: "(5<sup>n+2</sup> − 6 × 5<sup>n+1</sup>) / (13 × 5<sup>n</sup> − 2 × 5<sup>n+1</sup>) का मान है:", o: ["5/3", "−1", "25/3", "−5/3"], a: 3, e: "Numerator = 5<sup>n</sup>(25 − 30) = −5·5<sup>n</sup>. Denominator = 5<sup>n</sup>(13 − 10) = 3·5<sup>n</sup>. Value = −5/3.", eh: "अंश = 5<sup>n</sup>(25 − 30) = −5·5<sup>n</sup>; हर = 5<sup>n</sup>(13 − 10) = 3·5<sup>n</sup>। मान = −5/3।" },
        { q: "If 4<sup>x+1</sup> = 8<sup>x−1</sup>, then x equals:", qh: "यदि 4<sup>x+1</sup> = 8<sup>x−1</sup>, तो x बराबर है:", o: ["5", "3", "−5", "2"], a: 0, e: "2<sup>2(x+1)</sup> = 2<sup>3(x−1)</sup> → 2x + 2 = 3x − 3 → x = 5.", eh: "2<sup>2x+2</sup> = 2<sup>3x−3</sup> → 2x + 2 = 3x − 3 → x = 5।" },
        { q: "(0.04)<sup>−1.5</sup> = ?", qh: "(0.04)<sup>−1.5</sup> = ?", o: ["25", "125", "1/125", "0.008"], a: 1, e: "0.04 = 1/25. (1/25)<sup>−3/2</sup> = 25<sup>3/2</sup> = (√25)³ = 5³ = 125.", eh: "0.04 = 1/25। (1/25)<sup>−3/2</sup> = 25<sup>3/2</sup> = 5³ = 125।" },
        { q: "64<sup>−2/3</sup> = ?", qh: "64<sup>−2/3</sup> = ?", o: ["16", "−16", "1/16", "1/4"], a: 2, e: "64<sup>1/3</sup> = 4 → 64<sup>2/3</sup> = 16 → 64<sup>−2/3</sup> = 1/16. A negative exponent gives a reciprocal, not a negative number.", eh: "64<sup>1/3</sup> = 4 → 64<sup>2/3</sup> = 16 → 64<sup>−2/3</sup> = 1/16। ऋण घात से व्युत्क्रम बनता है, ऋण संख्या नहीं।" },
        { q: "The value of &radic;(6 + &radic;(6 + &radic;(6 + …))) (infinitely nested) is:", qh: "&radic;(6 + &radic;(6 + &radic;(6 + …))) (अनंत नीडित) का मान है:", o: ["2", "6", "&radic;6", "3"], a: 3, e: "Let x = √(6 + x) → x² − x − 6 = 0 → (x − 3)(x + 2) = 0. x > 0 → x = 3.", eh: "x = √(6 + x) → x² − x − 6 = 0 → (x − 3)(x + 2) = 0। x > 0 → x = 3।" },
        { q: "If x + 1/x = 5, then x² + 1/x² equals:", qh: "यदि x + 1/x = 5, तो x² + 1/x² बराबर है:", o: ["23", "25", "27", "21"], a: 0, e: "(x + 1/x)² = x² + 1/x² + 2 → 25 = x² + 1/x² + 2 → 23.", eh: "(x + 1/x)² = x² + 1/x² + 2 → 25 − 2 = 23।" },
        { q: "If x + 1/x = 5, then x³ + 1/x³ equals:", qh: "यदि x + 1/x = 5, तो x³ + 1/x³ बराबर है:", o: ["125", "110", "140", "115"], a: 1, e: "(x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x) → 125 = x³ + 1/x³ + 15 → 110.", eh: "(x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x) → 125 − 15 = 110।" },
        { q: "If a + b = 10 and ab = 21, then a² + b² equals:", qh: "यदि a + b = 10 और ab = 21, तो a² + b² बराबर है:", o: ["79", "100", "58", "42"], a: 2, e: "a² + b² = (a + b)² − 2ab = 100 − 42 = 58. (a, b = 7, 3: 49 + 9 = 58 ✓.)", eh: "a² + b² = (a + b)² − 2ab = 100 − 42 = 58।" },
        { q: "1002 × 998 = ?", qh: "1002 × 998 = ?", o: ["1000004", "999994", "1000000", "999996"], a: 3, e: "(1000 + 2)(1000 − 2) = 1000² − 2² = 1000000 − 4 = 999996.", eh: "(1000 + 2)(1000 − 2) = 1000² − 4 = 999996।" },
        { q: "The value of (−12)³ + 7³ + 5³ is:", qh: "(−12)³ + 7³ + 5³ का मान है:", o: ["−1260", "1260", "−1728", "0"], a: 0, e: "−12 + 7 + 5 = 0, so a³ + b³ + c³ = 3abc = 3 × (−12) × 7 × 5 = −1260. Check: −1728 + 343 + 125 = −1260.", eh: "−12 + 7 + 5 = 0, अतः योग = 3abc = 3 × (−12) × 7 × 5 = −1260।" },
        { q: "By what smallest number should 1323 be multiplied to make it a perfect cube?", qh: "1323 को किस सबसे छोटी संख्या से गुणा करें कि वह पूर्ण घन बन जाए?", o: ["3", "7", "21", "49"], a: 1, e: "1323 = 3³ × 7². To make 7's exponent 3, multiply by 7 → 9261 = 21³.", eh: "1323 = 3³ × 7²। 7 की घात 3 करने हेतु 7 से गुणा → 9261 = 21³।" },
        { q: "By what smallest number should 2400 be divided so that the quotient is a perfect square?", qh: "2400 को किस सबसे छोटी संख्या से भाग दें कि भागफल पूर्ण वर्ग हो?", o: ["2", "3", "6", "24"], a: 2, e: "2400 = 2⁵ × 3 × 5². Odd exponents: 2⁵ (one extra 2) and 3¹. Divide by 2 × 3 = 6 → 400 = 20².", eh: "2400 = 2⁵ × 3 × 5²। विषम घातें: एक अतिरिक्त 2 और 3। 6 से भाग → 400 = 20²।" },
        { q: "The square root of 15129 is:", qh: "15129 का वर्गमूल है:", o: ["133", "127", "117", "123"], a: 3, e: "Ends in 9 → root ends in 3 or 7. 120² = 14400, 125² = 15625 → between 120 and 125 → 123. Check: 123² = 15129.", eh: "अंत 9 → मूल का अंत 3 या 7। 120² = 14400, 125² = 15625 → 123। जाँच: 123² = 15129।" },
        { q: "Solve: 3(x − 2) = 2(x + 1) + 4", qh: "हल करें: 3(x − 2) = 2(x + 1) + 4", o: ["12", "8", "4", "10"], a: 0, e: "3x − 6 = 2x + 2 + 4 → 3x − 6 = 2x + 6 → x = 12.", eh: "3x − 6 = 2x + 6 → x = 12।" },
        { q: "A father is three times as old as his son. After 15 years he will be twice as old as his son. The son's present age is:", qh: "एक पिता की आयु पुत्र की आयु की तीन गुनी है। 15 वर्ष बाद वह पुत्र से दोगुनी आयु का होगा। पुत्र की वर्तमान आयु है:", o: ["10 years", "15 years", "20 years", "12 years"], oh: ["10 वर्ष", "15 वर्ष", "20 वर्ष", "12 वर्ष"], a: 1, e: "3x + 15 = 2(x + 15) → 3x + 15 = 2x + 30 → x = 15. Check: 45 and 15 now; 60 and 30 later ✓.", eh: "3x + 15 = 2(x + 15) → x = 15। जाँच: अभी 45 व 15; बाद में 60 व 30 ✓।" },
        { q: "&radic;12 + &radic;27 − &radic;3 = ?", qh: "&radic;12 + &radic;27 − &radic;3 = ?", o: ["6", "6&radic;3", "4&radic;3", "&radic;36"], a: 2, e: "√12 = 2√3, √27 = 3√3 → 2√3 + 3√3 − √3 = 4√3. (Surds cannot be added under one root: √12 + √27 ≠ √39.)", eh: "√12 = 2√3, √27 = 3√3 → 2√3 + 3√3 − √3 = 4√3।" },
        { q: "1/(&radic;5 − 2) is equal to:", qh: "1/(&radic;5 − 2) बराबर है:", o: ["&radic;5 − 2", "(&radic;5 − 2)/3", "(&radic;5 + 2)/9", "&radic;5 + 2"], a: 3, e: "Multiply by (√5 + 2)/(√5 + 2): denominator = 5 − 4 = 1 → √5 + 2.", eh: "(√5 + 2) से अंश-हर गुणा: हर = 5 − 4 = 1 → √5 + 2।" },
        { q: "A fraction becomes 1/2 when 1 is added to both its numerator and denominator, and becomes 1/3 when 1 is subtracted from both. The fraction is:", qh: "किसी भिन्न के अंश और हर दोनों में 1 जोड़ने पर वह 1/2 और दोनों में से 1 घटाने पर 1/3 हो जाती है। भिन्न है:", o: ["3/7", "2/5", "4/9", "5/11"], a: 0, e: "(x + 1)/(y + 1) = 1/2 → y = 2x + 1. (x − 1)/(y − 1) = 1/3 → y = 3x − 2. So 2x + 1 = 3x − 2 → x = 3, y = 7 → 3/7. Check: 4/8 = 1/2, 2/6 = 1/3 ✓.", eh: "y = 2x + 1 और y = 3x − 2 → x = 3, y = 7 → 3/7। जाँच: 4/8 = 1/2, 2/6 = 1/3 ✓।" }
      ]
    },
    {
      id: "math-series-ap",
      en: "Number Series, Patterns & Arithmetic Progression (Sums)",
      hi: "संख्या श्रेणी, पैटर्न एवं समांतर श्रेढ़ी (योग)",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> The real paper had "next number in 10, 17, 36, 73, 134, ?" (n³ + 9 → 225), "sum of even numbers between 1 and 31" (240) and "(1 + 3 + 5 + … + 3983)/1992" (1992). All need one pattern or one sum formula.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> वास्तविक प्रश्नपत्र में "10, 17, 36, 73, 134, ? में अगली संख्या" (n³ + 9 → 225), "1 और 31 के बीच सम संख्याओं का योग" (240) तथा "(1 + 3 + 5 + … + 3983)/1992" (1992) आए। सबमें एक पैटर्न या एक योग सूत्र चाहिए।</p></div>

<h3><span class="en">How to Crack a Number Series</span><span class="hi">संख्या श्रेणी कैसे हल करें</span></h3>
<div class="en"><ol>
<li>Check <b>squares/cubes ± k</b>: 5, 12, 31, 68, 129 = n³ + 4. 4, 9, 25, 49, 121 = squares of primes.</li>
<li>Take <b>differences</b>; if not constant, take differences again (10, 17, 36, 73, 134 → 7, 19, 37, 61 → 12, 18, 24 → next difference 91 → 225).</li>
<li>Check <b>× and + patterns</b>: 3, 7, 15, 31 (×2 + 1); 2, 3, 8, 27, 112 (×1 + 1, ×2 + 2, ×3 + 3, ×4 + 4 …).</li>
<li>Special sequences: Fibonacci 1, 1, 2, 3, 5, 8 …; factorials 1, 2, 6, 24, 120 …; primes; n(n + 1) = 2, 6, 12, 20, 30 ….</li></ol></div>
<div class="hi"><ol>
<li><b>वर्ग/घन ± k</b> जाँचें: 5, 12, 31, 68, 129 = n³ + 4। 4, 9, 25, 49, 121 = अभाज्यों के वर्ग।</li>
<li><b>अंतर</b> लें; स्थिर न हो तो फिर अंतर लें (10, 17, 36, 73, 134 → 7, 19, 37, 61 → 12, 18, 24 → अगला अंतर 91 → 225)।</li>
<li><b>× और + पैटर्न</b>: 3, 7, 15, 31 (×2 + 1); 2, 3, 8, 27, 112 (×1 + 1, ×2 + 2 …)।</li>
<li>विशेष अनुक्रम: फिबोनाची, क्रमगुणित (1, 2, 6, 24, 120), अभाज्य, n(n + 1)।</li></ol></div>

<h3><span class="en">Arithmetic Progression (AP)</span><span class="hi">समांतर श्रेढ़ी (AP)</span></h3>
<table><tr><th>Item / विषय</th><th>Formula / सूत्र</th></tr>
<tr><td>n-th term / n-वाँ पद</td><td>a<sub>n</sub> = a + (n − 1)d</td></tr>
<tr><td>Number of terms / पदों की संख्या</td><td>n = (last − first)/d + 1</td></tr>
<tr><td>Sum / योग</td><td>S<sub>n</sub> = n/2 × (first + last) = n/2 [2a + (n − 1)d]</td></tr>
<tr><td>1 + 2 + … + n</td><td>n(n + 1)/2</td></tr>
<tr><td>1 + 3 + 5 + … (n odd numbers)</td><td>n² (last term = 2n − 1)</td></tr>
<tr><td>2 + 4 + … + 2n (n even numbers)</td><td>n(n + 1)</td></tr>
<tr><td>1² + 2² + … + n²</td><td>n(n + 1)(2n + 1)/6</td></tr>
<tr><td>1³ + 2³ + … + n³</td><td>[n(n + 1)/2]²</td></tr></table>
<div class="box example"><span class="en"><b>Example:</b> 1 + 3 + … + 3983: n = (3983 + 1)/2 = 1992 terms → sum = 1992². Divided by 1992 → 1992.</span><span class="hi"><b>उदाहरण:</b> 1 + 3 + … + 3983: n = 1992 पद → योग = 1992²; 1992 से भाग → 1992।</span></div>
<div class="box trap"><span class="en">"Between 1 and 31" excludes the end points: even numbers 2 … 30 → 15 terms → 15 × 16 = 240. Options usually include the n − 1 / n + 1 slips and the plain count.</span><span class="hi">"1 और 31 के बीच" में सिरे शामिल नहीं: सम संख्याएँ 2 … 30 → 15 पद → 240। विकल्पों में प्रायः n − 1 / n + 1 की गलतियाँ होती हैं।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> odd sum n², even sum n(n + 1), naturals n(n + 1)/2, squares n(n + 1)(2n + 1)/6, cubes (n(n + 1)/2)²; series → try n² / n³ ± k, then differences.</span><span class="hi"><b>त्वरित स्मरण:</b> विषम योग n², सम योग n(n + 1), प्राकृत n(n + 1)/2, वर्ग n(n + 1)(2n + 1)/6, घन (n(n + 1)/2)²; श्रेणी → पहले n² / n³ ± k, फिर अंतर।</span></div>
`,
      questions: [
        { q: "What is the next number in the series 5, 12, 31, 68, 129, ?", qh: "श्रेणी 5, 12, 31, 68, 129, ? में अगली संख्या क्या है?", o: ["210", "225", "220", "218"], a: 2, e: "Terms are n³ + 4: 1+4, 8+4, 27+4, 64+4, 125+4 → next 216 + 4 = 220. (Differences 7, 19, 37, 61, 91 confirm.)", eh: "पद n³ + 4 हैं → अगला 216 + 4 = 220। (अंतर 7, 19, 37, 61, 91 से भी पुष्टि।)" },
        { q: "What is the next number: 3, 7, 15, 31, 63, ?", qh: "अगली संख्या क्या है: 3, 7, 15, 31, 63, ?", o: ["127", "125", "95", "126"], a: 0, e: "Each term = previous × 2 + 1 (also 2ⁿ − 1). 63 × 2 + 1 = 127.", eh: "प्रत्येक पद = पिछला × 2 + 1। 63 × 2 + 1 = 127।" },
        { q: "What is the next number: 4, 9, 25, 49, 121, ?", qh: "अगली संख्या क्या है: 4, 9, 25, 49, 121, ?", o: ["144", "169", "196", "225"], a: 1, e: "Squares of consecutive primes: 2², 3², 5², 7², 11² → 13² = 169.", eh: "क्रमागत अभाज्यों के वर्ग: 2², 3², 5², 7², 11² → 13² = 169।" },
        { q: "What is the next number: 6, 11, 21, 36, 56, ?", qh: "अगली संख्या क्या है: 6, 11, 21, 36, 56, ?", o: ["76", "86", "91", "81"], a: 3, e: "Differences 5, 10, 15, 20 → next 25 → 56 + 25 = 81.", eh: "अंतर 5, 10, 15, 20 → अगला 25 → 81।" },
        { q: "What is the next number: 2, 3, 8, 27, 112, ?", qh: "अगली संख्या क्या है: 2, 3, 8, 27, 112, ?", o: ["565", "560", "448", "336"], a: 0, e: "×1 + 1 = 3, ×2 + 2 = 8, ×3 + 3 = 27, ×4 + 4 = 112, ×5 + 5 = 565.", eh: "×1 + 1, ×2 + 2, ×3 + 3, ×4 + 4, ×5 + 5 → 112 × 5 + 5 = 565।" },
        { q: "Find the wrong number in the series: 1, 4, 9, 16, 23, 36", qh: "श्रेणी में गलत संख्या ज्ञात करें: 1, 4, 9, 16, 23, 36", o: ["4", "16", "23", "36"], a: 2, e: "Series of squares 1², 2², …, 6². The 5th term should be 25, not 23.", eh: "वर्गों की श्रेणी; 5वाँ पद 25 होना चाहिए, 23 नहीं।" },
        { q: "The sum of all even numbers between 1 and 41 is:", qh: "1 और 41 के बीच सभी सम संख्याओं का योग है:", o: ["400", "420", "440", "210"], a: 1, e: "2 + 4 + … + 40: 20 terms → n(n + 1) = 20 × 21 = 420.", eh: "2 + 4 + … + 40: 20 पद → 20 × 21 = 420।" },
        { q: "(1 + 3 + 5 + … + 2999) ÷ 1500 = ?", qh: "(1 + 3 + 5 + … + 2999) ÷ 1500 = ?", o: ["1499", "750", "1500", "3000"], a: 2, e: "Number of odd terms = (2999 + 1)/2 = 1500. Sum = 1500². ÷ 1500 = 1500.", eh: "पदों की संख्या = (2999 + 1)/2 = 1500। योग = 1500²। ÷ 1500 = 1500।" },
        { q: "The 20th term of the AP 7, 11, 15, … is:", qh: "समांतर श्रेढ़ी 7, 11, 15, … का 20वाँ पद है:", o: ["87", "79", "80", "83"], a: 3, e: "a = 7, d = 4. a₂₀ = 7 + 19 × 4 = 83. (87 uses 20d instead of 19d.)", eh: "a = 7, d = 4। a₂₀ = 7 + 19 × 4 = 83।" },
        { q: "How many terms are there in the AP 6, 10, 14, …, 98?", qh: "समांतर श्रेढ़ी 6, 10, 14, …, 98 में कितने पद हैं?", o: ["24", "23", "25", "22"], a: 0, e: "n = (98 − 6)/4 + 1 = 23 + 1 = 24.", eh: "n = (98 − 6)/4 + 1 = 24।" },
        { q: "The sum of all two-digit numbers divisible by 3 is:", qh: "3 से विभाज्य सभी दो-अंकीय संख्याओं का योग है:", o: ["1683", "1665", "1566", "1765"], a: 1, e: "12, 15, …, 99: n = (99 − 12)/3 + 1 = 30. Sum = 30/2 × (12 + 99) = 15 × 111 = 1665.", eh: "12, 15, …, 99: n = 30। योग = 15 × 111 = 1665।" },
        { q: "1² + 2² + 3² + … + 10² = ?", qh: "1² + 2² + 3² + … + 10² = ?", o: ["55", "285", "505", "385"], a: 3, e: "n(n + 1)(2n + 1)/6 = 10 × 11 × 21/6 = 385.", eh: "n(n + 1)(2n + 1)/6 = 10 × 11 × 21/6 = 385।" },
        { q: "1³ + 2³ + 3³ + … + 10³ = ?", qh: "1³ + 2³ + 3³ + … + 10³ = ?", o: ["3025", "2025", "55", "1000"], a: 0, e: "[n(n + 1)/2]² = 55² = 3025.", eh: "[n(n + 1)/2]² = 55² = 3025।" },
        { q: "If 1 + 2 + 3 + … + n = 210, then n is:", qh: "यदि 1 + 2 + 3 + … + n = 210, तो n है:", o: ["21", "20", "19", "14"], a: 1, e: "n(n + 1)/2 = 210 → n(n + 1) = 420 = 20 × 21 → n = 20.", eh: "n(n + 1) = 420 = 20 × 21 → n = 20।" },
        { q: "The 3rd term of an AP is 12 and its 7th term is 24. Its 10th term is:", qh: "एक समांतर श्रेढ़ी का तीसरा पद 12 और 7वाँ पद 24 है। उसका 10वाँ पद है:", o: ["30", "36", "33", "27"], a: 2, e: "4d = 24 − 12 → d = 3; a = 12 − 2d = 6. a₁₀ = 6 + 9 × 3 = 33.", eh: "4d = 12 → d = 3; a = 6। a₁₀ = 6 + 27 = 33।" },
        { q: "Which is the odd one out: 8, 27, 64, 100, 125?", qh: "भिन्न संख्या कौन-सी है: 8, 27, 64, 100, 125?", o: ["27", "64", "125", "100"], a: 3, e: "8, 27, 64, 125 are cubes (2³, 3³, 4³, 5³); 100 is not a cube. (64 is both a square and a cube, so it belongs.)", eh: "8, 27, 64, 125 घन हैं; 100 घन नहीं।" },
        { q: "What is the next number: 1, 1, 2, 6, 24, 120, ?", qh: "अगली संख्या क्या है: 1, 1, 2, 6, 24, 120, ?", o: ["720", "240", "600", "840"], a: 0, e: "Factorials: 0!, 1!, 2!, 3!, 4!, 5! → 6! = 720 (multiply by 1, 2, 3, 4, 5, 6).", eh: "क्रमगुणित: … 5! = 120 → 6! = 720।" },
        { q: "The sum of all natural numbers between 100 and 200 that are divisible by 7 is:", qh: "100 और 200 के बीच 7 से विभाज्य सभी प्राकृत संख्याओं का योग है:", o: ["2030", "2107", "2205", "1911"], a: 1, e: "105, 112, …, 196: n = (196 − 105)/7 + 1 = 14. Sum = 14/2 × (105 + 196) = 7 × 301 = 2107.", eh: "105 … 196: n = 14। योग = 7 × 301 = 2107।" }
      ]
    },
    {
      id: "math-geometry-plane",
      en: "Geometry: Lines, Angles, Triangles, Quadrilaterals & Circle",
      hi: "ज्यामिति: रेखाएँ, कोण, त्रिभुज, चतुर्भुज एवं वृत्त",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Basic 2D geometry (angle types, angle sums, triangle/quadrilateral properties, circle terms, clock angles) gives 2–3 direct questions.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> मूल 2D ज्यामिति (कोणों के प्रकार, कोणों का योग, त्रिभुज/चतुर्भुज के गुण, वृत्त के पद, घड़ी के कोण) से 2–3 सीधे प्रश्न आते हैं।</p></div>

<h3><span class="en">Point, Line, Ray, Segment</span><span class="hi">बिंदु, रेखा, किरण, रेखाखंड</span></h3>
<div class="en"><ul><li><b>Line</b>: no end points, infinite length. <b>Ray</b>: one end point. <b>Line segment</b>: two end points, fixed length.</li><li>Through one point → infinitely many lines; through two points → exactly one line.</li><li>Parallel lines never meet; perpendicular lines meet at 90°.</li></ul></div>
<div class="hi"><ul><li><b>रेखा</b>: कोई अंत बिंदु नहीं। <b>किरण</b>: एक अंत बिंदु। <b>रेखाखंड</b>: दो अंत बिंदु, निश्चित लंबाई।</li><li>एक बिंदु से अनंत रेखाएँ; दो बिंदुओं से ठीक एक रेखा।</li><li>समांतर रेखाएँ कभी नहीं मिलतीं; लंब रेखाएँ 90° पर मिलती हैं।</li></ul></div>

<h3><span class="en">Angles</span><span class="hi">कोण</span></h3>
<table><tr><th>Type / प्रकार</th><th>Measure / माप</th></tr>
<tr><td>Acute / न्यून</td><td>0° – 90°</td></tr><tr><td>Right / समकोण</td><td>90°</td></tr>
<tr><td>Obtuse / अधिक</td><td>90° – 180°</td></tr><tr><td>Straight / ऋजु</td><td>180°</td></tr>
<tr><td>Reflex / प्रतिवर्ती</td><td>180° – 360°</td></tr><tr><td>Complete / संपूर्ण</td><td>360°</td></tr></table>
<div class="en"><p><b>Complementary</b>: sum 90°. <b>Supplementary</b>: sum 180°. Vertically opposite angles are equal.</p></div>
<div class="hi"><p><b>पूरक</b>: योग 90°। <b>संपूरक</b>: योग 180°। शीर्षाभिमुख कोण बराबर होते हैं।</p></div>

<h3><span class="en">Clock Angles</span><span class="hi">घड़ी के कोण</span></h3>
<div class="en"><ul><li>Minute hand moves 6° per minute; hour hand 30° per hour (0.5° per minute).</li><li>Angle at H:M = |30H − 5.5M|. At 3:00 → 90°; 6:00 → 180°; 4:00 → 120°.</li></ul></div>
<div class="hi"><ul><li>मिनट की सुई 6° प्रति मिनट; घंटे की सुई 30° प्रति घंटा (0.5° प्रति मिनट)।</li><li>H:M पर कोण = |30H − 5.5M|। 3:00 → 90°; 6:00 → 180°।</li></ul></div>

<h3><span class="en">Triangles</span><span class="hi">त्रिभुज</span></h3>
<div class="en"><ul><li>Sum of angles = <b>180°</b>. Sum of any two sides > third side.</li><li>By sides: <b>equilateral</b> (all equal, each angle 60°), <b>isosceles</b> (two equal), <b>scalene</b> (all different).</li><li>By angles: acute, right (one 90°; longest side = hypotenuse), obtuse.</li><li>Exterior angle = sum of two opposite interior angles.</li></ul></div>
<div class="hi"><ul><li>कोणों का योग = <b>180°</b>। किन्हीं दो भुजाओं का योग > तीसरी भुजा।</li><li>भुजाओं से: <b>समबाहु</b> (सभी बराबर, प्रत्येक कोण 60°), <b>समद्विबाहु</b> (दो बराबर), <b>विषमबाहु</b> (सभी अलग)।</li><li>कोणों से: न्यूनकोण, समकोण (कर्ण सबसे लंबी भुजा), अधिककोण।</li><li>बहिष्कोण = दो अंतः सम्मुख कोणों का योग।</li></ul></div>

<h3><span class="en">Quadrilaterals & Polygons</span><span class="hi">चतुर्भुज एवं बहुभुज</span></h3>
<div class="en"><ul><li>Angle sum of quadrilateral = <b>360°</b>; polygon with n sides = (n − 2) × 180°.</li><li><b>Trapezium</b>: one pair of parallel sides. <b>Parallelogram</b>: both pairs parallel. <b>Rectangle</b>: parallelogram with 90° angles. <b>Rhombus</b>: all sides equal. <b>Square</b>: all sides equal + all angles 90°. <b>Kite</b>: two pairs of adjacent equal sides.</li><li>Number of diagonals = n(n − 3)/2 (pentagon 5, hexagon 9).</li><li>Every square is a rectangle and a rhombus, but not vice versa.</li></ul></div>
<div class="hi"><ul><li>चतुर्भुज के कोणों का योग = <b>360°</b>; n भुजा वाले बहुभुज = (n − 2) × 180°।</li><li><b>समलंब</b>: एक युग्म समांतर भुजाएँ। <b>समांतर चतुर्भुज</b>: दोनों युग्म समांतर। <b>आयत</b>: सभी कोण 90°। <b>समचतुर्भुज</b>: सभी भुजाएँ बराबर। <b>वर्ग</b>: सभी भुजाएँ बराबर + सभी कोण 90°। <b>पतंग</b>: आसन्न भुजाओं के दो युग्म बराबर।</li><li>विकर्णों की संख्या = n(n − 3)/2।</li><li>हर वर्ग आयत भी है और समचतुर्भुज भी, पर उल्टा नहीं।</li></ul></div>

<h3><span class="en">Circle</span><span class="hi">वृत्त</span></h3>
<div class="en"><ul><li>Diameter = 2 × radius; diameter is the <b>longest chord</b>. Chord joins two points on the circle; arc is part of the circumference; tangent touches at one point.</li></ul></div>
<div class="hi"><ul><li>व्यास = 2 × त्रिज्या; व्यास <b>सबसे लंबी जीवा</b>। जीवा वृत्त के दो बिंदुओं को जोड़ती है; चाप परिधि का भाग; स्पर्श रेखा एक बिंदु पर छूती है।</li></ul></div>
<div class="box trap"><span class="en">A trapezium has only ONE pair of parallel sides; a parallelogram has two. Don't confuse radius with diameter in circle questions.</span><span class="hi">समलंब में केवल एक युग्म समांतर भुजाएँ; समांतर चतुर्भुज में दो। वृत्त में त्रिज्या व व्यास में भ्रमित न हों।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> triangle 180°, quadrilateral 360°, n-gon (n−2)×180°; diagonals n(n−3)/2; clock |30H − 5.5M|; complementary 90°, supplementary 180°.</span><span class="hi"><b>त्वरित स्मरण:</b> त्रिभुज 180°, चतुर्भुज 360°, n-भुज (n−2)×180°; विकर्ण n(n−3)/2; घड़ी |30H − 5.5M|; पूरक 90°, संपूरक 180°।</span></div>
<h3><span class="en">Exam-level Formulas: Polygons, Angle Pairs, Clock</span><span class="hi">परीक्षा-स्तर सूत्र: बहुभुज, कोण-युग्म, घड़ी</span></h3>
<table><tr><th>Item / विषय</th><th>Formula / सूत्र</th></tr>
<tr><td>Sum of interior angles (n sides) / अंतःकोणों का योग</td><td>(n − 2) × 180°</td></tr>
<tr><td>Each exterior angle (regular) / प्रत्येक बाह्य कोण</td><td>360° ÷ n; interior = 180° − exterior</td></tr>
<tr><td>Diagonals / विकर्ण</td><td>n(n − 3)/2 (hexagon 9, decagon 35, 12-gon 54)</td></tr>
<tr><td>Clock angle at H:M / घड़ी कोण</td><td>|30H − 5.5M| (if &gt; 180°, subtract from 360°)</td></tr>
<tr><td>Hands coincide / सुइयाँ मिलती हैं</td><td>11 times in 12 h, 22 times in 24 h; minute hand gains 5.5° per minute</td></tr>
<tr><td>Parallel lines + transversal / समांतर रेखाएँ + तिर्यक</td><td>corresponding = alternate (equal); co-interior (same side) sum 180°</td></tr>
<tr><td>Parallelogram / समांतर चतुर्भुज</td><td>opposite angles equal, adjacent angles sum 180°</td></tr>
<tr><td>Rhombus / समचतुर्भुज</td><td>diagonals bisect at 90° → side² = (d₁/2)² + (d₂/2)²</td></tr></table>
<div class="en"><ul><li>Angle-word problems: complement = 90° − x, supplement = 180° − x. "Supplement is 3 times complement" → 180 − x = 3(90 − x) → x = 45°.</li>
<li>Exterior angle of a triangle = sum of the two interior opposite angles.</li></ul></div>
<div class="hi"><ul><li>कोण प्रश्न: पूरक = 90° − x, संपूरक = 180° − x। "संपूरक, पूरक का 3 गुना" → 180 − x = 3(90 − x) → x = 45°।</li>
<li>त्रिभुज का बाह्य कोण = दोनों अंतःसम्मुख कोणों का योग।</li></ul></div>
<div class="box trap"><span class="en">Co-interior angles are SUPPLEMENTARY (sum 180°), not equal — equating them gives the wrong option. Clock: at 3:40 the hour hand has moved past 3 (|90 − 220| = 130°, not 140°).</span><span class="hi">सह-अंतः कोण संपूरक (योग 180°) होते हैं, बराबर नहीं। घड़ी: 3:40 पर घंटे की सुई 3 से आगे बढ़ चुकी होती है (|90 − 220| = 130°, 140° नहीं)।</span></div>
`,
      questions: [
        { q: "Two angles of a triangle are 50° and 70°. The third angle is:", qh: "किसी त्रिभुज के दो कोण 50° और 70° हैं। तीसरा कोण है:", o: ["50°", "60°", "70°", "80°"], a: 1, e: "180° − (50° + 70°) = 180° − 120° = 60°.", eh: "180° − (50° + 70°) = 60°।" },
        { q: "How many diagonals does a pentagon have?", qh: "पंचभुज में कितने विकर्ण होते हैं?", o: ["10", "3", "4", "5"], a: 3, e: "n(n − 3)/2 = 5 × 2 / 2 = 5.", eh: "n(n − 3)/2 = 5 × 2 / 2 = 5।" },
        { q: "Through how many degrees does the minute hand of a clock turn in 20 minutes?", qh: "20 मिनट में घड़ी की मिनट की सुई कितने अंश घूमती है?", o: ["120°", "100°", "60°", "20°"], a: 0, e: "Minute hand turns 360° in 60 min = 6° per min. 20 × 6° = 120°.", eh: "मिनट की सुई 60 मिनट में 360° = 6° प्रति मिनट। 20 × 6° = 120°।" },
        { q: "The angle between the hour hand and the minute hand of a clock at 3:40 is:", qh: "3:40 पर घड़ी की घंटे और मिनट की सुई के बीच का कोण है:", o: ["130°", "140°", "120°", "110°"], a: 0, e: "θ = |30H − 5.5M| = |90 − 220| = 130°. (140° ignores the hour hand's movement.)", eh: "θ = |30H − 5.5M| = |90 − 220| = 130°।" },
        { q: "The angle between the hands of a clock at 7:20 is:", qh: "7:20 पर घड़ी की सुइयों के बीच का कोण है:", o: ["90°", "100°", "110°", "120°"], a: 1, e: "|30 × 7 − 5.5 × 20| = |210 − 110| = 100°.", eh: "|30 × 7 − 5.5 × 20| = |210 − 110| = 100°।" },
        { q: "Each interior angle of a regular polygon is 140°. The number of sides is:", qh: "एक सम बहुभुज का प्रत्येक अंतःकोण 140° है। भुजाओं की संख्या है:", o: ["7", "8", "9", "10"], a: 2, e: "Exterior angle = 180° − 140° = 40°. n = 360° ÷ 40° = 9.", eh: "बाह्य कोण = 180° − 140° = 40°। n = 360° ÷ 40° = 9।" },
        { q: "The sum of the interior angles of a polygon is 1440°. The number of its sides is:", qh: "एक बहुभुज के अंतःकोणों का योग 1440° है। उसकी भुजाओं की संख्या है:", o: ["8", "12", "9", "10"], a: 3, e: "(n − 2) × 180 = 1440 → n − 2 = 8 → n = 10.", eh: "(n − 2) × 180 = 1440 → n − 2 = 8 → n = 10।" },
        { q: "A polygon has 54 diagonals. The number of its sides is:", qh: "एक बहुभुज के 54 विकर्ण हैं। उसकी भुजाओं की संख्या है:", o: ["12", "9", "11", "10"], a: 0, e: "n(n − 3)/2 = 54 → n(n − 3) = 108 = 12 × 9 → n = 12.", eh: "n(n − 3)/2 = 54 → n(n − 3) = 108 = 12 × 9 → n = 12।" },
        { q: "An angle is 24° more than its complement. The angle is:", qh: "एक कोण अपने पूरक कोण से 24° अधिक है। कोण है:", o: ["33°", "57°", "66°", "45°"], a: 1, e: "x = (90 − x) + 24 → 2x = 114 → x = 57°. Its complement is 33°; 57 − 33 = 24 ✓.", eh: "x = (90 − x) + 24 → 2x = 114 → x = 57°। पूरक 33°; 57 − 33 = 24 ✓।" },
        { q: "The supplement of an angle is three times its complement. The angle is:", qh: "किसी कोण का संपूरक उसके पूरक का तीन गुना है। कोण है:", o: ["30°", "60°", "45°", "22.5°"], a: 2, e: "180 − x = 3(90 − x) → 180 − x = 270 − 3x → 2x = 90 → x = 45°. Check: supplement 135° = 3 × 45°.", eh: "180 − x = 3(90 − x) → 2x = 90 → x = 45°। जाँच: संपूरक 135° = 3 × 45°।" },
        { q: "The angles of a triangle are in the ratio 2 : 3 : 4. The largest angle is:", qh: "एक त्रिभुज के कोण 2 : 3 : 4 के अनुपात में हैं। सबसे बड़ा कोण है:", o: ["60°", "90°", "100°", "80°"], a: 3, e: "2x + 3x + 4x = 180 → x = 20 → largest = 4 × 20 = 80°.", eh: "9x = 180 → x = 20 → सबसे बड़ा = 80°।" },
        { q: "Two parallel lines are cut by a transversal. Two co-interior angles on the same side are (2x + 10)° and (3x − 20)°. The value of x is:", qh: "दो समांतर रेखाओं को एक तिर्यक रेखा काटती है। एक ही ओर के दो सह-अंतः कोण (2x + 10)° और (3x − 20)° हैं। x का मान है:", o: ["38", "34", "42", "30"], a: 0, e: "Co-interior angles are supplementary: 5x − 10 = 180 → x = 38 (angles 86° and 94°). x = 30 comes from wrongly equating them.", eh: "सह-अंतः कोण संपूरक: 5x − 10 = 180 → x = 38 (कोण 86° और 94°)। बराबर मानने पर गलत उत्तर 30।" },
        { q: "An exterior angle of a triangle is 110° and one of its interior opposite angles is 45°. The other interior opposite angle is:", qh: "एक त्रिभुज का बाह्य कोण 110° है और एक अंतःसम्मुख कोण 45° है। दूसरा अंतःसम्मुख कोण है:", o: ["70°", "65°", "55°", "135°"], a: 1, e: "Exterior angle = sum of interior opposite angles → 110 − 45 = 65°. (70° is the adjacent interior angle.)", eh: "बाह्य कोण = अंतःसम्मुख कोणों का योग → 110 − 45 = 65°। (70° संलग्न अंतःकोण है।)" },
        { q: "The diagonals of a rhombus are 16 cm and 12 cm. The length of each side is:", qh: "एक समचतुर्भुज के विकर्ण 16 cm और 12 cm हैं। प्रत्येक भुजा की लंबाई है:", o: ["14 cm", "20 cm", "10 cm", "8 cm"], a: 2, e: "Diagonals bisect each other at right angles: half-diagonals 8 and 6 → side = √(64 + 36) = 10 cm.", eh: "विकर्ण परस्पर लंब समद्विभाजित: आधे विकर्ण 8 और 6 → भुजा = √(64 + 36) = 10 cm।" },
        { q: "How many times do the hour hand and the minute hand of a clock coincide in a day (24 hours)?", qh: "एक दिन (24 घंटे) में घड़ी की घंटे और मिनट की सुई कितनी बार संपाती होती हैं?", o: ["24", "48", "12", "22"], a: 3, e: "They coincide 11 times in every 12 hours (the 11 → 1 o'clock overlap happens only once, at 12:00). So 22 times in 24 hours.", eh: "हर 12 घंटे में 11 बार (11 से 1 के बीच केवल 12:00 पर एक बार)। अतः 24 घंटे में 22 बार।" },
        { q: "In a parallelogram ABCD, ∠A = (3x + 10)° and ∠B = (2x + 20)°. ∠A equals:", qh: "समांतर चतुर्भुज ABCD में ∠A = (3x + 10)° और ∠B = (2x + 20)°। ∠A बराबर है:", o: ["100°", "80°", "110°", "70°"], a: 0, e: "Adjacent angles are supplementary: 5x + 30 = 180 → x = 30 → ∠A = 100° (∠B = 80°).", eh: "संलग्न कोण संपूरक: 5x + 30 = 180 → x = 30 → ∠A = 100° (∠B = 80°)।" },
        { q: "Each interior angle of a regular polygon is 5 times its exterior angle. The polygon has how many sides?", qh: "एक सम बहुभुज का प्रत्येक अंतःकोण उसके बाह्य कोण का 5 गुना है। उसकी भुजाएँ कितनी हैं?", o: ["10", "12", "8", "15"], a: 1, e: "Interior + exterior = 180 → 6 × exterior = 180 → exterior = 30° → n = 360/30 = 12.", eh: "अंतः + बाह्य = 180 → 6 × बाह्य = 180 → बाह्य = 30° → n = 12।" }
      ]
    },
    {
      id: "math-geometry-theorems",
      en: "Geometry Theorems: Triangles, Pythagoras, Similarity, Circles & Tangents",
      hi: "ज्यामिति प्रमेय: त्रिभुज, पाइथागोरस, समरूपता, वृत्त एवं स्पर्श रेखाएँ",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> The real paper asked "ABC equilateral, AD ⊥ BC ⇒ AD² = 3 DC²" and "AC tangent at A, ΔOAC isosceles ⇒ ∠OCA = 45°". These are Class 9–10 theorem applications, solved in two steps if you know the facts below.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> वास्तविक प्रश्नपत्र में "ABC समबाहु, AD ⊥ BC ⇒ AD² = 3 DC²" और "A पर AC स्पर्श रेखा, ΔOAC समद्विबाहु ⇒ ∠OCA = 45°" पूछे गए। ये कक्षा 9–10 के प्रमेय-प्रयोग हैं।</p></div>

<h3><span class="en">Triangles</span><span class="hi">त्रिभुज</span></h3>
<div class="en"><ul>
<li>Angle sum 180°; exterior angle = sum of interior opposite angles. Sum of any two sides &gt; third side (4, 7, 10 ✓; 3, 4, 8 ✗; 2, 3, 5 ✗).</li>
<li><b>Congruence</b>: SSS, SAS, ASA, AAS, RHS (not SSA, not AAA). <b>Similarity</b>: AA, SSS-ratio, SAS-ratio. Ratio of areas of similar triangles = (ratio of sides)².</li>
<li><b>Basic Proportionality (Thales) theorem</b>: DE ∥ BC ⇒ AD/DB = AE/EC.</li>
<li><b>Centres</b>: centroid (medians, divides each median 2 : 1 from the vertex); circumcentre (perpendicular bisectors, equidistant from vertices); incentre (angle bisectors, equidistant from sides); orthocentre (altitudes).</li></ul></div>
<div class="hi"><ul>
<li>कोण योग 180°; बाह्य कोण = अंतःसम्मुख कोणों का योग। किन्हीं दो भुजाओं का योग &gt; तीसरी।</li>
<li><b>सर्वांगसमता</b>: SSS, SAS, ASA, AAS, RHS। <b>समरूपता</b>: AA, SSS, SAS। समरूप त्रिभुजों के क्षेत्रफलों का अनुपात = (भुजाओं का अनुपात)²।</li>
<li><b>आधारभूत समानुपातिकता (थेल्स) प्रमेय</b>: DE ∥ BC ⇒ AD/DB = AE/EC।</li>
<li><b>केंद्र</b>: केंद्रक (माध्यिकाएँ, 2 : 1); परिकेंद्र (लंब समद्विभाजक, शीर्षों से समदूरस्थ); अंतःकेंद्र (कोण समद्विभाजक, भुजाओं से समदूरस्थ); लंबकेंद्र (शीर्षलंब)।</li></ul></div>

<h3><span class="en">Pythagoras & Special Right Triangles</span><span class="hi">पाइथागोरस एवं विशेष समकोण त्रिभुज</span></h3>
<div class="en"><ul>
<li>Hypotenuse² = sum of squares of the other two sides. Triplets: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (11,60,61), (12,35,37), (20,21,29) and multiples.</li>
<li><b>Equilateral triangle</b> side a, altitude AD: BD = DC = a/2, AD = (√3/2)a ⇒ AD² = 3DC², 4AD² = 3AB², area = (√3/4)a².</li>
<li><b>45–45–90</b>: sides a, a, a√2. <b>30–60–90</b>: sides opposite 30°, 60°, 90° are x, x√3, 2x.</li>
<li>Right angle at B and BD ⊥ AC: BD² = AD × DC; AB² = AD × AC.</li></ul></div>
<div class="hi"><ul>
<li>कर्ण² = अन्य दो भुजाओं के वर्गों का योग। त्रिक: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (11,60,61), (12,35,37)।</li>
<li><b>समबाहु त्रिभुज</b> (भुजा a), शीर्षलंब AD: BD = DC = a/2, AD = (√3/2)a ⇒ AD² = 3DC², 4AD² = 3AB²।</li>
<li><b>45–45–90</b>: a, a, a√2। <b>30–60–90</b>: x, x√3, 2x।</li>
<li>B पर समकोण और BD ⊥ AC: BD² = AD × DC।</li></ul></div>

<h3><span class="en">Circles & Tangents</span><span class="hi">वृत्त एवं स्पर्श रेखाएँ</span></h3>
<div class="en"><ul>
<li>Perpendicular from the centre bisects a chord: (half-chord)² + distance² = r². Equal chords are equidistant from the centre.</li>
<li>Angle at the centre = 2 × angle at the circumference on the same arc. Angle in a semicircle = 90°. Angles in the same segment are equal.</li>
<li><b>Cyclic quadrilateral</b>: opposite angles sum to 180°.</li>
<li><b>Tangent ⊥ radius</b> at the point of contact. Tangent length from external point P: √(OP² − r²). Two tangents from an external point are equal, and ∠APB + ∠AOB = 180°.</li>
<li>Tangents from a point: inside the circle 0, on the circle 1, outside 2.</li>
<li><b>Sample idea</b>: AC tangent at A ⇒ ∠OAC = 90°. If ΔOAC is isosceles, the equal sides must be OA = AC (the hypotenuse OC is longest) ⇒ ∠AOC = ∠OCA = 45°.</li></ul></div>
<div class="hi"><ul>
<li>केंद्र से जीवा पर लंब उसे समद्विभाजित करता है: (आधी जीवा)² + दूरी² = r²।</li>
<li>केंद्र पर कोण = परिधि पर कोण का 2 गुना। अर्धवृत्त में कोण = 90°। एक ही वृत्तखंड के कोण बराबर।</li>
<li><b>चक्रीय चतुर्भुज</b>: सम्मुख कोणों का योग 180°।</li>
<li><b>स्पर्श रेखा ⊥ त्रिज्या</b>। बाह्य बिंदु P से स्पर्श रेखा की लंबाई = √(OP² − r²)। बाह्य बिंदु से दोनों स्पर्श रेखाएँ बराबर, ∠APB + ∠AOB = 180°।</li>
<li>बिंदु से स्पर्श रेखाएँ: अंदर 0, वृत्त पर 1, बाहर 2।</li>
<li><b>नमूना विचार</b>: A पर AC स्पर्श ⇒ ∠OAC = 90°। ΔOAC समद्विबाहु हो तो OA = AC ⇒ ∠OCA = 45°।</li></ul></div>
<div class="box trap"><span class="en">Read which angle is asked: the angle at the centre vs at the circumference (130° vs 65°), the arc-angle vs its supplement in a cyclic quadrilateral, and the right-angle vertex of a tangent triangle (always at the point of contact).</span><span class="hi">ध्यान दें कौन-सा कोण पूछा है: केंद्र बनाम परिधि (130° बनाम 65°), चक्रीय चतुर्भुज में संपूरक, और स्पर्श-त्रिभुज का समकोण (सदैव स्पर्श बिंदु पर)।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> AD² = 3DC² (equilateral); tangent ⊥ radius; centre angle = 2 × circumference angle; semicircle 90°; cyclic opposite angles 180°; similar areas = (side ratio)²; centroid 2 : 1; circumcentre equidistant from vertices.</span><span class="hi"><b>त्वरित स्मरण:</b> AD² = 3DC² (समबाहु); स्पर्श रेखा ⊥ त्रिज्या; केंद्र कोण = 2 × परिधि कोण; अर्धवृत्त 90°; चक्रीय सम्मुख कोण 180°; समरूप क्षेत्रफल = (भुजा अनुपात)²; केंद्रक 2 : 1।</span></div>
`,
      questions: [
        { q: "ABC is an equilateral triangle and AD ⊥ BC. Then 4(AD)² is equal to:", qh: "ABC एक समबाहु त्रिभुज है और AD ⊥ BC है। तब 4(AD)² बराबर है:", o: ["2(AB)²", "3(BD)²", "3(AB)²", "4(BD)²"], a: 2, e: "BD = AB/2. AD² = AB² − AB²/4 = 3AB²/4 → 4AD² = 3AB². (Equivalently AD² = 3BD², so 4AD² = 12BD².)", eh: "BD = AB/2। AD² = AB² − AB²/4 = 3AB²/4 → 4AD² = 3AB²।" },
        { q: "The altitude of an equilateral triangle of side 12 cm is:", qh: "12 cm भुजा वाले समबाहु त्रिभुज का शीर्षलंब है:", o: ["4&radic;3 cm", "6&radic;2 cm", "12&radic;3 cm", "6&radic;3 cm"], a: 3, e: "h = (√3/2) × a = (√3/2) × 12 = 6√3 cm. (Check: 12² − 6² = 108 = (6√3)².)", eh: "h = (√3/2) × 12 = 6√3 cm।" },
        { q: "A point P is 13 cm from the centre of a circle of radius 5 cm. The length of the tangent from P to the circle is:", qh: "बिंदु P, 5 cm त्रिज्या वाले वृत्त के केंद्र से 13 cm दूर है। P से वृत्त पर स्पर्श रेखा की लंबाई है:", o: ["8 cm", "18 cm", "12 cm", "&radic;194 cm"], a: 2, e: "Radius ⊥ tangent → right triangle with hypotenuse OP = 13. Tangent = √(13² − 5²) = √144 = 12 cm.", eh: "त्रिज्या ⊥ स्पर्श रेखा → कर्ण OP = 13। स्पर्श रेखा = √(169 − 25) = 12 cm।" },
        { q: "AC is a tangent at A to a circle with centre O. If ∠AOC = 60°, then ∠OCA is:", qh: "O केंद्र वाले वृत्त के बिंदु A पर AC स्पर्श रेखा है। यदि ∠AOC = 60°, तो ∠OCA है:", o: ["60°", "90°", "45°", "30°"], a: 3, e: "Tangent ⊥ radius → ∠OAC = 90°. ∠OCA = 180° − 90° − 60° = 30°.", eh: "स्पर्श रेखा ⊥ त्रिज्या → ∠OAC = 90°। ∠OCA = 180° − 90° − 60° = 30°।" },
        { q: "PA and PB are tangents from an external point P to a circle with centre O. If ∠APB = 70°, then ∠AOB is:", qh: "बाह्य बिंदु P से O केंद्र वाले वृत्त पर PA और PB स्पर्श रेखाएँ हैं। यदि ∠APB = 70°, तो ∠AOB है:", o: ["110°", "70°", "140°", "35°"], a: 0, e: "In quadrilateral OAPB, ∠OAP = ∠OBP = 90°, so ∠AOB = 360° − 180° − 70° = 110°.", eh: "चतुर्भुज OAPB में ∠OAP = ∠OBP = 90°, अतः ∠AOB = 360° − 180° − 70° = 110°।" },
        { q: "AB is a diameter of a circle and C is a point on the circle. If ∠CAB = 35°, then ∠CBA is:", qh: "AB वृत्त का व्यास है और C वृत्त पर एक बिंदु है। यदि ∠CAB = 35°, तो ∠CBA है:", o: ["35°", "55°", "90°", "145°"], a: 1, e: "Angle in a semicircle: ∠ACB = 90°. ∠CBA = 180° − 90° − 35° = 55°.", eh: "अर्धवृत्त में कोण ∠ACB = 90°। ∠CBA = 180° − 90° − 35° = 55°।" },
        { q: "An arc subtends an angle of 130° at the centre of a circle. The angle it subtends at any point on the remaining part of the circle is:", qh: "एक चाप वृत्त के केंद्र पर 130° का कोण बनाता है। वृत्त के शेष भाग के किसी बिंदु पर वह कितना कोण बनाएगा?", o: ["130°", "115°", "65°", "50°"], a: 2, e: "Angle at the centre = 2 × angle at the circumference → 130° ÷ 2 = 65°.", eh: "केंद्र पर कोण = 2 × परिधि पर कोण → 65°।" },
        { q: "ABCD is a cyclic quadrilateral with ∠A = 75°. Then ∠C is:", qh: "ABCD एक चक्रीय चतुर्भुज है जिसमें ∠A = 75° है। तब ∠C है:", o: ["75°", "15°", "285°", "105°"], a: 3, e: "Opposite angles of a cyclic quadrilateral are supplementary: ∠C = 180° − 75° = 105°.", eh: "चक्रीय चतुर्भुज के सम्मुख कोण संपूरक: ∠C = 105°।" },
        { q: "Which of the following is NOT a Pythagorean triplet?", qh: "निम्न में से कौन-सा पाइथागोरस त्रिक नहीं है?", o: ["(7, 23, 25)", "(9, 40, 41)", "(11, 60, 61)", "(12, 35, 37)"], a: 0, e: "7² + 23² = 49 + 529 = 578 ≠ 625 = 25². The others work: 81 + 1600 = 1681; 121 + 3600 = 3721; 144 + 1225 = 1369. (The true triplet is 7, 24, 25.)", eh: "7² + 23² = 578 ≠ 625। अन्य सही हैं। (सही त्रिक 7, 24, 25 है।)" },
        { q: "A 25 m ladder placed in a street reaches a window on one side when its foot is 7 m from that wall. Keeping the foot at the same point, it is turned to the other side and reaches a window 20 m high. The width of the street is:", qh: "एक गली में 25 m की सीढ़ी का पाद एक दीवार से 7 m दूर रखने पर वह खिड़की तक पहुँचती है। पाद उसी स्थान पर रखकर उसे दूसरी ओर घुमाने पर वह 20 m ऊँची खिड़की तक पहुँचती है। गली की चौड़ाई है:", o: ["15 m", "22 m", "24 m", "31 m"], a: 1, e: "Other side: √(25² − 20²) = √225 = 15 m from the foot. Width = 7 + 15 = 22 m.", eh: "दूसरी ओर: √(625 − 400) = 15 m। चौड़ाई = 7 + 15 = 22 m।" },
        { q: "ΔABC ~ ΔPQR with AB : PQ = 2 : 3. If the area of ΔABC is 48 cm², the area of ΔPQR is:", qh: "ΔABC ~ ΔPQR और AB : PQ = 2 : 3 है। यदि ΔABC का क्षेत्रफल 48 cm² है, तो ΔPQR का क्षेत्रफल है:", o: ["72 cm²", "96 cm²", "108 cm²", "144 cm²"], a: 2, e: "Area ratio = (2/3)² = 4/9. Area PQR = 48 × 9/4 = 108 cm². (72 uses the side ratio instead of its square.)", eh: "क्षेत्रफल अनुपात = 4/9। PQR = 48 × 9/4 = 108 cm²।" },
        { q: "In ΔABC, DE ∥ BC with D on AB and E on AC. If AD = 3 cm, DB = 2 cm and AE = 4.5 cm, then EC is:", qh: "ΔABC में DE ∥ BC है, D भुजा AB पर और E भुजा AC पर। यदि AD = 3 cm, DB = 2 cm और AE = 4.5 cm, तो EC है:", o: ["2 cm", "6.75 cm", "2.5 cm", "3 cm"], a: 3, e: "Basic Proportionality Theorem: AD/DB = AE/EC → 3/2 = 4.5/EC → EC = 3 cm.", eh: "आधारभूत समानुपातिकता प्रमेय: 3/2 = 4.5/EC → EC = 3 cm।" },
        { q: "Which set of lengths can form a triangle?", qh: "किस लंबाई-समूह से त्रिभुज बन सकता है?", o: ["4, 7, 10", "3, 4, 8", "2, 3, 5", "5, 6, 12"], a: 0, e: "Sum of the two smaller sides must exceed the largest: 4 + 7 = 11 > 10 ✓. 3 + 4 < 8, 2 + 3 = 5 (not greater), 5 + 6 < 12 ✗.", eh: "छोटी दो भुजाओं का योग सबसे बड़ी से अधिक हो: 4 + 7 = 11 > 10 ✓। बाकी ✗।" },
        { q: "A chord of length 24 cm is drawn in a circle of radius 13 cm. Its distance from the centre is:", qh: "13 cm त्रिज्या वाले वृत्त में 24 cm लंबी जीवा है। केंद्र से उसकी दूरी है:", o: ["12 cm", "5 cm", "11 cm", "7 cm"], a: 1, e: "The perpendicular from the centre bisects the chord: half-chord 12. Distance = √(13² − 12²) = √25 = 5 cm.", eh: "केंद्र से लंब जीवा को समद्विभाजित करता है: आधी जीवा 12। दूरी = √(169 − 144) = 5 cm।" },
        { q: "How many tangents can be drawn to a circle from a point lying inside it?", qh: "वृत्त के अंदर स्थित बिंदु से वृत्त पर कितनी स्पर्श रेखाएँ खींची जा सकती हैं?", o: ["One", "Two", "None", "Infinitely many"], oh: ["एक", "दो", "एक भी नहीं", "अनंत"], a: 2, e: "Every line through an interior point cuts the circle at two points, so no tangent exists. (On the circle: 1; outside: 2.)", eh: "अंदर के बिंदु से हर रेखा वृत्त को दो बिंदुओं पर काटती है, अतः कोई स्पर्श रेखा नहीं। (वृत्त पर 1; बाहर 2।)" },
        { q: "G is the centroid of ΔABC and AD is a median of length 9 cm. Then AG is:", qh: "G, ΔABC का केंद्रक है और AD 9 cm लंबी माध्यिका है। तब AG है:", o: ["3 cm", "4.5 cm", "9 cm", "6 cm"], a: 3, e: "The centroid divides each median in the ratio 2 : 1 from the vertex: AG = 2/3 × 9 = 6 cm.", eh: "केंद्रक माध्यिका को शीर्ष से 2 : 1 में बाँटता है: AG = 6 cm।" },
        { q: "The hypotenuse of an isosceles right triangle is 10&radic;2 cm. Its area is:", qh: "एक समद्विबाहु समकोण त्रिभुज का कर्ण 10&radic;2 cm है। उसका क्षेत्रफल है:", o: ["50 cm²", "100 cm²", "25 cm²", "50&radic;2 cm²"], a: 0, e: "45–45–90: legs = hypotenuse/√2 = 10 cm. Area = ½ × 10 × 10 = 50 cm².", eh: "45–45–90: भुजाएँ = 10 cm। क्षेत्रफल = ½ × 10 × 10 = 50 cm²।" },
        { q: "In a 30°–60°–90° triangle, the side opposite the 30° angle is 6 cm. The side opposite the 60° angle is:", qh: "30°–60°–90° त्रिभुज में 30° के सामने की भुजा 6 cm है। 60° के सामने की भुजा है:", o: ["12 cm", "6&radic;3 cm", "3&radic;3 cm", "6&radic;2 cm"], a: 1, e: "Sides are in the ratio 1 : √3 : 2 → 6, 6√3, 12. (12 cm is the hypotenuse.)", eh: "भुजाएँ 1 : √3 : 2 → 6, 6√3, 12। (12 कर्ण है।)" },
        { q: "The point that is equidistant from all three vertices of a triangle is its:", qh: "त्रिभुज का वह बिंदु जो तीनों शीर्षों से समान दूरी पर हो:", o: ["Centroid", "Incentre", "Circumcentre", "Orthocentre"], oh: ["केंद्रक", "अंतःकेंद्र", "परिकेंद्र", "लंबकेंद्र"], a: 2, e: "The circumcentre (meeting point of perpendicular bisectors of sides) is the centre of the circle through all three vertices. The incentre is equidistant from the sides.", eh: "परिकेंद्र (भुजाओं के लंब समद्विभाजकों का मिलन) तीनों शीर्षों से समदूरस्थ है। अंतःकेंद्र भुजाओं से समदूरस्थ।" },
        { q: "In ΔABC, ∠B = 90° and BD ⊥ AC. If AD = 4 cm and DC = 9 cm, then BD is:", qh: "ΔABC में ∠B = 90° और BD ⊥ AC है। यदि AD = 4 cm और DC = 9 cm, तो BD है:", o: ["5 cm", "6.5 cm", "13 cm", "6 cm"], a: 3, e: "In a right triangle, the altitude to the hypotenuse satisfies BD² = AD × DC = 36 → BD = 6 cm.", eh: "समकोण त्रिभुज में कर्ण पर शीर्षलंब: BD² = AD × DC = 36 → BD = 6 cm।" },
        { q: "Two concentric circles have radii 5 cm and 3 cm. The length of the chord of the larger circle that touches the smaller circle is:", qh: "दो संकेंद्रीय वृत्तों की त्रिज्याएँ 5 cm और 3 cm हैं। बड़े वृत्त की उस जीवा की लंबाई जो छोटे वृत्त को स्पर्श करती है:", o: ["8 cm", "4 cm", "&radic;34 cm", "6 cm"], a: 0, e: "The chord is tangent to the small circle, so its distance from the centre is 3. Half-chord = √(5² − 3²) = 4 → chord = 8 cm.", eh: "जीवा छोटे वृत्त की स्पर्श रेखा है, अतः केंद्र से दूरी 3। आधी जीवा = √(25 − 9) = 4 → जीवा = 8 cm।" }
      ]
    },
    {
      id: "math-geometry-3d-symmetry",
      en: "3D Shapes, Symmetry & Patterns",
      hi: "त्रिविमीय आकृतियाँ, सममिति एवं पैटर्न",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Faces-edges-vertices counts, Euler's formula, lines of symmetry and "find the next term" patterns are very common, quick questions. NCERT Class 1–5 (Math-Magic) has whole chapters on shapes, symmetry and patterns.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> फलक-किनारे-शीर्ष की गिनती, ऑयलर सूत्र, सममिति रेखाएँ और "अगला पद ज्ञात करें" पैटर्न बहुत आम हैं। NCERT कक्षा 1–5 (गणित का जादू) में आकृतियों, सममिति और पैटर्न पर पूरे अध्याय हैं।</p></div>

<h3><span class="en">3D Shapes: Faces (F), Edges (E), Vertices (V)</span><span class="hi">ठोस आकृतियाँ: फलक, किनारे, शीर्ष</span></h3>
<table><tr><th>Shape / आकृति</th><th>F</th><th>E</th><th>V</th></tr>
<tr><td>Cube / घन</td><td>6</td><td>12</td><td>8</td></tr>
<tr><td>Cuboid / घनाभ</td><td>6</td><td>12</td><td>8</td></tr>
<tr><td>Triangular prism / त्रिभुजाकार प्रिज़्म</td><td>5</td><td>9</td><td>6</td></tr>
<tr><td>Square pyramid / वर्ग पिरामिड</td><td>5</td><td>8</td><td>5</td></tr>
<tr><td>Triangular pyramid (tetrahedron) / चतुष्फलक</td><td>4</td><td>6</td><td>4</td></tr>
<tr><td>Cylinder / बेलन</td><td>2 flat + 1 curved</td><td>2 (curved)</td><td>0</td></tr>
<tr><td>Cone / शंकु</td><td>1 flat + 1 curved</td><td>1</td><td>1</td></tr>
<tr><td>Sphere / गोला</td><td>1 curved</td><td>0</td><td>0</td></tr></table>
<div class="box key"><span class="en"><b>Euler's formula</b> (for polyhedra): <b>F + V − E = 2</b>. Example: cube 6 + 8 − 12 = 2.</span><span class="hi"><b>ऑयलर सूत्र</b> (बहुफलकों हेतु): <b>F + V − E = 2</b>। उदाहरण: घन 6 + 8 − 12 = 2।</span></div>
<div class="en"><p>Prism with n-sided base: F = n + 2, E = 3n, V = 2n. Pyramid with n-sided base: F = n + 1, E = 2n, V = n + 1. A <b>net</b> is a flat pattern that folds into a 3D shape (a cube has 11 different nets).</p></div>
<div class="hi"><p>n-भुज आधार वाला प्रिज़्म: F = n + 2, E = 3n, V = 2n। n-भुज आधार वाला पिरामिड: F = n + 1, E = 2n, V = n + 1। <b>जाल (net)</b> वह समतल आकृति है जो मोड़कर ठोस बनती है (घन के 11 जाल)।</p></div>

<h3><span class="en">Symmetry</span><span class="hi">सममिति</span></h3>
<table><tr><th>Figure / आकृति</th><th>Lines of symmetry / सममिति रेखाएँ</th></tr>
<tr><td>Equilateral triangle / समबाहु त्रिभुज</td><td>3</td></tr>
<tr><td>Isosceles triangle / समद्विबाहु</td><td>1</td></tr><tr><td>Scalene / विषमबाहु</td><td>0</td></tr>
<tr><td>Square / वर्ग</td><td>4</td></tr><tr><td>Rectangle / आयत</td><td>2</td></tr>
<tr><td>Rhombus / समचतुर्भुज</td><td>2</td></tr><tr><td>Parallelogram / समांतर चतुर्भुज</td><td>0</td></tr>
<tr><td>Regular n-gon / सम n-भुज</td><td>n</td></tr><tr><td>Circle / वृत्त</td><td>Infinite / अनंत</td></tr></table>
<div class="en"><ul><li><b>Rotational symmetry order</b> = number of times a shape looks the same in one full turn (square 4, equilateral triangle 3, rectangle 2).</li>
<li>Letters with vertical line: A, H, I, M, O, T, U, V, W, X, Y. Horizontal: B, C, D, E, H, I, K, O, X. <b>No symmetry</b>: F, G, J, L, N, P, Q, R, S, Z.</li></ul></div>
<div class="hi"><ul><li><b>घूर्णन सममिति का क्रम</b> = एक पूरे चक्कर में आकृति कितनी बार समान दिखे (वर्ग 4, समबाहु त्रिभुज 3, आयत 2)।</li>
<li>सममिति रहित अक्षर: F, G, J, L, N, P, Q, R, S, Z।</li></ul></div>
<div class="box trap"><span class="en">A parallelogram has rotational symmetry (order 2) but NO line of symmetry. A rectangle's diagonals are NOT lines of symmetry.</span><span class="hi">समांतर चतुर्भुज में घूर्णन सममिति (क्रम 2) है पर कोई सममिति रेखा नहीं। आयत के विकर्ण सममिति रेखाएँ नहीं हैं।</span></div>

<h3><span class="en">Patterns</span><span class="hi">पैटर्न</span></h3>
<div class="en"><ul><li><b>Number patterns</b>: check differences (2, 6, 12, 20, 30 → differences 4, 6, 8, 10 → next 42); squares (1, 4, 9, 16, 25); triangular numbers (1, 3, 6, 10, 15); doubling (3, 6, 12, 24).</li>
<li><b>Shape patterns</b>: repeating (ABAB), growing (1, 3, 5 tiles), rotating figures.</li>
<li>Patterns build <b>algebraic thinking</b> — the foundation of generalisation (NCF 2005).</li>
<li><b>Tangram</b>: 7 pieces (5 triangles — 2 large, 1 medium, 2 small; 1 square; 1 parallelogram).</li></ul></div>
<div class="hi"><ul><li><b>संख्या पैटर्न</b>: अंतर देखें (2, 6, 12, 20, 30 → अंतर 4, 6, 8, 10 → अगला 42); वर्ग संख्याएँ; त्रिकोणीय संख्याएँ (1, 3, 6, 10, 15)।</li>
<li><b>आकृति पैटर्न</b>: दोहराव (ABAB), बढ़ते हुए, घूमती आकृतियाँ।</li>
<li>पैटर्न <b>बीजगणितीय चिंतन</b> (सामान्यीकरण) की नींव हैं।</li>
<li><b>टैनग्राम</b>: 7 टुकड़े (5 त्रिभुज, 1 वर्ग, 1 समांतर चतुर्भुज)।</li></ul></div>
<div class="box tip"><span class="en">F-E-V for any prism/pyramid: just count the base sides n and use the formulas above — no drawing needed.</span><span class="hi">किसी भी प्रिज़्म/पिरामिड के लिए आधार की भुजाएँ n गिनें और ऊपर के सूत्र लगाएँ — चित्र की ज़रूरत नहीं।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> cube 6-12-8; F + V − E = 2; square 4 lines, circle infinite, parallelogram 0; tangram 7 pieces; sphere has no edge or vertex.</span><span class="hi"><b>त्वरित स्मरण:</b> घन 6-12-8; F + V − E = 2; वर्ग 4 रेखाएँ, वृत्त अनंत, समांतर चतुर्भुज 0; टैनग्राम 7 टुकड़े; गोले में न किनारा न शीर्ष।</span></div>
<h3><span class="en">Exam-level: Prisms, Pyramids, Points–Lines–Planes, Painted Cubes</span><span class="hi">परीक्षा-स्तर: प्रिज़्म, पिरामिड, बिंदु–रेखा–तल, रंगे घन</span></h3>
<table><tr><th>Solid (base n-gon)</th><th>F</th><th>V</th><th>E</th></tr>
<tr><td>Prism / प्रिज़्म</td><td>n + 2</td><td>2n</td><td>3n</td></tr>
<tr><td>Pyramid / पिरामिड</td><td>n + 1</td><td>n + 1</td><td>2n</td></tr>
<tr><td>Platonic: tetra / cube / octa / dodeca / icosa</td><td>4 / 6 / 8 / 12 / 20</td><td>4 / 8 / 6 / 20 / 12</td><td>6 / 12 / 12 / 30 / 30</td></tr></table>
<div class="en"><ul>
<li><b>Euclid's incidence facts</b>: exactly one line through two distinct points; infinitely many lines through one point; exactly one plane through three <b>non-collinear</b> points (three "arbitrary" points in exam language); infinitely many planes through a line (or through three collinear points); a line and a point not on it determine one plane; two distinct lines meet in at most one point.</li>
<li>Four points, no three collinear and not coplanar → C(4,3) = 4 planes (faces of a tetrahedron).</li>
<li><b>Painted cube</b> of side n cut into n³ unit cubes: 3 faces painted = 8 (corners); 2 faces = 12(n − 2); 1 face = 6(n − 2)²; none = (n − 2)³.</li>
<li>Cube: 9 planes of symmetry, 11 distinct nets. Regular n-gon: n lines of symmetry, rotational order n, angle 360°/n.</li></ul></div>
<div class="hi"><ul>
<li><b>यूक्लिड के तथ्य</b>: दो भिन्न बिंदुओं से ठीक एक रेखा; एक बिंदु से अनंत रेखाएँ; तीन <b>असंरेख</b> बिंदुओं से ठीक एक तल; एक रेखा (या तीन संरेख बिंदुओं) से अनंत तल; दो भिन्न रेखाएँ अधिकतम एक बिंदु पर मिलती हैं।</li>
<li>चार बिंदु (कोई तीन संरेख नहीं, सभी एक तल में नहीं) → C(4,3) = 4 तल।</li>
<li><b>रंगा घन</b> (भुजा n) को n³ इकाई घनों में काटें: 3 फलक रंगे = 8; 2 फलक = 12(n − 2); 1 फलक = 6(n − 2)²; कोई नहीं = (n − 2)³।</li>
<li>घन: 9 सममिति तल, 11 भिन्न जाल। सम n-भुज: n सममिति रेखाएँ, घूर्णन क्रम n, कोण 360°/n।</li></ul></div>
`,
      questions: [
        { q: "According to Euler's formula for polyhedra, F + V − E = ?", qh: "बहुफलकों के लिए ऑयलर सूत्र के अनुसार F + V − E = ?", o: ["0", "1", "2", "3"], a: 2, e: "Euler's formula: F + V − E = 2. Cube: 6 + 8 − 12 = 2.", eh: "ऑयलर सूत्र: F + V − E = 2। घन: 6 + 8 − 12 = 2।" },
        { q: "What is the order of rotational symmetry of an equilateral triangle?", qh: "समबाहु त्रिभुज की घूर्णन सममिति का क्रम क्या है?", o: ["1", "2", "3", "6"], a: 2, e: "It looks the same after every 120° turn: 360° ÷ 120° = 3.", eh: "हर 120° घुमाने पर समान दिखता है: 360° ÷ 120° = 3।" },
        { q: "A polyhedron has 8 faces and 12 vertices. How many edges does it have?", qh: "एक बहुफलक के 8 फलक और 12 शीर्ष हैं। उसके कितने किनारे हैं?", o: ["16", "20", "22", "18"], a: 3, e: "F + V − E = 2 → 8 + 12 − E = 2 → E = 18. (A hexagonal prism: 8, 18, 12.)", eh: "F + V − E = 2 → 8 + 12 − E = 2 → E = 18। (षट्भुजाकार प्रिज़्म)" },
        { q: "A prism has 15 edges. How many vertices does it have?", qh: "एक प्रिज़्म के 15 किनारे हैं। उसके कितने शीर्ष हैं?", o: ["10", "5", "7", "15"], a: 0, e: "Prism with n-gon base: E = 3n → n = 5 (pentagonal prism). V = 2n = 10, F = n + 2 = 7. Check Euler: 7 + 10 − 15 = 2.", eh: "n-भुज आधार वाला प्रिज़्म: E = 3n → n = 5। V = 2n = 10, F = 7। ऑयलर: 7 + 10 − 15 = 2।" },
        { q: "A pyramid has 10 edges. The number of its faces is:", qh: "एक पिरामिड के 10 किनारे हैं। उसके फलकों की संख्या है:", o: ["5", "6", "10", "11"], a: 1, e: "Pyramid with n-gon base: E = 2n → n = 5. F = n + 1 = 6 (5 triangles + 1 base), V = 6.", eh: "पिरामिड: E = 2n → n = 5। F = n + 1 = 6, V = 6।" },
        { q: "A regular dodecahedron has 12 faces and 20 vertices. How many edges does it have?", qh: "एक सम द्वादशफलक के 12 फलक और 20 शीर्ष हैं। उसके कितने किनारे हैं?", o: ["32", "20", "30", "28"], a: 2, e: "Euler: F + V − E = 2 → 12 + 20 − E = 2 → E = 30.", eh: "ऑयलर: F + V − E = 2 → 12 + 20 − E = 2 → E = 30।" },
        { q: "How many straight lines can be drawn through two distinct points?", qh: "दो भिन्न बिंदुओं से होकर कितनी सरल रेखाएँ खींची जा सकती हैं?", o: ["Infinitely many", "Two", "None", "Exactly one"], oh: ["अनंत", "दो", "एक भी नहीं", "ठीक एक"], a: 3, e: "Euclid's axiom: given two distinct points, there is a unique line through them. (Through ONE point, infinitely many lines pass.)", eh: "यूक्लिड का अभिगृहीत: दो भिन्न बिंदुओं से होकर एक और केवल एक रेखा। (एक बिंदु से अनंत रेखाएँ।)" },
        { q: "How many planes can pass through a given straight line?", qh: "एक दी गई सरल रेखा से होकर कितने तल गुज़र सकते हैं?", o: ["Infinitely many", "Exactly one", "Two", "None"], oh: ["अनंत", "ठीक एक", "दो", "एक भी नहीं"], a: 0, e: "A plane can be rotated about the line like pages of a book about the spine → infinitely many planes.", eh: "रेखा के चारों ओर तल को पुस्तक के पन्नों की तरह घुमाया जा सकता है → अनंत तल।" },
        { q: "Four points are given in space such that no three are collinear and all four do not lie in one plane. How many planes can be drawn, each passing through three of these points?", qh: "अंतरिक्ष में चार बिंदु ऐसे हैं कि कोई तीन संरेख नहीं और चारों एक तल में नहीं। इनमें से तीन-तीन बिंदुओं से होकर कितने तल बनेंगे?", o: ["1", "4", "6", "3"], a: 1, e: "Three non-collinear points determine exactly one plane. Choosing 3 of 4 points: C(4,3) = 4 planes (the 4 faces of a tetrahedron).", eh: "तीन असंरेख बिंदु ठीक एक तल निर्धारित करते हैं। 4 में से 3 चुनना: C(4,3) = 4 तल (चतुष्फलक के 4 फलक)।" },
        { q: "How many planes pass through three distinct collinear points?", qh: "तीन भिन्न संरेख बिंदुओं से होकर कितने तल गुज़रते हैं?", o: ["Exactly one", "Three", "Infinitely many", "None"], oh: ["ठीक एक", "तीन", "अनंत", "एक भी नहीं"], a: 2, e: "Collinear points all lie on one line, and infinitely many planes contain a line. Only NON-collinear points fix a unique plane.", eh: "संरेख बिंदु एक ही रेखा पर हैं और एक रेखा से अनंत तल गुज़रते हैं। केवल असंरेख बिंदु एक अद्वितीय तल निर्धारित करते हैं।" },
        { q: "A cube of side 3 cm is painted on all faces and cut into 1 cm cubes. How many small cubes have exactly two faces painted?", qh: "3 cm भुजा वाले घन के सभी फलक रंगकर उसे 1 cm के घनों में काटा गया। कितने छोटे घनों के ठीक दो फलक रंगे हैं?", o: ["8", "6", "1", "12"], a: 3, e: "Two-face cubes lie on edges (not corners): 12 edges × (n − 2) = 12 × 1 = 12. (8 corner cubes have 3 faces, 6 have one face, 1 has none.)", eh: "दो फलक रंगे घन किनारों पर: 12 × (n − 2) = 12। (8 कोनों पर 3 फलक, 6 पर एक, 1 पर कोई नहीं।)" },
        { q: "A painted cube is cut into 64 equal smaller cubes. How many small cubes have exactly one face painted?", qh: "एक रंगे घन को 64 बराबर छोटे घनों में काटा गया। कितने छोटे घनों का ठीक एक फलक रंगा है?", o: ["24", "8", "32", "16"], a: 0, e: "64 = 4³ → n = 4. One face painted = 6(n − 2)² = 6 × 4 = 24.", eh: "64 = 4³ → n = 4। एक फलक रंगे = 6(n − 2)² = 24।" },
        { q: "The smallest angle of rotational symmetry of a regular pentagon is:", qh: "सम पंचभुज की घूर्णन सममिति का सबसे छोटा कोण है:", o: ["60°", "72°", "90°", "108°"], a: 1, e: "Order of rotational symmetry = 5 → angle = 360° ÷ 5 = 72°. (108° is its interior angle.)", eh: "घूर्णन क्रम = 5 → कोण = 360° ÷ 5 = 72°। (108° इसका अंतःकोण है।)" },
        { q: "How many planes of symmetry does a cube have?", qh: "एक घन के कितने सममिति तल होते हैं?", o: ["6", "3", "9", "12"], a: 2, e: "3 planes parallel to pairs of faces + 6 diagonal planes through opposite edges = 9.", eh: "फलकों के समांतर 3 तल + सम्मुख किनारों से होकर 6 विकर्ण तल = 9।" },
        { q: "The number of edges of a hexagonal prism is:", qh: "षट्भुजाकार प्रिज़्म के किनारों की संख्या है:", o: ["12", "15", "24", "18"], a: 3, e: "Prism: E = 3n = 3 × 6 = 18 (6 top, 6 bottom, 6 vertical). F = 8, V = 12.", eh: "प्रिज़्म: E = 3n = 18। F = 8, V = 12।" },
        { q: "Which capital letter has BOTH a line of symmetry and rotational symmetry of order 2?", qh: "किस अंग्रेज़ी बड़े अक्षर में रेखा सममिति और क्रम 2 की घूर्णन सममिति दोनों हैं?", o: ["H", "N", "S", "E"], a: 0, e: "H has a vertical and a horizontal line of symmetry and looks the same after a 180° turn. N and S have only rotational symmetry; E has only a line of symmetry.", eh: "H में ऊर्ध्वाधर व क्षैतिज सममिति रेखा और 180° घूर्णन सममिति दोनों हैं। N, S में केवल घूर्णन; E में केवल रेखा सममिति।" },
        { q: "How many different nets of a cube are possible?", qh: "एक घन के कितने भिन्न जाल (नेट) संभव हैं?", o: ["6", "11", "8", "12"], a: 1, e: "There are exactly 11 distinct nets (6 squares joined edge to edge) that fold into a cube.", eh: "ठीक 11 भिन्न जाल हैं जिन्हें मोड़कर घन बनता है।" }
      ]
    },
    {
      id: "math-measurement",
      en: "Measurement: Length, Mass, Capacity, Time & Money",
      hi: "मापन: लंबाई, भार, धारिता, समय एवं मुद्रा",
      priority: "medium",
      html: `
<div class="en"><p><b>Why it matters:</b> Unit conversion, 24-hour clock, calendar day-finding and money questions are simple but trap-filled (forgetting to convert units, crossing midnight). Pedagogically, measurement starts with <b>non-standard units</b> (hand span, footsteps) before standard units.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> इकाई रूपांतरण, 24-घंटे की घड़ी, कैलेंडर में दिन ज्ञात करना और मुद्रा के प्रश्न सरल हैं पर इनमें जाल होते हैं। शिक्षणशास्त्रीय रूप से मापन <b>अमानक इकाइयों</b> (बालिश्त, कदम) से शुरू होता है, फिर मानक इकाइयाँ।</p></div>

<h3><span class="en">Metric Conversions</span><span class="hi">मीट्रिक रूपांतरण</span></h3>
<table><tr><th>Length / लंबाई</th><th>Mass / भार</th><th>Capacity / धारिता</th></tr>
<tr><td>1 cm = 10 mm</td><td>1 g = 1000 mg</td><td>1 L = 1000 mL</td></tr>
<tr><td>1 m = 100 cm</td><td>1 kg = 1000 g</td><td>1 kL = 1000 L</td></tr>
<tr><td>1 km = 1000 m</td><td>1 quintal = 100 kg</td><td>1 L = 1000 cm³</td></tr>
<tr><td></td><td>1 tonne = 1000 kg</td><td>1 mL = 1 cm³</td></tr></table>
<div class="en"><p>Order: kilo (1000) – hecto (100) – deca (10) – <b>unit</b> – deci (1/10) – centi (1/100) – milli (1/1000). Big → small unit: multiply; small → big: divide.</p></div>
<div class="hi"><p>क्रम: किलो (1000) – हेक्टो (100) – डेका (10) – <b>इकाई</b> – डेसी – सेंटी – मिली। बड़ी → छोटी इकाई: गुणा; छोटी → बड़ी: भाग।</p></div>
<div class="box trap"><span class="en">3 km 45 m = 3045 m, NOT 345 m or 3450 m. 2 kg 50 g = 2050 g, NOT 2500 g. Always write the smaller unit with 3 digits (045, 050).</span><span class="hi">3 किमी 45 मी = 3045 मी, न कि 345 या 3450। 2 किग्रा 50 ग्राम = 2050 ग्राम, न कि 2500। छोटी इकाई को 3 अंकों में लिखें (045, 050)।</span></div>

<h3><span class="en">Time</span><span class="hi">समय</span></h3>
<div class="en"><ul><li>1 hour = 60 min; 1 min = 60 s; 1 day = 24 h; 1 week = 7 days; ordinary year 365 days (52 weeks + 1 day), leap year 366 (52 weeks + 2 days).</li>
<li><b>24-hour clock</b>: after noon add 12 (4:45 pm = 16:45); midnight = 00:00; 12 noon = 12:00.</li>
<li><b>Leap year</b>: divisible by 4; century years must be divisible by 400 (2000 leap, 1900 and 2100 not).</li>
<li>Months with 31 days: Jan, Mar, May, Jul, Aug, Oct, Dec (knuckle rule). February: 28/29.</li>
<li><b>Day-finding</b>: odd days = total days mod 7; move the weekday forward by that many.</li></ul></div>
<div class="hi"><ul><li>1 घंटा = 60 मिनट; 1 दिन = 24 घंटे; सामान्य वर्ष 365 दिन (52 सप्ताह + 1 दिन), लीप वर्ष 366 (52 सप्ताह + 2 दिन)।</li>
<li><b>24-घंटे घड़ी</b>: दोपहर बाद 12 जोड़ें (4:45 pm = 16:45); मध्यरात्रि = 00:00।</li>
<li><b>लीप वर्ष</b>: 4 से विभाज्य; शताब्दी वर्ष 400 से विभाज्य हो (2000 लीप, 1900 नहीं)।</li>
<li>31 दिन वाले महीने: जन, मार्च, मई, जुलाई, अग, अक्टू, दिसं।</li>
<li><b>दिन ज्ञात करना</b>: विषम दिन = कुल दिन ÷ 7 का शेष; उतने दिन आगे बढ़ें।</li></ul></div>
<div class="box example"><span class="en"><b>Example:</b> Train leaves 21:40, arrives 06:15 next day. 21:40 → 24:00 = 2 h 20 min; 00:00 → 06:15 = 6 h 15 min. Total = <b>8 h 35 min</b>.</span><span class="hi"><b>उदाहरण:</b> ट्रेन 21:40 पर चली, अगले दिन 06:15 पर पहुँची। 21:40 → 24:00 = 2 घं 20 मि; 00:00 → 06:15 = 6 घं 15 मि। कुल = <b>8 घं 35 मि</b>।</span></div>

<h3><span class="en">Money</span><span class="hi">मुद्रा</span></h3>
<div class="en"><p>₹1 = 100 paise. Add/subtract money like decimals (₹12.50 + ₹7.75 = ₹20.25). Bills: quantity × rate, then total.</p></div>
<div class="hi"><p>₹1 = 100 पैसे। मुद्रा को दशमलव की तरह जोड़ें/घटाएँ। बिल: मात्रा × दर, फिर योग।</p></div>
<div class="box tip"><span class="en"><b>Pedagogy:</b> Sequence for teaching measurement — direct comparison (longer/shorter) → non-standard units (hand span, pencils) → need for a uniform unit → standard units (cm, m) → estimation.</span><span class="hi"><b>शिक्षणशास्त्र:</b> मापन का क्रम — सीधी तुलना (लंबा/छोटा) → अमानक इकाइयाँ (बालिश्त, पेंसिल) → एकरूप इकाई की आवश्यकता → मानक इकाइयाँ → अनुमान।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> kilo = 1000; 1 L = 1000 mL = 1000 cm³; pm + 12 for 24-h; century leap ÷ 400; odd days = days mod 7; ₹1 = 100 paise.</span><span class="hi"><b>त्वरित स्मरण:</b> किलो = 1000; 1 L = 1000 mL; pm + 12; शताब्दी लीप ÷ 400; विषम दिन = दिन ÷ 7 का शेष; ₹1 = 100 पैसे।</span></div>
<h3><span class="en">Exam-level: Odd Days, Calendar Repeat, Unit Chains</span><span class="hi">परीक्षा-स्तर: विषम दिन, कैलेंडर दोहराव, इकाई शृंखला</span></h3>
<div class="en"><ul>
<li><b>Odd days</b> = days left after complete weeks. Ordinary year 1, leap year 2. 100 years = 5, 200 = 3, 300 = 1, 400 = 0. Month odd days: 31-day month 3, 30-day 2, Feb 0 (1 in leap year). Total odd days: 0 Sunday, 1 Monday, … 6 Saturday.</li>
<li>Example: 15 Aug 1947 → 1600 yrs (0) + 300 yrs (1) + 46 yrs (11 leap + 35 ordinary = 57 → 1) + Jan–15 Aug 1947 (3+0+3+2+3+2+3+1 = 17 → 3) = 5 → <b>Friday</b>.</li>
<li>Century year is leap only if divisible by 400 (2000 yes; 1900, 2100 no).</li>
<li><b>Calendar repeat</b>: leap year → after 28 years; year after a leap year → after 6 years; 2nd and 3rd years after a leap year → after 11 years.</li>
<li>Area: 1 hectare = 10,000 m²; 1 km² = 100 ha. Volume: 1 m³ = 1000 L = 10<sup>6</sup> cm³. Temperature: C = (F − 32) × 5/9.</li>
<li>Hour hand: 0.5° per minute (30° per hour). A clock gaining g min per hour shows (true time + g × hours elapsed).</li></ul></div>
<div class="hi"><ul>
<li><b>विषम दिन</b> = पूरे सप्ताहों के बाद बचे दिन। साधारण वर्ष 1, लीप वर्ष 2। 100 वर्ष = 5, 200 = 3, 300 = 1, 400 = 0। 31 दिन का माह 3, 30 दिन का 2, फ़रवरी 0 (लीप में 1)। योग: 0 रविवार, 1 सोमवार … 6 शनिवार।</li>
<li>उदाहरण: 15 अगस्त 1947 → कुल विषम दिन 5 → <b>शुक्रवार</b>।</li>
<li>शताब्दी वर्ष तभी लीप जब 400 से विभाज्य (2000 हाँ; 1900, 2100 नहीं)।</li>
<li><b>कैलेंडर दोहराव</b>: लीप वर्ष → 28 वर्ष बाद; लीप के अगले वर्ष → 6 वर्ष बाद; लीप के बाद दूसरा/तीसरा वर्ष → 11 वर्ष बाद।</li>
<li>1 हेक्टेयर = 10,000 m²; 1 km² = 100 हेक्टेयर; 1 m³ = 1000 L = 10<sup>6</sup> cm³; C = (F − 32) × 5/9।</li>
<li>घंटे की सुई: 0.5° प्रति मिनट।</li></ul></div>
`,
      questions: [
        { q: "If 1 January 2025 was a Wednesday, what day was 1 February 2025?", qh: "यदि 1 जनवरी 2025 को बुधवार था, तो 1 फरवरी 2025 को कौन-सा दिन था?", o: ["Wednesday", "Friday", "Thursday", "Saturday"], oh: ["बुधवार", "शुक्रवार", "गुरुवार", "शनिवार"], a: 3, e: "January has 31 days = 4 weeks + 3 days. Wednesday + 3 = Saturday.", eh: "जनवरी में 31 दिन = 4 सप्ताह + 3 दिन। बुधवार + 3 = शनिवार।" },
        { q: "A train leaves at 21:40 and reaches its destination at 06:15 the next day. How long was the journey?", qh: "एक ट्रेन 21:40 पर चलती है और अगले दिन 06:15 पर पहुँचती है। यात्रा कितनी लंबी थी?", o: ["7 h 35 min", "8 h 35 min", "8 h 25 min", "9 h 35 min"], oh: ["7 घं 35 मि", "8 घं 35 मि", "8 घं 25 मि", "9 घं 35 मि"], a: 1, e: "21:40 → 24:00 = 2 h 20 min; 00:00 → 06:15 = 6 h 15 min. Total = 8 h 35 min.", eh: "21:40 → 24:00 = 2 घं 20 मि; 00:00 → 06:15 = 6 घं 15 मि। कुल = 8 घं 35 मि।" },
        { q: "What date will it be 15 days after 25 March?", qh: "25 मार्च के 15 दिन बाद कौन-सी तिथि होगी?", o: ["10 April", "9 April", "8 April", "11 April"], oh: ["10 अप्रैल", "9 अप्रैल", "8 अप्रैल", "11 अप्रैल"], a: 1, e: "25 + 15 = 40. March has 31 days → 40 − 31 = 9 → 9 April.", eh: "25 + 15 = 40। मार्च में 31 दिन → 40 − 31 = 9 → 9 अप्रैल।" },
        { q: "On what day of the week did 15 August 1947 fall?", qh: "15 अगस्त 1947 को सप्ताह का कौन-सा दिन था?", o: ["Thursday", "Friday", "Saturday", "Sunday"], oh: ["गुरुवार", "शुक्रवार", "शनिवार", "रविवार"], a: 1, e: "Odd days: 1600 yrs → 0; 300 yrs → 1; 46 yrs (11 leap + 35 ordinary) = 57 → 1; 1 Jan–15 Aug 1947: 3+0+3+2+3+2+3+1 = 17 → 3. Total 5 → Friday.", eh: "विषम दिन: 1600 वर्ष → 0; 300 वर्ष → 1; 46 वर्ष (11 लीप + 35 साधारण) = 57 → 1; 1 जन.–15 अग. 1947: 17 → 3। कुल 5 → शुक्रवार।" },
        { q: "Today is Monday. What day of the week will it be after 61 days?", qh: "आज सोमवार है। 61 दिन बाद सप्ताह का कौन-सा दिन होगा?", o: ["Friday", "Sunday", "Saturday", "Thursday"], oh: ["शुक्रवार", "रविवार", "शनिवार", "गुरुवार"], a: 2, e: "61 = 8 weeks + 5 days. Monday + 5 days = Saturday.", eh: "61 = 8 सप्ताह + 5 दिन। सोमवार + 5 = शनिवार।" },
        { q: "The calendar of the year 2021 will be repeated in the year:", qh: "वर्ष 2021 का कैलेंडर किस वर्ष दोहराया जाएगा?", o: ["2026", "2032", "2027", "2029"], a: 2, e: "Odd days: 2021 (1) + 2022 (1) + 2023 (1) + 2024 (2) + 2025 (1) + 2026 (1) = 7 ≡ 0, and 2027 is also a non-leap year → 2027.", eh: "विषम दिन: 2021 से 2026 तक 1+1+1+2+1+1 = 7 ≡ 0, और 2027 भी साधारण वर्ष → 2027।" },
        { q: "Which of the following is a leap year?", qh: "निम्न में से कौन-सा लीप वर्ष है?", o: ["1900", "2100", "1800", "2000"], a: 3, e: "A century year is a leap year only if divisible by 400. 2000 ÷ 400 = 5 ✓; 1800, 1900, 2100 are not.", eh: "शताब्दी वर्ष तभी लीप जब 400 से विभाज्य। 2000 ✓; 1800, 1900, 2100 नहीं।" },
        { q: "2.5 hectares = ? square metres", qh: "2.5 हेक्टेयर = ? वर्ग मीटर", o: ["25,000", "2,500", "2,50,000", "250"], a: 0, e: "1 hectare = 100 m × 100 m = 10,000 m². 2.5 × 10,000 = 25,000 m².", eh: "1 हेक्टेयर = 10,000 m²। 2.5 × 10,000 = 25,000 m²।" },
        { q: "A tank measures 2 m × 1.5 m × 1 m. How many litres of water can it hold?", qh: "एक टंकी 2 m × 1.5 m × 1 m की है। इसमें कितने लीटर पानी आ सकता है?", o: ["300 L", "3000 L", "30,000 L", "30 L"], oh: ["300 लीटर", "3000 लीटर", "30,000 लीटर", "30 लीटर"], a: 1, e: "Volume = 2 × 1.5 × 1 = 3 m³. 1 m³ = 1000 L → 3000 L.", eh: "आयतन = 3 m³। 1 m³ = 1000 लीटर → 3000 लीटर।" },
        { q: "A clock gains 5 minutes every hour. It is set right at 8 a.m. What time will it show at 8 p.m. (true time) the same day?", qh: "एक घड़ी हर घंटे 5 मिनट आगे हो जाती है। उसे सुबह 8 बजे ठीक किया गया। उसी दिन रात 8 बजे (सही समय) वह क्या समय दिखाएगी?", o: ["7:00 p.m.", "8:05 p.m.", "9:00 p.m.", "9:12 p.m."], a: 2, e: "12 hours × 5 min = 60 min gained → shows 9:00 p.m.", eh: "12 घंटे × 5 मिनट = 60 मिनट आगे → रात 9:00 दिखाएगी।" },
        { q: "Through what angle does the hour hand of a clock turn in 2 hours 20 minutes?", qh: "2 घंटे 20 मिनट में घड़ी की घंटे की सुई कितने कोण से घूमती है?", o: ["60°", "80°", "140°", "70°"], a: 3, e: "Hour hand moves 0.5° per minute. 140 min × 0.5° = 70°. (140° would be the angle if it moved 1° per minute.)", eh: "घंटे की सुई 0.5° प्रति मिनट। 140 × 0.5° = 70°।" },
        { q: "1 square kilometre is equal to how many hectares?", qh: "1 वर्ग किलोमीटर कितने हेक्टेयर के बराबर है?", o: ["100", "10", "1000", "10,000"], a: 0, e: "1 km² = 1000 m × 1000 m = 10,00,000 m²; ÷ 10,000 = 100 hectares.", eh: "1 km² = 10,00,000 m²; ÷ 10,000 = 100 हेक्टेयर।" },
        { q: "Normal body temperature 98.6 °F is equal to:", qh: "सामान्य शरीर ताप 98.6 °F बराबर है:", o: ["35 °C", "37 °C", "36.6 °C", "38 °C"], a: 1, e: "C = (F − 32) × 5/9 = 66.6 × 5/9 = 37 °C.", eh: "C = (F − 32) × 5/9 = 66.6 × 5/9 = 37 °C।" },
        { q: "1 cubic metre = ? cubic centimetres", qh: "1 घन मीटर = ? घन सेंटीमीटर", o: ["1,000", "1,00,000", "10,00,000", "100"], a: 2, e: "1 m = 100 cm → 1 m³ = 100 × 100 × 100 = 10,00,000 cm³ (10<sup>6</sup>).", eh: "1 m = 100 cm → 1 m³ = 100³ = 10,00,000 cm³।" },
        { q: "How many minutes are there from 9:45 a.m. to 4:20 p.m. on the same day?", qh: "उसी दिन सुबह 9:45 से शाम 4:20 तक कितने मिनट हैं?", o: ["335", "415", "385", "395"], a: 3, e: "9:45 → 3:45 p.m. = 6 h; 3:45 → 4:20 = 35 min. Total 6 h 35 min = 395 min.", eh: "9:45 से 3:45 = 6 घंटे; 3:45 से 4:20 = 35 मिनट। कुल 395 मिनट।" },
        { q: "29 February 2024 was a Thursday. On which day will 29 February 2028 fall?", qh: "29 फ़रवरी 2024 को गुरुवार था। 29 फ़रवरी 2028 को कौन-सा दिन होगा?", o: ["Tuesday", "Monday", "Thursday", "Wednesday"], oh: ["मंगलवार", "सोमवार", "गुरुवार", "बुधवार"], a: 0, e: "From 29 Feb 2024 to 29 Feb 2028 = 4 × 365 + 1 = 1461 days = 208 weeks + 5 days. Thursday + 5 = Tuesday.", eh: "29 फ़र. 2024 से 29 फ़र. 2028 = 1461 दिन = 208 सप्ताह + 5 दिन। गुरुवार + 5 = मंगलवार।" },
        { q: "6 packets each weighing 3 kg 750 g weigh in all:", qh: "3 kg 750 g भार वाले 6 पैकेटों का कुल भार है:", o: ["21 kg 750 g", "22 kg 500 g", "22 kg 50 g", "18 kg 450 g"], a: 1, e: "3 kg 750 g = 3750 g. × 6 = 22,500 g = 22 kg 500 g.", eh: "3750 g × 6 = 22,500 g = 22 kg 500 g।" }
      ]
    },
    {
      id: "math-mensuration",
      en: "Mensuration: Perimeter, Area & Volume",
      hi: "क्षेत्रमिति: परिमाप, क्षेत्रफल एवं आयतन",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Formula-based questions (fencing cost, tiling, circle area, cube volume) are guaranteed marks if the formulas are fresh. Pedagogy questions ask how to build the concept of area (counting unit squares) before formulas.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> सूत्र-आधारित प्रश्न (बाड़ लगाने का खर्च, टाइल, वृत्त का क्षेत्रफल, घन का आयतन) निश्चित अंक देते हैं। शिक्षणशास्त्र में पूछा जाता है कि सूत्र से पहले इकाई वर्ग गिनकर क्षेत्रफल की अवधारणा कैसे बनाएँ।</p></div>

<h3><span class="en">Formulas</span><span class="hi">सूत्र</span></h3>
<table><tr><th>Figure / आकृति</th><th>Perimeter / परिमाप</th><th>Area / क्षेत्रफल</th></tr>
<tr><td>Rectangle / आयत (l, b)</td><td>2(l + b)</td><td>l × b</td></tr>
<tr><td>Square / वर्ग (a)</td><td>4a</td><td>a² ; also d²/2</td></tr>
<tr><td>Triangle / त्रिभुज</td><td>a + b + c</td><td>½ × base × height</td></tr>
<tr><td>Equilateral triangle</td><td>3a</td><td>(√3/4) a²</td></tr>
<tr><td>Circle / वृत्त (r)</td><td>2πr = πd</td><td>πr²</td></tr></table>
<table><tr><th>Solid / ठोस</th><th>Volume / आयतन</th><th>Total surface area / संपूर्ण पृष्ठ</th></tr>
<tr><td>Cube / घन (a)</td><td>a³</td><td>6a²</td></tr>
<tr><td>Cuboid / घनाभ (l, b, h)</td><td>l × b × h</td><td>2(lb + bh + hl)</td></tr></table>
<div class="en"><p>π = 22/7 ≈ 3.14. Units: perimeter in cm/m; area in cm²/m²; volume in cm³/m³. 1 m² = 10,000 cm²; 1 hectare = 10,000 m²; 1 m³ = 1000 L.</p></div>
<div class="hi"><p>π = 22/7 ≈ 3.14। इकाई: परिमाप सेमी/मी; क्षेत्रफल वर्ग सेमी/वर्ग मी; आयतन घन सेमी। 1 वर्ग मी = 10,000 वर्ग सेमी; 1 हेक्टेयर = 10,000 वर्ग मी; 1 घन मी = 1000 लीटर।</p></div>

<h3><span class="en">Standard Values (r = 7 cm)</span><span class="hi">मानक मान (r = 7 सेमी)</span></h3>
<div class="en"><p>Circumference = 2 × 22/7 × 7 = <b>44 cm</b>; Area = 22/7 × 7 × 7 = <b>154 cm²</b>. For r = 14: 88 cm and 616 cm².</p></div>
<div class="hi"><p>परिधि = 2 × 22/7 × 7 = <b>44 सेमी</b>; क्षेत्रफल = 22/7 × 7 × 7 = <b>154 वर्ग सेमी</b>। r = 14 पर: 88 और 616।</p></div>

<h3><span class="en">Effect of Changing Dimensions</span><span class="hi">माप बदलने का प्रभाव</span></h3>
<div class="en"><ul><li>Side doubled → perimeter ×2, area ×4, volume ×8.</li><li>Side tripled → area ×9, volume ×27.</li><li>Radius doubled → circumference ×2, area ×4.</li></ul></div>
<div class="hi"><ul><li>भुजा दोगुनी → परिमाप ×2, क्षेत्रफल ×4, आयतन ×8।</li><li>भुजा तिगुनी → क्षेत्रफल ×9, आयतन ×27।</li><li>त्रिज्या दोगुनी → परिधि ×2, क्षेत्रफल ×4।</li></ul></div>

<div class="box example"><span class="en"><b>Example (cost):</b> Fencing a 50 m × 30 m field at ₹10 per m. Perimeter = 2(50 + 30) = 160 m. Cost = 160 × 10 = <b>₹1600</b>. Tiling uses AREA; fencing/border uses PERIMETER.</span><span class="hi"><b>उदाहरण (लागत):</b> 50 मी × 30 मी खेत में ₹10 प्रति मी की दर से बाड़। परिमाप = 160 मी। लागत = <b>₹1600</b>। टाइल → क्षेत्रफल; बाड़/किनारा → परिमाप।</span></div>
<div class="box trap"><span class="en">Shapes with the same area can have different perimeters (4×4 square and 8×2 rectangle: both 16 cm², perimeters 16 and 20). Children often believe "same area ⇒ same perimeter".</span><span class="hi">समान क्षेत्रफल वाली आकृतियों के परिमाप भिन्न हो सकते हैं (4×4 वर्ग व 8×2 आयत: दोनों 16 वर्ग सेमी, परिमाप 16 और 20)। बच्चे प्रायः मानते हैं कि "समान क्षेत्रफल ⇒ समान परिमाप"।</span></div>
<div class="box tip"><span class="en"><b>Pedagogy:</b> Teach area by covering surfaces with unit squares (graph paper, tiles, geoboard), perimeter by walking around the boundary or using a thread — formula only after discovery.</span><span class="hi"><b>शिक्षणशास्त्र:</b> क्षेत्रफल इकाई वर्गों (ग्राफ़ पेपर, टाइल, जियोबोर्ड) से सतह ढककर, परिमाप सीमा पर चलकर या धागे से — सूत्र खोज के बाद।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> rect 2(l+b), lb; square 4a, a²; triangle ½bh; circle 2πr, πr² (r=7 → 44, 154); cube a³, 6a²; cuboid lbh.</span><span class="hi"><b>त्वरित स्मरण:</b> आयत 2(l+b), lb; वर्ग 4a, a²; त्रिभुज ½bh; वृत्त 2πr, πr² (r=7 → 44, 154); घन a³, 6a²; घनाभ lbh।</span></div>
<h3><span class="en">Exam-level 3-D Mensuration & Special Plane Figures</span><span class="hi">परीक्षा-स्तर त्रिविमीय क्षेत्रमिति एवं विशेष आकृतियाँ</span></h3>
<table><tr><th>Solid / ठोस</th><th>Volume / आयतन</th><th>Surface / पृष्ठ</th></tr>
<tr><td>Cuboid l, b, h</td><td>lbh</td><td>TSA 2(lb + bh + hl); diagonal √(l² + b² + h²)</td></tr>
<tr><td>Cube a</td><td>a³</td><td>6a²; diagonal a√3</td></tr>
<tr><td>Cylinder r, h</td><td>πr²h</td><td>CSA 2πrh; TSA 2πr(r + h)</td></tr>
<tr><td>Cone r, h, l = √(r² + h²)</td><td>⅓πr²h</td><td>CSA πrl; TSA πr(l + r)</td></tr>
<tr><td>Sphere r</td><td>4/3 πr³</td><td>4πr²</td></tr>
<tr><td>Hemisphere r</td><td>2/3 πr³</td><td>CSA 2πr²; TSA 3πr²</td></tr></table>
<div class="en"><ul>
<li><b>Ratio rules</b>: if lengths are in ratio k, areas are k² and volumes k³. Volumes 2 : 1 → radii ∛2 : 1; volumes 8 : 27 → radii 2 : 3 → surfaces 4 : 9.</li>
<li><b>Symbolic cuboid relations</b>: V = abc, S = 2(ab + bc + ca) → 1/a + 1/b + 1/c = (ab + bc + ca)/abc = S/(2V); hence 1/V = (2/S)(1/a + 1/b + 1/c).</li>
<li>Cube from TSA: a = √(TSA/6) → V = a³ (TSA 384 → a = 8 → V = 512).</li>
<li>Equilateral triangle: area = (√3/4)a². Heron: s = (a + b + c)/2, area = √(s(s−a)(s−b)(s−c)) (13, 14, 15 → 84). Rhombus area = ½ d₁d₂.</li>
<li><b>Percentage change</b>: radius +10% → area +21% (1.1² = 1.21); edge +50% → surface +125% (1.5² = 2.25); l +20%, b −20% → area −4%.</li>
<li>Melting/recasting: volume is conserved — number of small solids = big volume ÷ small volume.</li>
<li>Wheel: distance in one revolution = circumference = πd. Path outside a rectangle of width w: (l + 2w)(b + 2w) − lb.</li></ul></div>
<div class="hi"><ul>
<li><b>अनुपात नियम</b>: लंबाइयाँ k अनुपात में → क्षेत्रफल k², आयतन k³। आयतन 2 : 1 → त्रिज्याएँ ∛2 : 1।</li>
<li><b>घनाभ संबंध</b>: V = abc, S = 2(ab + bc + ca) → 1/a + 1/b + 1/c = S/(2V); अतः 1/V = (2/S)(1/a + 1/b + 1/c)।</li>
<li>पृष्ठीय क्षेत्रफल से घन: a = √(TSA/6) → V = a³।</li>
<li>समबाहु त्रिभुज क्षेत्रफल = (√3/4)a²। हीरोन सूत्र: s = (a + b + c)/2। समचतुर्भुज = ½ d₁d₂।</li>
<li><b>प्रतिशत परिवर्तन</b>: त्रिज्या +10% → क्षेत्रफल +21%; भुजा +50% → पृष्ठ +125%; l +20%, b −20% → क्षेत्रफल −4%।</li>
<li>पिघलाकर ढालना: आयतन संरक्षित — छोटे ठोसों की संख्या = बड़ा आयतन ÷ छोटा आयतन।</li>
<li>पहिया: एक चक्कर में दूरी = πd। आयत के बाहर w चौड़ा पथ: (l + 2w)(b + 2w) − lb।</li></ul></div>
<div class="box trap"><span class="en">Typical wrong options: using r instead of r² (or r³), CSA instead of volume, forgetting the corner squares of a path, or taking the square root instead of the cube root for volume ratios.</span><span class="hi">सामान्य गलत विकल्प: r² (या r³) के स्थान पर r, आयतन के स्थान पर वक्र पृष्ठ, पथ के कोनों के वर्ग भूलना, आयतन अनुपात में घनमूल के स्थान पर वर्गमूल।</span></div>
`,
      questions: [
        { q: "The perimeter of a square is 64 cm. Its area (in cm²) is:", qh: "एक वर्ग का परिमाप 64 सेमी है। उसका क्षेत्रफल (वर्ग सेमी) है:", o: ["64", "128", "196", "256"], a: 3, e: "Side = 64 ÷ 4 = 16 cm. Area = 16² = 256 cm².", eh: "भुजा = 64 ÷ 4 = 16 सेमी। क्षेत्रफल = 16² = 256 वर्ग सेमी।" },
        { q: "A rectangle has area 72 cm² and length 12 cm. Its perimeter is:", qh: "एक आयत का क्षेत्रफल 72 वर्ग सेमी और लंबाई 12 सेमी है। उसका परिमाप है:", o: ["36 cm", "30 cm", "24 cm", "42 cm"], a: 0, e: "Breadth = 72 ÷ 12 = 6 cm. Perimeter = 2(12 + 6) = 36 cm.", eh: "चौड़ाई = 72 ÷ 12 = 6 सेमी। परिमाप = 2(18) = 36 सेमी।" },
        { q: "The total surface area of a cube is 600 cm². Its volume is:", qh: "एक घन का संपूर्ण पृष्ठीय क्षेत्रफल 600 cm² है। उसका आयतन है:", o: ["100 cm³", "3600 cm³", "1200 cm³", "1000 cm³"], a: 3, e: "6a² = 600 → a² = 100 → a = 10 cm. V = a³ = 1000 cm³.", eh: "6a² = 600 → a = 10 cm। V = 1000 cm³।" },
        { q: "The volumes of two spheres are in the ratio 8 : 27. The ratio of their surface areas is:", qh: "दो गोलों के आयतन 8 : 27 के अनुपात में हैं। उनके पृष्ठीय क्षेत्रफलों का अनुपात है:", o: ["2 : 3", "8 : 27", "4 : 9", "16 : 81"], a: 2, e: "r₁³ : r₂³ = 8 : 27 → r₁ : r₂ = 2 : 3 → surface areas r₁² : r₂² = 4 : 9.", eh: "r₁³ : r₂³ = 8 : 27 → r₁ : r₂ = 2 : 3 → पृष्ठ = 4 : 9।" },
        { q: "A cuboid has dimensions a, b, c, volume V and total surface area S. Then (1/a + 1/b + 1/c) equals:", qh: "एक घनाभ की विमाएँ a, b, c, आयतन V और संपूर्ण पृष्ठीय क्षेत्रफल S है। तब (1/a + 1/b + 1/c) बराबर है:", o: ["2V/S", "S/V", "2S/V", "S/(2V)"], a: 3, e: "1/a + 1/b + 1/c = (bc + ca + ab)/abc. ab + bc + ca = S/2 and abc = V → (S/2)/V = S/(2V).", eh: "1/a + 1/b + 1/c = (ab + bc + ca)/abc = (S/2)/V = S/(2V)।" },
        { q: "The length of the longest rod that can be placed in a room 12 m × 4 m × 3 m is:", qh: "12 m × 4 m × 3 m के कमरे में रखी जा सकने वाली सबसे लंबी छड़ की लंबाई है:", o: ["13 m", "19 m", "12 m", "15 m"], a: 0, e: "Longest rod = diagonal = √(12² + 4² + 3²) = √(144 + 16 + 9) = √169 = 13 m.", eh: "सबसे लंबी छड़ = विकर्ण = √(144 + 16 + 9) = 13 m।" },
        { q: "The volume of a cylinder of radius 7 cm and height 10 cm is (π = 22/7):", qh: "7 cm त्रिज्या और 10 cm ऊँचाई वाले बेलन का आयतन है (π = 22/7):", o: ["440 cm³", "1540 cm³", "3080 cm³", "770 cm³"], a: 1, e: "V = πr²h = 22/7 × 49 × 10 = 1540 cm³. (440 cm² is its curved surface area 2πrh.)", eh: "V = πr²h = 22/7 × 49 × 10 = 1540 cm³। (440 वक्र पृष्ठ है।)" },
        { q: "The curved surface area of a cone with base radius 3 cm and height 4 cm is:", qh: "3 cm आधार त्रिज्या और 4 cm ऊँचाई वाले शंकु का वक्र पृष्ठीय क्षेत्रफल है:", o: ["12π cm²", "9π cm²", "15π cm²", "24π cm²"], a: 2, e: "Slant height l = √(3² + 4²) = 5. CSA = πrl = π × 3 × 5 = 15π. (12π is the volume ⅓πr²h; 24π is TSA.)", eh: "तिर्यक ऊँचाई l = 5। CSA = πrl = 15π। (12π आयतन है; 24π संपूर्ण पृष्ठ।)" },
        { q: "The volume of a sphere of radius 21 cm is (π = 22/7):", qh: "21 cm त्रिज्या वाले गोले का आयतन है (π = 22/7):", o: ["5544 cm³", "19404 cm³", "9702 cm³", "38808 cm³"], a: 3, e: "V = 4/3 × 22/7 × 21³ = 4/3 × 22/7 × 9261 = 88 × 441 = 38808 cm³. (5544 is its surface area; 19404 is a hemisphere's volume.)", eh: "V = 4/3 × 22/7 × 9261 = 38808 cm³। (5544 पृष्ठ; 19404 अर्धगोले का आयतन।)" },
        { q: "The total surface area of a solid hemisphere of radius 7 cm is (π = 22/7):", qh: "7 cm त्रिज्या वाले ठोस अर्धगोले का संपूर्ण पृष्ठीय क्षेत्रफल है (π = 22/7):", o: ["462 cm²", "308 cm²", "616 cm²", "154 cm²"], a: 0, e: "TSA = 2πr² (curved) + πr² (flat) = 3πr² = 3 × 22/7 × 49 = 462 cm².", eh: "TSA = 2πr² + πr² = 3πr² = 462 cm²।" },
        { q: "The area of an equilateral triangle of side 8 cm is:", qh: "8 cm भुजा वाले समबाहु त्रिभुज का क्षेत्रफल है:", o: ["32√3 cm²", "16√3 cm²", "64 cm²", "8√3 cm²"], a: 1, e: "Area = (√3/4)a² = (√3/4) × 64 = 16√3 cm².", eh: "क्षेत्रफल = (√3/4)a² = 16√3 cm²।" },
        { q: "The area of a triangle with sides 13 cm, 14 cm and 15 cm is:", qh: "13 cm, 14 cm और 15 cm भुजाओं वाले त्रिभुज का क्षेत्रफल है:", o: ["91 cm²", "42 cm²", "84 cm²", "105 cm²"], a: 2, e: "s = 21. Area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².", eh: "s = 21। क्षेत्रफल = √(21 × 8 × 7 × 6) = √7056 = 84 cm²।" },
        { q: "The diagonals of a rhombus are 24 cm and 10 cm. Its perimeter is:", qh: "एक समचतुर्भुज के विकर्ण 24 cm और 10 cm हैं। उसका परिमाप है:", o: ["68 cm", "120 cm", "34 cm", "52 cm"], a: 3, e: "Half-diagonals 12 and 5 → side = √(144 + 25) = 13 → perimeter = 52 cm. (120 cm² is its area.)", eh: "आधे विकर्ण 12 और 5 → भुजा = 13 → परिमाप = 52 cm। (120 क्षेत्रफल है।)" },
        { q: "If the radius of a circle is increased by 10%, its area increases by:", qh: "यदि वृत्त की त्रिज्या 10% बढ़ाई जाए, तो उसका क्षेत्रफल कितना बढ़ेगा?", o: ["21%", "20%", "10%", "11%"], a: 0, e: "New area = π(1.1r)² = 1.21πr² → increase 21%. Shortcut: 10 + 10 + (10 × 10)/100 = 21%.", eh: "नया क्षेत्रफल = 1.21πr² → 21% वृद्धि।" },
        { q: "A wheel of diameter 70 cm makes how many revolutions to cover 1.1 km? (π = 22/7)", qh: "70 cm व्यास वाला पहिया 1.1 km चलने में कितने चक्कर लगाएगा? (π = 22/7)", o: ["250", "500", "1000", "50"], a: 1, e: "Circumference = πd = 22/7 × 70 = 220 cm. 1.1 km = 1,10,000 cm. Revolutions = 110000 ÷ 220 = 500.", eh: "परिधि = 220 cm। 1.1 km = 1,10,000 cm। चक्कर = 500।" },
        { q: "A park 40 m × 30 m has a path 2 m wide all around it on the outside. The area of the path is:", qh: "40 m × 30 m के पार्क के चारों ओर बाहर 2 m चौड़ा पथ है। पथ का क्षेत्रफल है:", o: ["280 m²", "264 m²", "296 m²", "304 m²"], a: 2, e: "Outer = 44 × 34 = 1496 m²; park = 1200 m². Path = 296 m². (280 forgets the 4 corner squares; 264 is a path inside.)", eh: "बाहरी = 44 × 34 = 1496; पार्क = 1200। पथ = 296 m²। (280 में कोने छूटे; 264 अंदर वाला पथ।)" },
        { q: "A metal sphere of radius 6 cm is melted and recast into small spheres of radius 2 cm each. How many small spheres are formed?", qh: "6 cm त्रिज्या वाले धातु के गोले को पिघलाकर 2 cm त्रिज्या के छोटे गोले बनाए गए। कितने छोटे गोले बनेंगे?", o: ["3", "9", "36", "27"], a: 3, e: "Number = (6/2)³ = 3³ = 27 (volume ∝ r³). 9 = (6/2)² wrongly uses area.", eh: "संख्या = (6/2)³ = 27 (आयतन ∝ r³)।" },
        { q: "The length of a rectangle is increased by 20% and the breadth is decreased by 20%. The area:", qh: "एक आयत की लंबाई 20% बढ़ाई और चौड़ाई 20% घटाई गई। क्षेत्रफल:", o: ["decreases by 4%", "does not change", "increases by 4%", "decreases by 2%"], oh: ["4% घटता है", "नहीं बदलता", "4% बढ़ता है", "2% घटता है"], a: 0, e: "1.2 × 0.8 = 0.96 → 4% decrease. Shortcut: 20 − 20 − (20 × 20)/100 = −4%.", eh: "1.2 × 0.8 = 0.96 → 4% कमी।" },
        { q: "If each edge of a cube is increased by 50%, its surface area increases by:", qh: "यदि घन का प्रत्येक किनारा 50% बढ़ाया जाए, तो उसका पृष्ठीय क्षेत्रफल कितना बढ़ेगा?", o: ["50%", "125%", "150%", "225%"], a: 1, e: "Surface ∝ a². (1.5)² = 2.25 → increase of 125%. (225% is the new area as a percentage of the old.)", eh: "पृष्ठ ∝ a²। (1.5)² = 2.25 → 125% वृद्धि।" }
      ]
    },
    {
      id: "math-data-handling",
      en: "Data Handling: Tally, Pictograph, Bar Graph, Mean-Median-Mode",
      hi: "आँकड़ों का प्रबंधन: मिलान चिह्न, चित्रालेख, दंड आलेख, माध्य-माध्यिका-बहुलक",
      priority: "medium",
      html: `
<div class="en"><p><b>Why it matters:</b> 1–2 questions on reading pictographs/bar graphs and computing mean, median, mode or range, plus pedagogy questions on how to introduce data handling through real class data.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> चित्रालेख/दंड आलेख पढ़ने तथा माध्य, माध्यिका, बहुलक या परिसर निकालने पर 1–2 प्रश्न, साथ ही वास्तविक कक्षा-आँकड़ों से आँकड़ा प्रबंधन शुरू करने पर शिक्षणशास्त्रीय प्रश्न।</p></div>

<h3><span class="en">Collecting & Organising Data</span><span class="hi">आँकड़ों का संग्रह एवं व्यवस्थापन</span></h3>
<div class="en"><ul>
<li><b>Raw data</b>: unorganised collected information. <b>Frequency</b>: number of times a value occurs.</li>
<li><b>Tally marks</b>: one stroke per item; the 5th stroke crosses the first four (𝍸 = 5). 7 = 𝍸 ||.</li>
<li><b>Frequency distribution table</b>: value / tally / frequency columns.</li>
<li><b>Pictograph</b>: pictures/symbols represent data; always has a <b>key/scale</b> (1 symbol = 10 books). Half symbol = half the value.</li>
<li><b>Bar graph</b>: bars of <b>equal width</b> and equal gaps; <b>height/length</b> shows the value; scale chosen sensibly.</li>
<li><b>Pie chart</b> (introduction): whole circle = 360° = total.</li></ul></div>
<div class="hi"><ul>
<li><b>अपरिष्कृत आँकड़े</b>: असंगठित जानकारी। <b>बारंबारता</b>: कोई मान कितनी बार आया।</li>
<li><b>मिलान चिह्न</b>: प्रत्येक वस्तु के लिए एक रेखा; पाँचवीं रेखा पहली चार को काटती है (𝍸 = 5)।</li>
<li><b>बारंबारता बंटन सारणी</b>: मान / मिलान चिह्न / बारंबारता।</li>
<li><b>चित्रालेख</b>: चित्र/संकेतों से आँकड़े; सदैव <b>कुंजी/पैमाना</b> (1 चिह्न = 10 पुस्तकें)। आधा चिह्न = आधा मान।</li>
<li><b>दंड आलेख</b>: दंडों की <b>चौड़ाई समान</b> और अंतराल समान; <b>ऊँचाई</b> मान दर्शाती है।</li>
<li><b>पाई चार्ट</b>: पूरा वृत्त = 360° = कुल।</li></ul></div>

<h3><span class="en">Measures of Central Tendency</span><span class="hi">केंद्रीय प्रवृत्ति के माप</span></h3>
<table><tr><th>Measure / माप</th><th>How / कैसे</th><th>Example (2,3,3,5,7)</th></tr>
<tr><td>Mean / माध्य (औसत)</td><td>Sum ÷ number of observations</td><td>20 ÷ 5 = 4</td></tr>
<tr><td>Median / माध्यिका</td><td>Middle value after arranging; even n → average of two middle values</td><td>3</td></tr>
<tr><td>Mode / बहुलक</td><td>Most frequent value</td><td>3</td></tr>
<tr><td>Range / परिसर</td><td>Highest − lowest</td><td>7 − 2 = 5</td></tr></table>
<div class="en"><p>Mean of first n natural numbers = (n + 1)/2. Total = mean × number. Empirical relation: Mode = 3 Median − 2 Mean.</p></div>
<div class="hi"><p>प्रथम n प्राकृत संख्याओं का माध्य = (n + 1)/2। योग = माध्य × संख्या। संबंध: बहुलक = 3 माध्यिका − 2 माध्य।</p></div>
<div class="box example"><span class="en"><b>Example:</b> Mean marks of 5 students = 40 → total 200. Remove a student with 60 → 140 ÷ 4 = <b>35</b>.</span><span class="hi"><b>उदाहरण:</b> 5 छात्रों का माध्य 40 → योग 200। 60 अंक वाला हटाएँ → 140 ÷ 4 = <b>35</b>।</span></div>
<div class="box trap"><span class="en">Median needs the data <b>arranged in order</b> first. For even count (2, 4, 6, 8) median = (4 + 6)/2 = 5, not 4 or 6. In a pictograph, always multiply by the key.</span><span class="hi">माध्यिका से पहले आँकड़ों को <b>क्रम में</b> लगाएँ। सम संख्या (2, 4, 6, 8) में माध्यिका = (4 + 6)/2 = 5। चित्रालेख में सदैव कुंजी से गुणा करें।</span></div>
<div class="box tip"><span class="en"><b>Pedagogy:</b> Begin with children's own data — favourite fruits, birthdays by month, mode of travel — collect with tally marks, display as pictograph/bar graph, then ask questions (Which is most liked? How many more?). This links maths with life (NCF 2005).</span><span class="hi"><b>शिक्षणशास्त्र:</b> बच्चों के अपने आँकड़ों से शुरुआत करें — पसंदीदा फल, जन्म-माह, आने का साधन — मिलान चिह्नों से संग्रह, चित्रालेख/दंड आलेख में प्रदर्शन, फिर प्रश्न। यह गणित को जीवन से जोड़ता है (NCF 2005)।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> tally bundle = 5; pictograph needs key; bar graph equal widths; mean = sum/n; median = middle (sorted); mode = most frequent; range = max − min.</span><span class="hi"><b>त्वरित स्मरण:</b> मिलान समूह = 5; चित्रालेख में कुंजी; दंड की चौड़ाई समान; माध्य = योग/n; माध्यिका = मध्य (क्रमबद्ध); बहुलक = सर्वाधिक बार; परिसर = अधिकतम − न्यूनतम।</span></div>
<h3><span class="en">Exam-level Averages & Central Tendency</span><span class="hi">परीक्षा-स्तर औसत एवं केंद्रीय प्रवृत्ति</span></h3>
<div class="en"><ul>
<li><b>Total = average × number</b> — almost every average question is solved through totals.</li>
<li>Excluded / included value = new total − old total. Wrong entry corrected: new mean = (old total − wrong + correct)/n.</li>
<li>Overlapping groups: 6th of 11 results = (sum of first 6) + (sum of last 6) − (sum of all 11).</li>
<li>Raise average by d with one more entry: required = new average × (n + 1) − old total.</li>
<li>If every value is multiplied by k and then c is added, the mean becomes k × mean + c (range/median also change by the same rule; adding c does not change range).</li>
<li>Mean of first n natural numbers = (n + 1)/2; first n odd numbers: sum n² → mean n; first n even numbers: sum n(n + 1) → mean n + 1.</li>
<li><b>Empirical relation</b>: Mode = 3 Median − 2 Mean.</li>
<li>Pie chart: central angle = (value/total) × 360°. Histogram: for continuous class intervals (bars touch).</li></ul></div>
<div class="hi"><ul>
<li><b>योग = औसत × संख्या</b> — लगभग हर औसत प्रश्न योग से हल होता है।</li>
<li>हटाया/जोड़ा गया मान = नया योग − पुराना योग। गलत प्रविष्टि सुधार: (पुराना योग − गलत + सही)/n।</li>
<li>11 परिणामों में 6वाँ = (पहले 6 का योग) + (अंतिम 6 का योग) − (सभी 11 का योग)।</li>
<li>एक और प्रविष्टि से औसत d बढ़ाना: आवश्यक = नया औसत × (n + 1) − पुराना योग।</li>
<li>हर मान को k से गुणा कर c जोड़ें → माध्य = k × माध्य + c।</li>
<li>प्रथम n प्राकृत संख्याओं का माध्य = (n + 1)/2; प्रथम n विषम संख्याओं का योग n² → माध्य n।</li>
<li><b>आनुभविक संबंध</b>: बहुलक = 3 माध्यिका − 2 माध्य।</li>
<li>पाई चार्ट: केंद्रीय कोण = (मान/योग) × 360°। आयतचित्र (हिस्टोग्राम): सतत वर्ग-अंतराल हेतु।</li></ul></div>
`,
      questions: [
        { q: "The mean marks of 5 students is 40. If a student who scored 60 leaves, what is the mean of the remaining students?", qh: "5 छात्रों के औसत अंक 40 हैं। यदि 60 अंक वाला छात्र चला जाए, तो शेष का औसत क्या होगा?", o: ["40", "30", "35", "45"], a: 2, e: "Total = 5 × 40 = 200. Remaining total = 200 − 60 = 140. Mean = 140 ÷ 4 = 35.", eh: "योग = 200। शेष योग = 140। माध्य = 140 ÷ 4 = 35।" },
        { q: "A bar graph shows books sold: Mon 20, Tue 35, Wed 15, Thu 30. What is the difference between the highest and lowest sales?", qh: "एक दंड आलेख में पुस्तकों की बिक्री: सोम 20, मंगल 35, बुध 15, गुरु 30। अधिकतम और न्यूनतम बिक्री का अंतर कितना है?", o: ["20", "15", "35", "50"], a: 0, e: "Highest = 35 (Tue), lowest = 15 (Wed). Difference = 35 − 15 = 20.", eh: "अधिकतम = 35, न्यूनतम = 15। अंतर = 20।" },
        { q: "What is the most appropriate way to introduce data handling in Class 3?", qh: "कक्षा 3 में आँकड़ा प्रबंधन प्रारंभ करने का सबसे उपयुक्त तरीका कौन-सा है?", o: ["Ask learners to memorise the formula of mean", "Collect data on classmates' favourite fruits and make a pictograph", "Show a pie chart from a newspaper", "Give definitions of mode and median"], oh: ["छात्रों से माध्य का सूत्र रटवाना", "सहपाठियों के पसंदीदा फलों के आँकड़े एकत्र कर चित्रालेख बनवाना", "अख़बार से पाई चार्ट दिखाना", "बहुलक और माध्यिका की परिभाषाएँ देना"], a: 1, e: "Collecting and representing children's own, familiar data is concrete, meaningful and activity-based.", eh: "बच्चों के अपने परिचित आँकड़े एकत्र कर प्रदर्शित करना मूर्त, सार्थक व गतिविधि-आधारित है।" },
        { q: "The mean of the first 10 odd natural numbers is:", qh: "प्रथम 10 विषम प्राकृत संख्याओं का माध्य है:", o: ["10", "11", "9", "100"], a: 0, e: "Sum of first n odd numbers = n² = 100. Mean = 100 ÷ 10 = 10.", eh: "प्रथम n विषम संख्याओं का योग = n² = 100। माध्य = 10।" },
        { q: "The average of 5 numbers is 18. If one number is removed, the average of the remaining numbers becomes 16. The removed number is:", qh: "5 संख्याओं का औसत 18 है। एक संख्या हटाने पर शेष का औसत 16 हो जाता है। हटाई गई संख्या है:", o: ["2", "26", "18", "34"], a: 1, e: "Total 5 × 18 = 90; remaining 4 × 16 = 64. Removed = 90 − 64 = 26.", eh: "योग 90; शेष 64। हटाई गई = 26।" },
        { q: "The average of 11 results is 50. The average of the first six is 49 and that of the last six is 52. The sixth result is:", qh: "11 परिणामों का औसत 50 है। पहले छह का औसत 49 और अंतिम छह का 52 है। छठा परिणाम है:", o: ["50", "52", "56", "58"], a: 2, e: "First six = 294, last six = 312; together they count the 6th result twice. 6th = 294 + 312 − 550 = 56.", eh: "पहले छह = 294, अंतिम छह = 312; छठा दो बार गिना गया। छठा = 294 + 312 − 550 = 56।" },
        { q: "The median of 10, 15, 8, 22, 17, 12 is:", qh: "10, 15, 8, 22, 17, 12 की माध्यिका है:", o: ["15", "12", "14", "13.5"], a: 3, e: "Sorted: 8, 10, 12, 15, 17, 22. Even count → median = (12 + 15)/2 = 13.5. (Not sorting first gives a wrong answer.)", eh: "क्रम: 8, 10, 12, 15, 17, 22। माध्यिका = (12 + 15)/2 = 13.5।" },
        { q: "For a moderately skewed distribution the mean is 30 and the median is 28. Using the empirical relation, the mode is:", qh: "एक मध्यम विषम बंटन का माध्य 30 और माध्यिका 28 है। आनुभविक संबंध से बहुलक है:", o: ["24", "26", "32", "29"], a: 0, e: "Mode = 3 Median − 2 Mean = 84 − 60 = 24.", eh: "बहुलक = 3 माध्यिका − 2 माध्य = 84 − 60 = 24।" },
        { q: "A batsman's average in 10 innings is 40. How many runs must he score in the 11th innings to raise his average by 2?", qh: "एक बल्लेबाज़ का 10 पारियों का औसत 40 है। औसत 2 बढ़ाने के लिए 11वीं पारी में उसे कितने रन बनाने होंगे?", o: ["42", "62", "52", "60"], a: 1, e: "Needed total = 42 × 11 = 462; present total = 400. Runs = 62.", eh: "आवश्यक योग = 42 × 11 = 462; वर्तमान = 400। रन = 62।" },
        { q: "The average age of 30 students is 12 years. When the teacher's age is included, the average becomes 13 years. The teacher's age is:", qh: "30 छात्रों की औसत आयु 12 वर्ष है। शिक्षक की आयु जोड़ने पर औसत 13 वर्ष हो जाता है। शिक्षक की आयु है:", o: ["13 years", "42 years", "43 years", "31 years"], oh: ["13 वर्ष", "42 वर्ष", "43 वर्ष", "31 वर्ष"], a: 2, e: "New total 31 × 13 = 403; old 30 × 12 = 360. Teacher = 43 years.", eh: "नया योग 403; पुराना 360। शिक्षक = 43 वर्ष।" },
        { q: "A family spends ₹2,000 out of a monthly income of ₹12,000 on education. In a pie chart, the central angle for education is:", qh: "एक परिवार ₹12,000 मासिक आय में से ₹2,000 शिक्षा पर खर्च करता है। पाई चार्ट में शिक्षा का केंद्रीय कोण है:", o: ["30°", "45°", "72°", "60°"], a: 3, e: "(2000/12000) × 360° = 1/6 × 360° = 60°.", eh: "(2000/12000) × 360° = 60°।" },
        { q: "The mean of x, x + 2, x + 4, x + 6 and x + 8 is 11. The value of x is:", qh: "x, x + 2, x + 4, x + 6 और x + 8 का माध्य 11 है। x का मान है:", o: ["7", "9", "11", "5"], a: 0, e: "Sum = 5x + 20 = 55 → x = 7. (Mean of an AP = middle term x + 4 = 11.)", eh: "योग = 5x + 20 = 55 → x = 7।" },
        { q: "The mean of 20 observations is 15. If each observation is multiplied by 2 and then 3 is added, the new mean is:", qh: "20 प्रेक्षणों का माध्य 15 है। प्रत्येक को 2 से गुणा कर 3 जोड़ने पर नया माध्य है:", o: ["30", "33", "35", "18"], a: 1, e: "New mean = 2 × 15 + 3 = 33.", eh: "नया माध्य = 2 × 15 + 3 = 33।" },
        { q: "The average of all prime numbers between 30 and 50 is:", qh: "30 और 50 के बीच सभी अभाज्य संख्याओं का औसत है:", o: ["39", "40", "39.8", "41.2"], a: 2, e: "Primes: 31, 37, 41, 43, 47 → sum 199 → average 199/5 = 39.8.", eh: "अभाज्य: 31, 37, 41, 43, 47 → योग 199 → औसत 39.8।" },
        { q: "The mean of 10 observations was 40. Later it was found that 68 was wrongly copied as 86. The correct mean is:", qh: "10 प्रेक्षणों का माध्य 40 था। बाद में पता चला कि 68 को गलती से 86 लिखा गया। सही माध्य है:", o: ["41.8", "38", "40", "38.2"], a: 3, e: "Correct total = 400 − 86 + 68 = 382 → mean 38.2.", eh: "सही योग = 400 − 86 + 68 = 382 → माध्य 38.2।" },
        { q: "Which graph is most suitable for continuous grouped data with class intervals?", qh: "वर्ग-अंतराल वाले सतत समूहित आँकड़ों के लिए सबसे उपयुक्त आलेख कौन-सा है?", o: ["Histogram", "Pictograph", "Pie chart", "Double bar graph"], oh: ["आयतचित्र (हिस्टोग्राम)", "चित्रालेख", "पाई चार्ट", "दोहरा दंड आलेख"], a: 0, e: "A histogram has adjacent bars (no gaps) whose widths are class intervals — ideal for continuous data.", eh: "हिस्टोग्राम में सटे हुए दंड होते हैं जिनकी चौड़ाई वर्ग-अंतराल है — सतत आँकड़ों हेतु उपयुक्त।" },
        { q: "The median of the first 12 even natural numbers is:", qh: "प्रथम 12 सम प्राकृत संख्याओं की माध्यिका है:", o: ["12", "14", "13", "13.5"], a: 2, e: "Numbers 2, 4, …, 24. Middle two are the 6th and 7th: 12 and 14 → median 13.", eh: "2, 4, …, 24। मध्य के दो (6वाँ, 7वाँ) = 12, 14 → माध्यिका 13।" }
      ]
    },
    {
      id: "math-percentage-ratio",
      en: "Percentage, Ratio, Unitary Method, Simple Interest, Profit & Loss",
      hi: "प्रतिशत, अनुपात, ऐकिक नियम, साधारण ब्याज, लाभ-हानि",
      priority: "medium",
      html: `
<div class="en"><p><b>Why it matters:</b> Commercial arithmetic connects maths to daily life (shopping, savings) and gives 1–3 easy numerical questions. Remember: profit/loss % is always on <b>Cost Price</b>; discount % is on <b>Marked Price</b>.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> व्यावसायिक अंकगणित गणित को दैनिक जीवन (खरीदारी, बचत) से जोड़ता है और 1–3 आसान प्रश्न देता है। याद रखें: लाभ/हानि % सदैव <b>क्रय मूल्य</b> पर; बट्टा % <b>अंकित मूल्य</b> पर।</p></div>

<h3><span class="en">Percentage</span><span class="hi">प्रतिशत</span></h3>
<div class="en"><ul><li>Per cent = per hundred. x% = x/100. Fraction → % : multiply by 100 (3/5 = 60%). Decimal → %: shift point 2 places right (0.35 = 35%).</li>
<li>x% of y = x × y / 100. Increase by r% → new = old × (100 + r)/100.</li></ul></div>
<div class="hi"><ul><li>प्रतिशत = प्रति सौ। x% = x/100। भिन्न → %: 100 से गुणा (3/5 = 60%)। दशमलव → %: बिंदु 2 स्थान दाएँ (0.35 = 35%)।</li>
<li>y का x% = x × y / 100। r% वृद्धि → नया = पुराना × (100 + r)/100।</li></ul></div>
<table><tr><th>%</th><td>10%</td><td>12½%</td><td>20%</td><td>25%</td><td>33⅓%</td><td>50%</td><td>75%</td></tr><tr><th>Fraction</th><td>1/10</td><td>1/8</td><td>1/5</td><td>1/4</td><td>1/3</td><td>1/2</td><td>3/4</td></tr></table>

<h3><span class="en">Ratio & Unitary Method</span><span class="hi">अनुपात एवं ऐकिक नियम</span></h3>
<div class="en"><ul><li>Ratio a : b compares same-unit quantities; simplify by HCF (45 : 60 = 3 : 4). Ratio has no unit.</li>
<li>Divide N in ratio a : b → N × a/(a + b) and N × b/(a + b).</li>
<li><b>Unitary method</b>: find value of ONE, then of many. 6 pens cost ₹90 → 1 pen ₹15 → 10 pens ₹150.</li>
<li><b>Inverse proportion</b> (more workers, fewer days): workers × days = constant. 8 × 12 = 6 × d → d = 16.</li></ul></div>
<div class="hi"><ul><li>अनुपात a : b समान इकाई की राशियों की तुलना; म.स. से सरल (45 : 60 = 3 : 4)। अनुपात की कोई इकाई नहीं।</li>
<li>N को a : b में बाँटना → N × a/(a + b) और N × b/(a + b)।</li>
<li><b>ऐकिक नियम</b>: पहले एक का मान, फिर अनेक का। 6 पेन ₹90 → 1 पेन ₹15 → 10 पेन ₹150।</li>
<li><b>व्युत्क्रम समानुपात</b>: मज़दूर × दिन = स्थिर। 8 × 12 = 6 × d → d = 16।</li></ul></div>

<h3><span class="en">Formulas</span><span class="hi">सूत्र</span></h3>
<table><tr><th>Concept / अवधारणा</th><th>Formula / सूत्र</th></tr>
<tr><td>Simple Interest / साधारण ब्याज</td><td>SI = P × R × T / 100</td></tr>
<tr><td>Amount / मिश्रधन</td><td>A = P + SI</td></tr>
<tr><td>Profit / लाभ</td><td>SP − CP (when SP > CP)</td></tr>
<tr><td>Loss / हानि</td><td>CP − SP (when CP > SP)</td></tr>
<tr><td>Profit % / लाभ %</td><td>Profit / CP × 100</td></tr>
<tr><td>Loss % / हानि %</td><td>Loss / CP × 100</td></tr>
<tr><td>Discount / बट्टा</td><td>MP − SP; Discount % = Discount / MP × 100</td></tr></table>
<div class="box example"><span class="en"><b>Example:</b> SI on ₹2000 at 5% p.a. for 3 years = 2000 × 5 × 3 / 100 = <b>₹300</b>; Amount = ₹2300.</span><span class="hi"><b>उदाहरण:</b> ₹2000 पर 5% वार्षिक दर से 3 वर्ष का साधारण ब्याज = 2000 × 5 × 3 / 100 = <b>₹300</b>; मिश्रधन = ₹2300।</span></div>
<div class="box trap"><span class="en">Bought at ₹250, sold at ₹200: loss = 50; loss % = 50/<b>250</b> × 100 = 20% (NOT 50/200 = 25%). Also: increase by 20% then find original → divide by 1.2, don't subtract 20% of the new value.</span><span class="hi">₹250 में खरीदा, ₹200 में बेचा: हानि 50; हानि % = 50/<b>250</b> × 100 = 20% (50/200 = 25% नहीं)। 20% वृद्धि के बाद मूल ज्ञात करना → 1.2 से भाग दें, नए मान का 20% न घटाएँ।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> % = /100; P/L % on CP; discount % on MP; SI = PRT/100; A = P + SI; unitary → find one first.</span><span class="hi"><b>त्वरित स्मरण:</b> % = /100; लाभ/हानि % क्रय मूल्य पर; बट्टा % अंकित मूल्य पर; SI = PRT/100; A = P + SI; ऐकिक → पहले एक का मान।</span></div>
<h3><span class="en">Exam-level Commercial Maths: CI, Discounts, True & Banker's Discount</span><span class="hi">परीक्षा-स्तर व्यावसायिक गणित: चक्रवृद्धि ब्याज, बट्टा, वास्तविक एवं बैंकर बट्टा</span></h3>
<div class="en"><ul>
<li><b>Compound interest</b>: A = P(1 + R/100)<sup>T</sup>; CI = A − P. For 2 years: CI − SI = P(R/100)². Population growth uses the same formula.</li>
<li>SI doubling: P doubles in T years → R = 100/T %. If amounts after T₁ and T₂ years are given, SI per year = difference ÷ (T₂ − T₁), then P = A₁ − SI × T₁.</li>
<li><b>Successive changes</b> a% and b%: net = a + b + ab/100 (use −ve for decrease). Discounts 20% and 10% → 28%.</li>
<li>Marked up m% then discount d%: profit% = m − d − md/100. False weight: gain% = error/(true value − error) × 100 (900 g for 1 kg → 100/900 × 100 = 11 1/9 %).</li>
<li>A is r% more than B → B is r/(100 + r) × 100 % less than A (25% more → 20% less). Price up r% → cut consumption by r/(100 + r) × 100 %.</li>
<li><b>Present worth (PW)</b> of amount A due after T years = 100A/(100 + RT). <b>True discount</b> TD = A − PW = SI on PW. <b>Banker's discount</b> BD = SI on A (face value). <b>Banker's gain</b> BG = BD − TD = SI on TD. Hence <b>BD/TD = 1 + RT/100</b>.</li>
<li>Ratios: A : B = 2 : 3, B : C = 4 : 5 → make B equal → 8 : 12 : 15. 2A = 3B = 4C = k → A : B : C = 1/2 : 1/3 : 1/4 = 6 : 4 : 3.</li></ul></div>
<div class="hi"><ul>
<li><b>चक्रवृद्धि ब्याज</b>: A = P(1 + R/100)<sup>T</sup>; CI = A − P। 2 वर्ष: CI − SI = P(R/100)²। जनसंख्या वृद्धि भी इसी सूत्र से।</li>
<li>साधारण ब्याज से धन T वर्ष में दोगुना → R = 100/T %।</li>
<li><b>क्रमिक परिवर्तन</b> a% और b%: कुल = a + b + ab/100। बट्टे 20% व 10% → 28%।</li>
<li>m% अधिक अंकित, d% बट्टा: लाभ% = m − d − md/100। कम तौल: लाभ% = त्रुटि/(सही − त्रुटि) × 100 (1 kg के स्थान पर 900 g → 11 1/9 %)।</li>
<li>A, B से r% अधिक → B, A से r/(100 + r) × 100 % कम (25% अधिक → 20% कम)।</li>
<li><b>वर्तमान मूल्य</b> PW = 100A/(100 + RT)। <b>वास्तविक बट्टा</b> TD = A − PW = PW पर साधारण ब्याज। <b>बैंकर बट्टा</b> BD = अंकित राशि A पर साधारण ब्याज। <b>बैंकर लाभ</b> = BD − TD = TD पर साधारण ब्याज। अतः <b>BD/TD = 1 + RT/100</b>।</li>
<li>अनुपात: A : B = 2 : 3, B : C = 4 : 5 → 8 : 12 : 15। 2A = 3B = 4C → 6 : 4 : 3।</li></ul></div>
<div class="box example"><span class="en"><b>Example:</b> BD = 11/10 of TD for a sum due in 2 years → 1 + 2R/100 = 11/10 → R = 5%.</span><span class="hi"><b>उदाहरण:</b> 2 वर्ष बाद देय राशि पर BD = TD का 11/10 → 1 + 2R/100 = 11/10 → R = 5%।</span></div>
`,
      questions: [
        { q: "Divide ₹720 between A and B in the ratio 4 : 5.", qh: "₹720 को A और B में 4 : 5 के अनुपात में बाँटिए।", o: ["₹320 and ₹400", "₹300 and ₹420", "₹360 and ₹360", "₹288 and ₹432"], oh: ["₹320 और ₹400", "₹300 और ₹420", "₹360 और ₹360", "₹288 और ₹432"], a: 0, e: "Total parts = 9; one part = 720 ÷ 9 = 80. A = 4 × 80 = ₹320, B = 5 × 80 = ₹400.", eh: "कुल भाग = 9; एक भाग = 80। A = ₹320, B = ₹400।" },
        { q: "A number increased by 20% becomes 360. The number is:", qh: "एक संख्या में 20% वृद्धि करने पर वह 360 हो जाती है। संख्या है:", o: ["288", "320", "340", "300"], a: 3, e: "x × 120/100 = 360 → x = 360 × 100/120 = 300.", eh: "x × 120/100 = 360 → x = 300।" },
        { q: "The compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually, is:", qh: "₹10,000 पर 10% वार्षिक दर से 2 वर्ष का चक्रवृद्धि ब्याज (वार्षिक संयोजन) है:", o: ["₹2,000", "₹2,100", "₹2,010", "₹1,100"], a: 1, e: "A = 10000 × 1.1² = 12100 → CI = ₹2,100. (₹2,000 is simple interest.)", eh: "A = 10000 × 1.1² = 12100 → CI = ₹2,100। (₹2,000 साधारण ब्याज है।)" },
        { q: "The difference between compound interest and simple interest on ₹5,000 for 2 years at 10% per annum is:", qh: "₹5,000 पर 10% वार्षिक दर से 2 वर्ष के चक्रवृद्धि और साधारण ब्याज का अंतर है:", o: ["₹5", "₹500", "₹100", "₹50"], a: 3, e: "For 2 years: CI − SI = P(R/100)² = 5000 × 0.01 = ₹50.", eh: "2 वर्ष हेतु: CI − SI = P(R/100)² = 5000 × 0.01 = ₹50।" },
        { q: "A sum of money doubles itself in 8 years at simple interest. The rate of interest per annum is:", qh: "कोई धनराशि साधारण ब्याज पर 8 वर्ष में दोगुनी हो जाती है। वार्षिक ब्याज दर है:", o: ["8%", "10%", "12.5%", "16%"], a: 2, e: "Interest = P in 8 years → P × R × 8/100 = P → R = 100/8 = 12.5%.", eh: "8 वर्ष में ब्याज = P → R = 100/8 = 12.5%।" },
        { q: "A sum lent at simple interest amounts to ₹1,120 in 2 years and to ₹1,200 in 3 years. The sum is:", qh: "साधारण ब्याज पर दी गई एक राशि 2 वर्ष में ₹1,120 और 3 वर्ष में ₹1,200 हो जाती है। मूलधन है:", o: ["₹1,000", "₹880", "₹1,040", "₹960"], a: 3, e: "SI for 1 year = 1200 − 1120 = 80. SI for 2 years = 160. Principal = 1120 − 160 = ₹960.", eh: "1 वर्ष का ब्याज = 80; 2 वर्ष का = 160। मूलधन = 1120 − 160 = ₹960।" },
        { q: "The banker's discount on a sum due 3 years hence is 6/5 of the true discount. The rate of interest per annum is:", qh: "3 वर्ष बाद देय एक राशि पर बैंकर बट्टा, वास्तविक बट्टे का 6/5 है। वार्षिक ब्याज दर है:", o: ["6 2/3 %", "5%", "20%", "6%"], a: 0, e: "BD/TD = 1 + RT/100 → 6/5 = 1 + 3R/100 → 3R/100 = 1/5 → R = 20/3 = 6 2/3 %. (20% is RT, not R.)", eh: "BD/TD = 1 + RT/100 → 6/5 = 1 + 3R/100 → R = 20/3 = 6 2/3 %।" },
        { q: "The true discount on ₹1,100 due 1 year hence at 10% per annum simple interest is:", qh: "1 वर्ष बाद देय ₹1,100 पर 10% वार्षिक साधारण ब्याज से वास्तविक बट्टा है:", o: ["₹110", "₹100", "₹90", "₹10"], a: 1, e: "PW = 100 × 1100/(100 + 10) = ₹1,000. TD = 1100 − 1000 = ₹100. (₹110 is the banker's discount = SI on 1100.)", eh: "PW = 100 × 1100/110 = ₹1,000। TD = ₹100। (₹110 बैंकर बट्टा है।)" },
        { q: "The true discount on a bill due 1 year hence at 10% per annum is ₹100. The banker's discount on the bill is:", qh: "1 वर्ष बाद देय एक बिल पर 10% वार्षिक दर से वास्तविक बट्टा ₹100 है। बिल पर बैंकर बट्टा है:", o: ["₹100", "₹90", "₹110", "₹121"], a: 2, e: "Banker's gain = SI on TD = 100 × 10 × 1/100 = ₹10. BD = TD + BG = ₹110.", eh: "बैंकर लाभ = TD पर ब्याज = ₹10। BD = 100 + 10 = ₹110।" },
        { q: "Two successive discounts of 20% and 10% are equivalent to a single discount of:", qh: "20% और 10% के दो क्रमिक बट्टे किस एकल बट्टे के बराबर हैं?", o: ["30%", "32%", "25%", "28%"], a: 3, e: "100 → 80 → 72, so single discount = 28%. Formula: 20 + 10 − (20 × 10)/100 = 28%.", eh: "100 → 80 → 72, अतः 28%। सूत्र: 20 + 10 − 200/100 = 28%।" },
        { q: "By selling an article for ₹720 a man loses 10%. At what price should he sell it to gain 15%?", qh: "एक वस्तु ₹720 में बेचने पर 10% हानि होती है। 15% लाभ के लिए उसे किस मूल्य पर बेचना चाहिए?", o: ["₹920", "₹828", "₹880", "₹792"], a: 0, e: "CP = 720/0.9 = ₹800. SP for 15% gain = 800 × 1.15 = ₹920. (₹828 wrongly applies 15% to 720.)", eh: "क्रय मूल्य = 720/0.9 = ₹800। 15% लाभ पर = ₹920।" },
        { q: "A shopkeeper marks his goods 25% above cost price and allows a discount of 10%. His profit per cent is:", qh: "एक दुकानदार वस्तुओं पर क्रय मूल्य से 25% अधिक मूल्य अंकित करता है और 10% बट्टा देता है। उसका लाभ प्रतिशत है:", o: ["15%", "12.5%", "10%", "13.5%"], a: 1, e: "CP 100 → MP 125 → SP = 125 × 0.9 = 112.5 → profit 12.5%.", eh: "CP 100 → MP 125 → SP 112.5 → लाभ 12.5%।" },
        { q: "A dishonest dealer claims to sell at cost price but uses a weight of 900 g for 1 kg. His gain per cent is:", qh: "एक बेईमान व्यापारी क्रय मूल्य पर बेचने का दावा करता है पर 1 kg के स्थान पर 900 g तौलता है। उसका लाभ प्रतिशत है:", o: ["10%", "9%", "11 1/9 %", "11%"], a: 2, e: "Gain% = error/(true weight given) × 100 = 100/900 × 100 = 11 1/9 %. (10% wrongly divides by 1000.)", eh: "लाभ% = 100/900 × 100 = 11 1/9 %।" },
        { q: "A's salary is 25% more than B's. By what per cent is B's salary less than A's?", qh: "A का वेतन B के वेतन से 25% अधिक है। B का वेतन A से कितने प्रतिशत कम है?", o: ["25%", "15%", "22.5%", "20%"], a: 3, e: "B = 100, A = 125. B is less by 25/125 × 100 = 20%.", eh: "B = 100, A = 125। B कम = 25/125 × 100 = 20%।" },
        { q: "The population of a town is 10,000 and increases at 10% per annum. What will it be after 2 years?", qh: "एक नगर की जनसंख्या 10,000 है और 10% वार्षिक दर से बढ़ती है। 2 वर्ष बाद जनसंख्या होगी:", o: ["12,100", "12,000", "12,210", "11,000"], a: 0, e: "10000 × 1.1 × 1.1 = 12,100 (compound growth, not 12,000).", eh: "10000 × 1.1 × 1.1 = 12,100।" },
        { q: "If A : B = 2 : 3 and B : C = 4 : 5, then A : B : C is:", qh: "यदि A : B = 2 : 3 और B : C = 4 : 5, तो A : B : C है:", o: ["2 : 3 : 5", "8 : 12 : 15", "4 : 6 : 5", "8 : 15 : 12"], a: 1, e: "Make B common: A : B = 8 : 12, B : C = 12 : 15 → 8 : 12 : 15.", eh: "B समान करें: 8 : 12 और 12 : 15 → 8 : 12 : 15।" },
        { q: "If 2A = 3B = 4C, then A : B : C is:", qh: "यदि 2A = 3B = 4C, तो A : B : C है:", o: ["2 : 3 : 4", "4 : 3 : 2", "6 : 4 : 3", "3 : 4 : 6"], a: 2, e: "Let 2A = 3B = 4C = 12 → A = 6, B = 4, C = 3 → 6 : 4 : 3.", eh: "2A = 3B = 4C = 12 → A = 6, B = 4, C = 3।" },
        { q: "The price of sugar rises by 25%. By how much per cent must a family reduce its consumption so that its expenditure does not change?", qh: "चीनी का मूल्य 25% बढ़ जाता है। खर्च न बदले इसके लिए परिवार को खपत कितने प्रतिशत घटानी होगी?", o: ["25%", "15%", "22%", "20%"], a: 3, e: "Reduction = r/(100 + r) × 100 = 25/125 × 100 = 20%.", eh: "कमी = 25/125 × 100 = 20%।" },
        { q: "Two numbers are in the ratio 3 : 5. If 9 is subtracted from each, the ratio becomes 12 : 23. The smaller number is:", qh: "दो संख्याएँ 3 : 5 के अनुपात में हैं। प्रत्येक में से 9 घटाने पर अनुपात 12 : 23 हो जाता है। छोटी संख्या है:", o: ["33", "27", "36", "45"], a: 0, e: "(3x − 9)/(5x − 9) = 12/23 → 69x − 207 = 60x − 108 → 9x = 99 → x = 11. Smaller = 33 (check 24 : 46 = 12 : 23).", eh: "(3x − 9)/(5x − 9) = 12/23 → 9x = 99 → x = 11। छोटी = 33।" }
      ]
    },
    {
      id: "math-time-work-speed",
      en: "Time & Work, Pipes, Speed–Distance, Trains & Boats",
      hi: "समय व कार्य, नल-टंकी, चाल-दूरी, रेलगाड़ी एवं नाव",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> The real paper had three such questions: A (12 days) + B (15 days) together → 20/3 days; "3 men or 5 women or 8 boys finish in 38 days" → 6 men + 10 women + 6 boys take 8 days; a 50 m train crossing a 100 m platform in 10 s → 54 km/h.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> वास्तविक प्रश्नपत्र में ऐसे तीन प्रश्न थे: A (12 दिन) + B (15 दिन) साथ → 20/3 दिन; "3 पुरुष या 5 महिलाएँ या 8 लड़के 38 दिन में" → 6 पुरुष + 10 महिलाएँ + 6 लड़के 8 दिन; 50 m ट्रेन 100 m प्लेटफ़ॉर्म 10 सेकंड में → 54 km/h।</p></div>

<h3><span class="en">Time & Work</span><span class="hi">समय एवं कार्य</span></h3>
<div class="en"><ul>
<li>If A finishes in a days, A's one-day work = 1/a. Together: 1/a + 1/b → time = ab/(a + b) (12 and 15 → 180/27 = 20/3 days).</li>
<li>A + B, B + C, C + A given: add all three → 2(A + B + C).</li>
<li><b>Equivalence</b> problems: convert everyone into one unit. 3M = 5W = 8B → 1M = 8/3 B, 1W = 8/5 B. Then (workers × days) is constant.</li>
<li>M₁D₁H₁/W₁ = M₂D₂H₂/W₂ (men × days × hours per day ÷ work).</li>
<li>Efficiency: "A is twice as efficient as B" → A's rate = 2 × B's rate, A takes half the time.</li>
<li>Pipes: filling pipe +, emptying pipe −. Fill in 20 min, empty in 30 min → 1/20 − 1/30 = 1/60 → 60 min.</li></ul></div>
<div class="hi"><ul>
<li>A, a दिन में → एक दिन का कार्य 1/a। साथ में: ab/(a + b) दिन (12 और 15 → 20/3 दिन)।</li>
<li>A + B, B + C, C + A दिए हों: तीनों जोड़ें → 2(A + B + C)।</li>
<li><b>समतुल्यता</b>: सबको एक इकाई में बदलें। 3M = 5W = 8B → 1M = 8/3 B। फिर (श्रमिक × दिन) स्थिर।</li>
<li>M₁D₁H₁/W₁ = M₂D₂H₂/W₂।</li>
<li>नल: भरने वाला +, खाली करने वाला −।</li></ul></div>

<h3><span class="en">Speed, Distance, Trains & Boats</span><span class="hi">चाल, दूरी, रेलगाड़ी एवं नाव</span></h3>
<div class="en"><ul>
<li>Distance = speed × time. <b>km/h → m/s: × 5/18</b>; m/s → km/h: × 18/5 (15 m/s = 54 km/h; 72 km/h = 20 m/s).</li>
<li>Train crossing a pole/man: distance = train length. Crossing a platform/bridge: distance = <b>train + platform</b>.</li>
<li>Two trains: opposite directions → add speeds; same direction → subtract speeds; distance = sum of lengths.</li>
<li><b>Average speed</b> for equal distances at x and y: 2xy/(x + y) (60 and 40 → 48, not 50).</li>
<li>Late/early problems: difference of times = d/x − d/y.</li>
<li>Boats: downstream = u + v, upstream = u − v; still-water speed = (down + up)/2, stream = (down − up)/2.</li></ul></div>
<div class="hi"><ul>
<li>दूरी = चाल × समय। <b>km/h → m/s: × 5/18</b>; m/s → km/h: × 18/5।</li>
<li>खंभा/व्यक्ति पार करना: दूरी = ट्रेन की लंबाई। प्लेटफ़ॉर्म/पुल: दूरी = <b>ट्रेन + प्लेटफ़ॉर्म</b>।</li>
<li>दो ट्रेनें: विपरीत दिशा → चालें जोड़ें; समान दिशा → घटाएँ; दूरी = लंबाइयों का योग।</li>
<li>समान दूरी x और y चाल से: <b>औसत चाल</b> = 2xy/(x + y)।</li>
<li>नाव: अनुप्रवाह = u + v, ऊर्ध्वप्रवाह = u − v।</li></ul></div>
<div class="box trap"><span class="en">Typical wrong options: the reciprocal (3/20 days instead of 20/3), the answer in m/s when km/h is asked (15 vs 54), forgetting the platform length, or the simple average of two speeds.</span><span class="hi">सामान्य गलत विकल्प: व्युत्क्रम (20/3 के स्थान पर 3/20), km/h पूछे जाने पर m/s में उत्तर (54 के स्थान पर 15), प्लेटफ़ॉर्म की लंबाई भूलना, दो चालों का साधारण औसत।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> together = ab/(a + b); convert workers to one unit; × 5/18 and × 18/5; platform → add lengths; average speed 2xy/(x + y); downstream u + v, upstream u − v.</span><span class="hi"><b>त्वरित स्मरण:</b> साथ = ab/(a + b); श्रमिकों को एक इकाई में; × 5/18 व × 18/5; प्लेटफ़ॉर्म → लंबाइयाँ जोड़ें; औसत चाल 2xy/(x + y); अनुप्रवाह u + v, ऊर्ध्वप्रवाह u − v।</span></div>
`,
      questions: [
        { q: "A can do a piece of work in 8 days and B can do it in 12 days. Working together, they will finish it in:", qh: "A एक कार्य 8 दिन में और B उसे 12 दिन में कर सकता है। साथ मिलकर वे इसे कितने समय में पूरा करेंगे?", o: ["24/5 days", "5/24 day", "20 days", "10 days"], oh: ["24/5 दिन", "5/24 दिन", "20 दिन", "10 दिन"], a: 0, e: "1/8 + 1/12 = 3/24 + 2/24 = 5/24 per day → time = 24/5 = 4 4/5 days. (5/24 is the one-day work, not the time.)", eh: "1/8 + 1/12 = 5/24 प्रति दिन → समय = 24/5 दिन। (5/24 एक दिन का कार्य है।)" },
        { q: "4 men or 6 women or 12 boys can finish a work in 30 days. In how many days will 2 men, 3 women and 6 boys together finish it?", qh: "4 पुरुष या 6 महिलाएँ या 12 लड़के एक कार्य 30 दिन में पूरा करते हैं। 2 पुरुष, 3 महिलाएँ और 6 लड़के मिलकर उसे कितने दिन में पूरा करेंगे?", o: ["15", "20", "10", "25"], a: 1, e: "4M = 6W = 12B → 1M = 3B, 1W = 2B. 2M + 3W + 6B = 6B + 6B + 6B = 18 boys. 12 boys × 30 days = 360 boy-days → 360 ÷ 18 = 20 days.", eh: "1M = 3B, 1W = 2B। 2M + 3W + 6B = 18 लड़के। 12 × 30 = 360 → 360 ÷ 18 = 20 दिन।" },
        { q: "A and B together can finish a work in 12 days. A alone can do it in 20 days. B alone will finish it in:", qh: "A और B मिलकर एक कार्य 12 दिन में पूरा करते हैं। A अकेला 20 दिन में कर सकता है। B अकेला कितने दिन में करेगा?", o: ["8 days", "32 days", "30 days", "15 days"], oh: ["8 दिन", "32 दिन", "30 दिन", "15 दिन"], a: 2, e: "B = 1/12 − 1/20 = (5 − 3)/60 = 1/30 → 30 days. (8 = 20 − 12 is a wrong subtraction of days.)", eh: "B = 1/12 − 1/20 = 2/60 = 1/30 → 30 दिन।" },
        { q: "A can do a work in 10 days and B in 15 days. They work together for 3 days, then A leaves. In how many more days will B finish the remaining work?", qh: "A एक कार्य 10 दिन में और B 15 दिन में कर सकता है। वे 3 दिन साथ काम करते हैं, फिर A चला जाता है। शेष कार्य B कितने और दिनों में पूरा करेगा?", o: ["6", "9", "7", "7 1/2"], a: 3, e: "Together per day = 1/10 + 1/15 = 1/6. In 3 days: 1/2 done. Remaining 1/2 at 1/15 per day → 15/2 = 7 1/2 days.", eh: "साथ प्रति दिन = 1/6। 3 दिन में 1/2। शेष 1/2 को B 1/15 प्रति दिन से → 7 1/2 दिन।" },
        { q: "Pipe A can fill a tank in 20 minutes and pipe B can empty it in 30 minutes. If both are opened together on an empty tank, it will be filled in:", qh: "नल A एक टंकी को 20 मिनट में भर सकता है और नल B उसे 30 मिनट में खाली कर सकता है। खाली टंकी में दोनों एक साथ खोलने पर वह कितने समय में भरेगी?", o: ["60 min", "12 min", "50 min", "10 min"], oh: ["60 मिनट", "12 मिनट", "50 मिनट", "10 मिनट"], a: 0, e: "Net per minute = 1/20 − 1/30 = 1/60 → 60 minutes. (12 min wrongly adds both rates.)", eh: "शुद्ध प्रति मिनट = 1/20 − 1/30 = 1/60 → 60 मिनट।" },
        { q: "12 men working 8 hours a day finish a work in 18 days. In how many days will 16 men working 9 hours a day finish it?", qh: "12 पुरुष 8 घंटे प्रतिदिन काम करके एक कार्य 18 दिन में पूरा करते हैं। 16 पुरुष 9 घंटे प्रतिदिन काम करके उसे कितने दिन में पूरा करेंगे?", o: ["16", "12", "9", "18"], a: 1, e: "M₁D₁H₁ = M₂D₂H₂ → 12 × 18 × 8 = 16 × D × 9 → 1728 = 144D → D = 12.", eh: "12 × 18 × 8 = 16 × D × 9 → D = 1728/144 = 12।" },
        { q: "A is twice as efficient as B. Together they finish a work in 14 days. A alone can finish it in:", qh: "A, B से दोगुना कुशल है। साथ मिलकर वे एक कार्य 14 दिन में पूरा करते हैं। A अकेला उसे कितने दिन में करेगा?", o: ["42 days", "28 days", "21 days", "7 days"], oh: ["42 दिन", "28 दिन", "21 दिन", "7 दिन"], a: 2, e: "B's rate = x, A's = 2x → 3x = 1/14 → x = 1/42. A = 2/42 = 1/21 → 21 days (B alone 42 days).", eh: "B = x, A = 2x → 3x = 1/14 → x = 1/42। A = 1/21 → 21 दिन।" },
        { q: "A 120 m long train crosses a 180 m long platform in 15 seconds. The speed of the train (in km/h) is:", qh: "120 m लंबी एक ट्रेन 180 m लंबे प्लेटफ़ॉर्म को 15 सेकंड में पार करती है। ट्रेन की चाल (km/h में) है:", o: ["20", "28.8", "43.2", "72"], a: 3, e: "Distance = 120 + 180 = 300 m. Speed = 300/15 = 20 m/s = 20 × 18/5 = 72 km/h. (20 is m/s; 28.8 ignores the platform.)", eh: "दूरी = 300 m। चाल = 20 m/s = 72 km/h। (20, m/s में है; 28.8 में प्लेटफ़ॉर्म भूला गया।)" },
        { q: "A 150 m long train running at 54 km/h will cross a telegraph pole in:", qh: "54 km/h से चल रही 150 m लंबी ट्रेन एक टेलीग्राफ़ खंभे को कितने समय में पार करेगी?", o: ["10 s", "2.8 s", "15 s", "9 s"], oh: ["10 सेकंड", "2.8 सेकंड", "15 सेकंड", "9 सेकंड"], a: 0, e: "54 km/h = 54 × 5/18 = 15 m/s. Time = 150/15 = 10 s.", eh: "54 km/h = 15 m/s। समय = 150/15 = 10 सेकंड।" },
        { q: "Two trains 100 m and 120 m long run in opposite directions at 40 km/h and 50 km/h. The time taken to cross each other is:", qh: "100 m और 120 m लंबी दो ट्रेनें विपरीत दिशाओं में 40 km/h और 50 km/h से चल रही हैं। एक-दूसरे को पार करने में लगा समय है:", o: ["44 s", "8.8 s", "22 s", "4.4 s"], oh: ["44 सेकंड", "8.8 सेकंड", "22 सेकंड", "4.4 सेकंड"], a: 1, e: "Relative speed = 90 km/h = 25 m/s. Distance = 220 m. Time = 220/25 = 8.8 s.", eh: "सापेक्ष चाल = 90 km/h = 25 m/s। दूरी = 220 m। समय = 8.8 सेकंड।" },
        { q: "A man goes to a place at 60 km/h and returns along the same route at 40 km/h. His average speed for the whole journey is:", qh: "एक व्यक्ति किसी स्थान पर 60 km/h से जाता है और उसी मार्ग से 40 km/h से लौटता है। पूरी यात्रा की औसत चाल है:", o: ["50 km/h", "45 km/h", "48 km/h", "52 km/h"], a: 2, e: "Equal distances: average = 2xy/(x + y) = 2 × 60 × 40/100 = 48 km/h (not the simple mean 50).", eh: "समान दूरी: औसत = 2xy/(x + y) = 4800/100 = 48 km/h।" },
        { q: "Walking at 5 km/h a student reaches school 10 minutes late; walking at 6 km/h he reaches 5 minutes early. The distance to the school is:", qh: "5 km/h से चलने पर एक छात्र विद्यालय 10 मिनट देर से और 6 km/h से चलने पर 5 मिनट पहले पहुँचता है। विद्यालय की दूरी है:", o: ["6 km", "5 km", "10 km", "7.5 km"], a: 3, e: "Time difference = 15 min = 1/4 h. d/5 − d/6 = d/30 = 1/4 → d = 7.5 km.", eh: "समयांतर = 15 मिनट = 1/4 घंटा। d/5 − d/6 = d/30 = 1/4 → d = 7.5 km।" },
        { q: "A boat's speed in still water is 10 km/h and the speed of the stream is 2 km/h. Time taken to go 48 km downstream is:", qh: "शांत जल में नाव की चाल 10 km/h और धारा की चाल 2 km/h है। धारा के अनुकूल 48 km जाने में लगा समय है:", o: ["4 h", "6 h", "4.8 h", "5 h"], oh: ["4 घंटे", "6 घंटे", "4.8 घंटे", "5 घंटे"], a: 0, e: "Downstream speed = 10 + 2 = 12 km/h. Time = 48/12 = 4 h. (6 h is upstream at 8 km/h.)", eh: "अनुप्रवाह चाल = 12 km/h। समय = 4 घंटे। (6 घंटे ऊर्ध्वप्रवाह है।)" },
        { q: "A train passes a man standing on a platform in 9 seconds and passes the 150 m long platform in 18 seconds. The length of the train is:", qh: "एक ट्रेन प्लेटफ़ॉर्म पर खड़े व्यक्ति को 9 सेकंड में और 150 m लंबे प्लेटफ़ॉर्म को 18 सेकंड में पार करती है। ट्रेन की लंबाई है:", o: ["75 m", "150 m", "300 m", "100 m"], a: 1, e: "Speed constant: L/9 = (L + 150)/18 → 2L = L + 150 → L = 150 m.", eh: "L/9 = (L + 150)/18 → L = 150 m।" },
        { q: "To cover 30 km, A takes 2 hours more than B. If A doubles his speed, he takes 1 hour less than B. A's speed is:", qh: "30 km तय करने में A, B से 2 घंटे अधिक लेता है। यदि A अपनी चाल दोगुनी कर ले तो वह B से 1 घंटा कम लेता है। A की चाल है:", o: ["3 km/h", "6 km/h", "5 km/h", "10 km/h"], a: 2, e: "30/a − 30/b = 2 and 30/b − 15/a = 1. Adding: 15/a = 3 → a = 5 km/h. Check: A 6 h, B 4 h; doubled A 3 h ✓.", eh: "30/a − 30/b = 2 और 30/b − 15/a = 1। जोड़ने पर 15/a = 3 → a = 5 km/h।" },
        { q: "A speed of 72 km/h is equal to:", qh: "72 km/h की चाल बराबर है:", o: ["25 m/s", "18 m/s", "36 m/s", "20 m/s"], a: 3, e: "72 × 5/18 = 20 m/s.", eh: "72 × 5/18 = 20 m/s।" },
        { q: "A and B can do a work in 12 days, B and C in 15 days, and C and A in 20 days. A, B and C together can finish it in:", qh: "A और B एक कार्य 12 दिन में, B और C 15 दिन में तथा C और A 20 दिन में कर सकते हैं। A, B और C मिलकर उसे कितने दिन में करेंगे?", o: ["10 days", "15 days", "47/3 days", "5 days"], oh: ["10 दिन", "15 दिन", "47/3 दिन", "5 दिन"], a: 0, e: "2(A + B + C) = 1/12 + 1/15 + 1/20 = (5 + 4 + 3)/60 = 1/5 → A + B + C = 1/10 → 10 days.", eh: "2(A + B + C) = 1/12 + 1/15 + 1/20 = 1/5 → A + B + C = 1/10 → 10 दिन।" },
        { q: "A can finish 1/3 of a work in 5 days and B can finish 2/5 of it in 10 days. Together they will finish the whole work in:", qh: "A किसी कार्य का 1/3 भाग 5 दिन में और B उसका 2/5 भाग 10 दिन में कर सकता है। मिलकर वे पूरा कार्य कितने दिन में करेंगे?", o: ["10 days", "9 3/8 days", "8 3/8 days", "12 days"], oh: ["10 दिन", "9 3/8 दिन", "8 3/8 दिन", "12 दिन"], a: 1, e: "A alone: 15 days; B alone: 25 days. 1/15 + 1/25 = (5 + 3)/75 = 8/75 → 75/8 = 9 3/8 days.", eh: "A अकेला 15 दिन; B अकेला 25 दिन। 1/15 + 1/25 = 8/75 → 75/8 = 9 3/8 दिन।" }
      ]
    },
    {
      id: "math-pedagogy-nature",
      en: "Pedagogy I: Nature of Maths, Curriculum, Language, Community Maths, Van Hiele, NCF 2005",
      hi: "शिक्षणशास्त्र I: गणित की प्रकृति, पाठ्यक्रम, भाषा, सामुदायिक गणित, वैन हील, NCF 2005",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> About 5 questions come from these ideas. The examiner wants the modern view: maths is about <b>thinking, reasoning, patterns and problem solving</b>, not memorising procedures.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> लगभग 5 प्रश्न इन विचारों से आते हैं। परीक्षक आधुनिक दृष्टिकोण चाहता है: गणित <b>चिंतन, तर्क, पैटर्न और समस्या-समाधान</b> है, प्रक्रियाएँ रटना नहीं।</p></div>

<h3><span class="en">Nature of Mathematics</span><span class="hi">गणित की प्रकृति</span></h3>
<div class="en"><ul><li><b>Abstract</b> (numbers, shapes are ideas), <b>logical</b> (conclusions follow from reasoning), <b>hierarchical/sequential</b> (each concept builds on earlier ones — place value before regrouping), <b>precise</b> and <b>symbolic</b>.</li>
<li>Study of <b>patterns</b> and relationships; has its own language; results are universal and verifiable.</li>
<li>Develops logical thinking, reasoning, generalisation, estimation, visualisation and problem solving.</li>
<li>Quotes: "Mathematics is the queen of the sciences" — <b>Gauss</b>; "Mathematics is the gateway and key to all sciences" — <b>Roger Bacon</b>.</li></ul></div>
<div class="hi"><ul><li><b>अमूर्त</b>, <b>तार्किक</b>, <b>क्रमबद्ध/सोपानिक</b> (प्रत्येक अवधारणा पूर्व पर आधारित — पुनर्समूहन से पहले स्थानीय मान), <b>परिशुद्ध</b> एवं <b>प्रतीकात्मक</b>।</li>
<li><b>पैटर्न</b> व संबंधों का अध्ययन; अपनी भाषा; परिणाम सार्वभौमिक व सत्यापनीय।</li>
<li>तार्किक चिंतन, तर्क, सामान्यीकरण, अनुमान, कल्पना और समस्या-समाधान विकसित करता है।</li>
<li>"गणित विज्ञानों की रानी है" — <b>गॉस</b>; "गणित सभी विज्ञानों का द्वार और कुंजी है" — <b>रोजर बेकन</b>।</li></ul></div>

<h3><span class="en">NCF 2005 & Maths</span><span class="hi">NCF 2005 एवं गणित</span></h3>
<div class="en"><ul><li><b>Main (higher) goal</b>: <b>mathematisation of the child's thinking</b> — clarity of thought and pursuing assumptions to logical conclusions.</li>
<li><b>Narrow aim</b>: develop useful capabilities — numeracy, arithmetic, measurement. <b>Higher aim</b>: develop the child's inner resources to think and reason, handle abstraction, formulate and solve problems.</li>
<li>Core problems identified: <b>fear and sense of failure</b> among most children; disappointing curriculum; crude assessment encouraging mechanical computation; lack of teacher preparation.</li>
<li>Vision: children <b>enjoy</b> maths; learn important maths (more than formulas); see maths as something to talk about, communicate, discuss, work on together; pose and solve meaningful problems; use abstractions; understand basic structure; teachers engage every child.</li>
<li>Emphasis on <b>problem posing</b>, multiple strategies, estimation, connecting to life, using manipulatives, and <b>reducing maths anxiety</b>.</li></ul></div>
<div class="hi"><ul><li><b>मुख्य (उच्च) लक्ष्य</b>: <b>बच्चे के चिंतन का गणितीकरण</b> — विचारों की स्पष्टता और मान्यताओं को तार्किक निष्कर्ष तक ले जाना।</li>
<li><b>संकीर्ण लक्ष्य</b>: उपयोगी क्षमताएँ — संख्या-ज्ञान, अंकगणित, मापन। <b>उच्च लक्ष्य</b>: सोचने-तर्क करने, अमूर्तता संभालने, समस्याएँ बनाने व हल करने की आंतरिक क्षमता।</li>
<li>मुख्य समस्याएँ: अधिकांश बच्चों में <b>भय और असफलता की भावना</b>; निराशाजनक पाठ्यक्रम; यांत्रिक गणना को बढ़ावा देने वाला मूल्यांकन; शिक्षक तैयारी की कमी।</li>
<li>दृष्टि: बच्चे गणित का <b>आनंद</b> लें; उस पर बात करें, मिलकर काम करें; सार्थक समस्याएँ बनाएँ व हल करें; प्रत्येक बच्चे को शामिल करें।</li></ul></div>

<h3><span class="en">Place of Maths in Curriculum; Language of Maths; Community Maths</span><span class="hi">पाठ्यक्रम में गणित का स्थान; गणित की भाषा; सामुदायिक गणित</span></h3>
<div class="en"><ul><li><b>Place in curriculum</b>: core subject because it develops logical thinking, is useful in daily life and is the language of other sciences; should be integrated with EVS, language, art.</li>
<li><b>Language of maths</b>: symbols (+, =, &lt;), special vocabulary (numerator, product), and precise meaning of everyday words ("difference", "table", "volume"). Children struggle with word problems mainly because of <b>translating language into operations</b>. Use the child's home language first, then formal terms.</li>
<li><b>Community/everyday maths</b>: maths already used by vendors, carpenters, farmers, tailors (mental calculation, estimation). Teachers should connect classroom maths with this knowledge (market surveys, measuring fields, bills).</li></ul></div>
<div class="hi"><ul><li><b>पाठ्यक्रम में स्थान</b>: केंद्रीय विषय क्योंकि यह तार्किक चिंतन विकसित करता है, दैनिक जीवन में उपयोगी है; पर्यावरण, भाषा, कला से एकीकृत हो।</li>
<li><b>गणित की भाषा</b>: प्रतीक, विशेष शब्दावली (अंश, गुणनफल) और रोज़मर्रा शब्दों का सटीक अर्थ ("अंतर", "आयतन")। शाब्दिक प्रश्नों में कठिनाई मुख्यतः <b>भाषा को संक्रिया में बदलने</b> से। पहले घर की भाषा, फिर औपचारिक शब्द।</li>
<li><b>सामुदायिक गणित</b>: सब्ज़ीवाले, बढ़ई, किसान, दर्ज़ी द्वारा प्रयुक्त गणित (मौखिक गणना, अनुमान)। कक्षा-गणित को इससे जोड़ें (बाज़ार सर्वेक्षण, खेत मापना, बिल)।</li></ul></div>

<h3><span class="en">Van Hiele Levels of Geometric Thinking</span><span class="hi">वैन हील के ज्यामितीय चिंतन के स्तर</span></h3>
<table><tr><th>Level / स्तर</th><th>Name / नाम</th><th>Child can… / बच्चा…</th></tr>
<tr><td>0</td><td>Visualisation / दृश्यीकरण (Recognition)</td><td>Identify shapes by overall look ("it looks like a door") / रूप देखकर पहचानता है</td></tr>
<tr><td>1</td><td>Analysis / विश्लेषण (Description)</td><td>List properties ("4 equal sides, 4 right angles") but not relate classes / गुण बताता है, पर संबंध नहीं</td></tr>
<tr><td>2</td><td>Informal deduction / अनौपचारिक निगमन (Abstraction / Ordering)</td><td>Relate properties & classes ("every square is a rectangle"); simple arguments / गुणों व वर्गों में संबंध</td></tr>
<tr><td>3</td><td>Deduction / निगमन</td><td>Write formal proofs using axioms, theorems / औपचारिक प्रमाण</td></tr>
<tr><td>4</td><td>Rigour / दृढ़ता</td><td>Compare different axiomatic systems (non-Euclidean) / विभिन्न अभिगृहीत तंत्रों की तुलना</td></tr></table>
<div class="en"><p>Levels are <b>sequential</b>, depend on <b>experience/instruction</b> (not age), and teaching above the child's level causes rote learning. Primary children are mostly at levels 0–1 (some reach 2).</p></div>
<div class="hi"><p>स्तर <b>क्रमिक</b> हैं, <b>अनुभव/शिक्षण</b> पर निर्भर (आयु पर नहीं); बच्चे के स्तर से ऊपर पढ़ाने से रटंत होती है। प्राथमिक बच्चे प्रायः स्तर 0–1 पर।</p></div>
<div class="box trap"><span class="en">"It is a rectangle because it looks like a door" = Level 0 (Visualisation), NOT Analysis. Listing properties = Analysis. "A square is a special rectangle" = Informal deduction.</span><span class="hi">"यह आयत है क्योंकि दरवाज़े जैसा दिखता है" = स्तर 0 (दृश्यीकरण)। गुण गिनाना = विश्लेषण। "वर्ग एक विशेष आयत है" = अनौपचारिक निगमन।</span></div>
<div class="box tip"><span class="en">In pedagogy MCQs choose options with: activity, concrete material, connecting to daily life, discussion, multiple strategies, errors as learning. Reject: rote memorisation, punishment, speed drills, only textbook.</span><span class="hi">शिक्षणशास्त्र MCQ में चुनें: गतिविधि, मूर्त सामग्री, दैनिक जीवन से जुड़ाव, चर्चा, अनेक रणनीतियाँ, त्रुटि से सीखना। अस्वीकार करें: रटना, दंड, केवल गति अभ्यास, केवल पाठ्यपुस्तक।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> NCF 2005 → mathematisation of thinking; fear of maths = core problem; Van Hiele 0 Visualisation → 1 Analysis → 2 Informal deduction → 3 Deduction → 4 Rigour; maths is abstract, logical, hierarchical.</span><span class="hi"><b>त्वरित स्मरण:</b> NCF 2005 → चिंतन का गणितीकरण; गणित का भय = मुख्य समस्या; वैन हील 0 दृश्यीकरण → 1 विश्लेषण → 2 अनौपचारिक निगमन → 3 निगमन → 4 दृढ़ता; गणित अमूर्त, तार्किक, सोपानिक।</span></div>
<h3><span class="en">Branches of Mathematics & Approaches to Organising the Curriculum</span><span class="hi">गणित की शाखाएँ एवं पाठ्यक्रम संगठन के उपागम</span></h3>
<table><tr><th>Branch / शाखा</th><th>Studies / अध्ययन</th></tr>
<tr><td>Arithmetic / अंकगणित</td><td>Numbers and operations / संख्याएँ व संक्रियाएँ</td></tr>
<tr><td>Algebra / बीजगणित</td><td>Letters/symbols for numbers, equations, generalisation / अक्षर-प्रतीक, समीकरण</td></tr>
<tr><td>Geometry / ज्यामिति</td><td>Space, shapes and spatial relations; points, lines, planes are its building blocks / स्थान, आकृतियाँ; बिंदु, रेखा, तल मूल इकाइयाँ</td></tr>
<tr><td>Trigonometry / त्रिकोणमिति</td><td>Relations between sides and angles of triangles / त्रिभुज की भुजाओं व कोणों के संबंध</td></tr>
<tr><td>Statistics / सांख्यिकी</td><td>Collection, organisation, analysis of data / आँकड़ों का संग्रह व विश्लेषण</td></tr></table>
<div class="en"><ul>
<li><b>Logical approach</b>: content arranged in the logical order of the subject (simple → complex, known → unknown). <b>Psychological approach</b>: arranged according to the child's interests, needs, age and mental development.</li>
<li><b>Topical approach</b>: a topic is completed in one class before moving to another (no revisiting).</li>
<li><b>Concentric approach</b>: a topic is introduced in an early class and its scope widened in later classes (like widening circles).</li>
<li><b>Spiral approach</b> (Jerome Bruner): topics are revisited again and again at higher levels of complexity; regarded as a <b>combination/balance of the logical and psychological approaches</b> and recommended for school maths.</li></ul></div>
<div class="hi"><ul>
<li><b>तार्किक उपागम</b>: विषय के तार्किक क्रम में (सरल → जटिल)। <b>मनोवैज्ञानिक उपागम</b>: बच्चे की रुचि, आवश्यकता, आयु व मानसिक विकास के अनुसार।</li>
<li><b>प्रकरणात्मक (टॉपिकल) उपागम</b>: एक प्रकरण एक ही कक्षा में पूरा।</li>
<li><b>सकेंद्रीय (कंसेंट्रिक) उपागम</b>: प्रकरण प्रारंभिक कक्षा में परिचित, फिर आगे की कक्षाओं में विस्तार।</li>
<li><b>सर्पिल (स्पाइरल) उपागम</b> (जेरोम ब्रूनर): प्रकरण बार-बार बढ़ती जटिलता के साथ; <b>तार्किक और मनोवैज्ञानिक उपागमों का संतुलन/संयोजन</b> माना जाता है।</li></ul></div>
`,
      questions: [
        { q: "According to Van Hiele, a child who recognises shapes only by their overall appearance is at which level?", qh: "वैन हील के अनुसार, जो बच्चा आकृतियों को केवल उनके समग्र रूप से पहचानता है, वह किस स्तर पर है?", o: ["Analysis", "Informal deduction", "Rigour", "Visualisation"], oh: ["विश्लेषण", "अनौपचारिक निगमन", "दृढ़ता", "दृश्यीकरण"], a: 3, e: "Level 0 (Visualisation/Recognition): shapes are judged as wholes by appearance, without attention to properties.", eh: "स्तर 0 (दृश्यीकरण): आकृतियों को गुणों के बिना, रूप के आधार पर समग्र रूप में पहचाना जाता है।" },
        { q: "A child says, 'A square has four equal sides and four right angles,' but does not accept that a square is a rectangle. The child is at Van Hiele level:", qh: "एक बच्चा कहता है, 'वर्ग की चार भुजाएँ बराबर और चार समकोण होते हैं,' पर यह नहीं मानता कि वर्ग एक आयत है। बच्चा वैन हील के किस स्तर पर है?", o: ["Analysis", "Visualisation", "Deduction", "Rigour"], oh: ["विश्लेषण", "दृश्यीकरण", "निगमन", "दृढ़ता"], a: 0, e: "Listing properties without relating classes of shapes is Level 1 — Analysis. Relating classes (square ⊂ rectangle) comes at Level 2.", eh: "गुण बताना पर आकृतियों के वर्गों में संबंध न जोड़ पाना स्तर 1 — विश्लेषण है। संबंध जोड़ना स्तर 2 पर आता है।" },
        { q: "According to NCF 2005, the main goal of mathematics education in schools is:", qh: "NCF 2005 के अनुसार विद्यालयों में गणित शिक्षा का मुख्य लक्ष्य है:", o: ["Developing computational speed", "Mathematisation of the child's thinking", "Preparing children for competitive exams", "Memorising tables and formulas"], oh: ["गणना की गति विकसित करना", "बच्चे के चिंतन का गणितीकरण", "प्रतियोगी परीक्षाओं की तैयारी", "पहाड़े और सूत्र याद करना"], a: 1, e: "NCF 2005: 'The main goal of mathematics education in schools is the mathematisation of the child's thought processes.'", eh: "NCF 2005: 'विद्यालयों में गणित शिक्षा का मुख्य लक्ष्य बच्चे की विचार-प्रक्रियाओं का गणितीकरण है।'" },
        { q: "As per NCF 2005, the 'narrow aim' of school mathematics is to:", qh: "NCF 2005 के अनुसार स्कूली गणित का 'संकीर्ण लक्ष्य' है:", o: ["Develop abstract thinking", "Mathematise thinking", "Develop useful capabilities such as numeracy", "Promote problem posing"], oh: ["अमूर्त चिंतन विकसित करना", "चिंतन का गणितीकरण", "संख्या-ज्ञान जैसी उपयोगी क्षमताएँ विकसित करना", "समस्या निर्माण को बढ़ावा देना"], a: 2, e: "Narrow aim = useful capabilities (numeracy, arithmetic, measurement). Higher aim = developing the child's resources to think and reason mathematically.", eh: "संकीर्ण लक्ष्य = उपयोगी क्षमताएँ (संख्या-ज्ञान, अंकगणित)। उच्च लक्ष्य = गणितीय रूप से सोचने-तर्क करने की क्षमता।" },
        { q: "Which statement best describes the nature of mathematics?", qh: "कौन-सा कथन गणित की प्रकृति का सर्वोत्तम वर्णन करता है?", o: ["It is a collection of facts to be memorised", "It is only about calculations", "It is unrelated to daily life", "It is a way of logical reasoning with abstract concepts built hierarchically"], oh: ["यह याद किए जाने वाले तथ्यों का संग्रह है", "यह केवल गणनाओं के बारे में है", "इसका दैनिक जीवन से कोई संबंध नहीं", "यह सोपानिक रूप से निर्मित अमूर्त अवधारणाओं के साथ तार्किक चिंतन का तरीका है"], a: 3, e: "Mathematics is abstract, logical and hierarchical; it is about reasoning and patterns, not mere facts or calculations.", eh: "गणित अमूर्त, तार्किक और सोपानिक है; यह तर्क और पैटर्न के बारे में है, केवल तथ्य या गणना नहीं।" },
        { q: "A teacher asks Class 5 students to survey vegetable prices in the local market and prepare a price table. This activity mainly promotes:", qh: "एक शिक्षक कक्षा 5 के छात्रों से स्थानीय बाज़ार में सब्ज़ियों के दाम का सर्वेक्षण कर तालिका बनवाता है। यह गतिविधि मुख्यतः बढ़ावा देती है:", o: ["Linking mathematics with daily life and the community", "Rote learning", "Competition among students", "Mechanical drill"], oh: ["गणित को दैनिक जीवन व समुदाय से जोड़ना", "रटंत अधिगम", "छात्रों में प्रतिस्पर्धा", "यांत्रिक अभ्यास"], a: 0, e: "Using the local market connects school maths with community/everyday maths, making it meaningful.", eh: "स्थानीय बाज़ार का उपयोग विद्यालयी गणित को सामुदायिक/दैनिक गणित से जोड़कर सार्थक बनाता है।" },
        { q: "Children who can calculate correctly often fail in word problems. The most likely reason is:", qh: "सही गणना कर लेने वाले बच्चे अक्सर शाब्दिक प्रश्नों में असफल रहते हैं। सबसे संभावित कारण है:", o: ["They are poor in calculation", "Difficulty in translating language into mathematical operations", "Word problems are not in the syllabus", "Lack of interest in reading stories"], oh: ["वे गणना में कमज़ोर हैं", "भाषा को गणितीय संक्रियाओं में बदलने में कठिनाई", "शाब्दिक प्रश्न पाठ्यक्रम में नहीं हैं", "कहानियाँ पढ़ने में रुचि की कमी"], a: 1, e: "Word problems require comprehending language and mapping it to operations — the 'language of mathematics' challenge.", eh: "शाब्दिक प्रश्नों में भाषा समझकर उसे संक्रिया में बदलना होता है — यह 'गणित की भाषा' की चुनौती है।" },
        { q: "Mathematics is given a central place in the primary curriculum mainly because it:", qh: "प्राथमिक पाठ्यक्रम में गणित को केंद्रीय स्थान मुख्यतः इसलिए दिया गया है क्योंकि यह:", o: ["Is the most difficult subject", "Fetches more marks", "Develops logical thinking and is useful in daily life", "Is liked by all children"], oh: ["सबसे कठिन विषय है", "अधिक अंक दिलाता है", "तार्किक चिंतन विकसित करता है और दैनिक जीवन में उपयोगी है", "सभी बच्चों को पसंद है"], a: 2, e: "Its value lies in developing reasoning and its everyday utility — not difficulty or marks.", eh: "इसका मूल्य तर्कशक्ति विकसित करने और दैनिक उपयोगिता में है — कठिनाई या अंकों में नहीं।" },
        { q: "A child says, 'This shape is a rectangle because it looks like a door.' According to Van Hiele, the child's thinking is at the level of:", qh: "एक बच्चा कहता है, 'यह आकृति आयत है क्योंकि यह दरवाज़े जैसी दिखती है।' वैन हील के अनुसार बच्चे का चिंतन किस स्तर पर है?", o: ["Analysis", "Abstraction", "Deduction", "Visualisation"], oh: ["विश्लेषण", "अमूर्तन", "निगमन", "दृश्यीकरण"], a: 3, e: "Identification by appearance/resemblance to familiar objects = Level 0, Visualisation.", eh: "परिचित वस्तुओं से समानता के आधार पर पहचान = स्तर 0, दृश्यीकरण।" },
        { q: "The NCF 2005 position paper on teaching of mathematics identified which of these as a core problem?", qh: "गणित शिक्षण पर NCF 2005 के आधार-पत्र ने इनमें से किसे मुख्य समस्या माना?", o: ["Fear and a sense of failure regarding mathematics among most children", "Too much use of manipulatives", "Excessive group work in class", "Too many activities in textbooks"], oh: ["अधिकांश बच्चों में गणित के प्रति भय और असफलता की भावना", "मूर्त सामग्री का अधिक उपयोग", "कक्षा में अत्यधिक समूह कार्य", "पाठ्यपुस्तकों में बहुत अधिक गतिविधियाँ"], a: 0, e: "The position paper lists fear/failure, disappointing curriculum, crude assessment and inadequate teacher preparation as core problems.", eh: "आधार-पत्र में भय/असफलता, निराशाजनक पाठ्यक्रम, अपरिष्कृत मूल्यांकन और शिक्षक तैयारी की कमी मुख्य समस्याएँ हैं।" },
        { q: "Which activity best develops logical thinking among Class 4 students?", qh: "कक्षा 4 के छात्रों में तार्किक चिंतन विकसित करने के लिए सबसे उपयुक्त गतिविधि कौन-सी है?", o: ["Copying sums from the blackboard", "Solving puzzles and explaining how the answer was found", "Writing tables ten times", "Memorising formulas"], oh: ["श्यामपट से प्रश्न उतारना", "पहेलियाँ हल करना और उत्तर तक पहुँचने का तरीका समझाना", "पहाड़े दस बार लिखना", "सूत्र रटना"], a: 1, e: "Puzzles plus justification require reasoning and communication — core of mathematical thinking.", eh: "पहेलियाँ और औचित्य बताना तर्क और संप्रेषण माँगते हैं — गणितीय चिंतन का मूल।" },
        { q: "The third level (Level 2) in Van Hiele's model of geometric thinking is:", qh: "वैन हील के ज्यामितीय चिंतन मॉडल का तीसरा स्तर (स्तर 2) है:", o: ["Visualisation", "Rigour", "Informal deduction (Abstraction)", "Analysis"], oh: ["दृश्यीकरण", "दृढ़ता", "अनौपचारिक निगमन (अमूर्तन)", "विश्लेषण"], a: 2, e: "Order: 0 Visualisation, 1 Analysis, 2 Informal deduction/Abstraction, 3 Deduction, 4 Rigour.", eh: "क्रम: 0 दृश्यीकरण, 1 विश्लेषण, 2 अनौपचारिक निगमन/अमूर्तन, 3 निगमन, 4 दृढ़ता।" },
        { q: "Who described mathematics as 'the queen of the sciences'?", qh: "गणित को 'विज्ञानों की रानी' किसने कहा?", o: ["Euclid", "Ramanujan", "Roger Bacon", "Gauss"], oh: ["यूक्लिड", "रामानुजन", "रोजर बेकन", "गॉस"], a: 3, e: "Carl Friedrich Gauss. Bacon called mathematics 'the gateway and key of all sciences'.", eh: "कार्ल फ्रेडरिक गॉस। बेकन ने गणित को 'सभी विज्ञानों का द्वार और कुंजी' कहा।" },
        { q: "Class 5 students find the area of shapes by counting unit squares on graph paper before learning the formula. This follows the principle:", qh: "कक्षा 5 के छात्र सूत्र सीखने से पहले ग्राफ़ पेपर पर इकाई वर्ग गिनकर क्षेत्रफल निकालते हैं। यह किस सिद्धांत का पालन है?", o: ["From concrete to abstract", "From abstract to concrete", "From unknown to known", "From complex to simple"], oh: ["मूर्त से अमूर्त की ओर", "अमूर्त से मूर्त की ओर", "अज्ञात से ज्ञात की ओर", "जटिल से सरल की ओर"], a: 0, e: "Counting squares is concrete experience that later leads to the abstract formula l × b.", eh: "वर्ग गिनना मूर्त अनुभव है जो बाद में अमूर्त सूत्र l × b तक ले जाता है।" },
        { q: "The branch of mathematics that studies the relationships between the sides and angles of triangles is:", qh: "गणित की वह शाखा जो त्रिभुजों की भुजाओं और कोणों के संबंधों का अध्ययन करती है:", o: ["Geometry", "Trigonometry", "Algebra", "Statistics"], oh: ["ज्यामिति", "त्रिकोणमिति", "बीजगणित", "सांख्यिकी"], a: 1, e: "Trigonometry (trigonon = triangle, metron = measure) deals with sides–angles relations (sin, cos, tan).", eh: "त्रिकोणमिति त्रिभुज की भुजाओं और कोणों के संबंधों (sin, cos, tan) का अध्ययन है।" },
        { q: "Which branch of mathematics uses letters and symbols to represent numbers and to express general relationships through equations?", qh: "गणित की कौन-सी शाखा संख्याओं के लिए अक्षरों-प्रतीकों का प्रयोग कर समीकरणों द्वारा सामान्य संबंध व्यक्त करती है?", o: ["Arithmetic", "Geometry", "Algebra", "Calculus"], oh: ["अंकगणित", "ज्यामिति", "बीजगणित", "कलन"], a: 2, e: "Algebra generalises arithmetic using variables (letters) and equations.", eh: "बीजगणित चरों (अक्षरों) और समीकरणों से अंकगणित का सामान्यीकरण करता है।" },
        { q: "In which approach of organising the mathematics curriculum is a topic taught completely in one class before moving on to another topic?", qh: "गणित पाठ्यक्रम संगठन के किस उपागम में एक प्रकरण को एक ही कक्षा में पूरा पढ़ाकर ही अगले प्रकरण पर जाया जाता है?", o: ["Concentric approach", "Spiral approach", "Psychological approach", "Topical approach"], oh: ["सकेंद्रीय उपागम", "सर्पिल उपागम", "मनोवैज्ञानिक उपागम", "प्रकरणात्मक उपागम"], a: 3, e: "Topical (unit) approach: one topic is finished in one go; it ignores the child's readiness for deeper ideas.", eh: "प्रकरणात्मक उपागम: एक प्रकरण एक बार में पूरा; गहरे विचारों हेतु बच्चे की तत्परता की उपेक्षा।" },
        { q: "In the concentric approach of curriculum organisation, a topic is:", qh: "पाठ्यक्रम संगठन के सकेंद्रीय उपागम में एक प्रकरण:", o: ["introduced in an early class and its scope widened in later classes", "taught only once and never repeated", "taught only through projects", "left for the child to discover without any sequence"], oh: ["प्रारंभिक कक्षा में परिचित होकर आगे की कक्षाओं में विस्तारित होता है", "केवल एक बार पढ़ाया जाता है, दोहराया नहीं जाता", "केवल परियोजनाओं से पढ़ाया जाता है", "बिना क्रम के बच्चे पर खोजने हेतु छोड़ा जाता है"], a: 0, e: "Concentric = widening circles: the same topic returns in later classes with greater depth and scope.", eh: "सकेंद्रीय = फैलते वृत्त: वही प्रकरण आगे की कक्षाओं में अधिक गहराई से लौटता है।" },
        { q: "The spiral approach to curriculum, in which concepts are revisited at increasing levels of complexity, is mainly associated with:", qh: "सर्पिल पाठ्यक्रम उपागम, जिसमें अवधारणाएँ बढ़ती जटिलता के साथ बार-बार दोहराई जाती हैं, मुख्यतः किससे संबद्ध है?", o: ["Jean Piaget", "Jerome Bruner", "Lev Vygotsky", "B.F. Skinner"], a: 1, e: "Jerome Bruner (The Process of Education, 1960): any subject can be taught in some honest form at any stage, revisiting it in a spiral.", eh: "जेरोम ब्रूनर: कोई भी विषय किसी भी अवस्था में उपयुक्त रूप में पढ़ाया जा सकता है और सर्पिल रूप में दोहराया जाता है।" },
        { q: "Arranging mathematics content according to the interests, needs and mental development of children is called the:", qh: "बच्चों की रुचियों, आवश्यकताओं और मानसिक विकास के अनुसार गणित की विषय-वस्तु को व्यवस्थित करना कहलाता है:", o: ["Logical approach", "Topical approach", "Psychological approach", "Concentric approach"], oh: ["तार्किक उपागम", "प्रकरणात्मक उपागम", "मनोवैज्ञानिक उपागम", "सकेंद्रीय उपागम"], a: 2, e: "Psychological approach is child-centred; the logical approach follows the internal order of the subject. The spiral approach balances both.", eh: "मनोवैज्ञानिक उपागम बाल-केंद्रित है; तार्किक उपागम विषय के आंतरिक क्रम पर चलता है। सर्पिल दोनों का संतुलन है।" }
      ]
    },
    {
      id: "math-pedagogy-evaluation",
      en: "Pedagogy II: Evaluation, Error Analysis, Diagnostic & Remedial Teaching",
      hi: "शिक्षणशास्त्र II: मूल्यांकन, त्रुटि विश्लेषण, निदानात्मक एवं उपचारात्मक शिक्षण",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> HTET/CTET love scenario questions: "A child writes 52 − 27 = 35. What is the error?" You must name the misconception and pick the remedy. Errors are a <b>window into children's thinking</b>, not something to punish.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> HTET/CTET में परिस्थिति-आधारित प्रश्न बहुत आते हैं: "बच्चा 52 − 27 = 35 लिखता है। त्रुटि क्या है?" भ्रांति पहचानें और उपचार चुनें। त्रुटियाँ <b>बच्चों के चिंतन की खिड़की</b> हैं, दंड का विषय नहीं।</p></div>

<h3><span class="en">Evaluation in Mathematics</span><span class="hi">गणित में मूल्यांकन</span></h3>
<div class="en"><ul>
<li><b>Formative</b> = assessment <b>for</b> learning, during teaching (observation, oral questions, worksheets, games) — gives feedback to improve.</li>
<li><b>Summative</b> = assessment <b>of</b> learning, at the end of a unit/term — for grading.</li>
<li><b>CCE</b> (RTE 2009): <i>Continuous</i> = regular, throughout the year; <i>Comprehensive</i> = both scholastic and co-scholastic areas.</li>
<li>Good maths assessment checks <b>understanding & reasoning</b> (open-ended questions, "explain how", multiple solutions), not only answers. Tools: portfolio, anecdotal record, rubric, checklist, observation, self/peer assessment.</li>
<li><b>Portfolio</b> = purposeful collection of a child's work over time showing progress.</li></ul></div>
<div class="hi"><ul>
<li><b>रचनात्मक</b> = अधिगम <b>के लिए</b> आकलन, शिक्षण के दौरान (अवलोकन, मौखिक प्रश्न, कार्यपत्रक) — सुधार हेतु प्रतिपुष्टि।</li>
<li><b>योगात्मक</b> = अधिगम <b>का</b> आकलन, इकाई/सत्र के अंत में — ग्रेड देने हेतु।</li>
<li><b>सतत एवं व्यापक मूल्यांकन (CCE)</b>: <i>सतत</i> = वर्ष भर नियमित; <i>व्यापक</i> = शैक्षिक और सह-शैक्षिक दोनों क्षेत्र।</li>
<li>अच्छा आकलन <b>समझ व तर्क</b> जाँचता है (मुक्त-उत्तरीय प्रश्न, "कैसे समझाओ")। उपकरण: पोर्टफोलियो, उपाख्यान अभिलेख, रूब्रिक, जाँच-सूची, स्व/सहपाठी आकलन।</li>
<li><b>पोर्टफोलियो</b> = समय के साथ बच्चे के कार्य का उद्देश्यपूर्ण संग्रह जो प्रगति दिखाए।</li></ul></div>

<h3><span class="en">Diagnostic & Remedial Teaching</span><span class="hi">निदानात्मक एवं उपचारात्मक शिक्षण</span></h3>
<div class="en"><ul><li><b>Diagnostic test</b>: identifies the <b>specific area/cause</b> of difficulty (not for ranking/grading). Remedial teaching <b>follows</b> diagnosis.</li>
<li><b>Remedial teaching</b>: re-teaching the weak concept in a different way — concrete materials, small groups, peer tutoring, individual attention, graded practice.</li>
<li>Sequence: teaching → assessment → diagnosis → remediation → re-assessment.</li></ul></div>
<div class="hi"><ul><li><b>निदानात्मक परीक्षण</b>: कठिनाई का <b>विशिष्ट क्षेत्र/कारण</b> पहचानता है (रैंकिंग हेतु नहीं)। उपचारात्मक शिक्षण निदान के <b>बाद</b> आता है।</li>
<li><b>उपचारात्मक शिक्षण</b>: कमज़ोर अवधारणा को भिन्न तरीके से दोबारा पढ़ाना — मूर्त सामग्री, छोटे समूह, सहपाठी शिक्षण, व्यक्तिगत ध्यान।</li>
<li>क्रम: शिक्षण → आकलन → निदान → उपचार → पुनः आकलन।</li></ul></div>

<h3><span class="en">Common Errors & Misconceptions</span><span class="hi">सामान्य त्रुटियाँ एवं भ्रांतियाँ</span></h3>
<table><tr><th>Child's work / बच्चे का कार्य</th><th>Error / त्रुटि</th><th>Remedy / उपचार</th></tr>
<tr><td>45 + 38 = 713</td><td>No regrouping (carrying); weak place value / हासिल नहीं, स्थानीय मान कमज़ोर</td><td>Bundles of sticks, Dienes blocks, place-value chart</td></tr>
<tr><td>52 − 27 = 35</td><td>Subtracts smaller digit from larger in each column; no borrowing / हर स्तंभ में छोटे को बड़े से घटाना</td><td>Exchange 1 ten for 10 ones with blocks/money</td></tr>
<tr><td>1/2 + 1/3 = 2/5</td><td>Adds numerators and denominators / अंश-हर अलग जोड़ना</td><td>Fraction strips, area models</td></tr>
<tr><td>0.25 > 0.5</td><td>Treats decimals as whole numbers / दशमलव को पूर्ण संख्या मानना</td><td>Decimal grid (100 squares), money</td></tr>
<tr><td>6 × 0 = 6</td><td>Misconception about zero / शून्य संबंधी भ्रांति</td><td>Repeated addition: 0 groups of 6</td></tr>
<tr><td>"Three hundred four" → 3004 / 30004</td><td>Writes numbers as spoken; weak place value / जैसा बोला वैसा लिखना</td><td>Place-value cards, abacus</td></tr>
<tr><td>Writes 31 for 13, or 6 as ∂</td><td>Reversal error / उलटाव त्रुटि</td><td>Tracing, sand-paper numerals</td></tr>
<tr><td>Longer number is always bigger (0.123 > 0.5)</td><td>Overgeneralising whole-number rules / अतिसामान्यीकरण</td><td>Number line, decimal grid</td></tr></table>
<div class="en"><p>Types: <b>careless/slip</b> (random, child can self-correct), <b>procedural</b> (wrong algorithm step), <b>conceptual/misconception</b> (systematic and consistent — the most important to diagnose).</p></div>
<div class="hi"><p>प्रकार: <b>असावधानी</b> (यादृच्छिक, बच्चा स्वयं सुधार सकता है), <b>प्रक्रियात्मक</b> (विधि का गलत चरण), <b>अवधारणात्मक/भ्रांति</b> (व्यवस्थित, बार-बार — निदान हेतु सबसे महत्वपूर्ण)।</p></div>
<div class="box trap"><span class="en">If the same mistake repeats systematically, it is NOT carelessness — it is a misconception. The best teacher response is to analyse the error and re-teach with concrete material, not to give more drill or punish.</span><span class="hi">यदि वही गलती व्यवस्थित रूप से दोहराई जाए तो वह असावधानी नहीं, भ्रांति है। श्रेष्ठ प्रतिक्रिया: त्रुटि का विश्लेषण कर मूर्त सामग्री से दोबारा पढ़ाना, न कि अधिक अभ्यास या दंड।</span></div>
<div class="box tip"><span class="en">Higher-order (open-ended) questions: "Find two numbers whose product is 24 and sum is 10; explain how" — better than "What is 25 + 25?".</span><span class="hi">उच्च-स्तरीय (मुक्त) प्रश्न: "दो संख्याएँ बताओ जिनका गुणनफल 24 और योग 10 हो; कैसे पाया समझाओ" — "25 + 25 कितना?" से बेहतर।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> formative = for learning; summative = of learning; CCE comprehensive = scholastic + co-scholastic; diagnosis → remedial; errors = window to thinking; systematic error = misconception.</span><span class="hi"><b>त्वरित स्मरण:</b> रचनात्मक = अधिगम के लिए; योगात्मक = अधिगम का; व्यापक = शैक्षिक + सह-शैक्षिक; निदान → उपचार; त्रुटि = चिंतन की खिड़की; व्यवस्थित त्रुटि = भ्रांति।</span></div>
<h3><span class="en">Types of Evaluation by Purpose</span><span class="hi">उद्देश्य के अनुसार मूल्यांकन के प्रकार</span></h3>
<table><tr><th>Type / प्रकार</th><th>When & why / कब व क्यों</th></tr>
<tr><td>Placement / स्थापन</td><td>Before instruction — entry behaviour, where to begin / शिक्षण से पहले — प्रारंभिक स्तर</td></tr>
<tr><td>Formative / रचनात्मक</td><td>During instruction — feedback to improve learning / शिक्षण के दौरान — सुधार हेतु प्रतिपुष्टि</td></tr>
<tr><td>Diagnostic / निदानात्मक</td><td>When persistent difficulty appears — find its cause / लगातार कठिनाई का कारण खोजना</td></tr>
<tr><td>Summative / संकलनात्मक (योगात्मक)</td><td>End of unit/term — grade, certify / अंत में — ग्रेड, प्रमाणन</td></tr>
<tr><td>Prognostic / पूर्वानुमानात्मक</td><td>Predicts future performance/aptitude / भावी प्रदर्शन/अभिक्षमता का पूर्वानुमान</td></tr></table>
<div class="en"><p><b>Norm-referenced</b> tests compare a child with other children (rank, percentile). <b>Criterion-referenced</b> tests compare a child with a fixed standard of mastery (e.g., "can add 2-digit numbers with regrouping").</p></div>
<div class="hi"><p><b>मानक-संदर्भित</b> परीक्षण बच्चे की तुलना अन्य बच्चों से (रैंक) करता है। <b>निकष-संदर्भित</b> परीक्षण बच्चे की तुलना निश्चित दक्षता मानक से करता है।</p></div>
`,
      questions: [
        { q: "A child writes 45 + 38 = 713. The child's error is related to:", qh: "एक बच्चा 45 + 38 = 713 लिखता है। बच्चे की त्रुटि संबंधित है:", o: ["Careless mistake", "Regrouping (carrying) and place value", "Multiplication tables", "Reading the question"], oh: ["असावधानी", "पुनर्समूहन (हासिल) और स्थानीय मान", "पहाड़े", "प्रश्न पढ़ना"], a: 1, e: "5 + 8 = 13 was written fully instead of carrying 1 ten; 4 + 3 = 7 → 713. Shows lack of regrouping/place-value understanding.", eh: "5 + 8 = 13 पूरा लिख दिया, 1 दहाई हासिल नहीं ली; 4 + 3 = 7 → 713। पुनर्समूहन/स्थानीय मान की समझ की कमी।" },
        { q: "The main purpose of a diagnostic test in mathematics is to:", qh: "गणित में निदानात्मक परीक्षण का मुख्य उद्देश्य है:", o: ["Grade students", "Rank students", "Identify specific learning difficulties and their causes", "Select students for olympiads"], oh: ["छात्रों को ग्रेड देना", "छात्रों को रैंक देना", "विशिष्ट अधिगम कठिनाइयों व उनके कारणों की पहचान", "ओलंपियाड हेतु चयन"], a: 2, e: "Diagnostic tests pinpoint where and why a child is facing difficulty so that remedial teaching can be planned.", eh: "निदानात्मक परीक्षण बताता है कि बच्चे को कहाँ और क्यों कठिनाई है ताकि उपचारात्मक शिक्षण की योजना बन सके।" },
        { q: "Remedial teaching should be done after:", qh: "उपचारात्मक शिक्षण किसके बाद किया जाना चाहिए?", o: ["Promotion to the next class", "The summative test", "Preparing the lesson plan", "Diagnostic testing"], oh: ["अगली कक्षा में उन्नति", "योगात्मक परीक्षा", "पाठ योजना बनाना", "निदानात्मक परीक्षण"], a: 3, e: "First diagnose the specific difficulty, then provide remedy for it.", eh: "पहले विशिष्ट कठिनाई का निदान, फिर उसका उपचार।" },
        { q: "A child writes 52 − 27 = 35. What is the most likely reason?", qh: "एक बच्चा 52 − 27 = 35 लिखता है। सबसे संभावित कारण क्या है?", o: ["The child subtracts the smaller digit from the larger in each column and lacks the concept of regrouping", "Error in addition facts", "Copying error", "Counting error"], oh: ["बच्चा हर स्तंभ में छोटे अंक को बड़े से घटाता है और पुनर्समूहन (उधार) की अवधारणा नहीं जानता", "जोड़ के तथ्यों में त्रुटि", "नकल करने में त्रुटि", "गिनती की त्रुटि"], a: 0, e: "Ones: 7 − 2 = 5 (instead of borrowing for 12 − 7); tens: 5 − 2 = 3 → 35. Correct answer 25. Systematic misconception about borrowing.", eh: "इकाई: 7 − 2 = 5 (उधार लेकर 12 − 7 के बजाय); दहाई: 5 − 2 = 3 → 35। सही उत्तर 25। उधार संबंधी व्यवस्थित भ्रांति।" },
        { q: "A child says 0.25 is greater than 0.5 because 25 is greater than 5. The child is:", qh: "एक बच्चा कहता है कि 0.25, 0.5 से बड़ा है क्योंकि 25, 5 से बड़ा है। बच्चा:", o: ["Making an error in division", "Treating decimal parts as whole numbers", "Making a careless mistake", "Lacking practice of tables"], oh: ["भाग में त्रुटि कर रहा है", "दशमलव भागों को पूर्ण संख्या मान रहा है", "असावधानी कर रहा है", "पहाड़ों का अभ्यास नहीं कर रहा"], a: 1, e: "Overgeneralising whole-number ideas to decimals is a classic misconception; use decimal grids/money to remedy.", eh: "पूर्ण संख्या के विचारों को दशमलव पर लागू करना एक सामान्य भ्रांति है; दशमलव ग्रिड/मुद्रा से उपचार करें।" },
        { q: "Formative assessment in mathematics is primarily:", qh: "गणित में रचनात्मक आकलन मुख्यतः है:", o: ["Done only at the end of the year", "Used to rank students", "Assessment for learning, carried out during instruction", "Used only for certification"], oh: ["केवल वर्ष के अंत में", "छात्रों की रैंकिंग हेतु", "अधिगम के लिए आकलन, शिक्षण के दौरान", "केवल प्रमाणन हेतु"], a: 2, e: "Formative = assessment for learning; ongoing, gives feedback to both teacher and learner.", eh: "रचनात्मक = अधिगम के लिए आकलन; सतत, शिक्षक व छात्र दोनों को प्रतिपुष्टि।" },
        { q: "In CCE, the term 'comprehensive' refers to:", qh: "CCE में 'व्यापक' शब्द का अर्थ है:", o: ["Frequent testing", "Assessing only written work", "Testing the whole syllabus at once", "Assessing both scholastic and co-scholastic areas"], oh: ["बार-बार परीक्षा", "केवल लिखित कार्य का आकलन", "पूरा पाठ्यक्रम एक साथ जाँचना", "शैक्षिक व सह-शैक्षिक दोनों क्षेत्रों का आकलन"], a: 3, e: "Continuous = regularity; Comprehensive = covering scholastic and co-scholastic aspects of development.", eh: "सतत = नियमितता; व्यापक = शैक्षिक व सह-शैक्षिक दोनों पहलुओं को शामिल करना।" },
        { q: "Which is the best way to assess students' understanding of the concept of area?", qh: "क्षेत्रफल की अवधारणा की समझ आँकने का सर्वोत्तम तरीका कौन-सा है?", o: ["Ask students to find the area of their notebook cover using unit squares", "Ask students to recite the formula for area", "Give a multiple-choice test on definitions", "Ask students to copy solved examples"], oh: ["छात्रों से इकाई वर्गों द्वारा कॉपी के कवर का क्षेत्रफल ज्ञात करवाना", "क्षेत्रफल का सूत्र सुनवाना", "परिभाषाओं पर बहुविकल्पीय परीक्षा", "हल किए उदाहरण उतरवाना"], a: 0, e: "A performance task that applies the concept in a real context reveals understanding, not recall.", eh: "वास्तविक संदर्भ में अवधारणा लागू करने वाला कार्य समझ को दर्शाता है, केवल स्मरण को नहीं।" },
        { q: "Analysis of errors made by students helps the teacher mainly to:", qh: "छात्रों की त्रुटियों का विश्लेषण शिक्षक की मुख्यतः किसमें सहायता करता है?", o: ["Identify and punish careless students", "Understand children's thinking and plan teaching accordingly", "Give lower marks", "Compare children with each other"], oh: ["लापरवाह छात्रों को पहचानकर दंडित करना", "बच्चों के चिंतन को समझना और उसके अनुसार शिक्षण की योजना बनाना", "कम अंक देना", "बच्चों की आपस में तुलना करना"], a: 1, e: "Errors reveal the child's reasoning/misconception, guiding remedial instruction.", eh: "त्रुटियाँ बच्चे के तर्क/भ्रांति को उजागर करती हैं और उपचारात्मक शिक्षण का मार्गदर्शन करती हैं।" },
        { q: "A student writes 1/2 + 1/3 = 2/5. The error is:", qh: "एक छात्र लिखता है 1/2 + 1/3 = 2/5। त्रुटि है:", o: ["Calculation error in tables", "Reversal error", "Adding numerators and denominators separately", "Reading error"], oh: ["पहाड़ों में गणना त्रुटि", "उलटाव त्रुटि", "अंशों और हरों को अलग-अलग जोड़ना", "पढ़ने की त्रुटि"], a: 2, e: "The child added 1 + 1 and 2 + 3. Correct: 3/6 + 2/6 = 5/6. Remedy with fraction strips/area models.", eh: "बच्चे ने 1 + 1 और 2 + 3 जोड़ा। सही: 3/6 + 2/6 = 5/6। भिन्न पट्टियों से उपचार।" },
        { q: "A portfolio in mathematics assessment is:", qh: "गणित आकलन में पोर्टफोलियो है:", o: ["A summative test paper", "A report card", "An answer key", "A purposeful collection of a child's work over time showing progress"], oh: ["एक योगात्मक प्रश्न-पत्र", "एक रिपोर्ट कार्ड", "एक उत्तर कुंजी", "समय के साथ बच्चे के कार्यों का उद्देश्यपूर्ण संग्रह जो प्रगति दर्शाए"], a: 3, e: "Portfolios collect samples of work (worksheets, projects, drawings) to show growth over time.", eh: "पोर्टफोलियो में कार्यों के नमूने (कार्यपत्रक, परियोजना, चित्र) संगृहीत होते हैं जो समय के साथ विकास दिखाते हैं।" },
        { q: "A child consistently writes 6 × 0 = 6 and 9 × 0 = 9. The child has:", qh: "एक बच्चा लगातार 6 × 0 = 6 और 9 × 0 = 9 लिखता है। बच्चे में है:", o: ["A misconception about multiplication by zero", "A regrouping error", "A place value error", "An alignment error"], oh: ["शून्य से गुणा संबंधी भ्रांति", "पुनर्समूहन त्रुटि", "स्थानीय मान त्रुटि", "संरेखण त्रुटि"], a: 0, e: "The child confuses ×0 with +0 (additive identity). Remedy: '6 groups of 0' / '0 groups of 6' with objects.", eh: "बच्चा ×0 को +0 से भ्रमित करता है। उपचार: वस्तुओं से '0 के 6 समूह' दिखाना।" },
        { q: "Which of the following is a higher-order thinking question for Class 4?", qh: "कक्षा 4 के लिए निम्न में से कौन-सा उच्च-स्तरीय चिंतन प्रश्न है?", o: ["What is 25 + 25?", "Find two numbers whose product is 24 and sum is 10; explain how you found them", "Write the table of 5", "What is the place value of 3 in 435?"], oh: ["25 + 25 कितना है?", "दो संख्याएँ ज्ञात करो जिनका गुणनफल 24 और योग 10 हो; बताओ कैसे पाया", "5 का पहाड़ा लिखो", "435 में 3 का स्थानीय मान क्या है?"], a: 1, e: "It requires reasoning, trial-and-check and explanation (answer 4 and 6). Others test only recall.", eh: "इसमें तर्क, प्रयास-जाँच और व्याख्या चाहिए (उत्तर 4 और 6)। अन्य केवल स्मरण जाँचते हैं।" },
        { q: "On hearing 'three hundred four', a child writes 3004. This shows:", qh: "'तीन सौ चार' सुनकर बच्चा 3004 लिखता है। यह दर्शाता है:", o: ["Reversal error", "Multiplication error", "Writing numbers as they are spoken — weak place value concept", "Careless error"], oh: ["उलटाव त्रुटि", "गुणा की त्रुटि", "संख्या को जैसा बोला वैसा लिखना — स्थानीय मान की कमज़ोर समझ", "असावधानी"], a: 2, e: "Child writes '300' and '4' side by side. Remedy: place-value chart, abacus, expanded form (300 + 4 = 304).", eh: "बच्चा '300' और '4' साथ लिख देता है। उपचार: स्थानीय मान चार्ट, गिनतारा, विस्तारित रूप।" },
        { q: "Which type of evaluation is used mainly to predict a learner's future performance or aptitude in mathematics?", qh: "किस प्रकार का मूल्यांकन मुख्यतः गणित में शिक्षार्थी के भावी प्रदर्शन या अभिक्षमता का पूर्वानुमान लगाने हेतु प्रयुक्त होता है?", o: ["Formative evaluation", "Diagnostic evaluation", "Summative evaluation", "Prognostic evaluation"], oh: ["रचनात्मक मूल्यांकन", "निदानात्मक मूल्यांकन", "संकलनात्मक मूल्यांकन", "पूर्वानुमानात्मक मूल्यांकन"], a: 3, e: "Prognostic (aptitude) tests forecast future success; formative gives feedback during teaching; diagnostic finds causes of difficulty; summative grades at the end.", eh: "पूर्वानुमानात्मक परीक्षण भावी सफलता का अनुमान देते हैं; रचनात्मक शिक्षण के दौरान प्रतिपुष्टि; निदानात्मक कठिनाई का कारण; संकलनात्मक अंत में ग्रेड।" },
        { q: "Evaluation carried out at the beginning of instruction to find out the learners' entry-level knowledge is called:", qh: "शिक्षार्थियों का प्रारंभिक ज्ञान-स्तर जानने के लिए शिक्षण के आरंभ में किया गया मूल्यांकन कहलाता है:", o: ["Placement evaluation", "Summative evaluation", "Prognostic evaluation", "Formative evaluation"], oh: ["स्थापन (प्लेसमेंट) मूल्यांकन", "संकलनात्मक मूल्यांकन", "पूर्वानुमानात्मक मूल्यांकन", "रचनात्मक मूल्यांकन"], a: 0, e: "Placement evaluation checks entry behaviour/readiness so the teacher knows where to start.", eh: "स्थापन मूल्यांकन प्रारंभिक व्यवहार/तत्परता जाँचता है ताकि शिक्षक जाने कहाँ से शुरू करे।" },
        { q: "A teacher gives two quick 'exit-slip' questions at the end of every maths lesson and re-teaches the points most children got wrong. This is an example of:", qh: "एक शिक्षक हर गणित पाठ के अंत में दो छोटे 'एग्ज़िट-स्लिप' प्रश्न देता है और जिन बिंदुओं में अधिकांश बच्चे गलत हुए उन्हें दोबारा पढ़ाता है। यह उदाहरण है:", o: ["Summative assessment", "Prognostic assessment", "Placement assessment", "Formative assessment"], oh: ["संकलनात्मक आकलन", "पूर्वानुमानात्मक आकलन", "स्थापन आकलन", "रचनात्मक आकलन"], a: 3, e: "Assessment during instruction used as feedback to improve teaching and learning = formative (assessment for learning).", eh: "शिक्षण के दौरान आकलन जिसका उपयोग सुधार हेतु प्रतिपुष्टि में हो = रचनात्मक (अधिगम के लिए आकलन)।" },
        { q: "A test that judges a child's performance against a fixed standard of mastery (e.g., 'can add 2-digit numbers with regrouping') rather than against other children is:", qh: "वह परीक्षण जो बच्चे के प्रदर्शन को अन्य बच्चों से नहीं, बल्कि निश्चित दक्षता मानक (जैसे 'हासिल सहित 2-अंकीय जोड़') से आँकता है:", o: ["Norm-referenced test", "Prognostic test", "Criterion-referenced test", "Standardised aptitude test"], oh: ["मानक-संदर्भित परीक्षण", "पूर्वानुमानात्मक परीक्षण", "निकष-संदर्भित परीक्षण", "मानकीकृत अभिक्षमता परीक्षण"], a: 2, e: "Criterion-referenced = compared with a criterion/learning outcome; norm-referenced = compared with a peer group.", eh: "निकष-संदर्भित = अधिगम परिणाम/मानक से तुलना; मानक-संदर्भित = समूह से तुलना।" }
      ]
    },
    {
      id: "math-pedagogy-methods",
      en: "Pedagogy III: Teaching Methods, Teaching Aids, CPA & Problems of Teaching",
      hi: "शिक्षणशास्त्र III: शिक्षण विधियाँ, शिक्षण सहायक सामग्री, मूर्त-चित्रात्मक-अमूर्त एवं शिक्षण की समस्याएँ",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> Direct questions on "which method goes from unknown to known", "who gave the project method", and "Dienes blocks are used for…" are almost certain. Learn the method pairs and the aid-to-concept mapping.</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> "कौन-सी विधि अज्ञात से ज्ञात की ओर", "प्रोजेक्ट विधि किसने दी", "डीन्स ब्लॉक किसके लिए" — ऐसे सीधे प्रश्न लगभग निश्चित हैं। विधि-युग्म और सामग्री-अवधारणा मिलान याद करें।</p></div>

<h3><span class="en">Teaching Methods</span><span class="hi">शिक्षण विधियाँ</span></h3>
<table><tr><th>Method / विधि</th><th>Direction / दिशा</th><th>Key point / मुख्य बिंदु</th></tr>
<tr><td>Inductive / आगमन</td><td>Examples → rule; particular → general; concrete → abstract / उदाहरण → नियम</td><td>Discovery, best for primary; slow / खोज, प्राथमिक हेतु श्रेष्ठ</td></tr>
<tr><td>Deductive / निगमन</td><td>Rule → examples; general → particular / नियम → उदाहरण</td><td>Quick, but may lead to rote / तेज़ पर रटंत</td></tr>
<tr><td>Analytic / विश्लेषण</td><td>Unknown → known; conclusion → hypothesis / अज्ञात → ज्ञात</td><td>Method of discovery; good for geometry proofs / खोज की विधि</td></tr>
<tr><td>Synthetic / संश्लेषण</td><td>Known → unknown; hypothesis → conclusion / ज्ञात → अज्ञात</td><td>Short, neat presentation; memory-based / संक्षिप्त प्रस्तुति</td></tr>
<tr><td>Heuristic / ह्यूरिस्टिक (अन्वेषण)</td><td>Child as discoverer</td><td>H.E. Armstrong</td></tr>
<tr><td>Project / प्रोजेक्ट</td><td>Real-life purposeful task in natural setting</td><td>W.H. Kilpatrick (based on Dewey's pragmatism)</td></tr>
<tr><td>Play-way / खेल विधि</td><td>Learning through games & activities</td><td>Froebel (Kindergarten); term "Play Way" — Caldwell Cook; best for early primary</td></tr>
<tr><td>Laboratory / प्रयोगशाला</td><td>Learning by doing with materials</td><td>"Learning by doing"</td></tr>
<tr><td>Problem-solving / समस्या-समाधान</td><td>Polya's 4 steps: understand → plan → carry out → look back</td><td>George Polya</td></tr></table>
<div class="box tip"><span class="en">Memory trick: <b>A</b>nalytic = <b>A</b>gyat (unknown) se gyat; <b>S</b>ynthetic = <b>S</b>tart from known. Analysis is for <i>discovering</i>, synthesis for <i>presenting</i>. Inductive + deductive together = best (induction to discover, deduction to apply).</span><span class="hi">याद रखें: <b>विश्लेषण</b> = अज्ञात से ज्ञात (खोज हेतु); <b>संश्लेषण</b> = ज्ञात से अज्ञात (प्रस्तुति हेतु)। आगमन + निगमन साथ = सर्वोत्तम (आगमन से खोज, निगमन से प्रयोग)।</span></div>

<h3><span class="en">Concrete → Pictorial → Abstract (CPA)</span><span class="hi">मूर्त → चित्रात्मक → अमूर्त</span></h3>
<div class="en"><p>Based on <b>Jerome Bruner</b>'s modes of representation: <b>Enactive</b> (handling objects) → <b>Iconic</b> (pictures/images) → <b>Symbolic</b> (numbers, symbols). Example — place value: bundles of 10 sticks → drawings of bundles → writing 34. Maxims: known → unknown, simple → complex, concrete → abstract, particular → general, whole → part (for some topics), psychological → logical.</p></div>
<div class="hi"><p><b>जेरोम ब्रूनर</b> के प्रतिनिधित्व के चरण: <b>सक्रिय (Enactive)</b> (वस्तुओं से) → <b>प्रतिमात्मक (Iconic)</b> (चित्र) → <b>प्रतीकात्मक (Symbolic)</b> (संख्याएँ)। उदाहरण — स्थानीय मान: 10 तीलियों के बंडल → बंडलों के चित्र → 34 लिखना। शिक्षण सूत्र: ज्ञात → अज्ञात, सरल → जटिल, मूर्त → अमूर्त, विशिष्ट → सामान्य।</p></div>

<h3><span class="en">Teaching Aids / Manipulatives</span><span class="hi">शिक्षण सहायक सामग्री</span></h3>
<table><tr><th>Aid / सामग्री</th><th>Best for / उपयोग</th></tr>
<tr><td>Dienes (base-ten) blocks / डीन्स ब्लॉक</td><td>Place value, regrouping, operations (units, longs, flats, cubes)</td></tr>
<tr><td>Abacus / गिनतारा</td><td>Counting, place value, addition/subtraction</td></tr>
<tr><td>Geoboard / जियोबोर्ड</td><td>Shapes, area, perimeter, symmetry (rubber bands on pegs)</td></tr>
<tr><td>Tangram / टैनग्राम</td><td>Spatial sense, shapes, composing/decomposing figures (7 pieces)</td></tr>
<tr><td>Cuisenaire rods / क्यूज़िनेयर छड़ें</td><td>Number relations, fractions, ratio</td></tr>
<tr><td>Fraction strips/discs, paper folding</td><td>Fractions, equivalence</td></tr>
<tr><td>Number line, place-value chart, bundles of sticks, beads</td><td>Counting, operations, integers later</td></tr>
<tr><td>Play money, clock model, calendar</td><td>Money, time</td></tr></table>

<h3><span class="en">Problems of Teaching Maths</span><span class="hi">गणित शिक्षण की समस्याएँ</span></h3>
<div class="en"><ul><li>Maths anxiety/fear; abstract nature; gap between home/community maths and school maths; language of word problems; large classes & diverse learners; lack of TLM; overemphasis on procedures, speed and right answers; exam pressure.</li>
<li>Solutions: activity-based learning, manipulatives, group work, connecting to life, accepting multiple strategies, encouraging estimation and mental maths, treating errors positively, inclusive tasks (low floor, high ceiling).</li></ul></div>
<div class="hi"><ul><li>गणित का भय; अमूर्त प्रकृति; घरेलू/सामुदायिक और विद्यालयी गणित में अंतर; शाब्दिक प्रश्नों की भाषा; बड़ी कक्षाएँ; सहायक सामग्री की कमी; प्रक्रियाओं, गति और सही उत्तर पर अधिक बल।</li>
<li>समाधान: गतिविधि-आधारित अधिगम, मूर्त सामग्री, समूह कार्य, जीवन से जुड़ाव, अनेक रणनीतियाँ स्वीकारना, अनुमान व मौखिक गणित, त्रुटियों को सकारात्मक रूप से लेना।</li></ul></div>
<div class="box trap"><span class="en">Deductive method = "rule first" — NOT recommended as the starting approach for primary children. Teaching aids are a <b>means</b>, not an end: children must move from concrete to abstract, not stay dependent on aids.</span><span class="hi">निगमन विधि = "पहले नियम" — प्राथमिक बच्चों के लिए आरंभिक विधि के रूप में अनुशंसित नहीं। सहायक सामग्री <b>साधन</b> है, साध्य नहीं: बच्चों को मूर्त से अमूर्त की ओर बढ़ना चाहिए।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> Inductive eg→rule; Deductive rule→eg; Analytic unknown→known; Synthetic known→unknown; Heuristic Armstrong; Project Kilpatrick; Play-way Froebel; CPA Bruner (enactive-iconic-symbolic); Dienes = place value; Geoboard = area/shapes; Polya 4 steps.</span><span class="hi"><b>त्वरित स्मरण:</b> आगमन उदा.→नियम; निगमन नियम→उदा.; विश्लेषण अज्ञात→ज्ञात; संश्लेषण ज्ञात→अज्ञात; ह्यूरिस्टिक आर्मस्ट्रांग; प्रोजेक्ट किलपैट्रिक; खेल विधि फ्रोबेल; CPA ब्रूनर; डीन्स = स्थानीय मान; जियोबोर्ड = क्षेत्रफल/आकृतियाँ; पोल्या 4 चरण।</span></div>
<h3><span class="en">Inductive & Deductive Steps, Hilda Taba, Co-operative Learning</span><span class="hi">आगमन व निगमन के चरण, हिल्डा टाबा, सहकारी अधिगम</span></h3>
<div class="en"><ul>
<li><b>Inductive method steps</b>: (1) Presentation of specific examples → (2) <b>Observation</b> → (3) Generalisation (rule) → (4) Verification/testing. <b>Deductive</b>: rule/formula stated → applied to examples → verification. Best practice = <b>inductive–deductive</b> (discover by induction, confirm/apply by deduction).</li>
<li><b>Hilda Taba's inductive thinking model</b> has three teaching strategies: <b>concept formation</b>, <b>interpretation of data</b>, <b>application of principles</b>. Concept formation steps: (1) listing/enumerating — observing and identifying relevant data → (2) grouping (categorisation by common attributes) → (3) labelling the groups.</li>
<li><b>Co-operative Learning Approach (CLA)</b>: small heterogeneous groups; key elements — <b>positive interdependence</b>, <b>individual accountability</b>, face-to-face interaction, social skills, group processing. Teacher's role: structure the task and set goals, decide group size and membership, monitor and intervene, reward individual and group work. Leaving students to work with no structure is NOT CLA.</li>
<li><b>Laboratory method</b>: learning by doing with materials (e.g., cutting and arranging the angles of a triangle on a straight line to see their sum is 180°).</li>
<li>Not a method for maths teaching: <b>cramming/rote memorisation</b> without understanding.</li></ul></div>
<div class="hi"><ul>
<li><b>आगमन विधि के चरण</b>: (1) विशिष्ट उदाहरणों की प्रस्तुति → (2) <b>अवलोकन</b> → (3) सामान्यीकरण (नियम) → (4) सत्यापन। <b>निगमन</b>: नियम/सूत्र → उदाहरणों पर प्रयोग → सत्यापन। श्रेष्ठ = <b>आगमन–निगमन</b>।</li>
<li><b>हिल्डा टाबा का आगमनात्मक चिंतन प्रतिमान</b>: तीन रणनीतियाँ — <b>अवधारणा निर्माण</b>, <b>आँकड़ों की व्याख्या</b>, <b>सिद्धांतों का अनुप्रयोग</b>। अवधारणा निर्माण के चरण: (1) सूचीकरण — अवलोकन व प्रासंगिक आँकड़ों की पहचान → (2) समूहीकरण (वर्गीकरण) → (3) समूहों का नामकरण (लेबल)।</li>
<li><b>सहकारी अधिगम उपागम (CLA)</b>: छोटे विषमांगी समूह; मुख्य तत्व — <b>सकारात्मक परस्पर निर्भरता</b>, <b>व्यक्तिगत उत्तरदायित्व</b>, आमने-सामने अंतःक्रिया, सामाजिक कौशल, समूह प्रक्रिया। शिक्षक: कार्य की संरचना व लक्ष्य तय करना, समूह का आकार व चयन, निगरानी, व्यक्तिगत व सामूहिक पुरस्कार। बिना संरचना छोड़ देना CLA नहीं।</li>
<li><b>प्रयोगशाला विधि</b>: करके सीखना (त्रिभुज के कोण काटकर सरल रेखा पर रखना → योग 180°)।</li>
<li>गणित शिक्षण की विधि नहीं: बिना समझ के <b>रटना</b>।</li></ul></div>
`,
      questions: [
        { q: "Dienes blocks are primarily used to teach:", qh: "डीन्स ब्लॉक मुख्यतः किसे पढ़ाने के लिए प्रयोग किए जाते हैं?", o: ["Fractions", "Measurement of time", "Symmetry", "Place value and base-ten concepts"], oh: ["भिन्न", "समय का मापन", "सममिति", "स्थानीय मान और आधार-दस अवधारणाएँ"], a: 3, e: "Dienes multi-base blocks (units, longs, flats, cubes) model ones, tens, hundreds, thousands — place value and regrouping.", eh: "डीन्स ब्लॉक (इकाई, लंबी छड़, फ्लैट, घन) इकाई, दहाई, सैकड़ा, हज़ार दर्शाते हैं — स्थानीय मान और पुनर्समूहन।" },
        { q: "A geoboard is most useful for teaching:", qh: "जियोबोर्ड किसे पढ़ाने में सबसे उपयोगी है?", o: ["Shapes, area and perimeter", "Multiplication tables", "Place value", "Time"], oh: ["आकृतियाँ, क्षेत्रफल और परिमाप", "पहाड़े", "स्थानीय मान", "समय"], a: 0, e: "Rubber bands on a pegboard create shapes; children count units for area and perimeter.", eh: "खूँटियों पर रबर बैंड से आकृतियाँ बनती हैं; बच्चे क्षेत्रफल व परिमाप हेतु इकाइयाँ गिनते हैं।" },
        { q: "The inductive method of teaching proceeds from:", qh: "आगमन विधि किस ओर अग्रसर होती है?", o: ["Rule to examples", "Examples to general rule", "Unknown to known", "Proof to hypothesis"], oh: ["नियम से उदाहरण", "उदाहरणों से सामान्य नियम", "अज्ञात से ज्ञात", "प्रमाण से परिकल्पना"], a: 1, e: "Inductive: several specific examples → child discovers the general rule (particular to general).", eh: "आगमन: कई विशिष्ट उदाहरण → बच्चा सामान्य नियम खोजता है (विशिष्ट से सामान्य)।" },
        { q: "The deductive method moves from:", qh: "निगमन विधि किस ओर चलती है?", o: ["Particular to general", "Concrete to abstract", "General to particular", "Known to unknown"], oh: ["विशिष्ट से सामान्य", "मूर्त से अमूर्त", "सामान्य से विशिष्ट", "ज्ञात से अज्ञात"], a: 2, e: "Deductive: the rule/formula is given first and then applied to particular examples.", eh: "निगमन: पहले नियम/सूत्र दिया जाता है, फिर विशिष्ट उदाहरणों पर लागू किया जाता है।" },
        { q: "The heuristic method of teaching is associated with:", qh: "ह्यूरिस्टिक (अन्वेषण) शिक्षण विधि किससे संबंधित है?", o: ["W.H. Kilpatrick", "Froebel", "Maria Montessori", "H.E. Armstrong"], oh: ["डब्ल्यू.एच. किलपैट्रिक", "फ्रोबेल", "मारिया मॉन्टेसरी", "एच.ई. आर्मस्ट्रांग"], a: 3, e: "Henry Edward Armstrong proposed the heuristic method, placing the child in the position of a discoverer.", eh: "हेनरी एडवर्ड आर्मस्ट्रांग ने ह्यूरिस्टिक विधि दी, जिसमें बच्चा खोजकर्ता होता है।" },
        { q: "The project method was developed by:", qh: "प्रोजेक्ट विधि किसने विकसित की?", o: ["W.H. Kilpatrick", "H.E. Armstrong", "Pestalozzi", "Jerome Bruner"], oh: ["डब्ल्यू.एच. किलपैट्रिक", "एच.ई. आर्मस्ट्रांग", "पेस्टालॉज़ी", "जेरोम ब्रूनर"], a: 0, e: "William Heard Kilpatrick (1918), based on John Dewey's pragmatism.", eh: "विलियम हर्ड किलपैट्रिक (1918), जॉन डीवी के प्रयोजनवाद पर आधारित।" },
        { q: "The analytic method of teaching mathematics proceeds from:", qh: "गणित शिक्षण की विश्लेषण विधि किस ओर अग्रसर होती है?", o: ["Known to unknown", "Unknown to known", "Simple to complex", "Concrete to abstract"], oh: ["ज्ञात से अज्ञात", "अज्ञात से ज्ञात", "सरल से जटिल", "मूर्त से अमूर्त"], a: 1, e: "Analysis starts from what is to be found (unknown/conclusion) and works back to what is given (known/hypothesis).", eh: "विश्लेषण ज्ञात करने योग्य (अज्ञात/निष्कर्ष) से शुरू होकर दी गई जानकारी (ज्ञात/परिकल्पना) तक पहुँचता है।" },
        { q: "A teacher teaches place value first with bundles of sticks, then with pictures of bundles, and finally with numerals. This follows:", qh: "एक शिक्षक स्थानीय मान पहले तीलियों के बंडलों से, फिर बंडलों के चित्रों से और अंत में अंकों से पढ़ाता है। यह किसका पालन है?", o: ["Abstract–pictorial–concrete approach", "Lecture method", "Concrete–pictorial–abstract approach", "Deductive approach"], oh: ["अमूर्त–चित्रात्मक–मूर्त उपागम", "व्याख्यान विधि", "मूर्त–चित्रात्मक–अमूर्त उपागम", "निगमन उपागम"], a: 2, e: "CPA (Bruner's enactive → iconic → symbolic) sequence.", eh: "मूर्त–चित्रात्मक–अमूर्त (ब्रूनर: सक्रिय → प्रतिमात्मक → प्रतीकात्मक) क्रम।" },
        { q: "Tangrams mainly help children develop:", qh: "टैनग्राम मुख्यतः बच्चों में क्या विकसित करते हैं?", o: ["Speed in calculation", "Place value", "Multiplication facts", "Spatial sense and understanding of shapes"], oh: ["गणना की गति", "स्थानीय मान", "गुणा के तथ्य", "स्थानिक समझ और आकृतियों की समझ"], a: 3, e: "Composing figures from 7 pieces builds visualisation, spatial reasoning and shape properties.", eh: "7 टुकड़ों से आकृतियाँ बनाना कल्पना, स्थानिक तर्क और आकृतियों के गुण विकसित करता है।" },
        { q: "The play-way method is most appropriate at which stage?", qh: "खेल विधि किस स्तर के लिए सबसे उपयुक्त है?", o: ["Early childhood / primary", "Senior secondary", "Higher education", "Adult education"], oh: ["प्रारंभिक बाल्यावस्था / प्राथमिक", "उच्च माध्यमिक", "उच्च शिक्षा", "प्रौढ़ शिक्षा"], a: 0, e: "Young children learn naturally through play; Froebel's kindergarten is built on this idea.", eh: "छोटे बच्चे खेल से स्वाभाविक रूप से सीखते हैं; फ्रोबेल का किंडरगार्टन इसी पर आधारित है।" },
        { q: "An abacus is most useful for teaching:", qh: "गिनतारा (अबेकस) किसे पढ़ाने में सबसे उपयोगी है?", o: ["Symmetry", "Place value, counting and operations", "Measuring length", "Only fractions"], oh: ["सममिति", "स्थानीय मान, गिनती और संक्रियाएँ", "लंबाई मापना", "केवल भिन्न"], a: 1, e: "Beads on rods represent ones, tens, hundreds — ideal for place value and addition/subtraction.", eh: "छड़ों पर मनके इकाई, दहाई, सैकड़ा दर्शाते हैं — स्थानीय मान और जोड़/घटाव हेतु आदर्श।" },
        { q: "The synthetic method proceeds from:", qh: "संश्लेषण विधि किस ओर अग्रसर होती है?", o: ["Unknown to known", "Conclusion to hypothesis", "Known to unknown", "Abstract to concrete"], oh: ["अज्ञात से ज्ञात", "निष्कर्ष से परिकल्पना", "ज्ञात से अज्ञात", "अमूर्त से मूर्त"], a: 2, e: "Synthesis starts from the given (known/hypothesis) and builds up to the result (unknown/conclusion). It is concise but not a discovery method.", eh: "संश्लेषण दिए गए (ज्ञात/परिकल्पना) से शुरू होकर परिणाम (अज्ञात/निष्कर्ष) तक जाता है। यह संक्षिप्त है पर खोज-विधि नहीं।" },
        { q: "A teacher uses paper folding to teach halves and quarters. This is an example of:", qh: "एक शिक्षक आधा और चौथाई पढ़ाने के लिए कागज़ मोड़ने का उपयोग करता है। यह उदाहरण है:", o: ["Abstract method", "Lecture method", "Deductive method", "Using a concrete, hands-on activity"], oh: ["अमूर्त विधि", "व्याख्यान विधि", "निगमन विधि", "मूर्त, हस्तकौशल गतिविधि का उपयोग"], a: 3, e: "Paper folding lets children physically create equal parts — a concrete experience before symbols.", eh: "कागज़ मोड़ने से बच्चे स्वयं बराबर भाग बनाते हैं — चिह्नों से पहले मूर्त अनुभव।" },
        { q: "Which is the best way to teach multiplication tables in Class 2?", qh: "कक्षा 2 में पहाड़े पढ़ाने का सर्वोत्तम तरीका कौन-सा है?", o: ["Using repeated addition with objects and skip-counting patterns", "Making children recite tables daily", "Punishing those who forget", "Writing each table 10 times"], oh: ["वस्तुओं से बार-बार जोड़ और उछलती गिनती के पैटर्न द्वारा", "प्रतिदिन पहाड़े रटवाना", "भूलने वालों को दंड देना", "हर पहाड़ा 10 बार लिखवाना"], a: 0, e: "Building tables through equal groups, repeated addition and skip counting gives meaning before memorisation.", eh: "समान समूह, बार-बार जोड़ और उछलती गिनती से पहाड़े बनाना रटने से पहले अर्थ देता है।" },
        { q: "Which is the THIRD step of the inductive method of teaching mathematics?", qh: "गणित शिक्षण की आगमन विधि का तीसरा चरण कौन-सा है?", o: ["Observation", "Verification", "Generalisation", "Presentation of examples"], oh: ["अवलोकन", "सत्यापन", "सामान्यीकरण", "उदाहरणों की प्रस्तुति"], a: 2, e: "Order: presentation of examples → observation → generalisation → verification.", eh: "क्रम: उदाहरणों की प्रस्तुति → अवलोकन → सामान्यीकरण → सत्यापन।" },
        { q: "The last step of the inductive approach is:", qh: "आगमन उपागम का अंतिम चरण है:", o: ["Observation", "Generalisation", "Presentation of examples", "Verification (testing the rule)"], oh: ["अवलोकन", "सामान्यीकरण", "उदाहरणों की प्रस्तुति", "सत्यापन (नियम की जाँच)"], a: 3, e: "After the rule is generalised it is verified/tested on new examples.", eh: "सामान्यीकरण के बाद नियम को नए उदाहरणों पर सत्यापित किया जाता है।" },
        { q: "In Hilda Taba's concept-formation strategy, after listing (enumerating) the data, the learner next:", qh: "हिल्डा टाबा की अवधारणा-निर्माण रणनीति में आँकड़ों के सूचीकरण के बाद शिक्षार्थी अगला कदम क्या उठाता है?", o: ["labels the groups", "groups the items on the basis of common attributes", "draws conclusions", "applies the principle to new situations"], oh: ["समूहों का नामकरण करता है", "समान गुणों के आधार पर वस्तुओं का समूहीकरण करता है", "निष्कर्ष निकालता है", "सिद्धांत को नई स्थितियों में लागू करता है"], a: 1, e: "Concept formation: listing → grouping (categorising) → labelling.", eh: "अवधारणा निर्माण: सूचीकरण → समूहीकरण → नामकरण।" },
        { q: "Which of the following is NOT one of Hilda Taba's three inductive teaching strategies?", qh: "निम्न में से कौन-सी हिल्डा टाबा की तीन आगमनात्मक शिक्षण रणनीतियों में से नहीं है?", o: ["Memorisation of facts", "Concept formation", "Interpretation of data", "Application of principles"], oh: ["तथ्यों को याद करना", "अवधारणा निर्माण", "आँकड़ों की व्याख्या", "सिद्धांतों का अनुप्रयोग"], a: 0, e: "Taba's model: concept formation, interpretation of data, application of principles. Memorisation is not part of it.", eh: "टाबा प्रतिमान: अवधारणा निर्माण, आँकड़ों की व्याख्या, सिद्धांतों का अनुप्रयोग। रटना इसका भाग नहीं।" },
        { q: "Which pair of elements is essential in a co-operative learning (CLA) mathematics class?", qh: "सहकारी अधिगम (CLA) वाली गणित कक्षा में कौन-सा युग्म अनिवार्य तत्व है?", o: ["Individual competition and ranking", "Positive interdependence and individual accountability", "Teacher lecture and silent note-taking", "Homogeneous ability groups and group marks only"], oh: ["व्यक्तिगत प्रतिस्पर्धा व रैंकिंग", "सकारात्मक परस्पर निर्भरता व व्यक्तिगत उत्तरदायित्व", "शिक्षक व्याख्यान व मौन नोट्स", "समान योग्यता समूह व केवल सामूहिक अंक"], a: 1, e: "Johnson & Johnson: positive interdependence + individual accountability (plus interaction, social skills, group processing).", eh: "जॉनसन व जॉनसन: सकारात्मक परस्पर निर्भरता + व्यक्तिगत उत्तरदायित्व (साथ में अंतःक्रिया, सामाजिक कौशल, समूह प्रक्रिया)।" },
        { q: "Which of the following IS a teacher's responsibility in a co-operative learning classroom?", qh: "सहकारी अधिगम कक्षा में निम्न में से कौन-सा शिक्षक का उत्तरदायित्व है?", o: ["Leaving groups to work without any structure", "Giving marks only to the group leader", "Deciding group size and composition and monitoring the groups", "Making students compete individually for the highest score"], oh: ["समूहों को बिना संरचना काम करने देना", "केवल समूह नेता को अंक देना", "समूह का आकार व संरचना तय करना और समूहों की निगरानी करना", "छात्रों में उच्चतम अंक हेतु व्यक्तिगत प्रतिस्पर्धा कराना"], a: 2, e: "In CLA the teacher structures tasks, sets goals, forms groups, monitors/intervenes and rewards individual and group effort.", eh: "CLA में शिक्षक कार्य की संरचना, लक्ष्य, समूह निर्माण, निगरानी और व्यक्तिगत व सामूहिक पुरस्कार देता है।" },
        { q: "Which practice goes against the methods recommended for teaching mathematical content?", qh: "गणितीय विषय-वस्तु के शिक्षण हेतु अनुशंसित विधियों के विरुद्ध कौन-सी प्रथा है?", o: ["Activity-based learning", "Heuristic (discovery) learning", "Inductive–deductive teaching", "Memorising formulas and tables without understanding"], oh: ["गतिविधि-आधारित अधिगम", "अन्वेषण (ह्यूरिस्टिक) अधिगम", "आगमन–निगमन शिक्षण", "बिना समझे सूत्र और पहाड़े रटना"], a: 3, e: "Cramming/rote learning is not a teaching method; the others are recommended methods.", eh: "रटना शिक्षण विधि नहीं है; अन्य सभी अनुशंसित विधियाँ हैं।" },
        { q: "Students cut out the three angles of a paper triangle and place them together on a straight line to find their sum. This is the:", qh: "छात्र कागज़ के त्रिभुज के तीनों कोण काटकर एक सरल रेखा पर साथ रखकर उनका योग ज्ञात करते हैं। यह है:", o: ["Laboratory method", "Lecture method", "Analytic method", "Project method"], oh: ["प्रयोगशाला विधि", "व्याख्यान विधि", "विश्लेषण विधि", "परियोजना विधि"], a: 0, e: "Hands-on discovery with materials ('learning by doing') is the laboratory method.", eh: "सामग्री से करके सीखना प्रयोगशाला विधि है।" }
      ]
    },
    {
      id: "math-pedagogy-logic-history",
      en: "Pedagogy IV: Mathematical Reasoning, Logic, Proof & History of Mathematics",
      hi: "शिक्षणशास्त्र IV: गणितीय तर्क, तर्कशास्त्र, उपपत्ति एवं गणित का इतिहास",
      priority: "high",
      html: `
<div class="en"><p><b>Why it matters:</b> In the real HTET 2024 paper about 8 of the 14 pedagogy questions were direct recall on <b>who-did-what in mathematics</b> (Aristotle, Galileo, Ramanujan, Euler) and on <b>logic & proof</b> (truth set of a negation, a theorem in "if–then" form, what establishes truth = proof).</p></div>
<div class="hi"><p><b>क्यों ज़रूरी:</b> वास्तविक HTET 2024 प्रश्नपत्र में शिक्षणशास्त्र के 14 में से लगभग 8 प्रश्न <b>गणितज्ञों के योगदान</b> (अरस्तू, गैलीलियो, रामानुजन, ऑयलर) और <b>तर्क व उपपत्ति</b> (निषेध का सत्य समुच्चय, "यदि–तो" रूप में प्रमेय, सत्यता स्थापित करने की विधि = उपपत्ति) पर सीधे थे।</p></div>

<h3><span class="en">Statements, Open Sentences & Truth Sets</span><span class="hi">कथन, विवृत वाक्य एवं सत्य समुच्चय</span></h3>
<div class="en"><ul>
<li><b>Statement</b>: a sentence that is either true or false (not both) — "7 is prime". <b>Open sentence</b> P(x): truth depends on the variable — "x + 3 = 7".</li>
<li><b>Truth set</b> of P(x) = set of values in the universal set U that make it true. Truth set of <b>not P(x)</b> = <b>complement</b> P′ (= U − P). Of <b>P(x) and Q(x)</b> = P ∩ Q. Of <b>P(x) or Q(x)</b> = P ∪ Q.</li>
<li>p ∧ q true only when both true; p ∨ q false only when both false; <b>p → q false only when p true and q false</b>.</li>
<li>For "If p then q": <b>converse</b> q → p; <b>inverse</b> ~p → ~q; <b>contrapositive</b> ~q → ~p (logically equivalent to the original).</li></ul></div>
<div class="hi"><ul>
<li><b>कथन</b>: वाक्य जो या तो सत्य हो या असत्य। <b>विवृत वाक्य</b> P(x): सत्यता चर पर निर्भर — "x + 3 = 7"।</li>
<li>P(x) का <b>सत्य समुच्चय</b> = U के वे मान जो इसे सत्य बनाएँ। <b>P(x) का निषेध</b> → <b>पूरक</b> P′। <b>P और Q</b> → P ∩ Q। <b>P या Q</b> → P ∪ Q।</li>
<li>p ∧ q तभी सत्य जब दोनों सत्य; p ∨ q तभी असत्य जब दोनों असत्य; <b>p → q केवल तब असत्य जब p सत्य व q असत्य</b>।</li>
<li>"यदि p तो q": <b>विलोम</b> q → p; <b>प्रतिलोम</b> ~p → ~q; <b>प्रतिधनात्मक</b> ~q → ~p (मूल के तुल्य)।</li></ul></div>

<h3><span class="en">Axiom, Theorem, Conjecture, Proof</span><span class="hi">अभिगृहीत, प्रमेय, अनुमान (कंजेक्चर), उपपत्ति</span></h3>
<div class="en"><ul>
<li><b>Axiom/postulate</b>: accepted as true without proof (Euclid's 5 postulates). <b>Theorem</b>: a statement proved true. <b>Lemma</b>: helping result; <b>corollary</b>: follows directly from a theorem. <b>Conjecture</b>: believed true from evidence but not proved (Goldbach). <b>Hypothesis</b>: assumed condition ("if" part).</li>
<li><b>Proof</b> = the method that establishes the truth of a mathematical statement. Types: direct, <b>contradiction</b> (√2 is irrational), <b>mathematical induction</b>, <b>counter-example</b> (disproves: 2 disproves "all primes are odd").</li>
<li><b>Inductive reasoning</b>: from examples to a general rule (may be wrong). <b>Deductive reasoning</b>: from accepted truths to particular conclusions (certain) — the basis of mathematical proof.</li>
<li>Implication form: "<b>If</b> a prime divides ab, <b>then</b> it divides a or b"; "If two lines are parallel to the same line, then they are parallel to each other".</li></ul></div>
<div class="hi"><ul>
<li><b>अभिगृहीत/अवधारणा</b>: बिना प्रमाण सत्य माना गया। <b>प्रमेय</b>: सिद्ध कथन। <b>अनुमान (कंजेक्चर)</b>: प्रमाणों से सत्य प्रतीत पर असिद्ध (गोल्डबाख)। <b>परिकल्पना</b>: मानी गई शर्त ("यदि" भाग)।</li>
<li><b>उपपत्ति (प्रमाण)</b> = गणितीय कथन की सत्यता स्थापित करने की विधि। प्रकार: प्रत्यक्ष, <b>विरोधाभास</b> (√2 अपरिमेय), <b>गणितीय आगमन</b>, <b>प्रति-उदाहरण</b> (खंडन)।</li>
<li><b>आगमनात्मक तर्क</b>: उदाहरणों से सामान्य नियम। <b>निगमनात्मक तर्क</b>: स्वीकृत सत्यों से विशेष निष्कर्ष — गणितीय उपपत्ति का आधार।</li></ul></div>

<h3><span class="en">History of Mathematics — Who Did What</span><span class="hi">गणित का इतिहास — किसने क्या किया</span></h3>
<table><tr><th>Name / नाम</th><th>Known for / प्रसिद्धि</th></tr>
<tr><td>Thales of Miletus</td><td>First to use deductive proofs in geometry / ज्यामिति में पहली निगमनात्मक उपपत्ति</td></tr>
<tr><td>Pythagoras</td><td>Pythagoras theorem, "all is number" / पाइथागोरस प्रमेय</td></tr>
<tr><td>Aristotle</td><td>Founder of formal logic; first wrote down the laws of logic (syllogism) / तर्कशास्त्र के नियम सर्वप्रथम लिखे</td></tr>
<tr><td>Euclid</td><td>"Father of geometry", <i>Elements</i> (13 books), axiomatic method / ज्यामिति के जनक</td></tr>
<tr><td>Archimedes</td><td>Value of π by polygons, volume of sphere / π, गोले का आयतन</td></tr>
<tr><td>Baudhayana</td><td>Sulba Sutra — stated the "Pythagoras" result earlier / शुल्ब सूत्र</td></tr>
<tr><td>Aryabhata (476 CE)</td><td><i>Aryabhatiya</i>; π ≈ 3.1416; place-value system / आर्यभटीय</td></tr>
<tr><td>Brahmagupta (628 CE)</td><td><i>Brahmasphuta Siddhanta</i>; rules for operations with zero and negatives / शून्य के नियम</td></tr>
<tr><td>Bhaskaracharya (Bhaskara II)</td><td><i>Lilavati</i>, <i>Bijaganita</i> / लीलावती</td></tr>
<tr><td>René Descartes</td><td>Coordinate (analytic) geometry / निर्देशांक ज्यामिति</td></tr>
<tr><td>Newton & Leibniz</td><td>Calculus / कलन</td></tr>
<tr><td>Euler</td><td>Euler's identity e<sup>iπ</sup> + 1 = 0 ("most beautiful formula"), F + V − E = 2 / ऑयलर सर्वसमिका</td></tr>
<tr><td>Gauss</td><td>"Prince of mathematicians"; "Mathematics is the queen of the sciences"</td></tr>
<tr><td>Galileo Galilei</td><td>"Mathematics is the language in which God has written the universe"</td></tr>
<tr><td>Fermat / Andrew Wiles</td><td>Fermat's Last Theorem (xⁿ + yⁿ = zⁿ has no solution for n &gt; 2), proved by Wiles (1994–95)</td></tr>
<tr><td>Srinivasa Ramanujan (1887–1920)</td><td>Number theory, infinite series, partitions, elliptic functions, mock theta functions; 1729 = 1³ + 12³ = 9³ + 10³; birthday 22 Dec = National Mathematics Day / राष्ट्रीय गणित दिवस</td></tr></table>
<div class="box trap"><span class="en">Exam wording can be loose — the 2024 paper described Ramanujan's work as "early 19th century" though he worked in the early 20th century. Choose the name whose contributions match (number theory, elliptic functions → Ramanujan). Formal logic → Aristotle, not Euclid; deductive geometry first → Thales; geometry as a system → Euclid.</span><span class="hi">प्रश्न की भाषा ढीली हो सकती है — 2024 प्रश्नपत्र में रामानुजन के कार्य को "19वीं सदी की शुरुआत" लिखा गया जबकि वे 20वीं सदी के आरंभ में थे। योगदान से मिलान करें (संख्या सिद्धांत, दीर्घवृत्तीय फलन → रामानुजन)। तर्कशास्त्र → अरस्तू; पहली निगमनात्मक ज्यामिति → थेल्स; व्यवस्थित ज्यामिति → यूक्लिड।</span></div>
<div class="box key"><span class="en"><b>Quick recall:</b> negation ↔ complement, and ↔ ∩, or ↔ ∪; contrapositive ≡ original; axiom = unproved, theorem = proved, conjecture = unproved belief; proof establishes truth; Aristotle logic, Euclid Elements, Thales first proofs, Ramanujan 1729, Euler e<sup>iπ</sup> + 1 = 0.</span><span class="hi"><b>त्वरित स्मरण:</b> निषेध ↔ पूरक, और ↔ ∩, या ↔ ∪; प्रतिधनात्मक ≡ मूल; अभिगृहीत = असिद्ध स्वीकृत, प्रमेय = सिद्ध, अनुमान = असिद्ध विश्वास; उपपत्ति सत्यता स्थापित करती है; अरस्तू तर्क, यूक्लिड एलिमेंट्स, थेल्स पहली उपपत्ति, रामानुजन 1729, ऑयलर e<sup>iπ</sup> + 1 = 0।</span></div>
`,
      questions: [
        { q: "The founder of formal (syllogistic) logic, who first set down its laws systematically, was:", qh: "औपचारिक (न्याय-वाक्य) तर्कशास्त्र के संस्थापक, जिन्होंने सर्वप्रथम उसके नियम व्यवस्थित रूप से लिखे, थे:", o: ["Euclid", "Aristotle", "Thales", "Pythagoras"], oh: ["यूक्लिड", "अरस्तू", "थेल्स", "पाइथागोरस"], a: 1, e: "Aristotle's Organon laid down the first systematic laws of logic (syllogisms).", eh: "अरस्तू के 'ऑर्गनॉन' में तर्कशास्त्र के पहले व्यवस्थित नियम (न्याय-वाक्य) दिए गए।" },
        { q: "Who is called the 'Father of Geometry' and wrote the 'Elements' in 13 books?", qh: "'ज्यामिति के जनक' किसे कहा जाता है, जिन्होंने 13 खंडों में 'एलिमेंट्स' लिखी?", o: ["Euclid", "Archimedes", "Pythagoras", "Descartes"], oh: ["यूक्लिड", "आर्किमिडीज़", "पाइथागोरस", "देकार्त"], a: 0, e: "Euclid of Alexandria (c. 300 BCE) organised geometry axiomatically in the Elements.", eh: "अलेक्ज़ेंड्रिया के यूक्लिड (लगभग 300 ई.पू.) ने 'एलिमेंट्स' में ज्यामिति को अभिगृहीत पद्धति से व्यवस्थित किया।" },
        { q: "Who is credited as the first person to use deductive reasoning to prove results in geometry?", qh: "ज्यामिति में परिणाम सिद्ध करने हेतु निगमनात्मक तर्क का प्रयोग करने वाला पहला व्यक्ति किसे माना जाता है?", o: ["Aristotle", "Euclid", "Thales of Miletus", "Plato"], oh: ["अरस्तू", "यूक्लिड", "मिलेटस के थेल्स", "प्लेटो"], a: 2, e: "Thales of Miletus (c. 600 BCE) gave the first known deductive proofs (e.g., a diameter bisects a circle).", eh: "मिलेटस के थेल्स (लगभग 600 ई.पू.) ने पहली ज्ञात निगमनात्मक उपपत्तियाँ दीं।" },
        { q: "'Mathematics is the gateway and key to all sciences.' Who said this?", qh: "'गणित सभी विज्ञानों का द्वार और कुंजी है।' यह किसने कहा?", o: ["Isaac Newton", "Galileo Galilei", "Gauss", "Roger Bacon"], oh: ["आइज़क न्यूटन", "गैलीलियो गैलीली", "गॉस", "रोजर बेकन"], a: 3, e: "Roger Bacon. (Gauss: 'queen of the sciences'; Galileo: 'language in which God wrote the universe'.)", eh: "रोजर बेकन। (गॉस: 'विज्ञानों की रानी'; गैलीलियो: 'वह भाषा जिसमें ईश्वर ने ब्रह्मांड लिखा'।)" },
        { q: "Which scientist described mathematics as the language in which the book of nature (the universe) is written by God?", qh: "किस वैज्ञानिक ने गणित को वह भाषा कहा जिसमें ईश्वर ने प्रकृति (ब्रह्मांड) की पुस्तक लिखी है?", o: ["Isaac Newton", "Galileo Galilei", "Albert Einstein", "René Descartes"], oh: ["आइज़क न्यूटन", "गैलीलियो गैलीली", "अल्बर्ट आइंस्टीन", "रेने देकार्त"], a: 1, e: "Galileo Galilei (Il Saggiatore, 1623).", eh: "गैलीलियो गैलीली (इल सग्गियातोरे, 1623)।" },
        { q: "National Mathematics Day (22 December) in India marks the birth anniversary of:", qh: "भारत में राष्ट्रीय गणित दिवस (22 दिसंबर) किसकी जयंती पर मनाया जाता है?", o: ["Aryabhata", "Brahmagupta", "Srinivasa Ramanujan", "Bhaskaracharya"], oh: ["आर्यभट", "ब्रह्मगुप्त", "श्रीनिवास रामानुजन", "भास्कराचार्य"], a: 2, e: "Srinivasa Ramanujan was born on 22 December 1887; famous for number theory, infinite series, partitions and elliptic/mock theta functions.", eh: "श्रीनिवास रामानुजन का जन्म 22 दिसंबर 1887; संख्या सिद्धांत, अनंत श्रेणियाँ, विभाजन और दीर्घवृत्तीय फलनों हेतु प्रसिद्ध।" },
        { q: "1729 is called the Hardy–Ramanujan number because it is:", qh: "1729 को हार्डी–रामानुजन संख्या कहा जाता है क्योंकि यह:", o: ["the largest 4-digit prime", "a perfect square and a perfect cube", "the sum of the first 1729 natural numbers", "the smallest number expressible as the sum of two cubes in two different ways"], oh: ["सबसे बड़ी 4-अंकीय अभाज्य है", "पूर्ण वर्ग व पूर्ण घन है", "प्रथम 1729 प्राकृत संख्याओं का योग है", "दो घनों के योग के रूप में दो भिन्न तरीकों से व्यक्त होने वाली सबसे छोटी संख्या है"], a: 3, e: "1729 = 1³ + 12³ = 9³ + 10³. (It is composite: 7 × 13 × 19.)", eh: "1729 = 1³ + 12³ = 9³ + 10³। (यह भाज्य है: 7 × 13 × 19।)" },
        { q: "Which ancient Indian mathematician wrote the 'Aryabhatiya' and gave π ≈ 3.1416?", qh: "किस प्राचीन भारतीय गणितज्ञ ने 'आर्यभटीय' लिखी और π ≈ 3.1416 दिया?", o: ["Aryabhata", "Varahamihira", "Brahmagupta", "Mahavira"], oh: ["आर्यभट", "वराहमिहिर", "ब्रह्मगुप्त", "महावीर"], a: 0, e: "Aryabhata (born 476 CE) — Aryabhatiya (499 CE); π ≈ 62832/20000 = 3.1416.", eh: "आर्यभट (जन्म 476 ई.) — आर्यभटीय (499 ई.); π ≈ 62832/20000 = 3.1416।" },
        { q: "Who first gave systematic rules for arithmetic operations involving zero and negative numbers (Brahmasphuta Siddhanta)?", qh: "शून्य और ऋणात्मक संख्याओं से संबंधित संक्रियाओं के नियम सर्वप्रथम व्यवस्थित रूप से (ब्रह्मस्फुट सिद्धांत में) किसने दिए?", o: ["Bhaskara II", "Brahmagupta", "Baudhayana", "Aryabhata"], oh: ["भास्कर द्वितीय", "ब्रह्मगुप्त", "बौधायन", "आर्यभट"], a: 1, e: "Brahmagupta (628 CE) in the Brahmasphuta Siddhanta.", eh: "ब्रह्मगुप्त (628 ई.) ने ब्रह्मस्फुट सिद्धांत में।" },
        { q: "The famous mathematics text 'Lilavati' was written by:", qh: "प्रसिद्ध गणित ग्रंथ 'लीलावती' के रचयिता हैं:", o: ["Aryabhata", "Varahamihira", "Bhaskaracharya (Bhaskara II)", "Brahmagupta"], oh: ["आर्यभट", "वराहमिहिर", "भास्कराचार्य (भास्कर द्वितीय)", "ब्रह्मगुप्त"], a: 2, e: "Bhaskaracharya (12th century) — Lilavati (arithmetic) and Bijaganita (algebra), parts of Siddhanta Shiromani.", eh: "भास्कराचार्य (12वीं सदी) — लीलावती (अंकगणित) और बीजगणित, सिद्धांत शिरोमणि के भाग।" },
        { q: "The result now called the Pythagoras theorem was stated in ancient India in the Sulba Sutra of:", qh: "जिसे आज पाइथागोरस प्रमेय कहते हैं, वह परिणाम प्राचीन भारत में किसके शुल्ब सूत्र में मिलता है?", o: ["Ramanujan", "Aryabhata", "Brahmagupta", "Baudhayana"], oh: ["रामानुजन", "आर्यभट", "ब्रह्मगुप्त", "बौधायन"], a: 3, e: "Baudhayana Sulba Sutra (c. 800 BCE) states the diagonal-square rule for rectangles.", eh: "बौधायन शुल्ब सूत्र (लगभग 800 ई.पू.) में आयत के विकर्ण का नियम है।" },
        { q: "The relation e<sup>iπ</sup> + 1 = 0, admired for linking five fundamental constants (e, i, π, 1, 0), is known as:", qh: "संबंध e<sup>iπ</sup> + 1 = 0, जो पाँच मूल नियतांकों (e, i, π, 1, 0) को जोड़ता है, कहलाता है:", o: ["Euler's identity", "Fermat's little theorem", "De Moivre's theorem", "Pythagorean identity"], oh: ["ऑयलर सर्वसमिका", "फ़र्मा का लघु प्रमेय", "डी-मोइवर प्रमेय", "पाइथागोरस सर्वसमिका"], a: 0, e: "Euler's identity is often called the most beautiful equation in mathematics.", eh: "ऑयलर सर्वसमिका को प्रायः गणित का सबसे सुंदर समीकरण कहा जाता है।" },
        { q: "Fermat's Last Theorem was finally proved in 1994–95 by:", qh: "फ़र्मा का अंतिम प्रमेय अंततः 1994–95 में किसने सिद्ध किया?", o: ["Carl Friedrich Gauss", "Andrew Wiles", "Leonhard Euler", "Srinivasa Ramanujan"], oh: ["कार्ल फ्रेडरिक गॉस", "एंड्रयू वाइल्स", "लियोनहार्ड ऑयलर", "श्रीनिवास रामानुजन"], a: 1, e: "Andrew Wiles proved that xⁿ + yⁿ = zⁿ has no positive integer solutions for n > 2.", eh: "एंड्रयू वाइल्स ने सिद्ध किया कि n > 2 के लिए xⁿ + yⁿ = zⁿ के धन पूर्णांक हल नहीं।" },
        { q: "Coordinate (analytic) geometry was developed by:", qh: "निर्देशांक (विश्लेषणात्मक) ज्यामिति का विकास किसने किया?", o: ["Isaac Newton", "Leibniz", "René Descartes", "Euclid"], oh: ["आइज़क न्यूटन", "लाइबनिज़", "रेने देकार्त", "यूक्लिड"], a: 2, e: "René Descartes (La Géométrie, 1637) — hence 'Cartesian' coordinates.", eh: "रेने देकार्त (ला ज्योमेट्री, 1637) — इसीलिए 'कार्तीय' निर्देशांक।" },
        { q: "If P and Q are the truth sets of open sentences p(x) and q(x) in a universal set U, the truth set of 'p(x) and q(x)' is:", qh: "यदि सार्वत्रिक समुच्चय U में विवृत वाक्यों p(x) और q(x) के सत्य समुच्चय P और Q हैं, तो 'p(x) और q(x)' का सत्य समुच्चय है:", o: ["P ∪ Q", "P′", "Q − P", "P ∩ Q"], a: 3, e: "'and' is true only where both are true → intersection P ∩ Q. ('or' → P ∪ Q; 'not p' → P′.)", eh: "'और' तभी सत्य जब दोनों सत्य → सर्वनिष्ठ P ∩ Q। ('या' → P ∪ Q; 'नहीं p' → P′।)" },
        { q: "In a universal set U, the truth set of the negation of an open sentence p(x) is:", qh: "सार्वत्रिक समुच्चय U में विवृत वाक्य p(x) के निषेध का सत्य समुच्चय है:", o: ["the complement of the truth set of p(x)", "the truth set of p(x) itself", "the union of U and the truth set of p(x)", "the empty set always"], oh: ["p(x) के सत्य समुच्चय का पूरक", "स्वयं p(x) का सत्य समुच्चय", "U तथा p(x) के सत्य समुच्चय का संघ", "सदैव रिक्त समुच्चय"], a: 0, e: "not-p(x) is true exactly for those x in U for which p(x) is false → U − P = P′.", eh: "निषेध उन्हीं x के लिए सत्य जिनके लिए p(x) असत्य → U − P = P′।" },
        { q: "The sentence 'x + 3 = 7' is:", qh: "वाक्य 'x + 3 = 7' है:", o: ["a statement that is always true", "an open sentence", "a theorem", "an axiom"], oh: ["सदैव सत्य कथन", "एक विवृत वाक्य", "एक प्रमेय", "एक अभिगृहीत"], a: 1, e: "Its truth depends on the value of x (true only for x = 4), so it is an open sentence, not a statement.", eh: "इसकी सत्यता x पर निर्भर है (केवल x = 4 पर सत्य), अतः यह विवृत वाक्य है।" },
        { q: "The contrapositive of 'If a number is divisible by 4, then it is even' is:", qh: "'यदि कोई संख्या 4 से विभाज्य है, तो वह सम है' का प्रतिधनात्मक (contrapositive) है:", o: ["If a number is even, then it is divisible by 4", "If a number is not divisible by 4, then it is not even", "If a number is not even, then it is not divisible by 4", "A number is even and not divisible by 4"], oh: ["यदि कोई संख्या सम है, तो वह 4 से विभाज्य है", "यदि कोई संख्या 4 से विभाज्य नहीं, तो वह सम नहीं", "यदि कोई संख्या सम नहीं, तो वह 4 से विभाज्य नहीं", "कोई संख्या सम है और 4 से विभाज्य नहीं"], a: 2, e: "Contrapositive of p → q is ~q → ~p, and it is logically equivalent to the original. 'If even, then divisible by 4' is the converse and 'if not divisible by 4, then not even' is the inverse — both can be false (6 is even but not divisible by 4).", eh: "p → q का प्रतिधनात्मक ~q → ~p, जो मूल के तुल्य है। 'यदि सम तो 4 से विभाज्य' विलोम और 'यदि 4 से विभाज्य नहीं तो सम नहीं' प्रतिलोम है — दोनों असत्य हो सकते हैं (6)।" },
        { q: "A statement that is accepted as true without proof and used as a starting point of reasoning is called:", qh: "वह कथन जिसे बिना उपपत्ति सत्य मानकर तर्क का आरंभ-बिंदु बनाया जाता है, कहलाता है:", o: ["Theorem", "Conjecture", "Lemma", "Axiom"], oh: ["प्रमेय", "अनुमान (कंजेक्चर)", "उपप्रमेय (लेम्मा)", "अभिगृहीत"], a: 3, e: "Axioms/postulates are assumed; theorems are proved from them.", eh: "अभिगृहीत/अवधारणाएँ मानी जाती हैं; प्रमेय उनसे सिद्ध होते हैं।" },
        { q: "'Every even number greater than 2 is the sum of two primes' has been checked for huge numbers but never proved. Such a statement is a:", qh: "'2 से बड़ी हर सम संख्या दो अभाज्यों का योग है' — इसे बहुत बड़ी संख्याओं तक जाँचा गया है पर सिद्ध नहीं किया गया। ऐसा कथन है:", o: ["Conjecture", "Theorem", "Axiom", "Corollary"], oh: ["अनुमान (कंजेक्चर)", "प्रमेय", "अभिगृहीत", "उपप्रमेय (कोरोलरी)"], a: 0, e: "Goldbach's conjecture — believed true on evidence, but unproved.", eh: "गोल्डबाख का अनुमान — प्रमाणों से सत्य प्रतीत, पर असिद्ध।" },
        { q: "Showing that the claim 'every prime number is odd' is false by pointing to the number 2 is an example of:", qh: "'हर अभाज्य संख्या विषम है' इस दावे को संख्या 2 दिखाकर असत्य सिद्ध करना किसका उदाहरण है?", o: ["Proof by induction", "Disproof by counter-example", "Direct proof", "Proof by contradiction"], oh: ["आगमन द्वारा उपपत्ति", "प्रति-उदाहरण द्वारा खंडन", "प्रत्यक्ष उपपत्ति", "विरोधाभास द्वारा उपपत्ति"], a: 1, e: "One counter-example is enough to show a universal statement is false.", eh: "किसी सार्वत्रिक कथन को असत्य दिखाने हेतु एक प्रति-उदाहरण पर्याप्त है।" },
        { q: "The classical proof that √2 is irrational uses:", qh: "√2 के अपरिमेय होने की पारंपरिक उपपत्ति में प्रयुक्त होती है:", o: ["Mathematical induction", "A counter-example", "Proof by contradiction", "Direct measurement"], oh: ["गणितीय आगमन", "प्रति-उदाहरण", "विरोधाभास द्वारा उपपत्ति", "प्रत्यक्ष मापन"], a: 2, e: "Assume √2 = p/q in lowest terms; then both p and q turn out even — a contradiction.", eh: "माना √2 = p/q (न्यूनतम रूप); तब p और q दोनों सम निकलते हैं — विरोधाभास।" },
        { q: "Which of the following theorems is written in the form of an implication (if–then)?", qh: "निम्न में से कौन-सा प्रमेय निहितार्थ (यदि–तो) रूप में लिखा है?", o: ["Every square is a rectangle.", "The angles of a triangle add up to 180°.", "The diagonals of a rhombus are perpendicular.", "If two lines are parallel to the same line, then they are parallel to each other."], oh: ["हर वर्ग एक आयत है।", "त्रिभुज के कोणों का योग 180° है।", "समचतुर्भुज के विकर्ण लंब होते हैं।", "यदि दो रेखाएँ एक ही रेखा के समांतर हैं, तो वे परस्पर समांतर हैं।"], a: 3, e: "An implication has the explicit form 'If p, then q'. The other options are categorical statements.", eh: "निहितार्थ का स्पष्ट रूप 'यदि p, तो q' है। अन्य विकल्प सामान्य कथन हैं।" },
        { q: "A child checks 3 + 5, 7 + 9, 11 + 13, … and concludes that 'the sum of two odd numbers is even'. This is:", qh: "एक बच्चा 3 + 5, 7 + 9, 11 + 13, … जाँचकर निष्कर्ष निकालता है कि 'दो विषम संख्याओं का योग सम होता है'। यह है:", o: ["Inductive reasoning", "Deductive reasoning", "Proof by contradiction", "Axiomatic method"], oh: ["आगमनात्मक तर्क", "निगमनात्मक तर्क", "विरोधाभास द्वारा उपपत्ति", "अभिगृहीत पद्धति"], a: 0, e: "Generalising from particular examples is inductive reasoning; a deductive proof would use (2m + 1) + (2n + 1) = 2(m + n + 1).", eh: "विशेष उदाहरणों से सामान्यीकरण आगमनात्मक तर्क है; निगमनात्मक उपपत्ति (2m + 1) + (2n + 1) = 2(m + n + 1) होगी।" },
        { q: "p: '7 is a prime number' (true); q: '4 is an odd number' (false). Which compound statement is TRUE?", qh: "p: '7 अभाज्य संख्या है' (सत्य); q: '4 विषम संख्या है' (असत्य)। कौन-सा संयुक्त कथन सत्य है?", o: ["p and q", "If p then q", "p or q", "not p"], oh: ["p और q", "यदि p तो q", "p या q", "p नहीं"], a: 2, e: "p ∨ q is true when at least one is true. p ∧ q is false; p → q is false (true → false); ~p is false.", eh: "p ∨ q सत्य यदि कम से कम एक सत्य। p ∧ q असत्य; p → q असत्य (सत्य → असत्य); ~p असत्य।" }
      ]
    }
  ],
  revision: `
<h3><span class="en">Number System & Divisibility</span><span class="hi">संख्या पद्धति एवं विभाज्यता</span></h3>
<table><tr><th>Fact / तथ्य</th><th>Value / मान</th></tr>
<tr><td>Place value / स्थानीय मान</td><td>digit × place; face value = digit</td></tr>
<tr><td>1 lakh / 10 lakh / 1 crore</td><td>100 thousand / 1 million / 10 million</td></tr>
<tr><td>Roman</td><td>I1 V5 X10 L50 C100 D500 M1000; IV IX XL XC CD CM; no zero</td></tr>
<tr><td>Primes ≤ 50 / ≤ 100</td><td>15 / 25; 1 neither; 2 only even prime</td></tr>
<tr><td>÷3, ÷9</td><td>digit sum</td></tr><tr><td>÷4 / ÷8</td><td>last 2 / last 3 digits</td></tr>
<tr><td>÷6</td><td>÷2 and ÷3</td></tr><tr><td>÷11</td><td>odd-place sum − even-place sum = 0 or 11k</td></tr>
<tr><td>Numbers between a, b</td><td>b − a − 1</td></tr></table>

<h3><span class="en">Operations, HCF & LCM</span><span class="hi">संक्रियाएँ, म.स. एवं ल.स.</span></h3>
<table><tr><td>BODMAS</td><td>Brackets, Of, ÷, ×, +, −</td></tr>
<tr><td>Division</td><td>Dividend = Divisor × Quotient + Remainder</td></tr>
<tr><td>2 numbers</td><td>HCF × LCM = product</td></tr>
<tr><td>Same remainder r</td><td>greatest = HCF(a−r, b−r); least = LCM + r</td></tr>
<tr><td>No. of factors of a<sup>p</sup>b<sup>q</sup></td><td>(p+1)(q+1)</td></tr></table>

<h3><span class="en">Fractions & Decimals</span><span class="hi">भिन्न एवं दशमलव</span></h3>
<table><tr><td>Add</td><td>LCM of denominators</td></tr><tr><td>Multiply</td><td>num × num / den × den</td></tr>
<tr><td>Divide</td><td>× reciprocal</td></tr><tr><td>Decimal ×</td><td>places add up</td></tr>
<tr><td>Compare</td><td>cross-multiply / convert to decimal</td></tr>
<tr><td>1/8, 3/8, 1/3</td><td>0.125, 0.375, 0.333…</td></tr></table>

<h3><span class="en">Geometry</span><span class="hi">ज्यामिति</span></h3>
<table><tr><td>Angle sum</td><td>triangle 180°, quadrilateral 360°, n-gon (n−2)×180°</td></tr>
<tr><td>Diagonals</td><td>n(n−3)/2</td></tr><tr><td>Clock angle</td><td>|30H − 5.5M|; minute hand 6°/min</td></tr>
<tr><td>Euler</td><td>F + V − E = 2; cube 6-12-8</td></tr>
<tr><td>Prism / Pyramid (n-gon base)</td><td>F n+2, E 3n, V 2n / F n+1, E 2n, V n+1</td></tr>
<tr><td>Lines of symmetry</td><td>square 4, rectangle 2, equilateral 3, circle ∞, parallelogram 0</td></tr></table>

<h3><span class="en">Measurement & Mensuration</span><span class="hi">मापन एवं क्षेत्रमिति</span></h3>
<table><tr><td>Conversions</td><td>1 km = 1000 m; 1 kg = 1000 g; 1 L = 1000 mL = 1000 cm³; 1 m³ = 1000 L; ₹1 = 100 p</td></tr>
<tr><td>Time</td><td>pm + 12 (24-h); leap: ÷4, century ÷400; odd days = days mod 7</td></tr>
<tr><td>Rectangle</td><td>P = 2(l+b), A = lb</td></tr><tr><td>Square</td><td>P = 4a, A = a²</td></tr>
<tr><td>Triangle</td><td>A = ½ × b × h</td></tr><tr><td>Circle</td><td>C = 2πr, A = πr² (r = 7 → 44, 154)</td></tr>
<tr><td>Cube / Cuboid</td><td>V = a³, TSA = 6a² / V = lbh, TSA = 2(lb+bh+hl)</td></tr>
<tr><td>Side ×2</td><td>area ×4, volume ×8</td></tr></table>

<h3><span class="en">Data, Percentage, Commercial Maths</span><span class="hi">आँकड़े, प्रतिशत, व्यावसायिक गणित</span></h3>
<table><tr><td>Mean / Median / Mode / Range</td><td>sum÷n / middle (sorted) / most frequent / max − min</td></tr>
<tr><td>SI</td><td>PRT/100; A = P + SI</td></tr>
<tr><td>Profit/Loss %</td><td>on CP; discount % on MP</td></tr>
<tr><td>Inverse proportion</td><td>workers × days = constant</td></tr>
<tr><td>12½% / 33⅓%</td><td>1/8 / 1/3</td></tr></table>

<h3><span class="en">Pedagogy Key Terms</span><span class="hi">शिक्षणशास्त्र के मुख्य पद</span></h3>
<table><tr><td>NCF 2005</td><td>Main goal = mathematisation of child's thinking; core problem = fear & failure; narrow aim = numeracy</td></tr>
<tr><td>Van Hiele</td><td>0 Visualisation → 1 Analysis → 2 Informal deduction → 3 Deduction → 4 Rigour</td></tr>
<tr><td>Bruner / CPA</td><td>Enactive → Iconic → Symbolic (Concrete → Pictorial → Abstract)</td></tr>
<tr><td>Inductive / Deductive</td><td>examples → rule / rule → examples</td></tr>
<tr><td>Analytic / Synthetic</td><td>unknown → known (discovery) / known → unknown (presentation)</td></tr>
<tr><td>Heuristic / Project / Play-way</td><td>Armstrong / Kilpatrick / Froebel</td></tr>
<tr><td>Polya</td><td>Understand → Plan → Carry out → Look back</td></tr>
<tr><td>Aids</td><td>Dienes & abacus = place value; geoboard = area/shapes; tangram (7) = spatial sense; fraction strips = fractions</td></tr>
<tr><td>Assessment</td><td>Formative = for learning; Summative = of learning; CCE comprehensive = scholastic + co-scholastic; diagnosis → remedial</td></tr>
<tr><td>Errors</td><td>45+38=713 regrouping; 52−27=35 borrowing; 1/2+1/3=2/5 fraction addition; 0.25&gt;0.5 decimal-as-whole</td></tr></table>
<div class="box tip"><span class="en">Pedagogy answer pattern: child-centred + concrete/activity + real life + errors as learning + multiple strategies. Avoid: rote, punishment, speed drills.</span><span class="hi">शिक्षणशास्त्र उत्तर-पैटर्न: बाल-केंद्रित + मूर्त/गतिविधि + वास्तविक जीवन + त्रुटि से सीखना + अनेक रणनीतियाँ। बचें: रटना, दंड, गति अभ्यास।</span></div>
<h3><span class="en">Exam-level Content Formulas (2024 pattern)</span><span class="hi">परीक्षा-स्तर सूत्र (2024 पैटर्न)</span></h3>
<table><tr><td>Exponents</td><td>take out smallest power: (2ⁿ + 2ⁿ⁻¹)/(2ⁿ⁺¹ − 2ⁿ) = 3/2; a<sup>−n</sup> = 1/a<sup>n</sup>; a<sup>p/q</sup> = (q-th root)<sup>p</sup></td></tr>
<tr><td>Identities</td><td>x + 1/x = k → x² + 1/x² = k² − 2, x³ + 1/x³ = k³ − 3k; a + b + c = 0 → a³ + b³ + c³ = 3abc</td></tr>
<tr><td>Divisors</td><td>N = p<sup>a</sup>q<sup>b</sup>r<sup>c</sup> → (a+1)(b+1)(c+1); 120 → 16; 360 → 24</td></tr>
<tr><td>AP sums</td><td>a<sub>n</sub> = a + (n−1)d; S = n/2 (first + last); odd n²; even n(n+1); Σn² = n(n+1)(2n+1)/6; Σn³ = (n(n+1)/2)²</td></tr>
<tr><td>Series</td><td>try n² / n³ ± k → differences → ×k + c</td></tr>
<tr><td>Triangles</td><td>equilateral AD² = 3DC², h = (√3/2)a, area (√3/4)a²; 30-60-90 = x, x√3, 2x; similar areas = (ratio)²; BPT; centroid 2 : 1</td></tr>
<tr><td>Circles</td><td>tangent ⊥ radius; tangent length √(d² − r²); centre angle = 2 × circumference; semicircle 90°; cyclic opp. 180°; ∠APB + ∠AOB = 180°</td></tr>
<tr><td>Points/planes</td><td>2 points → 1 line; 3 non-collinear points → 1 plane; a line → ∞ planes</td></tr>
<tr><td>3-D</td><td>cylinder πr²h; cone ⅓πr²h, CSA πrl; sphere 4/3πr³, 4πr²; hemisphere TSA 3πr²; cuboid 1/a + 1/b + 1/c = S/(2V); volume ratio k³ ↔ radius ratio k</td></tr>
<tr><td>Time &amp; work</td><td>together ab/(a+b); convert men/women/boys to one unit; M₁D₁H₁ = M₂D₂H₂</td></tr>
<tr><td>Speed</td><td>× 5/18 (km/h → m/s); platform: add lengths; opposite: add speeds; avg speed 2xy/(x+y)</td></tr>
<tr><td>CI / discount</td><td>CI − SI (2 yr) = P(R/100)²; successive a, b → a + b + ab/100; BD/TD = 1 + RT/100; BG = BD − TD = SI on TD</td></tr>
<tr><td>Calendar</td><td>odd days: ordinary 1, leap 2, 100 yrs 5, 400 yrs 0; 15 Aug 1947 = Friday</td></tr></table>

<h3><span class="en">Pedagogy & History Recall (2024 pattern)</span><span class="hi">शिक्षणशास्त्र एवं इतिहास स्मरण (2024 पैटर्न)</span></h3>
<table><tr><td>Logic</td><td>not p ↔ complement; and ↔ ∩; or ↔ ∪; contrapositive ≡ original; proof establishes truth; axiom unproved; conjecture unproved belief</td></tr>
<tr><td>History</td><td>Aristotle logic; Thales first proofs; Euclid Elements; Aryabhata π 3.1416; Brahmagupta zero rules; Bhaskara II Lilavati; Baudhayana Sulba Sutra; Galileo "language of God"; Euler e<sup>iπ</sup> + 1 = 0; Ramanujan 1729, 22 Dec</td></tr>
<tr><td>Inductive steps</td><td>examples → observation → generalisation → verification</td></tr>
<tr><td>Hilda Taba</td><td>concept formation: listing (observe, identify data) → grouping → labelling; also interpretation of data, application of principles</td></tr>
<tr><td>CLA</td><td>positive interdependence + individual accountability; teacher structures tasks, forms groups, rewards</td></tr>
<tr><td>Curriculum</td><td>topical (one go), concentric (widening), spiral (Bruner; logical + psychological balance)</td></tr>
<tr><td>Evaluation</td><td>placement (before), formative (during, feedback), diagnostic (cause), summative (end), prognostic (predict)</td></tr></table>
`
});
