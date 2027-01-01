import type { Lecture } from "../lectureData";

export const lecture1: Lecture = {
  id: 1,
  title: "Carbohydrates",
  arabicTitle: "الكربوهيدرات",
  color: "amber",
  icon: "🍞",
  mindMap: [
    {
      label: "Introduction: The 6 Classes of Nutrients",
      arabic: "مقدمة: الفئات الست للعناصر الغذائية",
      children: [
        { label: "6 classes of nutrients: carbohydrates, proteins, fats (lipids), vitamins, minerals, water", arabic: "٦ فئات للعناصر الغذائية: الكربوهيدرات، البروتينات، الدهون، الفيتامينات، المعادن، الماء" },
        {
          label: "Ways to classify nutrients",
          arabic: "طرق تصنيف العناصر الغذائية",
          children: [
            { label: "Organic vs inorganic", arabic: "عضوية مقابل غير عضوية" },
            { label: "Essential vs nonessential", arabic: "أساسية مقابل غير أساسية" },
            { label: "Macronutrient vs micronutrient", arabic: "عناصر كبرى مقابل عناصر صغرى" },
            { label: "Energy-yielding or not", arabic: "مُنتجة للطاقة أو غير مُنتجة" },
          ],
        },
        {
          label: "Organic nutrients contain carbon: carbohydrates, lipids, proteins, vitamins",
          arabic: "العناصر العضوية تحتوي على كربون: الكربوهيدرات والدهون والبروتينات والفيتامينات",
          children: [
            { label: "Inorganic nutrients contain no carbon: minerals (e.g. NaCl) and water (H2O)", arabic: "العناصر غير العضوية لا تحتوي على كربون: المعادن (مثل ملح الطعام) والماء" },
          ],
        },
        {
          label: "Essential nutrients cannot be synthesized by the body, so they must be supplied in the diet",
          arabic: "العناصر الأساسية لا يستطيع الجسم تصنيعها، لذا يجب الحصول عليها من الغذاء",
          children: [
            { label: "Examples: carbohydrates, fats, some amino acids, vitamins, minerals", arabic: "أمثلة: الكربوهيدرات والدهون وبعض الأحماض الأمينية والفيتامينات والمعادن" },
            { label: "Nonessential nutrients can be synthesized by the body from other ingested nutrients", arabic: "العناصر غير الأساسية يستطيع الجسم تصنيعها من عناصر أخرى متناولة" },
            { label: "Examples: cholesterol (made in the liver from acetyl CoA) and some amino acids", arabic: "أمثلة: الكوليسترول (يُصنع في الكبد من الأسيتيل كوإنزيم أ) وبعض الأحماض الأمينية" },
          ],
        },
        {
          label: "Macronutrients are needed in relatively large amounts: carbohydrates, lipids, proteins",
          arabic: "العناصر الكبرى يحتاجها الجسم بكميات كبيرة نسبياً: الكربوهيدرات والدهون والبروتينات",
          children: [
            { label: "Micronutrients are needed in relatively small amounts: vitamins and minerals", arabic: "العناصر الصغرى يحتاجها الجسم بكميات صغيرة نسبياً: الفيتامينات والمعادن" },
            { label: "Energy-yielding nutrients are 3 only: carbohydrates, fats (lipids), proteins", arabic: "العناصر المُنتجة للطاقة ثلاثة فقط: الكربوهيدرات والدهون والبروتينات" },
            { label: "To convert calories to kilojoules, multiply the calorie value by 4.18", arabic: "للتحويل من السعرات الحرارية إلى الكيلوجول نضرب قيمة السعرات في ٤٫١٨" },
          ],
        },
        { label: "For each nutrient we study: dietary sources, classification, main functions, digestion & absorption, RDA (requirements)", arabic: "لكل عنصر غذائي ندرس: المصادر الغذائية، التصنيف، الوظائف الرئيسية، الهضم والامتصاص، والاحتياجات اليومية الموصى بها" },
      ],
    },
    {
      label: "What Are Carbohydrates? Definition & Chemistry",
      arabic: "ما هي الكربوهيدرات؟ التعريف والتركيب الكيميائي",
      children: [
        { label: "Organic compound composed of carbon (C), hydrogen (H) and oxygen (O)", arabic: "مركب عضوي يتكون من الكربون والهيدروجين والأكسجين" },
        { label: "Hydrogen : oxygen atom ratio is 2 : 1", arabic: "نسبة ذرات الهيدروجين إلى الأكسجين هي ٢ إلى ١" },
        { label: "Empirical formula: Cn(H2O)n — for glucose n = 6, so C6(H2O)6 = C6H12O6", arabic: "الصيغة التجريبية: Cn(H2O)n — وللجلوكوز n تساوي ٦، أي C6H12O6" },
        { label: "Also called saccharides (saccharo is Greek for sugar)", arabic: "تُسمى أيضاً السكريات (ساكارو كلمة يونانية تعني السكر)" },
        { label: "Polyhydroxy aldehydes or ketones, or substances that yield such compounds on hydrolysis", arabic: "ألدهيدات أو كيتونات متعددة الهيدروكسيل، أو مواد تُنتج هذه المركبات عند التحلل المائي" },
        { label: "Produced by photosynthesis in plants", arabic: "تُنتج بعملية البناء الضوئي في النباتات" },
        {
          label: "Photosynthesis: 6CO2 + 6H2O + light + chloroplasts = C6H12O6 + 6O2",
          arabic: "البناء الضوئي: ٦CO2 + ٦H2O + ضوء + بلاستيدات خضراء = جلوكوز + ٦O2",
          children: [
            { label: "Inputs: carbon dioxide from air, water from earth, energy from the sun, chlorophyll in the plant", arabic: "المدخلات: ثاني أكسيد الكربون من الهواء، والماء من الأرض، والطاقة من الشمس، والكلوروفيل في النبات" },
          ],
        },
        { label: "Carbohydrates consist of units of glucose linked together with glycosidic bonds", arabic: "تتكون الكربوهيدرات من وحدات جلوكوز مرتبطة ببعضها بروابط جليكوسيدية" },
        { label: "Needed in large amounts: up to 55-60% of our energy comes from carbohydrates", arabic: "يحتاجها الجسم بكميات كبيرة: حتى ٥٥-٦٠٪ من طاقتنا تأتي من الكربوهيدرات" },
        { label: "They are the body main source of fuel because they are easily converted into energy", arabic: "هي المصدر الرئيسي للوقود في الجسم لأنها تتحول بسهولة إلى طاقة" },
        {
          label: "Share of calories from carbohydrate depends on income",
          arabic: "نسبة السعرات القادمة من الكربوهيدرات تعتمد على الدخل",
          children: [
            { label: "Low-income people: about 90% of calories derived from carbohydrate", arabic: "ذوو الدخل المنخفض: حوالي ٩٠٪ من السعرات تأتي من الكربوهيدرات" },
            { label: "High-income people: about 40% of calories derived from carbohydrate", arabic: "ذوو الدخل المرتفع: حوالي ٤٠٪ من السعرات تأتي من الكربوهيدرات" },
          ],
        },
      ],
    },
    {
      label: "Food Sources of Carbohydrates",
      arabic: "المصادر الغذائية للكربوهيدرات",
      children: [
        { label: "1. Sugars (70-100% sugar): sugar, honey, molasses, jam, syrup, sweets", arabic: "١. السكريات (٧٠-١٠٠٪ سكر): السكر والعسل والعسل الأسود والمربى والشربات والحلويات" },
        { label: "2. Grains / cereals (about 70% sugar): wheat, rice, corn, bread and cereal products, pasta, noodles, cakes, pies, konafa", arabic: "٢. الحبوب (حوالي ٧٠٪ سكر): القمح والأرز والذرة والخبز ومنتجات الحبوب والمكرونة والنودلز والكيك والفطائر والكنافة" },
        { label: "Gluten-free options mentioned: chia seeds, quinoa, millet (rich in fiber and protein, helpful against obesity)", arabic: "بدائل خالية من الجلوتين مذكورة: بذور الشيا والكينوا والدخن (غنية بالألياف والبروتين وتساعد ضد السمنة)" },
        { label: "3. Legumes / dry beans (about 55% sugar): beans, lentils, kidney beans, chickpeas, cowpeas", arabic: "٣. البقول الجافة (حوالي ٥٥٪ سكر): الفول والعدس والفاصوليا والحمص واللوبيا" },
        { label: "4. Tubers (about 20% sugar): potato, sweet potato, taro, beet, carrot, radish", arabic: "٤. الدرنات (حوالي ٢٠٪ سكر): البطاطس والبطاطا الحلوة والقلقاس والبنجر والجزر والفجل" },
        { label: "Plus: fruits, leafy vegetables, milk (lactose), soft drinks", arabic: "إضافة إلى: الفواكه والخضروات الورقية والحليب (اللاكتوز) والمشروبات الغازية" },
        {
          label: "Food sources contain carbohydrate +++ plus protein, fat, vitamins and minerals in different percentages",
          arabic: "المصادر الغذائية تحتوي على كربوهيدرات بكثرة إضافة إلى بروتين ودهون وفيتامينات ومعادن بنسب مختلفة",
          children: [
            { label: "Example: cereals = carbohydrate + protein + vitamin B", arabic: "مثال: الحبوب = كربوهيدرات + بروتين + فيتامين ب" },
            { label: "Example: molasses = carbohydrate + iron (Fe)", arabic: "مثال: العسل الأسود = كربوهيدرات + حديد" },
            { label: "Nursing point: knowing rich dietary sources helps plan and teach the right diet for each patient", arabic: "نقطة تمريضية: معرفة المصادر الغنية تساعد في تخطيط وتعليم النظام الغذائي المناسب لكل مريض" },
          ],
        },
      ],
    },
    {
      label: "Classification of Carbohydrates",
      arabic: "تصنيف الكربوهيدرات",
      children: [
        {
          label: "Simple carbohydrates: shorter chains of sugar molecules, quickly digested, raise blood sugar immediately (e.g. table sugar, syrup)",
          arabic: "الكربوهيدرات البسيطة: سلاسل قصيرة من جزيئات السكر، تُهضم بسرعة وترفع سكر الدم فوراً (مثل سكر المائدة والشربات)",
          children: [
            { label: "Monosaccharides (1 sugar unit) and disaccharides (2 sugar units) are simple", arabic: "السكريات الأحادية (وحدة سكر واحدة) والثنائية (وحدتا سكر) هي البسيطة" },
          ],
        },
        {
          label: "Complex carbohydrates: longer chains of sugar molecules, take longer to digest, raise blood sugar slowly (e.g. bread, pasta, tubers)",
          arabic: "الكربوهيدرات المعقدة: سلاسل طويلة من جزيئات السكر، تستغرق وقتاً أطول في الهضم وترفع سكر الدم ببطء (مثل الخبز والمكرونة والدرنات)",
          children: [
            { label: "Polysaccharides (many sugar units): starch, glycogen, fiber", arabic: "السكريات المتعددة (وحدات سكر كثيرة): النشا والجليكوجين والألياف" },
          ],
        },
        {
          label: "1. Monosaccharides — a single carbohydrate unit",
          arabic: "١. السكريات الأحادية — وحدة كربوهيدرات واحدة",
          children: [
            { label: "Glucose: found in honey, sugar beet and fruit; very important for tissues and the nervous system", arabic: "الجلوكوز: يوجد في العسل وبنجر السكر والفواكه؛ مهم جداً للأنسجة والجهاز العصبي" },
            { label: "Fructose: found in fruits, vegetables and honey", arabic: "الفركتوز: يوجد في الفواكه والخضروات والعسل" },
            { label: "Galactose: found as part of lactose in milk and dairy products", arabic: "الجلاكتوز: يوجد كجزء من اللاكتوز في الحليب ومنتجات الألبان" },
          ],
        },
        {
          label: "Sugar % of some fruits (glucose / fructose)",
          arabic: "نسبة السكر في بعض الفواكه (جلوكوز / فركتوز)",
          children: [
            { label: "Dried dates are highest: 24.9% glucose, 23.9% fructose", arabic: "التمر المجفف هو الأعلى: ٢٤٫٩٪ جلوكوز و٢٣٫٩٪ فركتوز" },
            { label: "Fig 9.6 / 8.2, cherry 4.7 / 7.2, grape 4.8 / 4.3, orange 2.5 / 1.8", arabic: "التين ٩٫٦ / ٨٫٢، الكرز ٤٫٧ / ٧٫٢، العنب ٤٫٨ / ٤٫٣، البرتقال ٢٫٥ / ١٫٨" },
            { label: "Apple 1.7 / 5.0, pineapple 2.3 / 1.4, peaches 1.5 / 1.6, lemon 1.4 / 1.4", arabic: "التفاح ١٫٧ / ٥٫٠، الأناناس ٢٫٣ / ١٫٤، الخوخ ١٫٥ / ١٫٦، الليمون ١٫٤ / ١٫٤" },
            { label: "Grapefruit 2.0 / 1.2 and tomato 1.6 / 1.2 are among the lowest", arabic: "الجريب فروت ٢٫٠ / ١٫٢ والطماطم ١٫٦ / ١٫٢ من الأقل" },
          ],
        },
        {
          label: "2. Disaccharides — two monosaccharides linked together (3 common ones)",
          arabic: "٢. السكريات الثنائية — سكران أحاديان مرتبطان معاً (ثلاثة شائعة)",
          children: [
            { label: "Sucrose (common table sugar) = glucose + fructose, split by sucrase; bond glucose α1-2 fructose", arabic: "السكروز (سكر المائدة الشائع) = جلوكوز + فركتوز، ويُفكك بإنزيم السكريز؛ الرابطة جلوكوز α1-2 فركتوز" },
            { label: "Maltose (product of starch digestion) = glucose + glucose, split by maltase; bond glucose α1-4 glucose", arabic: "المالتوز (ناتج هضم النشا) = جلوكوز + جلوكوز، ويُفكك بإنزيم المالتيز؛ الرابطة جلوكوز α1-4 جلوكوز" },
            { label: "Lactose (major sugar in milk) = glucose + galactose, split by lactase; bond galactose β1-4 glucose", arabic: "اللاكتوز (السكر الرئيسي في الحليب) = جلوكوز + جلاكتوز، ويُفكك بإنزيم اللاكتيز؛ الرابطة جلاكتوز β1-4 جلوكوز" },
          ],
        },
        {
          label: "Lactose intolerance: the body cannot easily digest lactose in milk and dairy products",
          arabic: "عدم تحمل اللاكتوز: الجسم لا يستطيع هضم اللاكتوز في الحليب ومنتجات الألبان بسهولة",
          children: [
            { label: "Undigested lactose passes to the large intestine (colon) and causes gas, belly pain and bloating", arabic: "اللاكتوز غير المهضوم يمر إلى الأمعاء الغليظة (القولون) ويسبب غازات وألماً في البطن وانتفاخاً" },
            { label: "Some people cannot digest any milk products; others tolerate small amounts or certain types without problems", arabic: "بعض الناس لا يتحملون أي منتجات حليب؛ وآخرون يتحملون كميات صغيرة أو أنواعاً معينة دون مشاكل" },
          ],
        },
      ],
    },
    {
      label: "Polysaccharides: Starch, Glycogen, Cellulose & Inulin",
      arabic: "السكريات المتعددة: النشا والجليكوجين والسليلوز والإينولين",
      children: [
        { label: "Polysaccharides contain many monosaccharide units", arabic: "السكريات المتعددة تحتوي على وحدات كثيرة من السكريات الأحادية" },
        { label: "Starch: plants convert excess glucose into starch for storage; major sources potato, rice, wheat, corn (maize)", arabic: "النشا: النباتات تحول الجلوكوز الزائد إلى نشا للتخزين؛ مصادره الرئيسية البطاطس والأرز والقمح والذرة" },
        { label: "Glycogen: liver and skeletal muscle are the major depots; broken back down into glucose when energy is needed (glycogenolysis)", arabic: "الجليكوجين: الكبد والعضلات الهيكلية هما المخزنان الرئيسيان؛ يُفكك مرة أخرى إلى جلوكوز عند الحاجة للطاقة (تحلل الجليكوجين)" },
        { label: "Dietary fiber (cellulose): found in vegetables; only animals with cellulase can break down cellulose", arabic: "الألياف الغذائية (السليلوز): توجد في الخضروات؛ فقط الحيوانات التي لديها إنزيم السليوليز تستطيع تفكيك السليلوز" },
        { label: "Inulin: polysaccharide of fructose units, found in onion and garlic, important for diabetic patients", arabic: "الإينولين: سكر متعدد من وحدات فركتوز، يوجد في البصل والثوم، ومهم لمرضى السكري" },
        {
          label: "Differences between starch, cellulose and glycogen",
          arabic: "الفروق بين النشا والسليلوز والجليكوجين",
          children: [
            { label: "Source: starch — plants; cellulose — plants; glycogen — animals", arabic: "المصدر: النشا — نباتات؛ السليلوز — نباتات؛ الجليكوجين — حيوانات" },
            { label: "Function: starch — energy storage; cellulose — structural support; glycogen — energy storage", arabic: "الوظيفة: النشا — تخزين الطاقة؛ السليلوز — دعم بنيوي؛ الجليكوجين — تخزين الطاقة" },
            { label: "Structure: starch — branched or unbranched chains of glucose; cellulose — straight chains with inter-chain hydrogen bonds for strength; glycogen — highly branched chains of glucose", arabic: "البنية: النشا — سلاسل جلوكوز متفرعة أو غير متفرعة؛ السليلوز — سلاسل مستقيمة بروابط هيدروجينية بين السلاسل للقوة؛ الجليكوجين — سلاسل جلوكوز شديدة التفرع" },
            { label: "Enzymatic breakdown: starch and glycogen are easily broken down into glucose; cellulose is not easily broken down by enzymes", arabic: "التفكك الإنزيمي: النشا والجليكوجين يُفككان بسهولة إلى جلوكوز؛ السليلوز لا يُفكك بسهولة بالإنزيمات" },
            { label: "Location: starch in plant cells; cellulose in plant cell walls; glycogen in animal cells", arabic: "المكان: النشا في خلايا النبات؛ السليلوز في جدران خلايا النبات؛ الجليكوجين في خلايا الحيوان" },
            { label: "Examples: starch — potatoes, rice, corn; cellulose — whole bread, oat, spinach, lentils; glycogen — liver, muscle tissue", arabic: "أمثلة: النشا — البطاطس والأرز والذرة؛ السليلوز — الخبز الكامل والشوفان والسبانخ والعدس؛ الجليكوجين — الكبد ونسيج العضلات" },
          ],
        },
        {
          label: "Carbohydrate loading",
          arabic: "تحميل الكربوهيدرات",
          children: [
            { label: "Intense exercise + high-carbohydrate diet can increase muscle glycogen reserves, helping marathoners work longer and harder", arabic: "التمرين المكثف + غذاء عالي الكربوهيدرات قد يزيد مخزون جليكوجين العضلات، فيساعد عدائي الماراثون على العمل أطول وبقوة أكبر" },
            { label: "But for most of us, carbohydrate loading leads to increased deposits of fat", arabic: "لكن لمعظمنا، تحميل الكربوهيدرات يؤدي إلى زيادة ترسبات الدهون" },
          ],
        },
      ],
    },
    {
      label: "Importance of Dietary Fiber & Sweeteners",
      arabic: "أهمية الألياف الغذائية والمُحلّيات",
      children: [
        { label: "1. Blood sugar control: fiber slows breakdown of carbohydrates and absorption of sugar", arabic: "١. التحكم في سكر الدم: الألياف تُبطئ تفكيك الكربوهيدرات وامتصاص السكر" },
        { label: "2. Heart health: inverse association between fiber intake and heart attack / atherosclerosis; high-fiber diet = 40% lower risk of heart disease", arabic: "٢. صحة القلب: علاقة عكسية بين تناول الألياف والنوبة القلبية وتصلب الشرايين؛ الغذاء عالي الألياف يقلل خطر مرض القلب بنسبة ٤٠٪" },
        { label: "3. Weight loss and management: fiber increases fullness and slows carbohydrate metabolism; supplements enhance weight loss in obese people", arabic: "٣. إنقاص الوزن والتحكم فيه: الألياف تزيد الشعور بالشبع وتُبطئ أيض الكربوهيدرات؛ والمكملات تعزز إنقاص الوزن لدى المصابين بالسمنة" },
        { label: "4. Bowel movements: fiber increases intestinal peristalsis, enhances stool excretion, prevents hemorrhoids and colon cancer", arabic: "٤. حركة الأمعاء: الألياف تزيد الحركة الدودية للأمعاء وتعزز إخراج البراز وتمنع البواسير وسرطان القولون" },
        { label: "RDA of fiber: 25-30 g/day", arabic: "الاحتياج اليومي الموصى به من الألياف: ٢٥-٣٠ جم/يوم" },
        { label: "Warning: excess fiber prevents absorption of calcium (Ca), iron (Fe) and zinc (Zn)", arabic: "تحذير: الألياف الزائدة تمنع امتصاص الكالسيوم والحديد والزنك" },
        {
          label: "Sweeteners (sugar-free)",
          arabic: "المُحلّيات (خالية من السكر)",
          children: [
            { label: "Food additive that provides a sweet taste like sugar with significantly less food energy", arabic: "مادة مضافة للغذاء تعطي طعماً حلواً مثل السكر بطاقة غذائية أقل بكثير" },
            { label: "Some sugar substitutes are produced by nature; others are produced synthetically (artificial sweeteners)", arabic: "بعض بدائل السكر تُنتج طبيعياً؛ وأخرى تُنتج صناعياً (المحليات الصناعية)" },
          ],
        },
      ],
    },
    {
      label: "Functions of Carbohydrates",
      arabic: "وظائف الكربوهيدرات",
      children: [
        { label: "1. Major nutritional role: provide energy — 1 gram provides 4 kilocalories", arabic: "١. الدور الغذائي الرئيسي: إمداد الطاقة — الجرام الواحد يعطي ٤ سعرات حرارية" },
        { label: "2. Necessary for regulation of nerve tissue; the ONLY source of energy for the brain; also necessary for kidney and eyes", arabic: "٢. ضرورية لتنظيم النسيج العصبي؛ وهي المصدر الوحيد لطاقة المخ؛ وضرورية أيضاً للكلى والعينين" },
        { label: "3. High-fibre carbohydrates help prevent constipation and lower risk of cancer, heart disease, diabetes and obesity", arabic: "٣. الكربوهيدرات الغنية بالألياف تساعد في منع الإمساك وتقليل خطر السرطان ومرض القلب والسكري والسمنة" },
        { label: "4. Protein-sparing action: carbohydrates spare protein so protein can build, repair and maintain tissues instead of being used for energy", arabic: "٤. توفير البروتين: الكربوهيدرات تحافظ على البروتين ليتفرغ لبناء الأنسجة وإصلاحها والحفاظ عليها بدلاً من استخدامه للطاقة" },
        {
          label: "5. Needed for proper fat metabolism — without enough carbohydrate, large amounts of fat are used for energy",
          arabic: "٥. لازمة لأيض الدهون بشكل صحيح — بدون كربوهيدرات كافية تُستخدم كميات كبيرة من الدهون للطاقة",
          children: [
            { label: "The body cannot handle this quickly, so ketone bodies accumulate and make the body acidic: ketosis (keto system)", arabic: "الجسم لا يستطيع التعامل مع ذلك بسرعة، فتتراكم الأجسام الكيتونية وتجعل الجسم حامضياً: الكيتوزية (نظام الكيتو)" },
          ],
        },
        { label: "6. Important for the liver: glycogen prevents accumulation of fat in the liver", arabic: "٦. مهمة للكبد: الجليكوجين يمنع تراكم الدهون في الكبد" },
      ],
    },
    {
      label: "Digestion, Absorption & Fate of Glucose",
      arabic: "الهضم والامتصاص ومصير الجلوكوز",
      children: [
        { label: "Digestion starts in the mouth: salivary amylase starts the breakdown", arabic: "يبدأ الهضم في الفم: إنزيم الأميليز اللعابي يبدأ التفكيك" },
        { label: "The rest occurs mainly in the small intestine, where enzymes break large carbohydrate molecules into glucose", arabic: "الباقي يحدث أساساً في الأمعاء الدقيقة، حيث تفكك الإنزيمات جزيئات الكربوهيدرات الكبيرة إلى جلوكوز" },
        { label: "Glucose is absorbed into the bloodstream and used for energy in several ways", arabic: "يُمتص الجلوكوز إلى مجرى الدم ويُستخدم للطاقة بعدة طرق" },
        {
          label: "Fate of absorbed glucose (in order)",
          arabic: "مصير الجلوكوز الممتص (بالترتيب)",
          children: [
            { label: "1. Much of it is used for immediate energy needs by the cells", arabic: "١. معظمه يُستخدم لاحتياجات الطاقة الفورية للخلايا" },
            { label: "2. Excess over cell needs is stored as glycogen in liver and muscle; if blood glucose drops, stored glycogen replenishes the supply", arabic: "٢. الزائد عن حاجة الخلايا يُخزن كجليكوجين في الكبد والعضلات؛ وإذا انخفض جلوكوز الدم يعوّض الجليكوجين المخزن النقص" },
            { label: "3. After energy needs are met and glycogen stores are filled, excess glucose is converted to fatty acids and stored as fat tissue", arabic: "٣. بعد تلبية احتياجات الطاقة وامتلاء مخازن الجليكوجين، يتحول الجلوكوز الزائد إلى أحماض دهنية ويُخزن كنسيج دهني" },
          ],
        },
        {
          label: "Distribution of glucose after a meal (90 g glucose example)",
          arabic: "توزيع الجلوكوز بعد وجبة (مثال ٩٠ جم جلوكوز)",
          children: [
            { label: "To stores: liver glycogen 17 g, muscle glycogen 25 g, fat (TG) 2 g", arabic: "إلى المخازن: جليكوجين الكبد ١٧ جم، جليكوجين العضلات ٢٥ جم، دهون ٢ جم" },
            { label: "For ATP synthesis: brain 15 g, muscle 23 g, kidneys 8 g (lactate)", arabic: "لإنتاج الطاقة ATP: المخ ١٥ جم، العضلات ٢٣ جم، الكلى ٨ جم (لاكتات)" },
          ],
        },
      ],
    },
    {
      label: "Glycemic Index & Blood Sugar Regulation",
      arabic: "المؤشر الجليسيمي وتنظيم سكر الدم",
      children: [
        { label: "Glycemic index (GI) ranks foods by how they affect blood sugar after eating", arabic: "المؤشر الجليسيمي يرتب الأطعمة حسب تأثيرها على سكر الدم بعد الأكل" },
        { label: "White bread is digested quickly into glucose → blood sugar rises quickly → high glycemic index", arabic: "الخبز الأبيض يُهضم بسرعة إلى جلوكوز ← يرتفع سكر الدم بسرعة ← مؤشر جليسيمي مرتفع" },
        { label: "Brown rice is digested more slowly → lower change in blood sugar → lower glycemic index", arabic: "الأرز البني يُهضم ببطء أكثر ← تغير أقل في سكر الدم ← مؤشر جليسيمي أقل" },
        { label: "Diets with high-GI foods are linked to increased risk of diabetes and heart disease", arabic: "الأنظمة الغذائية الغنية بأطعمة عالية المؤشر الجليسيمي مرتبطة بزيادة خطر السكري ومرض القلب" },
        {
          label: "What happens to blood sugar levels?",
          arabic: "ماذا يحدث لمستويات السكر في الدم؟",
          children: [
            { label: "Eating carbohydrate → digestive system breaks it down into glucose → blood glucose rises", arabic: "أكل الكربوهيدرات ← الجهاز الهضمي يفككها إلى جلوكوز ← يرتفع جلوكوز الدم" },
            { label: "Beta cells in the pancreas release insulin → cells absorb blood sugar for energy or storage → blood sugar drops", arabic: "خلايا بيتا في البنكرياس تفرز الإنسولين ← الخلايا تمتص سكر الدم للطاقة أو التخزين ← ينخفض سكر الدم" },
            { label: "When blood sugar drops below a point, alpha cells in the pancreas release glucagon → liver releases glycogen (glucose)", arabic: "عندما ينخفض سكر الدم عن حد معين، تفرز خلايا ألفا في البنكرياس الجلوكاجون ← الكبد يطلق الجليكوجين (الجلوكوز)" },
            { label: "In short: insulin brings excess blood glucose down; glucagon brings it back up when too low — protecting cells, especially brain cells", arabic: "باختصار: الإنسولين يخفض جلوكوز الدم الزائد؛ والجلوكاجون يرفعه عند انخفاضه الشديد — لحماية الخلايا وخاصة خلايا المخ" },
          ],
        },
      ],
    },
  ],
  confusionTables: [
    {
      termA: "Simple Carbohydrates",
      termB: "Complex Carbohydrates",
      arabicA: "الكربوهيدرات البسيطة",
      arabicB: "الكربوهيدرات المعقدة",
      rows: [
        { aspect: "Chain length", arabicAspect: "طول السلسلة", termA: "Shorter chains of sugar molecules", arabicTermA: "سلاسل قصيرة من جزيئات السكر", termB: "Longer chains of sugar molecules", arabicTermB: "سلاسل طويلة من جزيئات السكر" },
        { aspect: "Digestion speed", arabicAspect: "سرعة الهضم", termA: "Quickly digested", arabicTermA: "تُهضم بسرعة", termB: "Take longer to digest", arabicTermB: "تستغرق وقتاً أطول في الهضم" },
        { aspect: "Effect on blood sugar", arabicAspect: "التأثير على سكر الدم", termA: "Raise blood sugar immediately", arabicTermA: "ترفع سكر الدم فوراً", termB: "Raise blood sugar slowly", arabicTermB: "ترفع سكر الدم ببطء" },
        { aspect: "Members", arabicAspect: "الأعضاء", termA: "Monosaccharides + disaccharides", arabicTermA: "السكريات الأحادية + الثنائية", termB: "Polysaccharides (starch, glycogen, fiber)", arabicTermB: "السكريات المتعددة (النشا والجليكوجين والألياف)" },
        { aspect: "Examples", arabicAspect: "أمثلة", termA: "Table sugar, syrup, honey", arabicTermA: "سكر المائدة والشربات والعسل", termB: "Bread, pasta, tubers, rice", arabicTermB: "الخبز والمكرونة والدرنات والأرز" },
      ],
    },
    {
      termA: "Starch",
      termB: "Glycogen",
      arabicA: "النشا",
      arabicB: "الجليكوجين",
      rows: [
        { aspect: "Source", arabicAspect: "المصدر", termA: "Plants", arabicTermA: "النباتات", termB: "Animals", arabicTermB: "الحيوانات" },
        { aspect: "Function", arabicAspect: "الوظيفة", termA: "Energy storage in plants", arabicTermA: "تخزين الطاقة في النباتات", termB: "Energy storage in animals", arabicTermB: "تخزين الطاقة في الحيوانات" },
        { aspect: "Structure", arabicAspect: "البنية", termA: "Branched or unbranched glucose chains", arabicTermA: "سلاسل جلوكوز متفرعة أو غير متفرعة", termB: "Highly branched glucose chains", arabicTermB: "سلاسل جلوكوز شديدة التفرع" },
        { aspect: "Location", arabicAspect: "المكان", termA: "Plant cells (potato, rice, wheat, corn)", arabicTermA: "خلايا النبات (البطاطس والأرز والقمح والذرة)", termB: "Liver and skeletal muscle", arabicTermB: "الكبد والعضلات الهيكلية" },
        { aspect: "Enzymatic breakdown", arabicAspect: "التفكك الإنزيمي", termA: "Easily broken down into glucose", arabicTermA: "يُفكك بسهولة إلى جلوكوز", termB: "Easily broken down into glucose (glycogenolysis)", arabicTermB: "يُفكك بسهولة إلى جلوكوز (تحلل الجليكوجين)" },
      ],
    },
    {
      termA: "Insulin",
      termB: "Glucagon",
      arabicA: "الإنسولين",
      arabicB: "الجلوكاجون",
      rows: [
        { aspect: "Released from", arabicAspect: "يُفرز من", termA: "Beta cells of the pancreas", arabicTermA: "خلايا بيتا في البنكرياس", termB: "Alpha cells of the pancreas", arabicTermB: "خلايا ألفا في البنكرياس" },
        { aspect: "Released when", arabicAspect: "يُفرز عندما", termA: "Blood glucose rises after a meal", arabicTermA: "يرتفع جلوكوز الدم بعد وجبة", termB: "Blood glucose drops below a certain point", arabicTermB: "ينخفض جلوكوز الدم عن حد معين" },
        { aspect: "Action", arabicAspect: "الفعل", termA: "Cells absorb blood sugar for energy or storage", arabicTermA: "الخلايا تمتص سكر الدم للطاقة أو التخزين", termB: "Liver releases glycogen as glucose", arabicTermB: "الكبد يطلق الجليكوجين كجلوكوز" },
        { aspect: "Effect on blood glucose", arabicAspect: "التأثير على جلوكوز الدم", termA: "Brings excess blood glucose DOWN", arabicTermA: "يخفض جلوكوز الدم الزائد", termB: "Brings blood glucose back UP when too low", arabicTermB: "يرفع جلوكوز الدم عند انخفاضه الشديد" },
      ],
    },
  ],
  mcqs: [
    { id: "l1q1", question: "How many classes of nutrients are there?", options: ["3", "4", "6", "8"], correct: 2, explanation: "There are 6 classes: carbohydrates, proteins, fats (lipids), vitamins, minerals and water.", explanationAr: "افتكر الرقم ٦: كربوهيدرات، بروتينات، دهون، فيتامينات، معادن، ماء. كلمة السر إن الماء والمعادن داخلين في العدّ؛ أما ٣ فدي بس العناصر اللي بتدي طاقة." },
    { id: "l1q2", question: "Which group contains ONLY organic nutrients?", options: ["Minerals and water", "Carbohydrates, lipids, proteins, vitamins", "Water, vitamins, minerals", "Proteins, minerals, water"], correct: 1, explanation: "Organic nutrients contain carbon: carbohydrates, lipids, proteins and vitamins. Minerals and water are inorganic.", explanationAr: "العضوي (organic) يعني فيه كربون: كربوهيدرات ودهون وبروتينات وفيتامينات. أي اختيار فيه معادن أو ماء استبعده فوراً لأنهما غير عضويين." },
    { id: "l1q3", question: "Essential nutrients are defined as nutrients that:", options: ["Are needed in large amounts", "Cannot be synthesized by the body and must be supplied in the diet", "Yield energy", "Contain carbon"], correct: 1, explanation: "Essential nutrients cannot be synthesized by the body, so they must come from the diet (e.g. vitamins, minerals, some amino acids).", explanationAr: "الأساسي (essential) = الجسم ما يعرفش يصنّعه، فلازم ييجي من الأكل. ما تتلخبطش مع «كميات كبيرة» لأن دي تعريف العناصر الكبرى (macro)." },
    { id: "l1q4", question: "Which of the following is an example of a NONessential nutrient?", options: ["Vitamin C", "Iron", "Cholesterol made by the liver", "Essential amino acids"], correct: 2, explanation: "Cholesterol is nonessential because the liver can synthesize it from acetyl CoA; some amino acids are also nonessential.", explanationAr: "الكوليسترول غير أساسي لأن الكبد بيصنّعه من acetyl CoA. أما فيتامين C والحديد والأحماض الأمينية الأساسية فلازم تيجي من الغذاء." },
    { id: "l1q5", question: "The energy-yielding nutrients are:", options: ["Vitamins, minerals, water", "Carbohydrates, fats, proteins", "Carbohydrates and vitamins only", "All 6 classes"], correct: 1, explanation: "Only 3 nutrients yield energy: carbohydrates, fats (lipids) and proteins.", explanationAr: "اللي بيدّوا طاقة ٣ بس: كربوهيدرات ودهون وبروتينات. الفيتامينات والمعادن والماء مهمين جداً لكن سعراتهم صفر." },
    { id: "l1q6", question: "Carbohydrates are composed of which elements?", options: ["C, H, O and N", "C, H and O with H:O ratio 2:1", "C and H only", "C, O and N"], correct: 1, explanation: "Carbohydrates contain carbon, hydrogen and oxygen with a hydrogen:oxygen ratio of 2:1; formula Cn(H2O)n.", explanationAr: "الكربوهيدرات مكوّنة من C وH وO بنسبة هيدروجين:أكسجين = ٢:١. وجود النيتروجين (N) علامة البروتين مش الكربوهيدرات." },
    { id: "l1q7", question: "The empirical formula of glucose is:", options: ["C6H10O5", "C12H22O11", "C6H12O6", "CH2O"], correct: 2, explanation: "For glucose n = 6, so C6(H2O)6 = C6H12O6.", explanationAr: "للجلوكوز n=6 فالصيغة C6H12O6. أما C12H22O11 فدي صيغة سكر ثنائي زي السكروز، وهي فخّ شائع." },
    { id: "l1q8", question: "About what percentage of our energy normally comes from carbohydrates?", options: ["10-15%", "25-30%", "55-60%", "90-100%"], correct: 2, explanation: "Up to 55-60% of our energy comes from carbohydrates, the body main fuel. (90% is seen in low-income populations.)", explanationAr: "الطبيعي إن ٥٥–٦٠٪ من طاقتنا تيجي من الكربوهيدرات. رقم ٩٠٪ ده بيحصل عند ذوي الدخل المنخفض بس، مش الوضع العام." },
    { id: "l1q9", question: "Which food group contains about 70-100% sugar?", options: ["Legumes", "Tubers", "Sugars such as honey, jam and molasses", "Leafy vegetables"], correct: 2, explanation: "Sugars (sugar, honey, molasses, jam, syrup, sweets) are 70-100% sugar; grains about 70%, legumes 55%, tubers 20%.", explanationAr: "السكريات الصريحة (سكر، عسل، عسل أسود، مربى) نسبتها ٧٠–١٠٠٪ سكر. قارن: الحبوب حوالي ٧٠٪، والبقول ٥٥٪، والدرنات ٢٠٪ بس." },
    { id: "l1q10", question: "Cereals provide carbohydrate plus mainly:", options: ["Iron", "Protein and vitamin B", "Vitamin C", "Calcium"], correct: 1, explanation: "Cereals = carbohydrate + protein + vitamin B, while molasses = carbohydrate + iron.", explanationAr: "احفظها زوجين: الحبوب = كربوهيدرات + بروتين + فيتامين B، والعسل الأسود = كربوهيدرات + حديد. اختيار الحديد هنا فخّ العسل الأسود." },
    { id: "l1q11", question: "Which monosaccharide is very important for tissues and the nervous system and is found in honey, sugar beet and fruit?", options: ["Fructose", "Galactose", "Glucose", "Lactose"], correct: 2, explanation: "Glucose is found in honey, sugar beet and fruit and is very important for tissues and the nervous system.", explanationAr: "الجلوكوز هو السكر الأساسي للأنسجة والجهاز العصبي ويوجد في العسل وبنجر السكر والفواكه. اللاكتوز أصلاً سكر ثنائي مش أحادي فاستبعده." },
    { id: "l1q12", question: "Galactose is found as part of which sugar in milk?", options: ["Sucrose", "Maltose", "Lactose", "Fructose"], correct: 2, explanation: "Galactose is part of lactose (glucose + galactose), the major sugar in milk and dairy products.", explanationAr: "اللاكتوز (سكر اللبن) = جلوكوز + جلاكتوز. كلمة «لبن/حليب» في السؤال معناها lactose على طول." },
    { id: "l1q13", question: "Sucrose (table sugar) is composed of:", options: ["Glucose + glucose", "Glucose + fructose", "Glucose + galactose", "Fructose + galactose"], correct: 1, explanation: "Sucrose = glucose + fructose (split by sucrase). Maltose = glucose + glucose; lactose = glucose + galactose.", explanationAr: "السكروز (سكر المائدة) = جلوكوز + فركتوز ويفككه إنزيم sucrase. جلوكوز+جلوكوز ده المالتوز، وجلوكوز+جلاكتوز ده اللاكتوز." },
    { id: "l1q14", question: "A patient reports gas, belly pain and bloating after drinking milk. The nurse suspects lactose intolerance, which is caused by:", options: ["Excess insulin", "Inability to easily digest lactose, which passes undigested to the colon", "Allergy to milk protein only", "Lack of salivary amylase"], correct: 1, explanation: "In lactose intolerance lactose is not properly digested and moves through the large intestine, causing gas, belly pain and bloating.", explanationAr: "غازات وانتفاخ وألم بطن بعد اللبن = عدم تحمل اللاكتوز: اللاكتوز ما بيتهضمش وبيوصل القولون فيعمل الغازات. دي مش حساسية بروتين اللبن." },
    { id: "l1q15", question: "Which polysaccharide is the storage form of glucose in the liver and skeletal muscle?", options: ["Starch", "Cellulose", "Glycogen", "Inulin"], correct: 2, explanation: "Glycogen is stored in liver and skeletal muscle and broken down to glucose by glycogenolysis when energy is needed.", explanationAr: "الجليكوجين هو مخزن الجلوكوز في الكبد والعضلات الهيكلية عند الإنسان. النشا مخزن النبات، فما تختاروش لجسم الإنسان." },
    { id: "l1q16", question: "Inulin, important for diabetic patients, is a polysaccharide of fructose units found in:", options: ["Potato and rice", "Onion and garlic", "Milk and cheese", "Wheat and corn"], correct: 1, explanation: "Inulin consists of fructose units and is found in onion and garlic; it is important for diabetic patients.", explanationAr: "الإينولين مكوّن من وحدات فركتوز ويوجد في البصل والثوم ومهم لمرضى السكري. البطاطس والأرز مصادر نشا مش إينولين." },
    { id: "l1q17", question: "The recommended daily allowance (RDA) of dietary fiber is:", options: ["5-10 g/day", "15-20 g/day", "25-30 g/day", "50-60 g/day"], correct: 2, explanation: "RDA of fiber is 25-30 g/day. Excess fiber prevents absorption of Ca, Fe and Zn.", explanationAr: "الاحتياج اليومي (RDA) للألياف = ٢٥–٣٠ جم/يوم. وافتكر التحذير: الألياف الزيادة تمنع امتصاص الكالسيوم والحديد والزنك." },
    { id: "l1q18", question: "One gram of carbohydrate provides:", options: ["4 kilocalories", "7 kilocalories", "9 kilocalories", "2 kilocalories"], correct: 0, explanation: "Carbohydrate provides 4 kcal per gram and is the ONLY energy source for the brain.", explanationAr: "جرام الكربوهيدرات = ٤ سعرات حرارية، وهي مصدر الطاقة الوحيد للمخ. رقم ٩ ده بتاع الدهون." },
    { id: "l1q19", question: "If carbohydrate intake is insufficient, large amounts of fat are used for energy and the body accumulates:", options: ["Glycogen", "Ketone bodies, causing ketosis", "Urea", "Lactose"], correct: 1, explanation: "Without enough carbohydrate, fat metabolism produces accumulating ketone bodies that make the body acidic — ketosis.", explanationAr: "كربوهيدرات قليلة ← الجسم يحرق دهون بكميات كبيرة ← أجسام كيتونية تتراكم وتحمّض الجسم (ketosis). كلمة السر: نقص كربوهيدرات = كيتونات." },
    { id: "l1q20", question: "Carbohydrate digestion starts in the mouth by which enzyme, and blood glucose is lowered by which hormone?", options: ["Pepsin; glucagon", "Salivary amylase; insulin from beta cells", "Lipase; insulin from alpha cells", "Lactase; glucagon from beta cells"], correct: 1, explanation: "Salivary amylase starts carbohydrate digestion in the mouth; insulin from pancreatic beta cells lowers blood glucose, while glucagon from alpha cells raises it.", explanationAr: "هضم الكربوهيدرات يبدأ في الفم بإنزيم salivary amylase، والإنسولين من خلايا بيتا بينزّل سكر الدم. الجلوكاجون من خلايا ألفا وبيعليّه، عكس المطلوب." },
  ],
  matching: [
    {
      id: "l1m1",
      pairs: [
        { left: "Sucrose", right: "Glucose + fructose (table sugar)" },
        { left: "Maltose", right: "Glucose + glucose (product of starch digestion)" },
        { left: "Lactose", right: "Glucose + galactose (major sugar in milk)" },
        { left: "Glycogen", right: "Glucose storage in liver and skeletal muscle" },
        { left: "Cellulose", right: "Structural fiber in plant cell walls" },
      ],
    },
  ],
  fillBlanks: [
    { id: "l1f1", sentence: "Carbohydrates consist of units of glucose linked together with ________ bonds.", answer: "glycosidic", hint: "the bond joining sugar units" },
    { id: "l1f2", sentence: "One gram of carbohydrate provides ________ kilocalories.", answer: "4", hint: "same as protein, less than fat" },
    { id: "l1f3", sentence: "The RDA of dietary fiber is ________ g/day.", answer: "25-30", hint: "a range in the twenties" },
    { id: "l1f4", sentence: "Carbohydrate digestion starts in the mouth by the enzyme salivary ________.", answer: "amylase", hint: "breaks down starch" },
    { id: "l1f5", sentence: "When blood glucose drops, alpha cells of the pancreas release ________, which makes the liver release glucose.", answer: "glucagon", hint: "opposite of insulin" },
  ],
};
