import type { Lecture } from "../lectureData";

export const lecture2: Lecture = {
  id: 2,
  title: "Fats (Lipids)",
  arabicTitle: "الدهون",
  color: "orange",
  icon: "🥑",
  mindMap: [
    {
      label: "Fats vs Oils: Definition",
      arabic: "الدهون مقابل الزيوت: التعريف",
      children: [
        { label: "Fats: lipids that are solid at room temperature because they contain a high proportion of saturated fatty acids", arabic: "الدهون: ليبيدات صلبة في درجة حرارة الغرفة لأنها تحتوي على نسبة عالية من الأحماض الدهنية المشبعة" },
        { label: "Oils: lipids that are liquid at room temperature because they contain a high proportion of unsaturated fatty acids", arabic: "الزيوت: ليبيدات سائلة في درجة حرارة الغرفة لأنها تحتوي على نسبة عالية من الأحماض الدهنية غير المشبعة" },
        { label: "Fats are organic compounds composed of C, O and H", arabic: "الدهون مركبات عضوية تتكون من الكربون والأكسجين والهيدروجين" },
        {
          label: "Where do fats come from?",
          arabic: "من أين تأتي الدهون؟",
          children: [
            { label: "In plants: manufactured from water + carbon dioxide with the aid of chlorophyll, like carbohydrates", arabic: "في النباتات: تُصنع من الماء وثاني أكسيد الكربون بمساعدة الكلوروفيل، مثل الكربوهيدرات" },
            { label: "In humans and animals, from 2 sources: (1) fats in the diet, (2) metabolism of excess carbohydrates into fat", arabic: "في الإنسان والحيوان من مصدرين: (١) الدهون في الغذاء، (٢) أيض الكربوهيدرات الزائدة وتحويلها إلى دهون" },
          ],
        },
      ],
    },
    {
      label: "Structure of Fats: Glycerol + Fatty Acids",
      arabic: "بنية الدهون: الجليسرول + الأحماض الدهنية",
      children: [
        { label: "Fats are composed of two components: fatty acids + glycerol, linked together with an ester bond", arabic: "تتكون الدهون من مكونين: الأحماض الدهنية والجليسرول، مرتبطة معاً برابطة إستر" },
        { label: "Fatty acid: chain of carbon atoms with a methyl group at one end and an acid group at the other", arabic: "الحمض الدهني: سلسلة من ذرات الكربون بمجموعة ميثيل في طرف ومجموعة حمضية في الطرف الآخر" },
        { label: "The fatty acid is the building block for most types of lipids", arabic: "الحمض الدهني هو وحدة البناء لمعظم أنواع الليبيدات" },
        { label: "Fatty acid chains are usually between 10 and 20 carbon atoms", arabic: "سلاسل الأحماض الدهنية عادة بين ١٠ و٢٠ ذرة كربون" },
        {
          label: "Glycerides by number of fatty acids",
          arabic: "الجليسريدات حسب عدد الأحماض الدهنية",
          children: [
            { label: "Glycerol + 1 fatty acid = monoglyceride", arabic: "جليسرول + حمض دهني واحد = أحادي الجليسريد" },
            { label: "Glycerol + 2 fatty acids = diglyceride", arabic: "جليسرول + حمضان دهنيان = ثنائي الجليسريد" },
            { label: "Glycerol + 3 fatty acids = triglyceride (with loss of 3H2O)", arabic: "جليسرول + ٣ أحماض دهنية = ثلاثي الجليسريد (مع فقد ٣ جزيئات ماء)" },
          ],
        },
      ],
    },
    {
      label: "Types of Fatty Acids",
      arabic: "أنواع الأحماض الدهنية",
      children: [
        {
          label: "1. Unsaturated fats",
          arabic: "١. الدهون غير المشبعة",
          children: [
            { label: "Have one or more double bonds between carbon atoms; the chain is bent at the double bond", arabic: "لديها رابطة مزدوجة واحدة أو أكثر بين ذرات الكربون؛ والسلسلة منحنية عند الرابطة المزدوجة" },
            { label: "Do not raise blood cholesterol", arabic: "لا ترفع كوليسترول الدم" },
            { label: "Occur in vegetable oils, most nuts, olives, avocados, and fatty fish (salmon, mackerel, sardines)", arabic: "توجد في الزيوت النباتية ومعظم المكسرات والزيتون والأفوكادو والأسماك الدهنية (السلمون والماكريل والسردين)" },
            { label: "Include monounsaturated and polyunsaturated fats", arabic: "تشمل الدهون الأحادية غير المشبعة والمتعددة غير المشبعة" },
            { label: "Monounsaturated sources: olive, canola, sunflower and peanut oils (e.g. oleic acid, omega-9)", arabic: "مصادر الأحادية غير المشبعة: زيوت الزيتون والكانولا ودوار الشمس والفول السوداني (مثل حمض الأوليك، أوميغا-٩)" },
            { label: "Polyunsaturated sources: soybean, corn and cottonseed oils and many nuts (omega-3 and omega-6)", arabic: "مصادر المتعددة غير المشبعة: زيوت فول الصويا والذرة وبذرة القطن وكثير من المكسرات (أوميغا-٣ وأوميغا-٦)" },
          ],
        },
        {
          label: "2. Saturated fats",
          arabic: "٢. الدهون المشبعة",
          children: [
            { label: "Long-chain carboxylic acids with NO double bonds; straight chain (e.g. palmitic acid); found in animal sources", arabic: "أحماض كربوكسيلية طويلة السلسلة بلا روابط مزدوجة؛ سلسلة مستقيمة (مثل حمض البالمتيك)؛ توجد في المصادر الحيوانية" },
            { label: "Foods high in saturated fats raise blood cholesterol", arabic: "الأطعمة الغنية بالدهون المشبعة ترفع كوليسترول الدم" },
            { label: "Sources: high-fat dairy (cheese, whole milk, cream, butter, ice cream), fatty fresh and processed meats, skin and fat of poultry, lard, palm oil, coconut oil", arabic: "المصادر: منتجات الألبان عالية الدهن (الجبن والحليب كامل الدسم والقشدة والزبدة والآيس كريم)، واللحوم الدهنية الطازجة والمصنعة، وجلد ودهن الدواجن، وشحم الخنزير، وزيت النخيل، وزيت جوز الهند" },
            { label: "Note: palm oil contains about 10% linolenic acid + 39% oleic acid, yet is classed with saturated sources", arabic: "ملحوظة: زيت النخيل يحتوي حوالي ١٠٪ حمض لينولينيك و٣٩٪ حمض أوليك، ومع ذلك يُصنف مع المصادر المشبعة" },
            { label: "Exam check: butter is a saturated fat while vegetable oils are unsaturated; most unsaturated fats are liquid at room temperature (oils)", arabic: "نقطة امتحان: الزبدة دهن مشبع بينما الزيوت النباتية غير مشبعة؛ ومعظم الدهون غير المشبعة سائلة في درجة حرارة الغرفة (زيوت)" },
          ],
        },
        {
          label: "Hydrogenation",
          arabic: "الهدرجة",
          children: [
            { label: "Vegetable oils can be hardened by adding hydrogen atoms to some double bonds of unsaturated fatty acids", arabic: "يمكن تحويل الزيوت النباتية إلى صورة صلبة بإضافة ذرات هيدروجين إلى بعض الروابط المزدوجة في الأحماض الدهنية غير المشبعة" },
            { label: "Hydrogenated vegetable oils are used in making margarine for cakes, biscuits and other bakery products", arabic: "تُستخدم الزيوت النباتية المهدرجة في صناعة المارجرين للكيك والبسكويت ومنتجات المخبوزات الأخرى" },
          ],
        },
        {
          label: "Cis vs trans fats (both are types of unsaturated fat)",
          arabic: "الدهون سيس مقابل ترانس (كلاهما من الدهون غير المشبعة)",
          children: [
            { label: "Cis fats: hydrogen atoms on the SAME side → bend in the chain → typically liquid at room temperature (oils) → generally healthy", arabic: "دهون سيس: ذرات الهيدروجين على نفس الجانب ← انحناء في السلسلة ← سائلة عادة في درجة حرارة الغرفة (زيوت) ← صحية عموماً" },
            { label: "Trans fats: hydrogen atoms on OPPOSITE sides → straight chain → solid at room temperature (some margarines, processed foods) → detrimental to health", arabic: "دهون ترانس: ذرات الهيدروجين على جانبين متقابلين ← سلسلة مستقيمة ← صلبة في درجة حرارة الغرفة (بعض المارجرين والأطعمة المصنعة) ← ضارة بالصحة" },
          ],
        },
      ],
    },
    {
      label: "Trans Fats & Rancidity: Health Hazards",
      arabic: "الدهون المتحولة والتزنخ: مخاطر صحية",
      children: [
        {
          label: "Trans fats are formed when manufacturers turn liquid oils into solid fats (hydrogenation)",
          arabic: "تتكون الدهون المتحولة عندما يحول المصنعون الزيوت السائلة إلى دهون صلبة (الهدرجة)",
          children: [
            { label: "Effects of hydrogenation: oils become semisolid, more stable at room temperature and more saturated; shelf life and flavor stability increase", arabic: "آثار الهدرجة: تصبح الزيوت شبه صلبة وأكثر ثباتاً في درجة حرارة الغرفة وأكثر تشبعاً؛ وتزداد مدة الصلاحية وثبات النكهة" },
            { label: "Found in: vegetable shortening, margarine, crackers, cereals, candies, donuts, baked goods, cookies, chips, snack and many processed foods", arabic: "توجد في: السمن النباتي والمارجرين والمقرمشات والحبوب والحلويات والدونات والمخبوزات والكوكيز والشيبسي والوجبات الخفيفة وكثير من الأطعمة المصنعة" },
          ],
        },
        { label: "Trans fats increase LDL (bad cholesterol) and lower HDL (good cholesterol)", arabic: "الدهون المتحولة ترفع LDL (الكوليسترول الضار) وتخفض HDL (الكوليسترول النافع)" },
        { label: "They cause major clogging of arteries, type 2 diabetes and serious health problems; increase risk of heart disease", arabic: "تسبب انسداداً كبيراً في الشرايين والسكري من النوع الثاني ومشاكل صحية خطيرة؛ وتزيد خطر مرض القلب" },
        { label: "Saturated fatty acids and trans fats are associated with increased risk of coronary heart disease", arabic: "الأحماض الدهنية المشبعة والدهون المتحولة مرتبطة بزيادة خطر مرض القلب التاجي" },
        {
          label: "Rancidity",
          arabic: "التزنخ",
          children: [
            { label: "Caused by oxidation: reaction between unsaturated fatty acids and oxygen in the air", arabic: "يسببه الأكسدة: تفاعل بين الأحماض الدهنية غير المشبعة وأكسجين الهواء" },
            { label: "Accelerated by heat, light and trace metals; causes discolouration and off flavours", arabic: "يتسارع بالحرارة والضوء والمعادن النزرة؛ ويسبب تغير اللون ونكهات غير مرغوبة" },
            { label: "Rancid oil forms harmful free radicals causing cellular damage; associated with diabetes, Alzheimer disease, accelerated aging and digestive disturbance", arabic: "الزيت المتزنخ يكوّن جذوراً حرة ضارة تسبب تلف الخلايا؛ ويرتبط بالسكري ومرض ألزهايمر وتسارع الشيخوخة واضطراب الهضم" },
          ],
        },
      ],
    },
    {
      label: "Essential Fatty Acids (EFAs)",
      arabic: "الأحماض الدهنية الأساسية",
      children: [
        { label: "Necessary fats humans cannot synthesize; must be obtained through diet", arabic: "دهون ضرورية لا يستطيع الإنسان تصنيعها؛ ويجب الحصول عليها من الغذاء" },
        { label: "Linoleic acid (omega-6), linolenic acid (omega-3) and arachidonic acid", arabic: "حمض اللينوليك (أوميغا-٦) وحمض اللينولينيك (أوميغا-٣) وحمض الأراكيدونيك" },
        { label: "Omega-6 and omega-3 EFAs are polyunsaturated fatty acids with more than one cis or trans double bond", arabic: "أوميغا-٦ وأوميغا-٣ أحماض دهنية متعددة غير مشبعة بأكثر من رابطة مزدوجة سيس أو ترانس" },
        { label: "Omega-6: first double bond between the 6th and 7th carbon from the methyl end", arabic: "أوميغا-٦: أول رابطة مزدوجة بين الكربون السادس والسابع من طرف الميثيل" },
        { label: "Omega-3: at least one double bond between the 3rd and 4th carbon from the methyl end", arabic: "أوميغا-٣: رابطة مزدوجة واحدة على الأقل بين الكربون الثالث والرابع من طرف الميثيل" },
        { label: "EFAs are necessary to make cell membranes and important hormones (prostaglandins) and other chemical messengers", arabic: "الأحماض الدهنية الأساسية لازمة لصنع أغشية الخلايا وهرمونات مهمة (البروستاجلاندينات) ورسل كيميائية أخرى تخبر الجسم بما يفعل" },
      ],
    },
    {
      label: "Types of Lipids",
      arabic: "أنواع الليبيدات",
      children: [
        {
          label: "1. Simple lipids: esters of fatty acids with various alcohols",
          arabic: "١. الليبيدات البسيطة: إسترات الأحماض الدهنية مع كحولات مختلفة",
          children: [
            { label: "Simple triglycerides: the three fatty acids are similar or of the same type", arabic: "ثلاثيات الجليسريد البسيطة: الأحماض الدهنية الثلاثة متشابهة أو من نفس النوع" },
          ],
        },
        {
          label: "2. Compound lipids: esters of fatty acids with alcohol plus additional groups",
          arabic: "٢. الليبيدات المركبة: إسترات الأحماض الدهنية مع كحول إضافة إلى مجموعات أخرى",
          children: [
            {
              label: "Phospholipids (phosphatids): fatty acids + glycerol + phosphoric acid + other substituents",
              arabic: "الفوسفوليبيدات: أحماض دهنية + جليسرول + حمض فوسفوريك + بدائل أخرى",
              children: [
                { label: "Phosphoglycerides are the major phospholipids, found in membranes (e.g. lecithin, cephalins)", arabic: "الفوسفوجليسريدات هي الفوسفوليبيدات الرئيسية وتوجد في الأغشية (مثل الليسيثين والسيفالينات)" },
                { label: "Phosphoinositides occur in brain tissue and soybeans; important in cell transport processes", arabic: "الفوسفوإينوسيتيدات توجد في نسيج المخ وفول الصويا؛ ومهمة في عمليات النقل الخلوي" },
              ],
            },
            {
              label: "Lipoproteins: fatty acids + glycerol + protein",
              arabic: "البروتينات الدهنية: أحماض دهنية + جليسرول + بروتين",
              children: [
                { label: "Fats are insoluble in water, so lipoprotein particles transport triglycerides and cholesterol in blood between all tissues", arabic: "الدهون غير ذوابة في الماء، لذا تنقل جسيمات البروتين الدهني ثلاثيات الجليسريد والكوليسترول في الدم بين كل الأنسجة" },
                { label: "VLDL: carry newly synthesised triglycerides from the liver to adipose tissue", arabic: "VLDL: تحمل ثلاثيات الجليسريد حديثة التصنيع من الكبد إلى النسيج الدهني" },
                { label: "LDL: carry 3,000-6,000 fat molecules around the body; bad lipoprotein — levels correlate with atherosclerosis progression", arabic: "LDL: تحمل ٣٠٠٠-٦٠٠٠ جزيء دهن حول الجسم؛ البروتين الدهني الضار — مستوياته ترتبط بتقدم تصلب الشرايين" },
                { label: "HDL: collect fat molecules from cells/tissues and take them back to the liver; good lipoprotein — higher levels, lower atherosclerosis", arabic: "HDL: تجمع جزيئات الدهن من الخلايا والأنسجة وتعيدها إلى الكبد؛ البروتين الدهني النافع — مستوياته الأعلى تعني تصلب شرايين أقل" },
              ],
            },
          ],
        },
        {
          label: "3. Derived lipids: substances derived from simple and compound lipids by hydrolysis",
          arabic: "٣. الليبيدات المشتقة: مواد مشتقة من الليبيدات البسيطة والمركبة بالتحلل المائي",
          children: [
            { label: "Include fatty acids, alcohols, monoglycerides, diglycerides and steroids", arabic: "تشمل الأحماض الدهنية والكحولات وأحاديات وثنائيات الجليسريد والستيرويدات" },
          ],
        },
      ],
    },
    {
      label: "Food Sources & Dietary Cholesterol",
      arabic: "المصادر الغذائية والكوليسترول الغذائي",
      children: [
        {
          label: "1. Plant sources: nuts, seeds, vegetable oils, avocados",
          arabic: "١. المصادر النباتية: المكسرات والبذور والزيوت النباتية والأفوكادو",
          children: [
            { label: "Omega-3 sources: soybean oil, flaxseed, sardines, salmon, tuna, sunflower seeds, chia seeds", arabic: "مصادر أوميغا-٣: زيت فول الصويا وبذور الكتان والسردين والسلمون والتونة وبذور دوار الشمس وبذور الشيا" },
            { label: "Omega-6 sources: canola oil, corn oil, walnuts, safflower oil", arabic: "مصادر أوميغا-٦: زيت الكانولا وزيت الذرة والجوز وزيت القرطم" },
          ],
        },
        { label: "2. Animal sources: beef, pork, lamb, egg yolk, poultry skin, milk, butter, lard, cheeses", arabic: "٢. المصادر الحيوانية: لحم البقر والخنزير والضأن وصفار البيض وجلد الدواجن والحليب والزبدة والشحم والأجبان" },
        { label: "Processed and baked goods (cakes, pastries, biscuits, snacks) often contain saturated and trans fats", arabic: "الأطعمة المصنعة والمخبوزات (الكيك والمعجنات والبسكويت والوجبات الخفيفة) غالباً تحتوي على دهون مشبعة ومتحولة" },
        { label: "Coconut oil, palm oil and coconut milk are high in saturated fat despite being plant sources", arabic: "زيت جوز الهند وزيت النخيل وحليب جوز الهند عالية في الدهون المشبعة رغم أنها مصادر نباتية" },
        {
          label: "Dietary cholesterol: foods high in cholesterol tend to raise blood cholesterol (liver and organ meats, egg yolks, dairy fats)",
          arabic: "الكوليسترول الغذائي: الأطعمة العالية في الكوليسترول تميل لرفع كوليسترول الدم (الكبد ولحوم الأعضاء وصفار البيض ودهون الألبان)",
          children: [
            { label: "Total fat % / saturated % / cholesterol: hydrogenated fat 99.8 / 66 / 280; butter 81.7 / 54 / 230", arabic: "الدهن الكلي٪ / المشبع٪ / الكوليسترول: الدهن المهدرج ٩٩٫٨ / ٦٦ / ٢٨٠؛ الزبدة ٨١٫٧ / ٥٤ / ٢٣٠" },
            { label: "Cheddar cheese 34.4 / 21.7 / 100; luncheon 26.9 / 9.8 / 73; chicken 17.7 / 5.9 / 99; fried beef burger 17.3 / 8 / 81", arabic: "جبن الشيدر ٣٤٫٤ / ٢١٫٧ / ١٠٠؛ اللانشون ٢٦٫٩ / ٩٫٨ / ٧٣؛ الدجاج ١٧٫٧ / ٥٫٩ / ٩٩؛ برجر اللحم المقلي ١٧٫٣ / ٨ / ٨١" },
            { label: "Egg 10.8 / 3.1 / 385; liver 7.8 / 2.9 / 270; whole milk 3.9 / 2.4 / 14; kidney 2.6 / 1.1 / 400 (highest cholesterol)", arabic: "البيض ١٠٫٨ / ٣٫١ / ٣٨٥؛ الكبد ٧٫٨ / ٢٫٩ / ٢٧٠؛ الحليب كامل الدسم ٣٫٩ / ٢٫٤ / ١٤؛ الكلى ٢٫٦ / ١٫١ / ٤٠٠ (الأعلى كوليسترولاً)" },
          ],
        },
      ],
    },
    {
      label: "Functions of Fats",
      arabic: "وظائف الدهون",
      children: [
        { label: "Source of energy: 1 g provides 9 kcal (more than double carbohydrate/protein)", arabic: "مصدر للطاقة: الجرام الواحد يعطي ٩ سعرات حرارية (أكثر من ضعف الكربوهيدرات والبروتين)" },
        { label: "Protein-sparing: save proteins from being used for energy so they build and repair tissues", arabic: "توفير البروتين: تحفظ البروتينات من الاستخدام للطاقة لتقوم ببناء الأنسجة وإصلاحها" },
        { label: "Energy reserve: excess energy from carbohydrate, protein and lipids is stored as triglycerides (TG) in adipose tissue", arabic: "احتياطي الطاقة: الطاقة الزائدة من الكربوهيدرات والبروتين والليبيدات تُخزن كثلاثيات جليسريد في النسيج الدهني" },
        { label: "Insulation: provide insulation of the body from cold", arabic: "العزل: تعزل الجسم عن البرد" },
        { label: "Mechanical insulation: protects vital organs", arabic: "العزل الميكانيكي: تحمي الأعضاء الحيوية" },
        { label: "Structural material of cells and tissues, e.g. the cell membrane", arabic: "مادة بنائية للخلايا والأنسجة، مثل غشاء الخلية" },
        { label: "Supply essential fatty acids: linoleic, linolenic and arachidonic acids", arabic: "إمداد الأحماض الدهنية الأساسية: اللينوليك واللينولينيك والأراكيدونيك" },
        { label: "Fat surrounds and insulates nerve fibers to help transmit nerve impulses", arabic: "الدهن يحيط بالألياف العصبية ويعزلها للمساعدة في نقل النبضات العصبية" },
        { label: "Carry fat-soluble vitamins (A, D, E, K) into the body and help their absorption in the intestines", arabic: "تحمل الفيتامينات الذوابة في الدهون (A وD وE وK) إلى الجسم وتساعد امتصاصها في الأمعاء" },
        { label: "Contribute to palatability, texture and smell of many foods", arabic: "تساهم في استساغة وملمس ورائحة كثير من الأطعمة" },
        { label: "Provide satiety value: fullness, because fats are digested slower", arabic: "تعطي الإحساس بالشبع والامتلاء، لأن الدهون تُهضم ببطء أكثر" },
      ],
    },
    {
      label: "Digestion of Fats, RDA & Lipid Profile",
      arabic: "هضم الدهون والاحتياجات وصورة دهون الدم",
      children: [
        {
          label: "Digestion: majority occurs in the small intestine",
          arabic: "الهضم: معظمه يحدث في الأمعاء الدقيقة",
          children: [
            { label: "Bile salts (produced in the liver, stored in the gallbladder) emulsify dietary fat: large TG droplet → lipid emulsion", arabic: "أملاح الصفراء (تُنتج في الكبد وتُخزن في المرارة) تستحلب دهن الغذاء: قطرة كبيرة من ثلاثي الجليسريد ← مستحلب دهني" },
            { label: "Emulsification facilitates enzymatic action by pancreatic lipase", arabic: "الاستحلاب يسهل عمل إنزيم الليبيز البنكرياسي" },
            { label: "Pancreatic lipase breaks triglycerides into free fatty acids + monoglycerides", arabic: "الليبيز البنكرياسي يفكك ثلاثيات الجليسريد إلى أحماض دهنية حرة وأحاديات الجليسريد" },
          ],
        },
        {
          label: "RDA of fats",
          arabic: "الاحتياج اليومي الموصى به من الدهون",
          children: [
            { label: "25-30% of total calories", arabic: "٢٥-٣٠٪ من إجمالي السعرات" },
            { label: "Less than 10% saturated fat; total cholesterol less than 300 mg/day", arabic: "أقل من ١٠٪ دهون مشبعة؛ والكوليسترول الكلي أقل من ٣٠٠ مجم/يوم" },
            { label: "Gallbladder disease: total fat should be reduced to 15%", arabic: "مرض المرارة: يجب تقليل الدهن الكلي إلى ١٥٪" },
            { label: "Calculation example: fat intake for a heart-disease patient on 3400 kcal/day = 25-30% of 3400, with saturated fat under 10%", arabic: "مثال حسابي: دهن مريض قلب على ٣٤٠٠ سعر/يوم = ٢٥-٣٠٪ من ٣٤٠٠، مع دهون مشبعة أقل من ١٠٪" },
          ],
        },
        {
          label: "Lipid profile normal values (American Heart Association)",
          arabic: "القيم الطبيعية لصورة دهون الدم (جمعية القلب الأمريكية)",
          children: [
            { label: "Serum cholesterol: normal up to 200 mg/dl; borderline up to 239; elevated if >240 on repeated values", arabic: "كوليسترول الدم: طبيعي حتى ٢٠٠ مجم/ديسيلتر؛ حدي حتى ٢٣٩؛ مرتفع إذا زاد عن ٢٤٠ في قياسات متكررة" },
            { label: "Serum triglycerides: normal <180 mg/dl (values vary with diet, alcohol, metabolic state, exercise; judge only repeated high values)", arabic: "ثلاثيات جليسريد الدم: طبيعية أقل من ١٨٠ مجم/ديسيلتر (تتغير مع الغذاء والكحول والحالة الأيضية والتمرين؛ يُحكم فقط على القيم المرتفعة المتكررة)" },
            { label: "HDL-c: 30-60 mg/dl; LDL-c: borderline 100-190 mg/dl, risk >190 mg/dl", arabic: "HDL: ٣٠-٦٠ مجم/ديسيلتر؛ LDL: حدي ١٠٠-١٩٠ مجم/ديسيلتر، وخطر إذا زاد عن ١٩٠" },
            { label: "TC/HDL ratio: normal <4; low risk 4-6; high risk >6", arabic: "نسبة الكوليسترول الكلي إلى HDL: طبيعية أقل من ٤؛ خطر منخفض ٤-٦؛ خطر مرتفع أكثر من ٦" },
          ],
        },
      ],
    },
  ],
  confusionTables: [
    {
      termA: "Saturated Fats",
      termB: "Unsaturated Fats",
      arabicA: "الدهون المشبعة",
      arabicB: "الدهون غير المشبعة",
      rows: [
        { aspect: "Double bonds", arabicAspect: "الروابط المزدوجة", termA: "No double bonds; straight chain", arabicTermA: "لا روابط مزدوجة؛ سلسلة مستقيمة", termB: "One or more double bonds; bent chain", arabicTermB: "رابطة مزدوجة واحدة أو أكثر؛ سلسلة منحنية" },
        { aspect: "State at room temperature", arabicAspect: "الحالة في حرارة الغرفة", termA: "Solid (fats)", arabicTermA: "صلبة (دهون)", termB: "Liquid (oils)", arabicTermB: "سائلة (زيوت)" },
        { aspect: "Main sources", arabicAspect: "المصادر الرئيسية", termA: "Animal sources, butter, palm and coconut oil", arabicTermA: "المصادر الحيوانية والزبدة وزيتا النخيل وجوز الهند", termB: "Vegetable oils, nuts, olives, avocado, fatty fish", arabicTermB: "الزيوت النباتية والمكسرات والزيتون والأفوكادو والأسماك الدهنية" },
        { aspect: "Effect on blood cholesterol", arabicAspect: "التأثير على كوليسترول الدم", termA: "Raise blood cholesterol", arabicTermA: "ترفع كوليسترول الدم", termB: "Do not raise blood cholesterol", arabicTermB: "لا ترفع كوليسترول الدم" },
        { aspect: "Examples", arabicAspect: "أمثلة", termA: "Butter, cheese, lard, fatty meats", arabicTermA: "الزبدة والجبن والشحم واللحوم الدهنية", termB: "Olive oil (monounsaturated), soybean oil (polyunsaturated)", arabicTermB: "زيت الزيتون (أحادي غير مشبع)، زيت فول الصويا (متعدد غير مشبع)" },
      ],
    },
    {
      termA: "LDL (Bad)",
      termB: "HDL (Good)",
      arabicA: "LDL (الضار)",
      arabicB: "HDL (النافع)",
      rows: [
        { aspect: "Direction of transport", arabicAspect: "اتجاه النقل", termA: "Carries fat molecules around the body to tissues", arabicTermA: "يحمل جزيئات الدهن حول الجسم إلى الأنسجة", termB: "Collects fat from cells/tissues back to the liver", arabicTermB: "يجمع الدهن من الخلايا والأنسجة ويعيده إلى الكبد" },
        { aspect: "Relation to atherosclerosis", arabicAspect: "العلاقة بتصلب الشرايين", termA: "Higher levels correlate with atherosclerosis progression", arabicTermA: "المستويات الأعلى ترتبط بتقدم تصلب الشرايين", termB: "Higher levels correlate with low rates / regression", arabicTermB: "المستويات الأعلى ترتبط بمعدلات منخفضة أو تراجع" },
        { aspect: "Effect of trans fats", arabicAspect: "تأثير الدهون المتحولة", termA: "Trans fats INCREASE LDL", arabicTermA: "الدهون المتحولة ترفع LDL", termB: "Trans fats LOWER HDL", arabicTermB: "الدهون المتحولة تخفض HDL" },
        { aspect: "Reference values", arabicAspect: "القيم المرجعية", termA: "Borderline 100-190 mg/dl; risk >190", arabicTermA: "حدي ١٠٠-١٩٠ مجم/ديسيلتر؛ خطر أكثر من ١٩٠", termB: "30-60 mg/dl", arabicTermB: "٣٠-٦٠ مجم/ديسيلتر" },
      ],
    },
    {
      termA: "Cis Fats",
      termB: "Trans Fats",
      arabicA: "دهون سيس",
      arabicB: "دهون ترانس",
      rows: [
        { aspect: "Hydrogen position", arabicAspect: "موضع الهيدروجين", termA: "Same side of the double bond", arabicTermA: "على نفس جانب الرابطة المزدوجة", termB: "Opposite sides of the double bond", arabicTermB: "على جانبين متقابلين من الرابطة المزدوجة" },
        { aspect: "Chain shape", arabicAspect: "شكل السلسلة", termA: "Bent chain", arabicTermA: "سلسلة منحنية", termB: "Straight chain", arabicTermB: "سلسلة مستقيمة" },
        { aspect: "State at room temperature", arabicAspect: "الحالة في حرارة الغرفة", termA: "Typically liquid (oils)", arabicTermA: "سائلة عادة (زيوت)", termB: "Solid (some margarines, processed foods)", arabicTermB: "صلبة (بعض المارجرين والأطعمة المصنعة)" },
        { aspect: "Health effect", arabicAspect: "التأثير الصحي", termA: "Generally considered healthy", arabicTermA: "تُعتبر صحية عموماً", termB: "Raise LDL, lower HDL, clog arteries, raise heart-disease risk", arabicTermB: "ترفع LDL وتخفض HDL وتسد الشرايين وتزيد خطر مرض القلب" },
        { aspect: "Origin", arabicAspect: "المنشأ", termA: "Natural form in oils", arabicTermA: "الشكل الطبيعي في الزيوت", termB: "Formed by hydrogenation of liquid oils", arabicTermB: "تتكون بهدرجة الزيوت السائلة" },
      ],
    },
  ],
  mcqs: [
    { id: "l2q1", question: "Fats are solid at room temperature because they contain a high proportion of:", options: ["Unsaturated fatty acids", "Saturated fatty acids", "Essential fatty acids", "Phospholipids"], correct: 1, explanation: "Fats are solid due to high saturated fatty acids; oils are liquid due to high unsaturated fatty acids.", explanationAr: "الدهون صلبة لأنها غنية بالأحماض الدهنية المشبعة (saturated)، والزيوت سائلة لأنها غنية بغير المشبعة. كلمة «صلب في حرارة الغرفة» = مشبع." },
    { id: "l2q2", question: "In humans, body fat comes from dietary fat and from:", options: ["Metabolism of excess carbohydrates into fat", "Vitamins", "Water", "Minerals"], correct: 0, explanation: "Human/animal fat comes from (1) dietary fats and (2) metabolism of excess carbohydrates into fat.", explanationAr: "دهن الجسم بييجي من مصدرين: دهون الأكل، وتحويل الكربوهيدرات الزائدة لدهون. عشان كده أكل نشويات وسكريات زيادة بيخزّن دهون حتى لو الدهون في الأكل قليلة." },
    { id: "l2q3", question: "A triglyceride is formed from glycerol plus:", options: ["1 fatty acid", "2 fatty acids", "3 fatty acids", "4 fatty acids"], correct: 2, explanation: "Glycerol + 3 fatty acids = triglyceride (mono = 1, di = 2), linked by ester bonds with loss of 3H2O.", explanationAr: "كلمة tri معناها ٣: جليسرول + ٣ أحماض دهنية = triglyceride. الأحادي (mono) بحمض واحد والثنائي (di) بحمضين." },
    { id: "l2q4", question: "The building block for most types of lipids is the:", options: ["Glycerol", "Fatty acid", "Steroid", "Phosphoric acid"], correct: 1, explanation: "The fatty acid — a carbon chain (usually 10-20 carbons) with methyl and acid ends — is the building block of most lipids.", explanationAr: "وحدة البناء لمعظم الليبيدات هي الحمض الدهني (fatty acid). الجليسرول هو العمود اللي بيرتبط عليه، لكنه مش وحدة البناء نفسها." },
    { id: "l2q5", question: "Which oil is a good source of MONOunsaturated fat?", options: ["Soybean oil", "Corn oil", "Olive oil", "Cottonseed oil"], correct: 2, explanation: "Olive, canola, sunflower and peanut oils are high in monounsaturated fats; soybean, corn and cottonseed oils are polyunsaturated sources.", explanationAr: "زيت الزيتون هو المثال الأشهر للأحادية غير المشبعة (mono)، ومعاه الكانولا والفول السوداني. أما الصويا والذرة وبذرة القطن فهي متعددة غير مشبعة (poly)." },
    { id: "l2q6", question: "Which of the following is high in saturated fat despite being a plant source?", options: ["Olive oil", "Avocado", "Coconut oil and palm oil", "Flaxseed"], correct: 2, explanation: "Coconut oil, palm oil and coconut milk are high in saturated fat even though they come from plants.", explanationAr: "استثناء مهم: زيت جوز الهند وزيت النخيل نباتيين لكنهم عاليين في الدهون المشبعة. مش كل نباتي يعني غير مشبع." },
    { id: "l2q7", question: "Hydrogenation is the process of:", options: ["Adding water to oils", "Adding hydrogen atoms to double bonds to harden vegetable oils", "Removing fatty acids from glycerol", "Oxidizing unsaturated fats"], correct: 1, explanation: "Hydrogenation adds hydrogen to some double bonds, hardening oils for margarine and bakery products — and forms trans fats.", explanationAr: "الهدرجة (hydrogenation) = إضافة هيدروجين للروابط المزدوجة عشان الزيت السائل يتصلّب ويبقى مارجرين. وهي العملية اللي بتكوّن الدهون المتحولة (trans)." },
    { id: "l2q8", question: "Trans fats are harmful mainly because they:", options: ["Lower LDL and raise HDL", "Raise LDL (bad) and lower HDL (good) cholesterol", "Provide too much energy", "Block vitamin absorption only"], correct: 1, explanation: "Trans fats increase LDL and lower HDL, causing artery clogging, type 2 diabetes and increased heart-disease risk.", explanationAr: "الدهون المتحولة أخطر نوع لأنها بتعمل الاتنين الوحشين معاً: ترفع LDL الضار وتخفض HDL النافع. أي اختيار بيقول العكس غلط فوراً." },
    { id: "l2q9", question: "Cis fats differ from trans fats in that cis fats have hydrogen atoms:", options: ["On opposite sides, straight chain, solid", "On the same side, bent chain, typically liquid", "Removed completely", "Replaced by oxygen"], correct: 1, explanation: "Cis = same side, bent, liquid, generally healthy. Trans = opposite sides, straight, solid, detrimental. Both are unsaturated.", explanationAr: "Cis = الهيدروجين على نفس الجانب فالسلسلة منحنية والدهن سائل وصحي عموماً. Trans = على جانبين متقابلين فالسلسلة مستقيمة وصلبة وضارة." },
    { id: "l2q10", question: "Rancidity of oil is caused by:", options: ["Hydrogenation", "Oxidation of unsaturated fatty acids by air oxygen", "Emulsification by bile salts", "Freezing"], correct: 1, explanation: "Rancidity is oxidation accelerated by heat, light and trace metals; it forms free radicals linked to cellular damage, diabetes and Alzheimer disease.", explanationAr: "التزنخ (rancidity) سببه أكسدة الأحماض الدهنية غير المشبعة بأكسجين الهواء، وبيسرّعه الحر والضوء. الهدرجة والاستحلاب عمليات تانية خالص." },
    { id: "l2q11", question: "Which are the essential fatty acids that must come from the diet?", options: ["Palmitic and oleic acids", "Linoleic (omega-6), linolenic (omega-3) and arachidonic acids", "Saturated fatty acids", "Trans fatty acids"], correct: 1, explanation: "EFAs cannot be synthesized: linoleic (omega-6), linolenic (omega-3) and arachidonic acids; needed for membranes and prostaglandins.", explanationAr: "الأحماض الدهنية الأساسية الجسم ما بيصنّعهاش: لينوليك (أوميغا-٦) ولينولينيك (أوميغا-٣) وأراكيدونيك. المشبعة والمتحولة مش أساسية أبداً." },
    { id: "l2q12", question: "In omega-3 fatty acids, the first double bond is between which carbons from the methyl end?", options: ["6th and 7th", "3rd and 4th", "9th and 10th", "1st and 2nd"], correct: 1, explanation: "Omega-3: double bond between carbons 3-4 from the methyl end. Omega-6: between carbons 6-7.", explanationAr: "الرقم في الاسم هو مكان الرابطة: أوميغا-٣ أول رابطة مزدوجة بين الكربون ٣ و٤ من طرف الميثيل، وأوميغا-٦ بين ٦ و٧." },
    { id: "l2q13", question: "Phospholipids are compound lipids containing fatty acids, glycerol and:", options: ["Protein", "Phosphoric acid", "Cholesterol", "Glucose"], correct: 1, explanation: "Phospholipids = fatty acids + glycerol + phosphoric acid + other substituents; e.g. lecithin in cell membranes.", explanationAr: "الفوسفوليبيد = أحماض دهنية + جليسرول + حمض فوسفوريك، زي الليسيثين في أغشية الخلايا. كلمة phospho في الاسم بتفضح حمض الفوسفوريك." },
    { id: "l2q14", question: "Which lipoprotein carries newly synthesised triglycerides from the liver to adipose tissue?", options: ["HDL", "LDL", "VLDL", "Chylomicron only"], correct: 2, explanation: "VLDL carry newly synthesised triglycerides from liver to adipose tissue; LDL is the bad and HDL the good lipoprotein.", explanationAr: "VLDL بينقل الدهون الثلاثية حديثة التصنيع من الكبد للنسيج الدهني. افتكر: V = من الكبد للتخزين، وHDL بيرجع بالدهون للكبد." },
    { id: "l2q15", question: "HDL is called good lipoprotein because it:", options: ["Carries fat to tissues", "Collects fat from cells and returns it to the liver", "Raises blood cholesterol", "Stores fat in adipose tissue"], correct: 1, explanation: "HDL collect fat molecules from cells/tissues and take them back to the liver; higher HDL correlates with less atherosclerosis.", explanationAr: "HDL هو «النافع» لأنه بيجمع الدهون من الخلايا والأنسجة ويرجعها للكبد للتخلص منها. عشان كده ارتفاعه بيحمي من تصلب الشرايين." },
    { id: "l2q16", question: "One gram of fat provides how much energy?", options: ["4 kcal", "7 kcal", "9 kcal", "2 kcal"], correct: 2, explanation: "Fat provides 9 kcal/g, more than double carbohydrate or protein (4 kcal/g).", explanationAr: "جرام الدهون = ٩ سعرات، أكتر من ضعف الكربوهيدرات والبروتين (٤). الرقم ٩ علامة الدهون دايماً." },
    { id: "l2q17", question: "Fats help the absorption of which vitamins?", options: ["B and C", "A, D, E and K", "Only vitamin C", "Only B12"], correct: 1, explanation: "Fats carry fat-soluble vitamins A, D, E and K into the body and help their intestinal absorption.", explanationAr: "الدهون بتحمل وتساعد امتصاص الفيتامينات الذائبة في الدهون: A وD وE وK. أما B وC فذائبة في الماء ومش محتاجة دهون." },
    { id: "l2q18", question: "Fat digestion in the small intestine depends on bile salts for ________ and pancreatic lipase for breakdown into free fatty acids and monoglycerides.", options: ["Hydrogenation", "Emulsification", "Oxidation", "Saponification"], correct: 1, explanation: "Bile salts (made in liver, stored in gallbladder) emulsify fat so pancreatic lipase can break triglycerides into free fatty acids + monoglycerides.", explanationAr: "أملاح الصفراء بتعمل استحلاب (emulsification): تكسّر قطرة الدهن الكبيرة لقطرات صغيرة عشان إنزيم pancreatic lipase يعرف يهضمها. الصفراء تستحلب، والليبيز يفكك." },
    { id: "l2q19", question: "The RDA of fat is 25-30% of total calories, with saturated fat less than ________ and total cholesterol less than 300 mg/day.", options: ["25%", "10%", "30%", "50%"], correct: 1, explanation: "Saturated fat should be less than 10% of calories and cholesterol less than 300 mg/day; in gallbladder disease total fat is reduced to 15%.", explanationAr: "إجمالي الدهون ٢٥–٣٠٪ من السعرات، والمشبعة أقل من ١٠٪، والكوليسترول أقل من ٣٠٠ مجم/يوم. ما تخلطش نسبة الإجمالي بنسبة المشبعة." },
    { id: "l2q20", question: "A lipid profile shows serum cholesterol 260 mg/dl on repeated values. This is classified as:", options: ["Normal (up to 200)", "Borderline (up to 239)", "Elevated (>240)", "Low"], correct: 2, explanation: "Cholesterol: normal up to 200, borderline up to 239, elevated if >240 mg/dl on repeated values. Triglycerides normal <180; TC/HDL high risk >6.", explanationAr: "كوليسترول الدم: طبيعي لحد ٢٠٠، وحدّي لحد ٢٣٩، ومرتفع لو فوق ٢٤٠ في قياسات متكررة. ٢٦٠ يعني مرتفع بوضوح." },
  ],
  matching: [
    {
      id: "l2m1",
      pairs: [
        { left: "VLDL", right: "Carries newly synthesised triglycerides from liver to adipose tissue" },
        { left: "LDL", right: "Bad lipoprotein linked to atherosclerosis progression" },
        { left: "HDL", right: "Good lipoprotein returning fat from tissues to the liver" },
        { left: "Linoleic acid", right: "Essential omega-6 fatty acid" },
        { left: "Pancreatic lipase", right: "Breaks triglycerides into free fatty acids and monoglycerides" },
      ],
    },
  ],
  fillBlanks: [
    { id: "l2f1", sentence: "One gram of fat provides ________ kilocalories.", answer: "9", hint: "more than double carbohydrate" },
    { id: "l2f2", sentence: "Glycerol plus three fatty acids forms a ________.", answer: "triglyceride", hint: "tri- means three" },
    { id: "l2f3", sentence: "Bile salts ________ dietary fat in the small intestine so pancreatic lipase can act on it.", answer: "emulsify", hint: "break large droplets into an emulsion" },
    { id: "l2f4", sentence: "The RDA of fat is ________ percent of total calories.", answer: "25-30", hint: "a range ending at thirty" },
    { id: "l2f5", sentence: "Trans fats increase ________ cholesterol and lower HDL cholesterol.", answer: "LDL", hint: "the bad lipoprotein" },
  ],
};
