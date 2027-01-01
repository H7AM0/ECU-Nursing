import type { Lecture } from "../lectureData";

export const lecture3: Lecture = {
  id: 3,
  title: "Proteins",
  arabicTitle: "البروتينات",
  color: "red",
  icon: "🥩",
  mindMap: [
    {
      label: "What Is Protein? Importance & Definition",
      arabic: "ما هو البروتين؟ الأهمية والتعريف",
      children: [
        { label: "A nutrient the body needs to grow and maintain itself; the most plentiful substance in our bodies", arabic: "عنصر غذائي يحتاجه الجسم للنمو والحفاظ على نفسه؛ وهو المادة الأكثر وفرة في أجسامنا" },
        { label: "Every single cell in the body has some protein", arabic: "كل خلية في الجسم تحتوي على بعض البروتين" },
        { label: "Hair, skin, eyes and body organs are all made from protein", arabic: "الشعر والجلد والعينان وأعضاء الجسم كلها مصنوعة من البروتين" },
        { label: "Many substances controlling body functions, such as enzymes and hormones, are made from protein", arabic: "كثير من المواد المتحكمة في وظائف الجسم، مثل الإنزيمات والهرمونات، مصنوعة من البروتين" },
        { label: "Definition: proteins are macromolecules composed of amino acids", arabic: "التعريف: البروتينات جزيئات كبيرة تتكون من الأحماض الأمينية" },
        { label: "Amino acids are commonly called protein building blocks", arabic: "الأحماض الأمينية تُسمى عادة وحدات بناء البروتين" },
        { label: "Proteins contain C, H and O like carbohydrates and lipids, but are the ONLY macronutrient containing nitrogen (N)", arabic: "البروتينات تحتوي على الكربون والهيدروجين والأكسجين مثل الكربوهيدرات والدهون، لكنها العنصر الكبير الوحيد الذي يحتوي على النيتروجين" },
        {
          label: "Each amino acid consists of a central carbon atom connected to:",
          arabic: "كل حمض أميني يتكون من ذرة كربون مركزية مرتبطة بـ:",
          children: [
            { label: "A side chain", arabic: "سلسلة جانبية" },
            { label: "Hydrogen", arabic: "هيدروجين" },
            { label: "A nitrogen-containing amino group", arabic: "مجموعة أمينية تحتوي على النيتروجين" },
            { label: "A carboxylic acid group", arabic: "مجموعة حمض كربوكسيلي" },
          ],
        },
        { label: "Building-block check: protein → amino acid; fat → fatty acid; carbohydrate → glucose (monosaccharide)", arabic: "مراجعة وحدات البناء: البروتين ← حمض أميني؛ الدهن ← حمض دهني؛ الكربوهيدرات ← جلوكوز (سكر أحادي)" },
      ],
    },
    {
      label: "Amino Acids & Peptide Bonds",
      arabic: "الأحماض الأمينية والروابط الببتيدية",
      children: [
        { label: "Proteins are polymers of amino acids linked together by peptide bonds", arabic: "البروتينات بوليمرات من الأحماض الأمينية مرتبطة معاً بروابط ببتيدية" },
        { label: "There are 20 amino acids: 8 or 9 essential and 12 or 11 nonessential", arabic: "يوجد ٢٠ حمضاً أمينياً: ٨ أو ٩ أساسية و١٢ أو ١١ غير أساسية" },
        {
          label: "Chains by length",
          arabic: "السلاسل حسب الطول",
          children: [
            { label: "Dipeptide = 2 amino acids", arabic: "ثنائي الببتيد = حمضان أمينيان" },
            { label: "Tripeptide = 3 amino acids", arabic: "ثلاثي الببتيد = ٣ أحماض أمينية" },
            { label: "Oligopeptides = 4-10 amino acids", arabic: "الأوليجوببتيد (قليلة الببتيد) = ٤-١٠ أحماض أمينية" },
            { label: "Polypeptide = more than 10 amino acids", arabic: "متعدد الببتيد = أكثر من ١٠ أحماض أمينية" },
          ],
        },
        {
          label: "Essential amino acids (must come from diet): leucine, isoleucine, lysine, methionine, threonine, tryptophan, phenylalanine, valine (= 8) + histidine (= 9)",
          arabic: "الأحماض الأمينية الأساسية (يجب أن تأتي من الغذاء): الليوسين والإيزوليوسين والليسين والميثيونين والثريونين والتربتوفان والفينيل ألانين والفالين (= ٨) + الهيستيدين (= ٩)",
          children: [
            { label: "Nonessential examples: alanine, glycine, proline, serine, glutamate (also arginine, cysteine, tyrosine listed)", arabic: "أمثلة غير الأساسية: الألانين والجليسين والبرولين والسيرين والجلوتامات (وذُكر أيضاً الأرجينين والسيستين والتيروزين)" },
            { label: "Cysteine is made from methionine; tyrosine is made from phenylalanine", arabic: "السيستين يُصنع من الميثيونين؛ والتيروزين يُصنع من الفينيل ألانين" },
          ],
        },
        {
          label: "BCAAs (branched-chain amino acids): leucine, isoleucine and valine",
          arabic: "الأحماض الأمينية متفرعة السلسلة: الليوسين والإيزوليوسين والفالين",
          children: [
            { label: "During exercise, BCAAs can be used as an energy source by muscle tissue, potentially delaying fatigue", arabic: "أثناء التمرين، يمكن استخدام الأحماض متفرعة السلسلة كمصدر طاقة بواسطة نسيج العضلات، مما قد يؤخر التعب" },
          ],
        },
      ],
    },
    {
      label: "Food Sources: Complete vs Incomplete Proteins",
      arabic: "المصادر الغذائية: البروتينات الكاملة مقابل غير الكاملة",
      children: [
        {
          label: "1. Animal sources = complete protein (whole protein)",
          arabic: "١. المصادر الحيوانية = بروتين كامل",
          children: [
            { label: "Contains an adequate proportion of all nine essential amino acids needed by humans", arabic: "يحتوي على نسبة كافية من كل الأحماض الأمينية الأساسية التسعة التي يحتاجها الإنسان" },
            { label: "Supplied by meat, poultry, fish, eggs, milk, cheese, yogurt and soybean", arabic: "يوجد في اللحوم والدواجن والسمك والبيض والحليب والجبن والزبادي وفول الصويا" },
            { label: "High biological value", arabic: "ذو قيمة بيولوجية عالية" },
          ],
        },
        {
          label: "Whey protein (beneficial for athletes)",
          arabic: "بروتين مصل اللبن (مفيد للرياضيين)",
          children: [
            { label: "Supports muscle repair and growth, improves recovery, enhances athletic performance and endurance", arabic: "يدعم إصلاح العضلات ونموها، ويحسن الاستشفاء، ويعزز الأداء الرياضي والتحمل" },
            { label: "Provides essential amino acids, particularly leucine, crucial for stimulating muscle protein synthesis", arabic: "يوفر الأحماض الأمينية الأساسية وخاصة الليوسين، الضروري لتحفيز تصنيع بروتين العضلات" },
            { label: "Quickly absorbed, making it effective for post-workout recovery", arabic: "سريع الامتصاص، مما يجعله فعالاً للاستشفاء بعد التمرين" },
          ],
        },
        {
          label: "2. Incomplete proteins (lack adequate essential amino acids): grains/cereals and legumes/beans",
          arabic: "٢. البروتينات غير الكاملة (تنقصها الأحماض الأمينية الأساسية الكافية): الحبوب والبقول",
          children: [
            { label: "Some incomplete proteins can be combined to create a complete protein (legumes + cereals/grains)", arabic: "بعض البروتينات غير الكاملة يمكن دمجها لصنع بروتين كامل (بقول + حبوب)" },
            { label: "Why it works: legumes are high in lysine but low in methionine; grains are high in methionine but low in lysine", arabic: "لماذا ينجح الدمج: البقول غنية بالليسين لكنها منخفضة الميثيونين؛ والحبوب غنية بالميثيونين لكنها منخفضة الليسين" },
          ],
        },
        {
          label: "Examples of combining legumes and grains",
          arabic: "أمثلة على دمج البقول والحبوب",
          children: [
            { label: "Rice and beans — classic pairing in many cuisines", arabic: "الأرز والفاصوليا — مزيج كلاسيكي في مطابخ كثيرة" },
            { label: "Peanut butter on whole-grain toast: peanut (legume) gives lysine, bread (grain) gives methionine", arabic: "زبدة الفول السوداني على توست الحبوب الكاملة: الفول السوداني (بقول) يعطي الليسين والخبز (حبوب) يعطي الميثيونين" },
            { label: "Hummus and bread; lentil soup with whole-grain bread", arabic: "الحمص والخبز؛ شوربة العدس مع خبز الحبوب الكاملة" },
            { label: "Egyptian/Arab dishes: koshari (rice + pasta + lentils + chickpeas), mujadara (rice/bulgur + lentils), foul medames with bread", arabic: "أطباق مصرية وعربية: الكشري (أرز ومكرونة وعدس وحمص)، المجدرة (أرز أو برغل مع عدس)، الفول المدمس مع الخبز" },
          ],
        },
        {
          label: "Protein-rich seeds and cereals",
          arabic: "بذور وحبوب غنية بالبروتين",
          children: [
            { label: "Pumpkin seeds: very rich in protein and minerals such as magnesium", arabic: "بذور اليقطين: غنية جداً بالبروتين ومعادن مثل المغنيسيوم" },
            { label: "Chia seeds: high in protein (about 15.4 g/100 g), fiber and omega-3 fatty acids", arabic: "بذور الشيا: عالية البروتين (حوالي ١٥٫٤ جم/١٠٠ جم) والألياف وأوميغا-٣" },
            { label: "Sunflower seeds: good protein (about 11.67 g/100 g); flaxseeds: protein + dietary fiber; sesame seeds: protein, healthy fats, minerals", arabic: "بذور دوار الشمس: بروتين جيد (حوالي ١١٫٦٧ جم/١٠٠ جم)؛ بذور الكتان: بروتين وألياف؛ بذور السمسم: بروتين ودهون صحية ومعادن" },
            { label: "Quinoa: unique complete protein containing all nine essential amino acids", arabic: "الكينوا: بروتين كامل فريد يحتوي على كل الأحماض الأمينية الأساسية التسعة" },
            { label: "Oats: higher protein than most grains (rice, corn); millet: good protein content", arabic: "الشوفان: بروتين أعلى من معظم الحبوب (الأرز والذرة)؛ الدخن: محتوى بروتين جيد" },
          ],
        },
      ],
    },
    {
      label: "Functions of Proteins",
      arabic: "وظائف البروتينات",
      children: [
        { label: "1. Growth, maintenance and repair of body cells and tissues", arabic: "١. نمو خلايا وأنسجة الجسم والحفاظ عليها وإصلاحها" },
        { label: "2. Provide energy: 1 g provides 4 calories", arabic: "٢. إمداد الطاقة: الجرام الواحد يعطي ٤ سعرات حرارية" },
        { label: "3. Formation of enzymes and hormones, which accelerate the rate of metabolic reactions", arabic: "٣. تكوين الإنزيمات والهرمونات التي تسرّع معدل التفاعلات الأيضية" },
        { label: "4. Formation of antibodies that enable the body to fight infection and illness", arabic: "٤. تكوين الأجسام المضادة التي تمكّن الجسم من محاربة العدوى والمرض" },
        {
          label: "5. Maintain stable pH of body fluids (buffer action)",
          arabic: "٥. الحفاظ على ثبات درجة حموضة سوائل الجسم (فعل منظّم)",
          children: [
            { label: "Pick up extra H ions when conditions are acidic; donate H ions when alkaline", arabic: "تلتقط أيونات الهيدروجين الزائدة عند الحموضة؛ وتمنح أيونات هيدروجين عند القلوية" },
            { label: "Otherwise acidosis or alkalosis could lead to coma or death; pH is important for enzymes to work effectively", arabic: "وإلا فقد تؤدي الحموضة أو القلوية إلى غيبوبة أو وفاة؛ ودرجة الحموضة مهمة لعمل الإنزيمات بفعالية" },
            { label: "pH examples: blood 7.35-7.45 (slightly alkaline); stomach 1.5-3.5 (very acidic); saliva 6.5-7.4; urine 4.5-8; skin 4.7-5.75", arabic: "أمثلة درجة الحموضة: الدم ٧٫٣٥-٧٫٤٥ (قلوي قليلاً)؛ المعدة ١٫٥-٣٫٥ (حامضية جداً)؛ اللعاب ٦٫٥-٧٫٤؛ البول ٤٫٥-٨؛ الجلد ٤٫٧-٥٫٧٥" },
          ],
        },
        {
          label: "6. Fluid balance: intracellular and extracellular fluids must remain balanced",
          arabic: "٦. توازن السوائل: السوائل داخل الخلايا وخارجها يجب أن تبقى متوازنة",
          children: [
            { label: "Blood proteins albumin and globulin help regulate this balance; edema is the result of fluid imbalance", arabic: "بروتينات الدم الألبومين والجلوبيولين تساعد في تنظيم هذا التوازن؛ والوذمة نتيجة اختلال توازن السوائل" },
          ],
        },
        { label: "7. Keeps hair shiny and healthy, nails strong, skin fresh, and bones strong and healthy (protein + calcium)", arabic: "٧. يحافظ على لمعان الشعر وصحته وقوة الأظافر ونضارة الجلد وقوة العظام وصحتها (بروتين + كالسيوم)" },
        {
          label: "Growth note",
          arabic: "ملحوظة عن النمو",
          children: [
            { label: "Cells are built in rapid growth stages (childhood and puberty), which end at age 20", arabic: "تُبنى الخلايا في مراحل النمو السريع (الطفولة والبلوغ) التي تنتهي عند عمر ٢٠ سنة" },
            { label: "But the need for protein does NOT end at 20 — maintenance, repair, enzymes, antibodies and fluid balance continue for life", arabic: "لكن الحاجة للبروتين لا تنتهي عند ٢٠ — فالحفاظ والإصلاح والإنزيمات والأجسام المضادة وتوازن السوائل تستمر مدى الحياة" },
          ],
        },
      ],
    },
    {
      label: "RDA of Protein",
      arabic: "الاحتياج اليومي الموصى به من البروتين",
      children: [
        { label: "RDA = 10-12% of daily calories", arabic: "الاحتياج اليومي = ١٠-١٢٪ من السعرات اليومية" },
        { label: "OR 0.8-1 gram per kg ideal body weight", arabic: "أو ٠٫٨-١ جرام لكل كجم من وزن الجسم المثالي" },
        { label: "RDA increased in: pregnancy, lactation, athletes, burns", arabic: "يزداد الاحتياج في: الحمل والرضاعة والرياضيين والحروق" },
        { label: "RDA decreased in: liver and kidney patients", arabic: "يقل الاحتياج في: مرضى الكبد والكلى" },
        { label: "In some cases amino acids are provided to prevent ammonia accumulation", arabic: "في بعض الحالات تُعطى الأحماض الأمينية لمنع تراكم الأمونيا" },
      ],
    },
    {
      label: "Excess Protein Consumption",
      arabic: "الاستهلاك الزائد للبروتين",
      children: [
        { label: "Protein is digested into amino acids, which enter the bloodstream", arabic: "يُهضم البروتين إلى أحماض أمينية تدخل مجرى الدم" },
        {
          label: "Excess amino acids are converted by the liver in a process called deamination",
          arabic: "الأحماض الأمينية الزائدة يحولها الكبد في عملية تسمى نزع الأمين",
          children: [
            { label: "Deamination converts nitrogen from the amino acid into ammonia", arabic: "نزع الأمين يحول النيتروجين من الحمض الأميني إلى أمونيا" },
            { label: "The liver converts ammonia into urea; excretion of urea is performed by the kidneys", arabic: "الكبد يحول الأمونيا إلى يوريا؛ وإخراج اليوريا تقوم به الكلى" },
          ],
        },
        { label: "Excessive protein intake increases calcium excretion in urine and kidney stone risk", arabic: "تناول البروتين الزائد يزيد إخراج الكالسيوم في البول وخطر حصوات الكلى" },
        { label: "Excess consumption of legumes can cause gout", arabic: "الاستهلاك الزائد للبقول قد يسبب النقرس" },
        { label: "Foods noted as helpful for gout: parsley, grapes, turmeric, onion, figs, cherries, cinnamon", arabic: "أطعمة ذُكرت كمفيدة للنقرس: البقدونس والعنب والكركم والبصل والتين والكرز والقرفة" },
      ],
    },
    {
      label: "Protein Deficiency: Kwashiorkor & Marasmus",
      arabic: "نقص البروتين: الكواشيوركور والهزال الشديد (الماراسموس)",
      children: [
        { label: "Protein deficiency and malnutrition are a cause of ill health and death in developing countries", arabic: "نقص البروتين وسوء التغذية سبب للمرض والوفاة في الدول النامية" },
        { label: "Kwashiorkor: protein deficiency plays a part in this disease", arabic: "الكواشيوركور: نقص البروتين يلعب دوراً في هذا المرض" },
        { label: "Marasmus: caused by severe deficiency of protein AND calories", arabic: "الماراسموس (الهزال الشديد): يسببه نقص شديد في البروتين والسعرات معاً" },
        { label: "Common symptoms of both: fatigue, irritability, diarrhea, stunted growth, impairment of cognition and mental health", arabic: "أعراض مشتركة بينهما: التعب والتهيج والإسهال وتقزم النمو وضعف الإدراك والصحة النفسية" },
        { label: "Edema (e.g. swollen belly and legs) is explained by failure of proteins in fluid-balance function", arabic: "الوذمة (مثل انتفاخ البطن والساقين) تُفسَّر بفشل البروتينات في وظيفة توازن السوائل" },
      ],
    },
    {
      label: "Protein Digestion & Absorption",
      arabic: "هضم البروتين وامتصاصه",
      children: [
        { label: "The digestive system breaks protein into individual amino acids, absorbed and used by cells to build other proteins and macromolecules such as DNA", arabic: "الجهاز الهضمي يفكك البروتين إلى أحماض أمينية فردية تُمتص وتستخدمها الخلايا لبناء بروتينات أخرى وجزيئات كبيرة مثل الحمض النووي DNA" },
        {
          label: "From the mouth to the stomach",
          arabic: "من الفم إلى المعدة",
          children: [
            { label: "Chewing: teeth begin mechanical breakdown into smaller pieces that can be swallowed", arabic: "المضغ: الأسنان تبدأ التفكيك الميكانيكي إلى قطع أصغر يمكن بلعها" },
            { label: "Stomach releases gastric juices containing hydrochloric acid (HCl) and the enzyme pepsin", arabic: "المعدة تفرز العصارات المعدية المحتوية على حمض الهيدروكلوريك وإنزيم الببسين" },
            { label: "Pepsin, secreted by cells lining the stomach, dismantles protein chains into smaller fragments", arabic: "الببسين، الذي تفرزه خلايا بطانة المعدة، يفكك سلاسل البروتين إلى أجزاء أصغر" },
            { label: "Powerful stomach contractions churn partially digested protein into a uniform mixture called chyme", arabic: "انقباضات المعدة القوية تمخض البروتين المهضوم جزئياً إلى خليط متجانس يسمى الكيموس" },
            { label: "Protein digestion in the stomach takes longer than carbohydrate but shorter than fat; high-protein meals stay longer and keep you full longer", arabic: "هضم البروتين في المعدة يستغرق أطول من الكربوهيدرات وأقصر من الدهون؛ والوجبات عالية البروتين تبقى أطول وتشعرك بالشبع مدة أطول" },
          ],
        },
        {
          label: "From the stomach to the small intestine",
          arabic: "من المعدة إلى الأمعاء الدقيقة",
          children: [
            { label: "Stomach empties chyme into the small intestine, where the majority of protein digestion occurs", arabic: "المعدة تفرغ الكيموس إلى الأمعاء الدقيقة حيث يحدث معظم هضم البروتين" },
            { label: "Pancreas secretes digestive juice; the two major pancreatic protein enzymes are trypsin and chymotrypsin", arabic: "البنكرياس يفرز عصارة هضمية؛ والإنزيمان البنكرياسيان الرئيسيان لهضم البروتين هما التربسين والكيموتربسين" },
            { label: "In the lower small intestine, amino acids move from the intestinal lumen through intestinal cells to the blood", arabic: "في الأجزاء السفلية من الأمعاء الدقيقة تنتقل الأحماض الأمينية من تجويف الأمعاء عبر خلاياها إلى الدم" },
            { label: "This transport requires special transport proteins and cellular energy (ATP)", arabic: "هذا النقل يتطلب بروتينات نقل خاصة وطاقة خلوية (ATP)" },
            { label: "Amino acids in blood go to the liver; catabolism releases toxic ammonia, which the liver transforms into urea for kidney excretion in urine", arabic: "الأحماض الأمينية في الدم تذهب إلى الكبد؛ والهدم يطلق أمونيا سامة يحولها الكبد إلى يوريا لتخرجها الكلى في البول" },
          ],
        },
      ],
    },
  ],
  confusionTables: [
    {
      termA: "Complete Protein",
      termB: "Incomplete Protein",
      arabicA: "البروتين الكامل",
      arabicB: "البروتين غير الكامل",
      rows: [
        { aspect: "Essential amino acids", arabicAspect: "الأحماض الأمينية الأساسية", termA: "Adequate proportion of all nine", arabicTermA: "نسبة كافية من التسعة كلها", termB: "Lacks adequate essential amino acids", arabicTermB: "تنقصه الأحماض الأمينية الأساسية الكافية" },
        { aspect: "Main sources", arabicAspect: "المصادر الرئيسية", termA: "Meat, poultry, fish, eggs, milk, cheese, yogurt, soybean, quinoa", arabicTermA: "اللحوم والدواجن والسمك والبيض والحليب والجبن والزبادي وفول الصويا والكينوا", termB: "Grains/cereals and legumes/beans alone", arabicTermB: "الحبوب والبقول وحدها" },
        { aspect: "Biological value", arabicAspect: "القيمة البيولوجية", termA: "High biological value", arabicTermA: "قيمة بيولوجية عالية", termB: "Lower unless combined", arabicTermB: "أقل ما لم تُدمج" },
        { aspect: "How to complete it", arabicAspect: "كيفية إكماله", termA: "Already complete on its own", arabicTermA: "كامل بذاته أصلاً", termB: "Combine legumes + grains (lysine + methionine)", arabicTermB: "دمج البقول مع الحبوب (ليسين + ميثيونين)" },
        { aspect: "Example meal", arabicAspect: "مثال وجبة", termA: "Egg or grilled chicken", arabicTermA: "بيض أو دجاج مشوي", termB: "Koshari, rice and beans, foul with bread", arabicTermB: "الكشري، الأرز والفاصوليا، الفول مع الخبز" },
      ],
    },
    {
      termA: "Kwashiorkor",
      termB: "Marasmus",
      arabicA: "الكواشيوركور",
      arabicB: "الماراسموس (الهزال الشديد)",
      rows: [
        { aspect: "Main deficiency", arabicAspect: "النقص الرئيسي", termA: "Protein deficiency plays the key part", arabicTermA: "نقص البروتين يلعب الدور الرئيسي", termB: "Severe deficiency of protein AND calories", arabicTermB: "نقص شديد في البروتين والسعرات معاً" },
        { aspect: "Edema", arabicAspect: "الوذمة", termA: "Present (swollen belly and legs) from failed fluid balance", arabicTermA: "موجودة (انتفاخ البطن والساقين) لفشل توازن السوائل", termB: "Not the defining feature; severe wasting dominates", arabicTermB: "ليست العلامة المميزة؛ الهزال الشديد هو الغالب" },
        { aspect: "Shared symptoms", arabicAspect: "أعراض مشتركة", termA: "Fatigue, irritability, diarrhea, stunted growth", arabicTermA: "تعب وتهيج وإسهال وتقزم نمو", termB: "Fatigue, irritability, diarrhea, stunted growth", arabicTermB: "تعب وتهيج وإسهال وتقزم نمو" },
        { aspect: "Cognition", arabicAspect: "الإدراك", termA: "Impairment of cognition and mental health", arabicTermA: "ضعف الإدراك والصحة النفسية", termB: "Impairment of cognition and mental health", arabicTermB: "ضعف الإدراك والصحة النفسية" },
      ],
    },
    {
      termA: "Essential Amino Acids",
      termB: "Nonessential Amino Acids",
      arabicA: "الأحماض الأمينية الأساسية",
      arabicB: "الأحماض الأمينية غير الأساسية",
      rows: [
        { aspect: "Body synthesis", arabicAspect: "تصنيع الجسم", termA: "Cannot be made adequately; must come from diet", arabicTermA: "لا تُصنع بكفاية؛ يجب أن تأتي من الغذاء", termB: "Body can synthesize them", arabicTermB: "يستطيع الجسم تصنيعها" },
        { aspect: "Number (of 20)", arabicAspect: "العدد (من ٢٠)", termA: "8 or 9 (with histidine)", arabicTermA: "٨ أو ٩ (مع الهيستيدين)", termB: "12 or 11", arabicTermB: "١٢ أو ١١" },
        { aspect: "Examples", arabicAspect: "أمثلة", termA: "Leucine, isoleucine, valine, lysine, methionine, threonine, tryptophan, phenylalanine", arabicTermA: "الليوسين والإيزوليوسين والفالين والليسين والميثيونين والثريونين والتربتوفان والفينيل ألانين", termB: "Alanine, glycine, proline, serine, glutamate", arabicTermB: "الألانين والجليسين والبرولين والسيرين والجلوتامات" },
        { aspect: "Special note", arabicAspect: "ملحوظة خاصة", termA: "BCAAs = leucine, isoleucine, valine", arabicTermA: "متفرعة السلسلة = الليوسين والإيزوليوسين والفالين", termB: "Cysteine from methionine; tyrosine from phenylalanine", arabicTermB: "السيستين من الميثيونين؛ التيروزين من الفينيل ألانين" },
      ],
    },
  ],
  mcqs: [
    { id: "l3q1", question: "Proteins are the only macronutrient that contains which element?", options: ["Carbon", "Hydrogen", "Nitrogen", "Oxygen"], correct: 2, explanation: "Proteins contain C, H and O like carbohydrates and lipids, but only protein contains nitrogen.", explanationAr: "البروتين هو العنصر الكبير الوحيد اللي فيه نيتروجين (N)، وده اللي بيميّزه عن الكربوهيدرات والدهون. شفت N في السؤال يبقى بروتين." },
    { id: "l3q2", question: "The building blocks of protein, linked by peptide bonds, are:", options: ["Fatty acids", "Amino acids", "Glucose units", "Nucleotides"], correct: 1, explanation: "Amino acids are protein building blocks, linked by peptide bonds into di-, tri-, oligo- and polypeptides.", explanationAr: "وحدات بناء البروتين هي الأحماض الأمينية مرتبطة بروابط ببتيدية (peptide bonds). الأحماض الدهنية للدهون والجلوكوز للكربوهيدرات." },
    { id: "l3q3", question: "An oligopeptide contains how many amino acids?", options: ["2", "3", "4-10", "More than 10"], correct: 2, explanation: "Dipeptide = 2, tripeptide = 3, oligopeptide = 4-10, polypeptide = more than 10 amino acids.", explanationAr: "احفظ السلسلة: di=٢، tri=٣، oligo=٤–١٠، poly=أكتر من ١٠ أحماض أمينية. كلمة oligo معناها «قليل» فهي اللي في النص." },
    { id: "l3q4", question: "Which set lists ONLY essential amino acids?", options: ["Alanine, glycine, serine", "Leucine, lysine, methionine, valine", "Proline, glutamate, alanine", "Glycine, serine, proline"], correct: 1, explanation: "Essential: leucine, isoleucine, lysine, methionine, threonine, tryptophan, phenylalanine, valine (+ histidine). Alanine/glycine/serine/proline/glutamate are nonessential.", explanationAr: "الأساسية لازم تيجي من الأكل زي الليوسين والليسين والميثيونين والفالين. الألانين والجليسين والسيرين والبرولين غير أساسية لأن الجسم بيصنّعها." },
    { id: "l3q5", question: "The branched-chain amino acids (BCAAs) are:", options: ["Lysine, methionine, threonine", "Leucine, isoleucine, valine", "Alanine, glycine, proline", "Tryptophan, phenylalanine, histidine"], correct: 1, explanation: "BCAAs = leucine, isoleucine and valine; muscle can use them for energy during exercise, delaying fatigue.", explanationAr: "الأحماض متفرعة السلسلة (BCAA) ثلاثة: ليوسين، إيزوليوسين، فالين. العضلات بتستخدمها للطاقة أثناء التمرين فتأخر التعب." },
    { id: "l3q6", question: "Cysteine is made from methionine, and tyrosine is made from:", options: ["Lysine", "Valine", "Phenylalanine", "Threonine"], correct: 2, explanation: "Tyrosine is derived from phenylalanine, just as cysteine is derived from methionine.", explanationAr: "احفظها زوجين: السيستين من الميثيونين، والتيروزين من الفينيل ألانين. السؤال بيديك الزوج الأول كمفتاح للتاني." },
    { id: "l3q7", question: "Complete protein contains an adequate proportion of all nine essential amino acids and is supplied by:", options: ["Rice alone", "Meat, eggs, milk and soybean", "Beans alone", "Bread alone"], correct: 1, explanation: "Complete (high biological value) protein: meat, poultry, fish, eggs, milk, cheese, yogurt and soybean.", explanationAr: "البروتين الكامل فيه كل الأحماض الأساسية التسعة بنسب كافية: لحوم وبيض ولبن، وفول الصويا هو الاستثناء النباتي المشهور. الأرز أو الفول لوحدهم ناقصين." },
    { id: "l3q8", question: "Legumes are high in lysine but low in methionine, while grains are:", options: ["High in both", "Low in both", "High in methionine but low in lysine", "High in lysine, low in methionine"], correct: 2, explanation: "That is why legumes + grains complement each other to form a complete protein, e.g. koshari or rice and beans.", explanationAr: "البقول غنية بالليسين وفقيرة في الميثيونين، والحبوب العكس تماماً. عشان كده بيكملوا بعض زي الكشري والأرز بالفاصوليا." },
    { id: "l3q9", question: "Which plant food is a complete protein containing all nine essential amino acids?", options: ["Rice", "Quinoa", "Corn", "Wheat bread"], correct: 1, explanation: "Quinoa is unique as a complete protein with all nine essential amino acids; soybean is also listed as complete.", explanationAr: "الكينوا بروتين نباتي كامل فيه الأحماض الأساسية التسعة كلها، زي فول الصويا. الأرز والذرة والخبز بروتينات ناقصة." },
    { id: "l3q10", question: "Whey protein is effective for post-workout recovery because it is quickly absorbed and rich in:", options: ["Lysine", "Leucine, which stimulates muscle protein synthesis", "Glycine", "Proline"], correct: 1, explanation: "Whey provides essential amino acids, particularly leucine, crucial for stimulating muscle protein synthesis.", explanationAr: "بروتين الواي (whey) سريع الامتصاص وغني بالليوسين اللي بيحفّز تصنيع بروتين العضلات بعد التمرين. كلمة «بعد التمرين» = واي + ليوسين." },
    { id: "l3q11", question: "One gram of protein provides:", options: ["9 calories", "4 calories", "7 calories", "2 calories"], correct: 1, explanation: "Protein provides 4 kcal/g, the same as carbohydrate; fat provides 9 kcal/g.", explanationAr: "جرام البروتين = ٤ سعرات زي الكربوهيدرات بالظبط. رقم ٩ بتاع الدهون بس." },
    { id: "l3q12", question: "Proteins maintain stable pH of body fluids by:", options: ["Producing HCl", "Picking up extra H ions when acidic and donating H ions when alkaline", "Excreting urea", "Storing glycogen"], correct: 1, explanation: "Buffer action prevents acidosis/alkalosis, which could cause coma or death; blood pH is 7.35-7.45.", explanationAr: "البروتينات بتعمل كمنظّم (buffer): تلتقط H الزائد لو الوسط حمضي وتدّي H لو قلوي، فتحافظ على pH الدم ٧٫٣٥–٧٫٤٥. من غيرها ممكن تحصل غيبوبة." },
    { id: "l3q13", question: "Edema results from fluid imbalance when which blood proteins fail to regulate fluid balance?", options: ["Insulin and glucagon", "Albumin and globulin", "Pepsin and trypsin", "Lecithin and cephalin"], correct: 1, explanation: "Albumin and globulin regulate intracellular/extracellular fluid balance; failure causes edema.", explanationAr: "الألبومين والجلوبيولين في الدم بينظّموا توازن السوائل داخل وخارج الخلايا. لو فشلوا، السوائل تتجمع ويحصل تورم (edema)." },
    { id: "l3q14", question: "The RDA of protein is:", options: ["25-30% of calories", "10-12% of daily calories or 0.8-1 g/kg ideal body weight", "55-60% of calories", "2-3 g/kg for everyone"], correct: 1, explanation: "RDA = 10-12% of daily calories or 0.8-1 g/kg ideal body weight; increased in pregnancy, lactation, athletes and burns.", explanationAr: "احتياج البروتين = ١٠–١٢٪ من السعرات اليومية أو ٠٫٨–١ جم/كجم من الوزن المثالي. نسبة ٢٥–٣٠٪ دي الدهون و٥٥–٦٠٪ الكربوهيدرات." },
    { id: "l3q15", question: "Protein RDA should be DECREASED for which patients?", options: ["Pregnant women", "Athletes", "Burn patients", "Liver and kidney patients"], correct: 3, explanation: "RDA increases in pregnancy, lactation, athletes and burns, but decreases in liver and kidney patients.", explanationAr: "البروتين بيقل لمرضى الكبد والكلى عشان ما يرهقش العضوين. أما الحمل والرضاعة والرياضيين والحروق فاحتياجهم بيزيد." },
    { id: "l3q16", question: "Excess amino acids undergo deamination in the liver, converting nitrogen to ammonia and then to:", options: ["Glucose", "Urea, excreted by the kidneys", "Ketone bodies", "Glycogen"], correct: 1, explanation: "Deamination → ammonia → liver converts it to urea → kidneys excrete it in urine.", explanationAr: "الأحماض الأمينية الزائدة بيحصلها نزع أمين (deamination) في الكبد: النيتروجين يبقى أمونيا ثم يوريا تخرج عن طريق الكلى في البول." },
    { id: "l3q17", question: "Excessive protein intake is associated with increased urinary calcium excretion and:", options: ["Ketosis", "Kidney stones", "Lactose intolerance", "Rancidity"], correct: 1, explanation: "Excess protein increases calcium excretion and kidney stone risk; excess legumes can cause gout.", explanationAr: "البروتين الزيادة بيزوّد إخراج الكالسيوم في البول فيرفع خطر حصوات الكلى. أما النقرس فارتبط في المحاضرة بالإفراط في البقول." },
    { id: "l3q18", question: "Marasmus is caused by severe deficiency of:", options: ["Protein only", "Protein and calories", "Vitamin D only", "Iron only"], correct: 1, explanation: "Marasmus = severe protein + calorie deficiency; kwashiorkor is where protein deficiency plays the key part, with edema.", explanationAr: "الماراسموس (الهزال الشديد) = نقص شديد في البروتين والسعرات معاً. أما الكواشيوركور فالمشكلة الأساسية فيه نقص البروتين ومعاه تورم (edema)." },
    { id: "l3q19", question: "Protein digestion in the stomach is initiated by HCl and which enzyme?", options: ["Salivary amylase", "Pepsin", "Pancreatic lipase", "Lactase"], correct: 1, explanation: "Gastric juice HCl + pepsin start protein breakdown; stomach contractions form chyme.", explanationAr: "هضم البروتين يبدأ في المعدة بحمض HCl وإنزيم الببسين (pepsin). الأميليز للكربوهيدرات والليبيز للدهون، فاستبعدهم." },
    { id: "l3q20", question: "The two major pancreatic enzymes that digest proteins in the small intestine are:", options: ["Amylase and lipase", "Trypsin and chymotrypsin", "Pepsin and sucrase", "Maltase and lactase"], correct: 1, explanation: "Trypsin and chymotrypsin continue digestion in the small intestine, where most protein digestion and amino-acid absorption (using transport proteins and ATP) occur.", explanationAr: "التربسين والكيموتربسين من البنكرياس وبيكملوا هضم البروتين في الأمعاء الدقيقة، وهي مكان معظم الهضم والامتصاص. الببسين بتاع المعدة بس." },
  ],
  matching: [
    {
      id: "l3m1",
      pairs: [
        { left: "Pepsin", right: "Stomach enzyme that starts protein breakdown with HCl" },
        { left: "Trypsin and chymotrypsin", right: "Major pancreatic protein-digesting enzymes" },
        { left: "Albumin and globulin", right: "Blood proteins regulating fluid balance; failure causes edema" },
        { left: "Deamination", right: "Liver process converting excess amino-acid nitrogen to ammonia then urea" },
        { left: "Kwashiorkor", right: "Disease where protein deficiency plays the key part, with edema" },
      ],
    },
  ],
  fillBlanks: [
    { id: "l3f1", sentence: "Proteins are polymers of amino acids linked together by ________ bonds.", answer: "peptide", hint: "the bond between amino acids" },
    { id: "l3f2", sentence: "Protein is the only macronutrient that contains ________.", answer: "nitrogen", hint: "element symbol N" },
    { id: "l3f3", sentence: "The RDA of protein is ________ gram(s) per kg ideal body weight.", answer: "0.8-1", hint: "less than one to one" },
    { id: "l3f4", sentence: "Marasmus is caused by severe deficiency of protein and ________.", answer: "calories", hint: "energy intake too" },
    { id: "l3f5", sentence: "In the stomach, the enzyme ________ dismantles protein chains into smaller fragments.", answer: "pepsin", hint: "works with HCl" },
  ],
};
