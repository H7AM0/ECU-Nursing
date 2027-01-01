import type { SubjectContent } from "./subjectContent";

/**
 * Chinese Language (PU201) — exam Tuesday 5 January 2027.
 * Built from the real LMS lectures HSK1 L1-L7 (files 0-9; L1 duplicated
 * x3, L5 image-only PDF read visually) + the doctor's own review file
 * 练习一 (file 5), whose highlighted answers are reproduced in
 * doctorRevision ONLY. Topic 8 is memorization by radicals (بصمجة).
 * Picture matching/flashcards use emoji picture cards for the doctor's
 * picture vocabulary (original review photos are not copied as assets).
 * NOTE: doctor review Q3 is flawed in the source (highlights 同学 for
 * "student"); flagged in that question's explanation and gapsAr.
 */
export const chineseContent: SubjectContent = {
  "id": "chinese",
  "overviewAr": "امتحان الصيني (PU201) يوم الثلاثاء 5 يناير. المحتوى هنا مبني على محاضرات الـ LMS الحقيقية HSK1 من الدرس 1 لحد 7 بترتيب الجرد؛ عنوانا الدرس 3 والدرس 7 غير مقروءين في المصدر ومش معاد بناؤهما [تحتاج تأكيد]. وبعده موضوع بصمجة بالجذور والمكوّنات منفصل عن الدروس. ⭐ مراجعة الدكتور (练习一) موجودة كاملة في تبويب «مراجعة الدكتور» بأسئلة الدكتور نفسه وإجاباته المظللة في الملف — ابدأ بيها، وبعدين اتدرب على توصيل الصور والفلاش كاردز (صورة ← كلمة صينية) لأن ده نوع سؤال أساسي في المراجعة.",
  "topics": [
    {
      "id": 1,
      "title": "Lesson 1 · 你好 Hello & Pinyin",
      "arabicTitle": "الدرس 1 · التحية والـ pinyin والنغمات",
      "color": "rose",
      "icon": "👋",
      "mindMap": [
        {
          "label": "⭐ 你好 (nǐ hǎo) — Hello",
          "arabic": "مرحبًا / أهلًا",
          "children": [
            {
              "label": "你 (nǐ) — You",
              "arabic": "أنتَ / أنتِ"
            },
            {
              "label": "好 (hǎo) — Good / fine",
              "arabic": "كويس / طيب — بصمجة: ست 女 + طفل 子 = 好"
            },
            {
              "label": "你好吗？(nǐ hǎo ma?) — How are you?",
              "arabic": "إزيك؟ / عامل إيه؟"
            }
          ]
        },
        {
          "label": "⭐ 您 (nín) — You (polite)",
          "arabic": "حضرتك (للاحترام)",
          "children": [
            {
              "label": "您好 (nín hǎo) — Hello (polite)",
              "arabic": "أهلًا بحضرتك"
            },
            {
              "label": "你们 (nǐmen) — You (plural)",
              "arabic": "أنتم"
            },
            {
              "label": "我很好 (wǒ hěn hǎo) — I am very well",
              "arabic": "أنا كويس جدًا"
            }
          ]
        },
        {
          "label": "⭐ 对不起 (duìbuqǐ) — Sorry",
          "arabic": "آسف / عذرًا",
          "children": [
            {
              "label": "没关系 (méi guānxi) — It's okay",
              "arabic": "مفيش مشكلة / لا بأس"
            },
            {
              "label": "再见 (zàijiàn) — Goodbye",
              "arabic": "مع السلامة"
            },
            {
              "label": "很 (hěn) — Very",
              "arabic": "جدًا / أوي"
            }
          ]
        },
        {
          "label": "拼音 (pīnyīn) — Pinyin",
          "arabic": "نظام كتابة النطق بالحروف اللاتينية — وتحت كلمات صور من الدرس",
          "children": [
            {
              "label": "汉语 (Hànyǔ) — Chinese language",
              "arabic": "اللغة الصينية"
            },
            {
              "label": "猫 (māo) — Cat",
              "arabic": "قطة — شمالها مكوّن الحيوان 犭 ويمينها 苗 (miáo) للصوت"
            },
            {
              "label": "鱼 (yú) — Fish",
              "arabic": "سمكة — رسمة سمكة: راس فوق وديل تحت 灬"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "你 (nǐ)",
          "termB": "您 (nín)",
          "arabicA": "أنت (عادي)",
          "arabicB": "حضرتك (احترام)",
          "rows": [
            {
              "aspect": "Used with",
              "termA": "Friends, classmates, people your age",
              "termB": "Teacher, older people, formal situations",
              "arabicAspect": "بيتقال لمين",
              "arabicTermA": "صحابك وزمايلك واللي في سنك",
              "arabicTermB": "الدكتور والكبار والمواقف الرسمية"
            },
            {
              "aspect": "Character",
              "termA": "你 = 亻(person) + 尔",
              "termB": "您 = 你 + 心 (heart) underneath",
              "arabicAspect": "شكل الحرف",
              "arabicTermA": "你 = شخص 亻 + 尔",
              "arabicTermB": "您 = 你 وتحتها قلب 心"
            },
            {
              "aspect": "Trap",
              "termA": "Same meaning, different respect level",
              "termB": "Doctor's review Q5 asks its pinyin: nín",
              "arabicAspect": "الفخ",
              "arabicTermA": "نفس المعنى، الفرق في الاحترام بس",
              "arabicTermB": "سؤال 5 في مراجعة الدكتور بيسأل عن نطقها: nín"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh1-1",
          "question": "What does 你好 (nǐ hǎo) mean?",
          "options": [
            "Goodbye",
            "Sorry",
            "Hello",
            "Thank you"
          ],
          "correct": 2,
          "explanation": "你 = you, 好 = good → 你好 = hello.",
          "explanationAr": "ليه صح؟ 你 يعني أنت و好 يعني كويس، فالتحية «مرحبًا». تعرفها إزاي؟ 好 = ست 女 + طفل 子. الفخ: 再见 هي مع السلامة."
        },
        {
          "id": "zh1-2",
          "question": "Which word is the polite 'you' (for a teacher)?",
          "options": [
            "您 (nín)",
            "你 (nǐ)",
            "我 (wǒ)",
            "他 (tā)"
          ],
          "correct": 0,
          "explanation": "您 (nín) is the polite form of 你.",
          "explanationAr": "ليه صح؟ 您 (nín) هي «حضرتك» للاحترام. تعرفها إزاي؟ تحتها قلب 心 — الاحترام من القلب. الفخ: 你 العادية للصحاب."
        },
        {
          "id": "zh1-3",
          "question": "A: 对不起！ B: … (the reply in the doctor's review)",
          "options": [
            "谢谢",
            "你好",
            "再见",
            "没关系"
          ],
          "correct": 3,
          "explanation": "没关系 (méi guānxi) = it's okay — the reply to an apology.",
          "explanationAr": "ليه صح؟ الرد على الاعتذار 对不起 هو 没关系 (مفيش مشكلة). تعرفها إزاي؟ 没 يعني مفيش. الفخ: 不客气 دي رد على الشكر، مش الاعتذار."
        },
        {
          "id": "zh1-4",
          "question": "What is the pinyin of 您?",
          "options": [
            "nǐ",
            "nín",
            "nǐmen",
            "hěn"
          ],
          "correct": 1,
          "explanation": "您 is read nín (2nd tone).",
          "explanationAr": "ليه صح؟ 您 نطقها nín بالنغمة التانية الطالعة. تعرفها إزاي؟ زي 你 بس آخرها n. الفخ: nǐ دي 你 العادية."
        },
        {
          "id": "zh1-5",
          "question": "你们 (nǐmen) means…",
          "options": [
            "We",
            "They",
            "I",
            "You (plural)"
          ],
          "correct": 3,
          "explanation": "你 + 们 (plural) = 你们, you plural.",
          "explanationAr": "ليه صح؟ 们 علامة جمع، فـ 你们 = «أنتم». تعرفها إزاي؟ 们 شمالها شخص 亻. الفخ: 我们 نحن، و他们 هم."
        },
        {
          "id": "zh1-6",
          "question": "Which character means 'cat'?",
          "options": [
            "鱼",
            "马",
            "猫",
            "姐"
          ],
          "correct": 2,
          "explanation": "猫 (māo) = cat; 鱼 (yú) = fish, 马 (mǎ) = horse.",
          "explanationAr": "ليه صح؟ 猫 (māo) معناها قطة. تعرفها إزاي؟ شمالها مكوّن الحيوان 犭. الفخ: 鱼 سمكة، و马 حصان — كلهم من أمثلة الدرس الأول."
        },
        {
          "id": "zh1-7",
          "question": "我很好 (wǒ hěn hǎo) means…",
          "options": [
            "I am a student",
            "I am very well",
            "How are you?",
            "See you tomorrow"
          ],
          "correct": 1,
          "explanation": "我 I + 很 very + 好 good = I am very well.",
          "explanationAr": "ليه صح؟ 很 يعني جدًا و好 كويس، فالجملة «أنا كويس جدًا». تعرفها إزاي؟ هي الرد على 你好吗؟ الفخ: 你好吗؟ هي السؤال نفسه."
        },
        {
          "id": "zh1-8",
          "question": "再见 (zàijiàn) means…",
          "options": [
            "Goodbye",
            "Hello",
            "Sorry",
            "It's okay"
          ],
          "correct": 0,
          "explanation": "再 again + 见 see = see you again = goodbye.",
          "explanationAr": "ليه صح؟ 再 يعني تاني و见 يعني يشوف، فالمعنى «نشوفك تاني» = مع السلامة. الفخ: 你好 تحية اللقاء، مش الوداع."
        }
      ],
      "matching": [
        {
          "id": "zh1-m1",
          "pairs": [
            {
              "left": "🐱",
              "right": "猫 (māo)"
            },
            {
              "left": "🐟",
              "right": "鱼 (yú)"
            },
            {
              "left": "✋",
              "right": "手 (shǒu)"
            },
            {
              "left": "🌸",
              "right": "花 (huā)"
            },
            {
              "left": "🐑",
              "right": "羊 (yáng)"
            }
          ],
          "instructionAr": "وصّل كل صورة بالكلمة الصينية الصح (الحرف + الـ pinyin) — زي سؤال الـ matching بالصور في مراجعة الدكتور 🖼️"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh1-f1",
          "sentence": "________好！(Hello! — nǐ)",
          "answer": "你",
          "hint": "nǐ = you"
        },
        {
          "id": "zh1-f2",
          "sentence": "对不________。(Sorry. — qǐ)",
          "answer": "起",
          "hint": "qǐ, last character of duìbuqǐ"
        },
        {
          "id": "zh1-f3",
          "sentence": "没关________。(It's okay. — xi)",
          "answer": "系",
          "hint": "xi, last character of méi guānxi"
        },
        {
          "id": "zh1-f4",
          "sentence": "________见！(Goodbye! — zài)",
          "answer": "再",
          "hint": "zài = again"
        }
      ]
    },
    {
      "id": 2,
      "title": "Lesson 2 · 谢谢 Thank You",
      "arabicTitle": "الدرس 2 · الشكر والرد عليه",
      "color": "amber",
      "icon": "🙏",
      "mindMap": [
        {
          "label": "⭐ 谢谢 (xièxie) — Thank you",
          "arabic": "شكرًا",
          "children": [
            {
              "label": "谢谢你 (xièxie nǐ) — Thank you (to you)",
              "arabic": "شكرًا ليك"
            },
            {
              "label": "不谢 (búxiè) — Don't mention it",
              "arabic": "العفو / مفيش شكر"
            },
            {
              "label": "不客气 (bú kèqi) — You're welcome",
              "arabic": "العفو / لا شكر على واجب"
            }
          ]
        },
        {
          "label": "不 (bù) — Not / no",
          "arabic": "لا / مش (للنفي)",
          "children": [
            {
              "label": "不好 (bù hǎo) — Not good",
              "arabic": "مش كويس"
            },
            {
              "label": "不是 (bú shì) — Is not",
              "arabic": "مش / ليس"
            },
            {
              "label": "不会 (bú huì) — Cannot (learned skill)",
              "arabic": "مش بيعرف / لا يستطيع"
            }
          ]
        },
        {
          "label": "口 (kǒu) — Mouth",
          "arabic": "بُق / فم — مربع صغير = بُق مفتوح",
          "children": [
            {
              "label": "日 (rì) — Sun / day",
              "arabic": "شمس / يوم — مربع وجواه خط = شمس"
            },
            {
              "label": "山 (shān) — Mountain",
              "arabic": "جبل — تلات قمم طالعين من خط الأرض"
            },
            {
              "label": "小 (xiǎo) — Small",
              "arabic": "صغير — خطوط قصيرة حوالين خط في النص"
            }
          ]
        },
        {
          "label": "人 (rén) — Person",
          "arabic": "شخص / إنسان — رجلين ماشيين",
          "children": [
            {
              "label": "大 (dà) — Big",
              "arabic": "كبير — شخص فاتح دراعاته على الآخر"
            },
            {
              "label": "出 (chū) — To go out",
              "arabic": "يخرج — جبل فوق جبل وطالع لفوق"
            },
            {
              "label": "家 (jiā) — Home / family",
              "arabic": "بيت / عيلة — سقف 宀 وتحته خنزير 豕 (ثروة البيت زمان)"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "不谢 (búxiè)",
          "termB": "不客气 (bú kèqi)",
          "arabicA": "العفو (قصيرة)",
          "arabicB": "العفو (أطول وأرسم)",
          "rows": [
            {
              "aspect": "Both mean",
              "termA": "You're welcome / don't mention it",
              "termB": "You're welcome / don't mention it",
              "arabicAspect": "الاتنين معناهم",
              "arabicTermA": "العفو",
              "arabicTermB": "العفو"
            },
            {
              "aspect": "Literal meaning",
              "termA": "不 + 谢 = 'don't thank (me)' — short, casual",
              "termB": "不 + 客气 (stand on ceremony) = 'don't be so polite' — fuller, polite",
              "arabicAspect": "المعنى الحرفي",
              "arabicTermA": "不+谢 = «متشكرش» — قصيرة وعادية",
              "arabicTermB": "不+客气 = «متتكلفش» — أطول وأرسم"
            },
            {
              "aspect": "Trap",
              "termA": "Doctor's review Q12 marks 不谢 as the answer",
              "termB": "Not the reply to 对不起 (sorry) — that is 没关系",
              "arabicAspect": "الفخ",
              "arabicTermA": "سؤال 12 في المراجعة معلّم 不谢 هي الإجابة",
              "arabicTermB": "مش رد على الاعتذار — رد الاعتذار 没关系"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh2-1",
          "question": "What is the pinyin of 谢谢?",
          "options": [
            "xièxie",
            "nǐ hǎo",
            "zàijiàn",
            "duìbuqǐ"
          ],
          "correct": 0,
          "explanation": "谢谢 = xièxie, thank you.",
          "explanationAr": "ليه صح؟ 谢谢 نطقها xièxie. تعرفها إزاي؟ الحرف متكرر مرتين وشماله مكوّن الكلام 讠. الفخ: duìbuqǐ دي 对不起 (آسف)."
        },
        {
          "id": "zh2-2",
          "question": "A: 谢谢！ B: … (as marked in the doctor's review)",
          "options": [
            "没关系",
            "你好",
            "对不起",
            "不谢"
          ],
          "correct": 3,
          "explanation": "不谢 (búxiè) = don't mention it.",
          "explanationAr": "ليه صح؟ 不谢 معناها حرفيًا «متشكرش» = العفو. تعرفها إزاي؟ 不 (لا) + 谢 (شكر). الفخ: 没关系 رد الاعتذار، مش رد الشكر في المراجعة."
        },
        {
          "id": "zh2-3",
          "question": "不客气 (bú kèqi) means…",
          "options": [
            "Sorry",
            "You're welcome",
            "Goodbye",
            "Hello"
          ],
          "correct": 1,
          "explanation": "不客气 = you're welcome.",
          "explanationAr": "ليه صح؟ 不客气 معناها «العفو». تعرفها إزاي؟ بتبدأ بـ 不. الفخ: 对不起 هي آسف."
        },
        {
          "id": "zh2-4",
          "question": "口 (kǒu) means…",
          "options": [
            "Sun",
            "Mountain",
            "Person",
            "Mouth"
          ],
          "correct": 3,
          "explanation": "口 is a picture of an open mouth.",
          "explanationAr": "ليه صح؟ 口 رسمة بُق مفتوح (مربع صغير). تعرفها إزاي؟ موجودة في 叫 و吗 وكلمة عدّ العيلة 口. الفخ: 日 شمس وفيها خط في النص."
        },
        {
          "id": "zh2-5",
          "question": "Which character means 'small'?",
          "options": [
            "大",
            "山",
            "小",
            "出"
          ],
          "correct": 2,
          "explanation": "小 (xiǎo) = small; 大 (dà) = big.",
          "explanationAr": "ليه صح؟ 小 (xiǎo) صغير. تعرفها إزاي؟ خطوطها قصيرة وصغيرة. الفخ: 大 عكسها — شخص فاتح دراعاته = كبير."
        },
        {
          "id": "zh2-6",
          "question": "不是 (bú shì) means…",
          "options": [
            "Is",
            "Is not",
            "Thank you",
            "Can"
          ],
          "correct": 1,
          "explanation": "不 + 是 = is not.",
          "explanationAr": "ليه صح؟ 不 بتنفي 是 فتبقى «مش/ليس». تعرفها إزاي؟ 我不是老师 = أنا مش مدرّس. الفخ: 是 لوحدها معناها يكون."
        },
        {
          "id": "zh2-7",
          "question": "日 (rì) means…",
          "options": [
            "Sun / day",
            "Moon",
            "Mouth",
            "Mountain"
          ],
          "correct": 0,
          "explanation": "日 = sun/day; 月 = moon/month.",
          "explanationAr": "ليه صح؟ 日 شمس/يوم. تعرفها إزاي؟ مربع وفيه خط أفقي. الفخ: 月 قمر/شهر وشكلها هلال بخطين."
        }
      ],
      "matching": [
        {
          "id": "zh2-m1",
          "pairs": [
            {
              "left": "谢谢 (xièxie)",
              "right": "Thank you — شكرًا"
            },
            {
              "left": "不谢 (búxiè)",
              "right": "You're welcome — العفو"
            },
            {
              "left": "口 (kǒu)",
              "right": "Mouth — بُق"
            },
            {
              "left": "山 (shān)",
              "right": "Mountain — جبل"
            },
            {
              "left": "大 (dà)",
              "right": "Big — كبير"
            }
          ],
          "instructionAr": "وصّل كل كلمة صينية بمعناها — اضغط على الكلمة وبعدين على معناها 👆"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh2-f1",
          "sentence": "________谢！(Thank you! — xiè)",
          "answer": "谢",
          "hint": "the character is repeated"
        },
        {
          "id": "zh2-f2",
          "sentence": "不________气。(You're welcome. — kè)",
          "answer": "客",
          "hint": "kè, middle character of bú kèqi"
        },
        {
          "id": "zh2-f3",
          "sentence": "我________是老师。(I am not a teacher. — bú)",
          "answer": "不",
          "hint": "bù = not"
        },
        {
          "id": "zh2-f4",
          "sentence": "________谢。(Don't mention it. — bú)",
          "answer": "不",
          "hint": "bù + 谢"
        }
      ]
    },
    {
      "id": 3,
      "title": "Lesson 3 · 你叫什么名字？ Your Name & Countries",
      "arabicTitle": "الدرس 3 · اسمك إيه؟ والدول والجنسيات",
      "color": "purple",
      "icon": "🪪",
      "mindMap": [
        {
          "label": "⭐ 你叫什么名字？(nǐ jiào shénme míngzi?)",
          "arabic": "اسمك إيه؟",
          "children": [
            {
              "label": "叫 (jiào) — To be called",
              "arabic": "يُسمّى / اسمه"
            },
            {
              "label": "什么 (shénme) — What",
              "arabic": "إيه / ماذا"
            },
            {
              "label": "名字 (míngzi) — Name",
              "arabic": "اسم"
            }
          ]
        },
        {
          "label": "⭐ 我是学生 (wǒ shì xuésheng)",
          "arabic": "أنا طالب",
          "children": [
            {
              "label": "是 (shì) — To be (is/am/are)",
              "arabic": "يكون"
            },
            {
              "label": "老师 (lǎoshī) — Teacher",
              "arabic": "مدرّس / أستاذ — 老 كبير ومحترم + 师"
            },
            {
              "label": "学生 (xuésheng) — Student",
              "arabic": "طالب — 学 فوقها مكوّن التعلم وتحت 子 طفل"
            }
          ]
        },
        {
          "label": "⭐ 中国 (Zhōngguó) — China",
          "arabic": "الصين",
          "children": [
            {
              "label": "美国 (Měiguó) — America / USA",
              "arabic": "أمريكا — 美 جميل + 国 دولة"
            },
            {
              "label": "英国 (Yīngguó) — Britain / UK",
              "arabic": "بريطانيا / إنجلترا"
            },
            {
              "label": "埃及 (Āijí) — Egypt",
              "arabic": "مصر"
            }
          ]
        },
        {
          "label": "韩国 (Hánguó) — South Korea",
          "arabic": "كوريا الجنوبية",
          "children": [
            {
              "label": "新加坡 (Xīnjiāpō) — Singapore",
              "arabic": "سنغافورة"
            },
            {
              "label": "国 (guó) — Country",
              "arabic": "دولة / بلد — كنز 玉 جوه حدود الدولة"
            },
            {
              "label": "中国人 (Zhōngguórén) — Chinese person",
              "arabic": "شخص صيني"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "叫 (jiào)",
          "termB": "是 (shì)",
          "arabicA": "اسمه / يُسمّى",
          "arabicB": "يكون",
          "rows": [
            {
              "aspect": "Used before",
              "termA": "A name: 我叫李月 (my name is Lǐyuè)",
              "termB": "A job/nationality: 我是学生 (I am a student)",
              "arabicAspect": "بييجي قبل",
              "arabicTermA": "الاسم: 我叫李月 اسمي لي يويه",
              "arabicTermB": "الشغلانة/الجنسية: 我是学生 أنا طالب"
            },
            {
              "aspect": "Question",
              "termA": "你叫什么名字？(What's your name?)",
              "termB": "你是老师吗？(Are you a teacher?)",
              "arabicAspect": "السؤال",
              "arabicTermA": "你叫什么名字؟ اسمك إيه؟",
              "arabicTermB": "你是老师吗؟ أنت مدرّس؟"
            },
            {
              "aspect": "Trap",
              "termA": "Doctor's review Q7: 我是学生, not 我叫学生",
              "termB": "Q13 expects 我叫李月 (叫 + name)",
              "arabicAspect": "الفخ",
              "arabicTermA": "سؤال 7: 我是学生 مش 我叫学生",
              "arabicTermB": "سؤال 13 عايز 我叫李月 لأن 叫 بتيجي قبل الاسم"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh3-1",
          "question": "你叫什么名字？ means…",
          "options": [
            "Where are you from?",
            "Are you a teacher?",
            "How are you?",
            "What's your name?"
          ],
          "correct": 3,
          "explanation": "叫 be called + 什么 what + 名字 name = what's your name?",
          "explanationAr": "ليه صح؟ 名字 يعني اسم و什么 يعني إيه. تعرفها إزاي؟ أي سؤال فيه 名字 يبقى عن الاسم. الفخ: 你是哪国人؟ دي سؤال الجنسية."
        },
        {
          "id": "zh3-2",
          "question": "How do you say 'teacher'?",
          "options": [
            "朋友 (péngyou)",
            "老师 (lǎoshī)",
            "同学 (tóngxué)",
            "学生 (xuésheng)"
          ],
          "correct": 1,
          "explanation": "老师 (lǎoshī) = teacher.",
          "explanationAr": "ليه صح؟ 老师 معناها مدرّس. تعرفها إزاي؟ 老 يعني كبير/محترم. الفخ: 学生 طالب و同学 زميل دراسة — التلاتة بييجوا مع بعض في المراجعة."
        },
        {
          "id": "zh3-3",
          "question": "How do you say 'student'? (the real word)",
          "options": [
            "同学 (tóngxué)",
            "朋友 (péngyou)",
            "老师 (lǎoshī)",
            "学生 (xuésheng)"
          ],
          "correct": 3,
          "explanation": "学生 (xuésheng) = student. 同学 = classmate.",
          "explanationAr": "ليه صح؟ 学生 هي طالب (学 = يتعلم). تعرفها إزاي؟ 学 فيها مكوّن التعلم. الفخ: سؤال 3 في ملف المراجعة معلّم 同学، بس 同学 معناها زميل دراسة مش طالب — احفظ الصح: 学生."
        },
        {
          "id": "zh3-4",
          "question": "我是埃及人 (wǒ shì Āijírén) means…",
          "options": [
            "I am Chinese",
            "I am American",
            "I am Egyptian",
            "I am a teacher"
          ],
          "correct": 2,
          "explanation": "埃及 = Egypt, + 人 = Egyptian person.",
          "explanationAr": "ليه صح؟ 埃及 مصر و人 شخص، فالجملة «أنا مصري». تعرفها إزاي؟ دولة + 人 = جنسية. الفخ: 中国人 صيني و美国人 أمريكي."
        },
        {
          "id": "zh3-5",
          "question": "韩国 (Hánguó) means…",
          "options": [
            "China",
            "South Korea",
            "America",
            "Singapore"
          ],
          "correct": 1,
          "explanation": "韩国 = South Korea.",
          "explanationAr": "ليه صح؟ 韩国 كوريا الجنوبية. تعرفها إزاي؟ آخرها 国 (دولة) زي أغلب الدول. الفخ: 中国 الصين — أول حرف مختلف."
        },
        {
          "id": "zh3-6",
          "question": "吗 (ma) at the end of a sentence…",
          "options": [
            "Makes it a yes/no question",
            "Means 'name'",
            "Means 'not'",
            "Means 'very'"
          ],
          "correct": 0,
          "explanation": "吗 turns a statement into a yes/no question: 你是老师吗？",
          "explanationAr": "ليه صح؟ 吗 في آخر الجملة بتحوّلها لسؤال أيوه/لا. تعرفها إزاي؟ شمالها بُق 口. الفخ: 什么 هي كلمة السؤال «إيه»، مش 吗."
        },
        {
          "id": "zh3-7",
          "question": "李月是中国人 (Lǐyuè shì Zhōngguórén) means…",
          "options": [
            "Lǐyuè is called China",
            "Lǐyuè is a teacher",
            "Lǐyuè is Chinese",
            "Lǐyuè is Egyptian"
          ],
          "correct": 2,
          "explanation": "是 + 中国人 = is a Chinese person.",
          "explanationAr": "ليه صح؟ 是 قبل الجنسية 中国人. تعرفها إزاي؟ دولة + 人. الفخ: 叫 بتيجي قبل الاسم بس."
        },
        {
          "id": "zh3-8",
          "question": "Which word means 'name'?",
          "options": [
            "名字 (míngzi)",
            "什么 (shénme)",
            "老师 (lǎoshī)",
            "朋友 (péngyou)"
          ],
          "correct": 0,
          "explanation": "名字 (míngzi) = name.",
          "explanationAr": "ليه صح؟ 名字 معناها اسم. تعرفها إزاي؟ 名 فوقها 夕 وتحتها 口. الفخ: 什么 معناها إيه/ماذا."
        }
      ],
      "matching": [
        {
          "id": "zh3-m1",
          "pairs": [
            {
              "left": "🇨🇳",
              "right": "中国 (Zhōngguó)"
            },
            {
              "left": "🇺🇸",
              "right": "美国 (Měiguó)"
            },
            {
              "left": "🇬🇧",
              "right": "英国 (Yīngguó)"
            },
            {
              "left": "👩‍🏫",
              "right": "老师 (lǎoshī)"
            },
            {
              "left": "🧑‍🎓",
              "right": "学生 (xuésheng)"
            }
          ],
          "instructionAr": "وصّل كل صورة بالكلمة الصينية الصح (الحرف + الـ pinyin) — زي سؤال الـ matching بالصور في مراجعة الدكتور 🖼️"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh3-f1",
          "sentence": "你________什么名字？(What's your name? — jiào)",
          "answer": "叫",
          "hint": "jiào = to be called"
        },
        {
          "id": "zh3-f2",
          "sentence": "我________学生。(I am a student. — shì)",
          "answer": "是",
          "hint": "shì = to be"
        },
        {
          "id": "zh3-f3",
          "sentence": "你是老师________？(Are you a teacher? — ma)",
          "answer": "吗",
          "hint": "ma = yes/no question particle"
        },
        {
          "id": "zh3-f4",
          "sentence": "我是埃及________。(I am Egyptian. — rén)",
          "answer": "人",
          "hint": "rén = person"
        }
      ]
    },
    {
      "id": 4,
      "title": "Lesson 4 · 她是我的汉语老师 Who / Which / 的 / 呢",
      "arabicTitle": "الدرس 4 · مين؟ أنهي؟ و的 و呢",
      "color": "orange",
      "icon": "👩‍🏫",
      "mindMap": [
        {
          "label": "⭐ 她是我的汉语老师",
          "arabic": "هي مدرّسة الصيني بتاعتي",
          "children": [
            {
              "label": "她 (tā) — She / her",
              "arabic": "هي"
            },
            {
              "label": "他 (tā) — He / him",
              "arabic": "هو"
            },
            {
              "label": "汉语 (Hànyǔ) — Chinese language",
              "arabic": "اللغة الصينية"
            }
          ]
        },
        {
          "label": "⭐ 谁 (shuí) — Who",
          "arabic": "مين؟ (بتتنطق shuí، وساعات shéi في الكلام اليومي)",
          "children": [
            {
              "label": "她是谁？(tā shì shuí?) — Who is she?",
              "arabic": "هي مين؟"
            },
            {
              "label": "哪 (nǎ) — Which",
              "arabic": "أنهي؟ / أي؟"
            },
            {
              "label": "你是哪国人？(nǐ shì nǎ guó rén?) — Where are you from?",
              "arabic": "أنت من أنهي بلد؟"
            }
          ]
        },
        {
          "label": "⭐ 同学 (tóngxué) — Classmate",
          "arabic": "زميل دراسة",
          "children": [
            {
              "label": "朋友 (péngyou) — Friend",
              "arabic": "صديق / صاحب"
            },
            {
              "label": "我们是同学 (wǒmen shì tóngxué)",
              "arabic": "إحنا زمايل دراسة"
            },
            {
              "label": "中国朋友 (Zhōngguó péngyou)",
              "arabic": "صديق صيني"
            }
          ]
        },
        {
          "label": "的 (de) — Possessive particle",
          "arabic": "بتاع / الخاص بـ (للملكية)",
          "children": [
            {
              "label": "我的老师 (wǒ de lǎoshī) — My teacher",
              "arabic": "المدرّس بتاعي"
            },
            {
              "label": "呢 (ne) — And …? (follow-up)",
              "arabic": "و…؟ (سؤال متابعة)"
            },
            {
              "label": "你呢？(nǐ ne?) — And you?",
              "arabic": "وأنت؟"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "他 (tā)",
          "termB": "她 (tā)",
          "arabicA": "هو",
          "arabicB": "هي",
          "rows": [
            {
              "aspect": "Pinyin + example",
              "termA": "tā — same sound: 他是老师 (he is a teacher)",
              "termB": "tā — same sound: 她是老师 (she is a teacher)",
              "arabicAspect": "النطق + مثال",
              "arabicTermA": "tā نفس النطق: 他是老师 هو مدرّس",
              "arabicTermB": "tā نفس النطق: 她是老师 هي مدرّسة"
            },
            {
              "aspect": "Left side",
              "termA": "亻= person radical → he",
              "termB": "女 = woman radical → she",
              "arabicAspect": "الجزء الشمال",
              "arabicTermA": "亻 شخص = هو",
              "arabicTermB": "女 ست = هي"
            },
            {
              "aspect": "Plural",
              "termA": "他们 (tāmen) — they (men/mixed)",
              "termB": "她们 (tāmen) — they (women)",
              "arabicAspect": "الجمع",
              "arabicTermA": "他们 هم (رجالة/مختلط)",
              "arabicTermB": "她们 هنّ (ستات)"
            },
            {
              "aspect": "Trap",
              "termA": "Sound cannot tell them apart — look at the left radical",
              "termB": "Same right side 也 in both",
              "arabicAspect": "الفخ",
              "arabicTermA": "النطق مش هيفرّق — بص على الشمال",
              "arabicTermB": "اليمين 也 واحد في الاتنين"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh4-1",
          "question": "她 (tā) refers to…",
          "options": [
            "He",
            "She",
            "You",
            "We"
          ],
          "correct": 1,
          "explanation": "她 with 女 (woman) = she.",
          "explanationAr": "ليه صح؟ 她 شمالها 女 (ست) فمعناها هي. تعرفها إزاي؟ بص على الجزء الشمال دايمًا. الفخ: 他 نطقه tā برضه بس معناه هو."
        },
        {
          "id": "zh4-2",
          "question": "她是谁？(tā shì shuí?) means…",
          "options": [
            "Where is she from?",
            "What's her name?",
            "Is she a teacher?",
            "Who is she?"
          ],
          "correct": 3,
          "explanation": "谁 = who.",
          "explanationAr": "ليه صح؟ 谁 معناها مين. تعرفها إزاي؟ شمالها كلام 讠 ويمينها 隹. الفخ: 哪 معناها أنهي، مش مين."
        },
        {
          "id": "zh4-3",
          "question": "你是哪国人？ means…",
          "options": [
            "What's your name?",
            "Are you Chinese?",
            "Which country are you from?",
            "Who are you?"
          ],
          "correct": 2,
          "explanation": "哪 which + 国 country + 人 person = which country are you from?",
          "explanationAr": "ليه صح؟ 哪国 يعني أنهي بلد. تعرفها إزاي؟ الرد بيكون دولة + 人 زي 我是埃及人. الفخ: 你叫什么名字؟ سؤال الاسم."
        },
        {
          "id": "zh4-4",
          "question": "我的汉语老师 means…",
          "options": [
            "My Chinese friend",
            "My Chinese teacher",
            "I teach Chinese",
            "My classmate"
          ],
          "correct": 1,
          "explanation": "我 + 的 (possessive) + 汉语老师 = my Chinese teacher.",
          "explanationAr": "ليه صح؟ 的 بتربط المالك بالحاجة: 我的 = بتاعي. تعرفها إزاي؟ 的 بين الضمير والاسم. الفخ: 同学 زميل، مش مدرّس."
        },
        {
          "id": "zh4-5",
          "question": "How do you say 'classmate'?",
          "options": [
            "同学 (tóngxué)",
            "朋友 (péngyou)",
            "老师 (lǎoshī)",
            "学生 (xuésheng)"
          ],
          "correct": 0,
          "explanation": "同学 (tóngxué) = classmate.",
          "explanationAr": "ليه صح؟ 同学 زميل دراسة (同 = نفس/مع بعض + 学 = تعلم). تعرفها إزاي؟ اللي بيتعلم معاك. الفخ: 学生 طالب عمومًا، و朋友 صديق."
        },
        {
          "id": "zh4-6",
          "question": "我是埃及人。你呢？ — 你呢？ means…",
          "options": [
            "Who are you?",
            "Are you Egyptian?",
            "And you?",
            "What's your name?"
          ],
          "correct": 2,
          "explanation": "呢 asks the same question back: and you?",
          "explanationAr": "ليه صح؟ 呢 بترجع نفس السؤال: وأنت؟ تعرفها إزاي؟ بتيجي بعد اسم/ضمير في آخر الجملة. الفخ: 吗 سؤال أيوه/لا جديد، مش متابعة."
        },
        {
          "id": "zh4-7",
          "question": "他们是埃及人 means…",
          "options": [
            "They are Egyptian",
            "They (women) are Egyptian",
            "We are Egyptian",
            "She is Egyptian"
          ],
          "correct": 0,
          "explanation": "他们 = they; 埃及人 = Egyptian.",
          "explanationAr": "ليه صح؟ 他们 هم (جمع). تعرفها إزاي؟ 们 علامة الجمع. الفخ: 她们 هنّ للستات بس."
        },
        {
          "id": "zh4-8",
          "question": "汉语 (Hànyǔ) means…",
          "options": [
            "Arabic",
            "English",
            "China (country)",
            "Chinese (language)"
          ],
          "correct": 3,
          "explanation": "汉语 = the Chinese language; 中国 = China.",
          "explanationAr": "ليه صح؟ 汉语 اللغة الصينية. تعرفها إزاي؟ 语 شمالها كلام 讠 = لغة. الفخ: 中国 هي الدولة، مش اللغة."
        }
      ],
      "matching": [
        {
          "id": "zh4-m1",
          "pairs": [
            {
              "left": "他 (tā)",
              "right": "He — هو"
            },
            {
              "left": "她 (tā)",
              "right": "She — هي"
            },
            {
              "left": "谁 (shuí)",
              "right": "Who — مين؟"
            },
            {
              "left": "朋友 (péngyou)",
              "right": "Friend — صديق"
            },
            {
              "left": "同学 (tóngxué)",
              "right": "Classmate — زميل دراسة"
            }
          ],
          "instructionAr": "وصّل كل كلمة صينية بمعناها — اضغط على الكلمة وبعدين على معناها 👆"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh4-f1",
          "sentence": "她是________？(Who is she? — shuí)",
          "answer": "谁",
          "hint": "shuí = who"
        },
        {
          "id": "zh4-f2",
          "sentence": "你是哪________人？(Which country are you from? — guó)",
          "answer": "国",
          "hint": "guó = country"
        },
        {
          "id": "zh4-f3",
          "sentence": "我________老师。(My teacher. — de)",
          "answer": "的",
          "hint": "de = possessive"
        },
        {
          "id": "zh4-f4",
          "sentence": "你________？(And you? — ne)",
          "answer": "呢",
          "hint": "ne = follow-up question"
        }
      ]
    },
    {
      "id": 5,
      "title": "Lesson 5 · 我会说汉语 I Can Speak Chinese",
      "arabicTitle": "الدرس 5 · أنا بعرف أتكلم صيني",
      "color": "teal",
      "icon": "🗣️",
      "mindMap": [
        {
          "label": "⭐ 会 (huì) — Can (learned skill)",
          "arabic": "يعرف / يقدر (مهارة اتعلمها)",
          "children": [
            {
              "label": "我会说汉语 (wǒ huì shuō Hànyǔ)",
              "arabic": "أنا بعرف أتكلم صيني"
            },
            {
              "label": "不会 (bú huì) — Cannot",
              "arabic": "مش بيعرف"
            },
            {
              "label": "说 (shuō) — To speak / say",
              "arabic": "يتكلم / يقول — شمالها كلام 讠"
            }
          ]
        },
        {
          "label": "⭐ 中国菜很好吃 (Zhōngguó cài hěn hǎochī)",
          "arabic": "الأكل الصيني لذيذ جدًا",
          "children": [
            {
              "label": "菜 (cài) — Dish / cuisine",
              "arabic": "أكلة / أكل — فوقها نبات 艹 (خضار)"
            },
            {
              "label": "好吃 (hǎochī) — Delicious",
              "arabic": "لذيذ / طعمه حلو — 好 كويس + 吃 ياكل (شمالها بُق 口)"
            },
            {
              "label": "做 (zuò) — To make / do",
              "arabic": "يعمل / يطبخ"
            }
          ]
        },
        {
          "label": "⭐ 汉字 (Hànzì) — Chinese characters",
          "arabic": "الحروف الصينية — 字 طفل 子 تحت سقف 宀",
          "children": [
            {
              "label": "写 (xiě) — To write",
              "arabic": "يكتب"
            },
            {
              "label": "读 (dú) — To read aloud",
              "arabic": "يقرأ بصوت"
            },
            {
              "label": "字 (zì) — Character / word",
              "arabic": "حرف / كلمة"
            }
          ]
        },
        {
          "label": "怎么 (zěnme) — How",
          "arabic": "إزاي؟ / كيف؟",
          "children": [
            {
              "label": "这个字怎么读？(zhège zì zěnme dú?)",
              "arabic": "الحرف ده بيتنطق إزاي؟"
            },
            {
              "label": "怎么写？(zěnme xiě?) — How to write it?",
              "arabic": "بيتكتب إزاي؟"
            },
            {
              "label": "英语 (Yīngyǔ) — English language",
              "arabic": "اللغة الإنجليزية"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "会 (huì)",
          "termB": "是 (shì)",
          "arabicA": "يعرف يعمل (مهارة)",
          "arabicB": "يكون",
          "rows": [
            {
              "aspect": "Before",
              "termA": "A verb: 会说 / 会写 / 会做",
              "termB": "A noun: 是学生 / 是老师",
              "arabicAspect": "بييجي قبل",
              "arabicTermA": "فعل: 会说 يتكلم، 会写 يكتب",
              "arabicTermB": "اسم: 是学生 طالب"
            },
            {
              "aspect": "Negative",
              "termA": "不会 (bú huì)",
              "termB": "不是 (bú shì)",
              "arabicAspect": "النفي",
              "arabicTermA": "不会 مش بيعرف",
              "arabicTermB": "不是 مش/ليس"
            },
            {
              "aspect": "Trap",
              "termA": "Exam pattern: 会 + verb — 我会说汉语",
              "termB": "我是说汉语 is wrong",
              "arabicAspect": "الفخ",
              "arabicTermA": "في الامتحان اكتب 会 + فعل: 我会说汉语 (说 = يتكلم)",
              "arabicTermB": "是 مش بتيجي قبل فعل كده"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh5-1",
          "question": "我会说汉语 means…",
          "options": [
            "I am Chinese",
            "I teach Chinese",
            "I write Chinese characters",
            "I can speak Chinese"
          ],
          "correct": 3,
          "explanation": "会 can + 说 speak + 汉语 Chinese.",
          "explanationAr": "ليه صح؟ 会 يعني يعرف (مهارة) و说 يتكلم. تعرفها إزاي؟ 会 + فعل. الفخ: 写汉字 يكتب حروف، مش يتكلم."
        },
        {
          "id": "zh5-2",
          "question": "她不会说。(tā bú huì shuō) means…",
          "options": [
            "She is not a teacher",
            "She doesn't want to speak",
            "She cannot speak (it)",
            "She speaks very well"
          ],
          "correct": 2,
          "explanation": "不会 = cannot (no learned ability).",
          "explanationAr": "ليه صح؟ 不会 نفي 会 = مش بتعرف. تعرفها إزاي؟ 不 قبل 会. الفخ: 不是 نفي 是 (يكون)، مش نفي المهارة."
        },
        {
          "id": "zh5-3",
          "question": "中国菜很好吃 means…",
          "options": [
            "Chinese food is expensive",
            "Chinese food is very delicious",
            "I can cook Chinese food",
            "Chinese food is not good"
          ],
          "correct": 1,
          "explanation": "菜 dish + 很 very + 好吃 delicious.",
          "explanationAr": "ليه صح؟ 好吃 لذيذ و很 جدًا. تعرفها إزاي؟ 吃 فيها بُق 口 = أكل. الفخ: 做中国菜 يعني يطبخ أكل صيني."
        },
        {
          "id": "zh5-4",
          "question": "你会做中国菜吗？ means…",
          "options": [
            "Can you cook Chinese food?",
            "Do you like Chinese food?",
            "Is Chinese food delicious?",
            "What Chinese food do you make?"
          ],
          "correct": 0,
          "explanation": "会做 = can make/cook.",
          "explanationAr": "ليه صح؟ 做 يعني يعمل/يطبخ و会 قبلها = بتعرف تطبخ؟ تعرفها إزاي؟ آخرها 吗 سؤال أيوه/لا. الفخ: 好吃 سؤال عن الطعم، مش الطبخ."
        },
        {
          "id": "zh5-5",
          "question": "汉字 (Hànzì) means…",
          "options": [
            "Chinese language",
            "Chinese food",
            "Chinese characters",
            "Chinese person"
          ],
          "correct": 2,
          "explanation": "汉字 = Chinese characters; 汉语 = the language.",
          "explanationAr": "ليه صح؟ 汉字 الحروف الصينية. تعرفها إزاي؟ 字 يعني حرف. الفخ: 汉语 اللغة نفسها — فرق حرف واحد."
        },
        {
          "id": "zh5-6",
          "question": "这个字怎么读？ means…",
          "options": [
            "How do you read this character?",
            "How do you write this character?",
            "What is this character?",
            "Can you write characters?"
          ],
          "correct": 0,
          "explanation": "怎么 how + 读 read aloud.",
          "explanationAr": "ليه صح؟ 读 يعني يقرأ بصوت، فالسؤال عن النطق. تعرفها إزاي؟ 读 شمالها كلام 讠. الفخ: 怎么写؟ سؤال الكتابة."
        },
        {
          "id": "zh5-7",
          "question": "Which word means 'to write'?",
          "options": [
            "读 (dú)",
            "说 (shuō)",
            "做 (zuò)",
            "写 (xiě)"
          ],
          "correct": 3,
          "explanation": "写 (xiě) = to write.",
          "explanationAr": "ليه صح؟ 写 معناها يكتب. تعرفها إزاي؟ فوقها سقف 宀 زي 字. الفخ: 读 يقرأ و说 يتكلم — التلاتة أفعال لغة."
        },
        {
          "id": "zh5-8",
          "question": "我会读，不会写 means…",
          "options": [
            "I can write but not read",
            "I can read it but cannot write it",
            "I cannot read or write",
            "I read and write well"
          ],
          "correct": 1,
          "explanation": "会读 can read, 不会写 cannot write.",
          "explanationAr": "ليه صح؟ 会读 بعرف أقرأ و不会写 مش بعرف أكتب. تعرفها إزاي؟ 不 قبل 会 التانية بس. الفخ: ترتيب الفعلين — اقرأ كل جزء لوحده."
        }
      ],
      "matching": [
        {
          "id": "zh5-m1",
          "pairs": [
            {
              "left": "🍜",
              "right": "中国菜 (Zhōngguó cài)"
            },
            {
              "left": "✍️",
              "right": "写汉字 (xiě Hànzì)"
            },
            {
              "left": "🗣️",
              "right": "说汉语 (shuō Hànyǔ)"
            },
            {
              "left": "👩",
              "right": "妈妈 (māma)"
            },
            {
              "left": "📖",
              "right": "读 (dú)"
            }
          ],
          "instructionAr": "وصّل كل صورة بالكلمة الصينية الصح (الحرف + الـ pinyin) — زي سؤال الـ matching بالصور في مراجعة الدكتور 🖼️"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh5-f1",
          "sentence": "我________说汉语。(I can speak Chinese. — huì)",
          "answer": "会",
          "hint": "huì = can (skill)"
        },
        {
          "id": "zh5-f2",
          "sentence": "中国菜很________吃。(Chinese food is delicious. — hǎo)",
          "answer": "好",
          "hint": "hǎochī = delicious"
        },
        {
          "id": "zh5-f3",
          "sentence": "你会________中国菜吗？(Can you cook Chinese food? — zuò)",
          "answer": "做",
          "hint": "zuò = to make"
        },
        {
          "id": "zh5-f4",
          "sentence": "这个字________读？(How is this character read? — zěnme)",
          "answer": "怎么",
          "hint": "zěnme = how"
        }
      ]
    },
    {
      "id": 6,
      "title": "Lesson 6 · 她女儿今年二十岁 Family & Age",
      "arabicTitle": "الدرس 6 · العيلة والسن",
      "color": "blue",
      "icon": "👨‍👩‍👧",
      "mindMap": [
        {
          "label": "⭐ 你家有几口人？(nǐ jiā yǒu jǐ kǒu rén?)",
          "arabic": "عيلتك كام فرد؟",
          "children": [
            {
              "label": "家 (jiā) — Home / family",
              "arabic": "بيت / عيلة — سقف 宀 وتحته خنزير 豕 (ثروة البيت زمان)"
            },
            {
              "label": "有 (yǒu) — To have",
              "arabic": "عنده / يوجد"
            },
            {
              "label": "几 (jǐ) — How many",
              "arabic": "كام؟"
            }
          ]
        },
        {
          "label": "⭐ 爸爸 (bàba) — Father / dad",
          "arabic": "بابا",
          "children": [
            {
              "label": "妈妈 (māma) — Mother / mom",
              "arabic": "ماما"
            },
            {
              "label": "爷爷 (yéye) — Grandfather (dad's side)",
              "arabic": "جدّو (أبو الأب)"
            },
            {
              "label": "奶奶 (nǎinai) — Grandmother (dad's side)",
              "arabic": "تيتة (أم الأب)"
            }
          ]
        },
        {
          "label": "哥哥 (gēge) — Older brother",
          "arabic": "أخ أكبر",
          "children": [
            {
              "label": "姐姐 (jiějie) — Older sister",
              "arabic": "أخت أكبر"
            },
            {
              "label": "弟弟 (dìdi) — Younger brother",
              "arabic": "أخ أصغر"
            },
            {
              "label": "妹妹 (mèimei) — Younger sister",
              "arabic": "أخت أصغر"
            }
          ]
        },
        {
          "label": "女儿 (nǚ'ér) — Daughter",
          "arabic": "بنت / ابنة",
          "children": [
            {
              "label": "儿子 (érzi) — Son",
              "arabic": "ابن"
            },
            {
              "label": "今年 (jīnnián) — This year",
              "arabic": "السنة دي"
            },
            {
              "label": "二十岁 (èrshí suì) — 20 years old",
              "arabic": "عشرين سنة — 岁 فوقها جبل 山 وتحت 夕"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "哥哥/姐姐 (gēge/jiějie)",
          "termB": "弟弟/妹妹 (dìdi/mèimei)",
          "arabicA": "الأكبر",
          "arabicB": "الأصغر",
          "rows": [
            {
              "aspect": "Age",
              "termA": "Older than you",
              "termB": "Younger than you",
              "arabicAspect": "السن",
              "arabicTermA": "أكبر منك",
              "arabicTermB": "أصغر منك"
            },
            {
              "aspect": "Sister clue",
              "termA": "姐姐 — 女 + 且",
              "termB": "妹妹 — 女 + 未 (not yet grown)",
              "arabicAspect": "علامة الأخت",
              "arabicTermA": "姐姐 شمالها 女",
              "arabicTermB": "妹妹 شمالها 女 ويمينها 未 (لسه صغيرة)"
            },
            {
              "aspect": "Trap",
              "termA": "Chinese has no single word for brother/sister — age is required",
              "termB": "Doctor's review asks 妈妈/奶奶/爷爷 pinyin & meaning",
              "arabicAspect": "الفخ",
              "arabicTermA": "لازم تحدد أكبر ولا أصغر",
              "arabicTermB": "المراجعة بتسأل عن نطق ومعنى ماما وتيتة وجدّو"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh6-1",
          "question": "你家有几口人？ means…",
          "options": [
            "How old is your family?",
            "Where is your home?",
            "How many people are in your family?",
            "Who is in your family?"
          ],
          "correct": 2,
          "explanation": "几 how many + 口 (measure for family members) + 人.",
          "explanationAr": "ليه صح؟ 几 يعني كام و口 كلمة عدّ أفراد العيلة. تعرفها إزاي؟ الرد: 我家有三口人. الفخ: 多大 سؤال السن، مش العدد."
        },
        {
          "id": "zh6-2",
          "question": "What is the pinyin of 妈妈?",
          "options": [
            "bàba",
            "māma",
            "nǎinai",
            "yéye"
          ],
          "correct": 1,
          "explanation": "妈妈 = māma, mother.",
          "explanationAr": "ليه صح؟ 妈妈 نطقها māma. تعرفها إزاي؟ الحرفين شمالهم 女 (ست). الفخ: bàba دي 爸爸 وnǎinai دي 奶奶."
        },
        {
          "id": "zh6-3",
          "question": "爷爷 (yéye) means…",
          "options": [
            "Grandfather",
            "Grandmother",
            "Father",
            "Older brother"
          ],
          "correct": 0,
          "explanation": "爷爷 = grandfather (father's side).",
          "explanationAr": "ليه صح؟ 爷爷 جدّو. تعرفها إزاي؟ فوقها 父 (أب). الفخ: 奶奶 تيتة و爸爸 بابا."
        },
        {
          "id": "zh6-4",
          "question": "What is the pinyin of 奶奶?",
          "options": [
            "māma",
            "bàba",
            "nǎinai",
            "jiějie"
          ],
          "correct": 2,
          "explanation": "奶奶 = nǎinai, grandmother.",
          "explanationAr": "ليه صح؟ 奶奶 نطقها nǎinai. تعرفها إزاي؟ شمالها 女. الفخ: māma ماما — الاتنين ستات العيلة الكبار."
        },
        {
          "id": "zh6-5",
          "question": "我没有姐姐。(wǒ méiyǒu jiějie) means…",
          "options": [
            "I don't have an older sister",
            "I have an older sister",
            "My sister is not here",
            "I am an older sister"
          ],
          "correct": 0,
          "explanation": "没有 = don't have; 姐姐 = older sister.",
          "explanationAr": "ليه صح؟ 没有 نفي 有 = معنديش. تعرفها إزاي؟ 没 قبل 有. الفخ: 妹妹 أخت أصغر، مش أكبر."
        },
        {
          "id": "zh6-6",
          "question": "她女儿今年二十岁 means…",
          "options": [
            "Her son is 20 this year",
            "She is 20 this year",
            "Her daughter is 12 this year",
            "Her daughter is 20 this year"
          ],
          "correct": 3,
          "explanation": "女儿 daughter + 今年 this year + 二十岁 20 years old.",
          "explanationAr": "ليه صح؟ 女儿 بنت و岁 سنة عمر. تعرفها إزاي؟ 二十 = عشرين (اتنين × عشرة). الفخ: 儿子 ابن — أول حرف مختلف."
        },
        {
          "id": "zh6-7",
          "question": "李老师多大了？ asks…",
          "options": [
            "Where is Teacher Lǐ?",
            "How old is Teacher Lǐ?",
            "How many students does Lǐ have?",
            "Who is Teacher Lǐ?"
          ],
          "correct": 1,
          "explanation": "多大 = how old (for adults).",
          "explanationAr": "ليه صح؟ 多大 سؤال السن للكبار. تعرفها إزاي؟ الرد برقم + 岁. الفخ: 几岁 للأطفال الصغيرين."
        },
        {
          "id": "zh6-8",
          "question": "外婆 (wàipó) is…",
          "options": [
            "Grandmother (dad's side)",
            "Mother",
            "Aunt",
            "Grandmother (mom's side)"
          ],
          "correct": 3,
          "explanation": "外 = outside → mother's side grandparents: 外公/外婆.",
          "explanationAr": "ليه صح؟ 外 يعني برّه — أهل الأم من برّه اسم العيلة تقليديًا. تعرفها إزاي؟ 外公 جدّو من ناحية الأم. الفخ: 奶奶 تيتة من ناحية الأب."
        }
      ],
      "matching": [
        {
          "id": "zh6-m1",
          "pairs": [
            {
              "left": "👩‍👧",
              "right": "妈妈 (māma)"
            },
            {
              "left": "👴",
              "right": "爷爷 (yéye)"
            },
            {
              "left": "👨‍👦",
              "right": "爸爸 (bàba)"
            },
            {
              "left": "👵",
              "right": "奶奶 (nǎinai)"
            },
            {
              "left": "👧",
              "right": "女儿 (nǚ'ér)"
            }
          ],
          "instructionAr": "وصّل كل صورة بالكلمة الصينية الصح (الحرف + الـ pinyin) — زي سؤال الـ matching بالصور في مراجعة الدكتور 🖼️"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh6-f1",
          "sentence": "我家有三________人。(Three people in my family. — kǒu)",
          "answer": "口",
          "hint": "kǒu = measure word for family members"
        },
        {
          "id": "zh6-f2",
          "sentence": "________妈 (mother — mā)",
          "answer": "妈",
          "hint": "māma, woman radical 女"
        },
        {
          "id": "zh6-f3",
          "sentence": "她今年二十________。(She is 20 this year. — suì)",
          "answer": "岁",
          "hint": "suì = years old"
        },
        {
          "id": "zh6-f4",
          "sentence": "我________有弟弟。(I don't have a younger brother. — méi)",
          "answer": "没",
          "hint": "méiyǒu = don't have"
        }
      ]
    },
    {
      "id": 7,
      "title": "Lesson 7 · 今天几号？ Dates & Days",
      "arabicTitle": "الدرس 7 · التاريخ وأيام الأسبوع",
      "color": "rose",
      "icon": "📅",
      "mindMap": [
        {
          "label": "⭐ 今天几号？(jīntiān jǐ hào?)",
          "arabic": "النهارده كام في الشهر؟",
          "children": [
            {
              "label": "今天 (jīntiān) — Today",
              "arabic": "النهارده"
            },
            {
              "label": "号 (hào) — Date / day of month",
              "arabic": "يوم في الشهر — فوقها بُق 口 وتحت خطاف 号"
            },
            {
              "label": "月 (yuè) — Month / moon",
              "arabic": "شهر / قمر — رسمة هلال بخطين"
            }
          ]
        },
        {
          "label": "⭐ 星期 (xīngqī) — Week",
          "arabic": "أسبوع",
          "children": [
            {
              "label": "星期一 (xīngqīyī) — Monday",
              "arabic": "الاتنين"
            },
            {
              "label": "星期三 (xīngqīsān) — Wednesday",
              "arabic": "الأربع"
            },
            {
              "label": "星期日/天 (xīngqīrì/tiān) — Sunday",
              "arabic": "الأحد"
            }
          ]
        },
        {
          "label": "昨天 (zuótiān) — Yesterday",
          "arabic": "امبارح",
          "children": [
            {
              "label": "明天 (míngtiān) — Tomorrow",
              "arabic": "بكره"
            },
            {
              "label": "九月一号 (jiǔ yuè yī hào) — September 1",
              "arabic": "1 سبتمبر"
            },
            {
              "label": "年 (nián) — Year",
              "arabic": "سنة"
            }
          ]
        },
        {
          "label": "⭐ 请问 (qǐngwèn) — Excuse me, may I ask",
          "arabic": "لو سمحت، ممكن أسأل؟",
          "children": [
            {
              "label": "请 (qǐng) — Please",
              "arabic": "من فضلك"
            },
            {
              "label": "问 (wèn) — To ask",
              "arabic": "يسأل — بُق 口 عند الباب 门"
            },
            {
              "label": "去学校看书 (qù xuéxiào kàn shū)",
              "arabic": "يروح المدرسة يقرأ كتاب"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "号 (hào)",
          "termB": "月 (yuè)",
          "arabicA": "يوم الشهر",
          "arabicB": "الشهر",
          "rows": [
            {
              "aspect": "Order + example",
              "termA": "Day comes second: 9月1号 (September 1)",
              "termB": "Month comes first: 一月 January · 九月 September",
              "arabicAspect": "الترتيب + مثال",
              "arabicTermA": "اليوم تاني: 9月1号 = 1 سبتمبر",
              "arabicTermB": "الشهر الأول: 一月 يناير · 九月 سبتمبر"
            },
            {
              "aspect": "Question",
              "termA": "今天几号？(What date is it today?)",
              "termB": "几月？(Which month?)",
              "arabicAspect": "السؤال",
              "arabicTermA": "今天几号؟ النهارده كام؟",
              "arabicTermB": "几月؟ شهر كام؟"
            },
            {
              "aspect": "Trap",
              "termA": "Sunday is 星期日/天 — no number",
              "termB": "Weekdays: 星期 + number (一 to 六)",
              "arabicAspect": "الفخ",
              "arabicTermA": "الأحد 星期日/天 من غير رقم",
              "arabicTermB": "باقي الأيام: 星期 + رقم"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh7-1",
          "question": "今天几号？ means…",
          "options": [
            "What day of the week is it?",
            "What is the date today?",
            "What month is it?",
            "How old are you today?"
          ],
          "correct": 1,
          "explanation": "号 = day of the month.",
          "explanationAr": "ليه صح؟ 号 يوم الشهر، فالسؤال «النهارده كام؟». تعرفها إزاي؟ الرد: 今天9月1号. الفخ: 今天星期几؟ سؤال يوم الأسبوع."
        },
        {
          "id": "zh7-2",
          "question": "今天星期几？ asks…",
          "options": [
            "The day of the week",
            "The date",
            "The month",
            "The year"
          ],
          "correct": 0,
          "explanation": "星期几 = which weekday.",
          "explanationAr": "ليه صح؟ 星期 أسبوع و几 كام. تعرفها إزاي؟ الرد 星期三 مثلًا. الفخ: 几号 للتاريخ، و星期几 لليوم."
        },
        {
          "id": "zh7-3",
          "question": "星期三 (xīngqīsān) is…",
          "options": [
            "Tuesday",
            "Thursday",
            "Wednesday",
            "Sunday"
          ],
          "correct": 2,
          "explanation": "星期 + 三 (3) = Wednesday (week starts Monday).",
          "explanationAr": "ليه صح؟ الأسبوع بيبدأ الاتنين 星期一، فـ 三 = الأربع. تعرفها إزاي؟ عدّ من الاتنين. الفخ: الأحد مالوش رقم."
        },
        {
          "id": "zh7-4",
          "question": "How do you write September 1?",
          "options": [
            "9月1号",
            "1号9月",
            "星期91",
            "9号1月"
          ],
          "correct": 0,
          "explanation": "Big to small: month + day = 9月1号.",
          "explanationAr": "ليه صح؟ الصيني من الكبير للصغير: شهر وبعدين يوم. تعرفها إزاي؟ 月 قبل 号. الفخ: ترتيب الإنجليزي/العربي معكوس."
        },
        {
          "id": "zh7-5",
          "question": "明天 (míngtiān) means…",
          "options": [
            "Yesterday",
            "Today",
            "This year",
            "Tomorrow"
          ],
          "correct": 3,
          "explanation": "明 bright (sun+moon) + 天 day = tomorrow.",
          "explanationAr": "ليه صح؟ 明天 بكره. تعرفها إزاي؟ 明 = شمس 日 + قمر 月 = نور. الفخ: 昨天 امبارح و今天 النهارده."
        },
        {
          "id": "zh7-6",
          "question": "请问 (qǐngwèn) is used…",
          "options": [
            "To say goodbye",
            "To politely start a question",
            "To say thank you",
            "To ask someone's name only"
          ],
          "correct": 1,
          "explanation": "请问 = excuse me, may I ask…",
          "explanationAr": "ليه صح؟ 请问 بداية مهذبة لأي سؤال. تعرفها إزاي؟ 请 من فضلك + 问 يسأل. الفخ: 谢谢 شكر، مش بداية سؤال."
        },
        {
          "id": "zh7-7",
          "question": "我去学校看书 means…",
          "options": [
            "I read at home",
            "I go to China to study",
            "I look at the school",
            "I go to school to read"
          ],
          "correct": 3,
          "explanation": "去 go + 学校 school + 看书 read a book.",
          "explanationAr": "ليه صح؟ 去 + مكان + فعل: أروح المدرسة أقرأ. تعرفها إزاي؟ 看书 = يقرأ كتاب. الفخ: 看 لوحدها يشوف/يتفرج."
        },
        {
          "id": "zh7-8",
          "question": "Which word means 'school'?",
          "options": [
            "书 (shū)",
            "银行 (yínháng)",
            "学校 (xuéxiào)",
            "超市 (chāoshì)"
          ],
          "correct": 2,
          "explanation": "学校 (xuéxiào) = school.",
          "explanationAr": "ليه صح؟ 学校 مدرسة. تعرفها إزاي؟ 学 تعلم + 校. الفخ: 书 كتاب و银行 بنك."
        }
      ],
      "matching": [
        {
          "id": "zh7-m1",
          "pairs": [
            {
              "left": "📅",
              "right": "今天 (jīntiān)"
            },
            {
              "left": "🌙",
              "right": "月 (yuè)"
            },
            {
              "left": "🏫",
              "right": "学校 (xuéxiào)"
            },
            {
              "left": "📚",
              "right": "书 (shū)"
            },
            {
              "left": "🙋",
              "right": "请问 (qǐngwèn)"
            }
          ],
          "instructionAr": "وصّل كل صورة بالكلمة الصينية الصح (الحرف + الـ pinyin) — زي سؤال الـ matching بالصور في مراجعة الدكتور 🖼️"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh7-f1",
          "sentence": "今天________号？(What date is it today? — jǐ)",
          "answer": "几",
          "hint": "jǐ = how many / which number"
        },
        {
          "id": "zh7-f2",
          "sentence": "今天星期________。(Today is Wednesday. — sān)",
          "answer": "三",
          "hint": "sān = three"
        },
        {
          "id": "zh7-f3",
          "sentence": "________天见！(See you tomorrow! — míng)",
          "answer": "明",
          "hint": "míngtiān = tomorrow"
        },
        {
          "id": "zh7-f4",
          "sentence": "我去________校看书。(I go to school to read. — xué)",
          "answer": "学",
          "hint": "xuéxiào = school"
        }
      ]
    },
    {
      "id": 8,
      "title": "Memorize by Radicals · بصمجة الحروف",
      "arabicTitle": "الحفظ بالجذور والمكوّنات (بصمجة)",
      "color": "amber",
      "icon": "🧩",
      "mindMap": [
        {
          "label": "⭐ 亻person radical — on the left",
          "arabic": "مكوّن الشخص على الشمال",
          "children": [
            {
              "label": "人 (rén) — Person (two legs walking)",
              "arabic": "شخص — رجلين ماشيين"
            },
            {
              "label": "你/他/们 — you / he / plural",
              "arabic": "أنت / هو / علامة الجمع — كلهم شمالهم شخص"
            },
            {
              "label": "大 (dà) — Big (person, arms wide)",
              "arabic": "كبير — شخص فاتح دراعاته"
            }
          ]
        },
        {
          "label": "⭐ 女 (nǚ) — Woman / female",
          "arabic": "ست / أنثى",
          "children": [
            {
              "label": "她 (tā) — She = 女 + 也",
              "arabic": "هي = ست + 也"
            },
            {
              "label": "妈妈 (māma) — Mom = 女 + 马 (mǎ sound)",
              "arabic": "ماما = ست + حصان (للصوت)"
            },
            {
              "label": "好 (hǎo) — Good = 女 + 子 (woman + child)",
              "arabic": "كويس = ست + طفل"
            }
          ]
        },
        {
          "label": "⭐ 男 (nán) — Male / man",
          "arabic": "راجل / ذكر",
          "children": [
            {
              "label": "男 = 田 (field) + 力 (strength)",
              "arabic": "حقل + قوة = اللي بيشتغل في الحقل"
            },
            {
              "label": "女人 (nǚrén) — Woman",
              "arabic": "ست = أنثى + شخص"
            },
            {
              "label": "母 (mǔ) — Mother (女 with two dots)",
              "arabic": "أم — ست 女 وعليها نقطتين (علامة الأمومة)"
            }
          ]
        },
        {
          "label": "讠speech radical — on the left",
          "arabic": "مكوّن الكلام على الشمال",
          "children": [
            {
              "label": "说/语/请/读/谢 — speak/language/please/read/thank",
              "arabic": "يتكلم / لغة / من فضلك / يقرأ / يشكر"
            },
            {
              "label": "氵water radical: 汉/没",
              "arabic": "مكوّن المية 氵 = تلات نقط مية: 汉 / 没"
            },
            {
              "label": "口 mouth: 叫/吗/问 (door + mouth)",
              "arabic": "بُق: ينادي / أداة سؤال / يسأل (باب + بُق)"
            }
          ]
        }
      ],
      "confusionTables": [
        {
          "termA": "男 (nán)",
          "termB": "女 (nǚ)",
          "arabicA": "راجل / ذكر",
          "arabicB": "ست / أنثى",
          "rows": [
            {
              "aspect": "Made of",
              "termA": "田 field + 力 strength",
              "termB": "A kneeling woman (pictograph)",
              "arabicAspect": "مكوّن من",
              "arabicTermA": "حقل 田 + قوة 力",
              "arabicTermB": "رسمة ست قاعدة"
            },
            {
              "aspect": "Memory hook",
              "termA": "Man = strength in the field",
              "termB": "Woman radical 女 starts 她/妈妈/姐姐/妹妹/奶奶",
              "arabicAspect": "البصمجة",
              "arabicTermA": "راجل = قوة في الحقل",
              "arabicTermB": "女 في أول هي وماما وأختي وتيتة"
            },
            {
              "aspect": "Trap",
              "termA": "男 alone = male; 男人 = a man",
              "termB": "女儿 = daughter, 儿子 = son",
              "arabicAspect": "الفخ",
              "arabicTermA": "男 لوحدها = ذكر، و男人 = راجل",
              "arabicTermB": "女儿 بنت و儿子 ابن"
            }
          ]
        }
      ],
      "mcqs": [
        {
          "id": "zh8-1",
          "question": "男 (nán) is made of…",
          "options": [
            "田 + 力",
            "女 + 子",
            "人 + 口",
            "日 + 月"
          ],
          "correct": 0,
          "explanation": "男 = 田 (field) + 力 (strength) = man.",
          "explanationAr": "ليه صح؟ 男 = حقل + قوة. تعرفها إزاي؟ بصمجة: الراجل بيشتغل بقوته في الحقل. الفخ: 女+子 دي 好 (كويس)."
        },
        {
          "id": "zh8-2",
          "question": "好 (hǎo) is made of…",
          "options": [
            "田 + 力",
            "亻+ 也",
            "女 + 子",
            "门 + 口"
          ],
          "correct": 2,
          "explanation": "好 = 女 (woman) + 子 (child) = good.",
          "explanationAr": "ليه صح؟ 好 = ست + طفل = كويس. تعرفها إزاي؟ الأم وطفلها صورة الخير. الفخ: 亻+也 دي 他 (هو)."
        },
        {
          "id": "zh8-3",
          "question": "妈 (mā) — the left side 女 tells you…",
          "options": [
            "It is about a woman/mother",
            "It is about a field",
            "It is about speech",
            "It is about water"
          ],
          "correct": 0,
          "explanation": "女 radical = female-related: 妈/她/姐/妹/奶.",
          "explanationAr": "ليه صح؟ 女 على الشمال = الموضوع ستات: ماما وهي وأختي وتيتة. تعرفها إزاي؟ اليمين للصوت غالبًا (马 mǎ). الفخ: 讠 كلام و氵 مية."
        },
        {
          "id": "zh8-4",
          "question": "您 (nín) has 心 (heart) under 你 because…",
          "options": [
            "It is plural",
            "It means 'we'",
            "It is a question word",
            "It is the polite 'you' — respect from the heart"
          ],
          "correct": 3,
          "explanation": "您 = 你 + 心 = polite you.",
          "explanationAr": "ليه صح؟ القلب تحت أنت = احترام من القلب = حضرتك. تعرفها إزاي؟ أي حرف تحته 心 له علاقة بالمشاعر. الفخ: 们 هي علامة الجمع."
        },
        {
          "id": "zh8-5",
          "question": "问 (wèn, to ask) is made of…",
          "options": [
            "女 + 马",
            "门 (door) + 口 (mouth)",
            "日 + 月",
            "田 + 力"
          ],
          "correct": 1,
          "explanation": "问 = mouth at the door = to ask.",
          "explanationAr": "ليه صح؟ بُق عند الباب بيسأل = 问. تعرفها إزاي؟ 口 تحت 门. الفخ: 吗 = 口+马 أداة سؤال، مش فعل يسأل."
        },
        {
          "id": "zh8-6",
          "question": "明 (míng, bright) is made of…",
          "options": [
            "女 + 子",
            "人 + 大",
            "讠+ 青",
            "日 (sun) + 月 (moon)"
          ],
          "correct": 3,
          "explanation": "明 = sun + moon = bright; 明天 = tomorrow.",
          "explanationAr": "ليه صح؟ شمس + قمر = نور/وضوح. تعرفها إزاي؟ موجودة في 明天 (بكره). الفخ: 讠+青 دي 请 (من فضلك)."
        },
        {
          "id": "zh8-7",
          "question": "语 (yǔ, language) starts with 讠, which means…",
          "options": [
            "Water",
            "Person",
            "Speech / language",
            "Roof"
          ],
          "correct": 2,
          "explanation": "讠= speech radical: 说/语/请/读/谢.",
          "explanationAr": "ليه صح؟ 讠 مكوّن الكلام: يتكلم ولغة ومن فضلك ويقرأ ويشكر. تعرفها إزاي؟ أي حرف شماله 讠 له علاقة بالكلام. الفخ: 氵 تلات نقط مية."
        },
        {
          "id": "zh8-8",
          "question": "家 (jiā, home/family) has 宀 on top, which is…",
          "options": [
            "A mouth",
            "A roof",
            "A field",
            "A heart"
          ],
          "correct": 1,
          "explanation": "宀 = roof: 家 home, 字 character (child under roof).",
          "explanationAr": "ليه صح؟ 宀 سقف البيت: 家 عيلة/بيت و字 حرف (طفل تحت سقف). تعرفها إزاي؟ السقف فوق الحرف. الفخ: 口 بُق و田 حقل."
        }
      ],
      "matching": [
        {
          "id": "zh8-m1",
          "pairs": [
            {
              "left": "亻",
              "right": "Person radical — مكوّن الشخص"
            },
            {
              "left": "女",
              "right": "Woman — ست"
            },
            {
              "left": "讠",
              "right": "Speech — كلام"
            },
            {
              "left": "氵",
              "right": "Water — مية"
            },
            {
              "left": "口",
              "right": "Mouth — بُق"
            }
          ],
          "instructionAr": "وصّل كل كلمة صينية بمعناها — اضغط على الكلمة وبعدين على معناها 👆"
        },
        {
          "id": "zh8-m2",
          "pairs": [
            {
              "left": "👨",
              "right": "男 (nán)"
            },
            {
              "left": "👩",
              "right": "女 (nǚ)"
            },
            {
              "left": "👩‍👧",
              "right": "妈妈 (māma)"
            },
            {
              "left": "☀️🌙",
              "right": "明 (míng)"
            },
            {
              "left": "🏠",
              "right": "家 (jiā)"
            }
          ],
          "instructionAr": "وصّل كل صورة بالكلمة الصينية الصح (الحرف + الـ pinyin) — زي سؤال الـ matching بالصور في مراجعة الدكتور 🖼️"
        }
      ],
      "fillBlanks": [
        {
          "id": "zh8-f1",
          "sentence": "________人 (woman — nǚ)",
          "answer": "女",
          "hint": "nǚ = female"
        },
        {
          "id": "zh8-f2",
          "sentence": "________人 (man — nán)",
          "answer": "男",
          "hint": "nán = 田 field + 力 strength"
        },
        {
          "id": "zh8-f3",
          "sentence": "________妈 (mom — mā)",
          "answer": "妈",
          "hint": "woman radical 女 + 马"
        },
        {
          "id": "zh8-f4",
          "sentence": "明________ (tomorrow — tiān)",
          "answer": "天",
          "hint": "tiān = day/sky"
        }
      ]
    }
  ],
  "doctorRevision": [
    {
      "title": "一、选择正确的答案 Choose the correct answer",
      "titleAr": "اختر الإجابة الصحيحة",
      "source": "练习一 question and answer (LMS)",
      "questions": [
        {
          "id": "zh-doc-1",
          "question": "1. What is the meaning of “thank you” in Chinese?",
          "options": [
            "谢谢 (xièxie)",
            "你好 (nǐ hǎo)",
            "对不起 (duìbuqǐ)"
          ],
          "correct": 0,
          "explanation": "谢谢 = thank you.",
          "explanationAr": "ليه صح؟ 谢谢 معناها شكرًا. تعرفها إزاي؟ الحرف متكرر وشماله كلام 讠. الفخ: 你好 تحية و对不起 اعتذار.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-2",
          "question": "2. How to say “teacher” in Chinese?",
          "options": [
            "朋友 (péngyou)",
            "老师 (lǎoshī)",
            "同学 (tóngxué)"
          ],
          "correct": 1,
          "explanation": "老师 = teacher.",
          "explanationAr": "ليه صح؟ 老师 مدرّس. تعرفها إزاي؟ 老 = كبير/محترم. الفخ: 朋友 صديق و同学 زميل دراسة.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-3",
          "question": "3. How to say “student” in Chinese? ⚠️ (see note)",
          "options": [
            "朋友 (péngyou)",
            "老师 (lǎoshī)",
            "同学 (tóngxué)"
          ],
          "correct": 2,
          "explanation": "The file highlights 同学, but 同学 = classmate; the correct word for student is 学生 (xuésheng), which is not among the options.",
          "explanationAr": "ليه معلّمة كده؟ الملف مظلّل 同学، بس دي غلطة في الملف: 同学 معناها زميل دراسة، وكلمة طالب الصح هي 学生 (xuésheng) ومش موجودة في الاختيارات. احفظ الصح، ولو جت في الامتحان بنفس الاختيارات اختار اللي الدكتور علّمه.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-4",
          "question": "4. How to say “friend” in Chinese?",
          "options": [
            "朋友 (péngyou)",
            "老师 (lǎoshī)",
            "同学 (tóngxué)"
          ],
          "correct": 0,
          "explanation": "朋友 = friend.",
          "explanationAr": "ليه صح؟ 朋友 صديق. تعرفها إزاي؟ 友 فيها إيدين متصافحين. الفخ: 同学 زميل، مش أي صديق.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-5",
          "question": "5. The pinyin of the word “您”",
          "options": [
            "Nín",
            "Nǐ",
            "Nin"
          ],
          "correct": 0,
          "explanation": "您 = nín (polite you).",
          "explanationAr": "ليه صح؟ 您 نطقها nín بالنغمة التانية. تعرفها إزاي؟ تحتها قلب 心. الفخ: nǐ دي 你 العادية من غير احترام.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-6",
          "question": "6. What is the meaning of the word “三” (sān)?",
          "options": [
            "3",
            "8",
            "7"
          ],
          "correct": 0,
          "explanation": "三 = three (three lines).",
          "explanationAr": "ليه صح؟ 三 تلات خطوط = تلاتة. تعرفها إزاي؟ عدّ الخطوط: 一 واحد، 二 اتنين، 三 تلاتة. الفخ: 八 تمانية وشكلها مفتوح لتحت.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-7",
          "question": "7. 我（是 - 叫 - 为）学生。",
          "options": [
            "是 (shì)",
            "叫 (jiào)",
            "为 (wéi)"
          ],
          "correct": 0,
          "explanation": "我是学生 = I am a student (是 before a noun).",
          "explanationAr": "ليه صح؟ 是 بتيجي قبل الاسم/الشغلانة. تعرفها إزاي؟ 学生 اسم فمحتاج 是. الفخ: 叫 بتيجي قبل الاسم الشخصي بس.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-8",
          "question": "8. A: 对不起！ B: （不客气 - 没关系 - 谢谢）",
          "options": [
            "不客气 (bú kèqi)",
            "没关系 (méi guānxi)",
            "谢谢 (xièxie)"
          ],
          "correct": 1,
          "explanation": "没关系 = it's okay, the reply to an apology.",
          "explanationAr": "ليه صح؟ رد الاعتذار 没关系 (مفيش مشكلة). تعرفها إزاي؟ 对不起 = آسف. الفخ: 不客气 رد الشكر، مش الاعتذار.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-9",
          "question": "9. A: 你好！ B: （你好吗 - 你好 - 不谢）！",
          "options": [
            "你好吗 (nǐ hǎo ma)",
            "你好 (nǐ hǎo)",
            "不谢 (búxiè)"
          ],
          "correct": 1,
          "explanation": "Reply to 你好 with 你好.",
          "explanationAr": "ليه صح؟ التحية بتترد بنفسها: 你好. تعرفها إزاي؟ مفيش 吗 فمش سؤال. الفخ: 你好吗؟ سؤال «إزيك؟» ورده 我很好.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-10",
          "question": "10. A: 再见！ B: （再见 - 不客气 - 不谢）！",
          "options": [
            "再见 (zàijiàn)",
            "不客气 (bú kèqi)",
            "不谢 (búxiè)"
          ],
          "correct": 0,
          "explanation": "Reply to 再见 with 再见.",
          "explanationAr": "ليه صح؟ الوداع بيترد بنفسه. تعرفها إزاي؟ 再见 = نشوفك تاني. الفخ: 不谢/不客气 ردود شكر.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-11",
          "question": "11. How to say “ten” in Chinese?",
          "options": [
            "九 (jiǔ)",
            "五 (wǔ)",
            "十 (shí)"
          ],
          "correct": 2,
          "explanation": "十 = ten.",
          "explanationAr": "ليه صح؟ 十 شكلها علامة زائد = عشرة. تعرفها إزاي؟ خط أفقي وخط عمودي متقاطعين. الفخ: 九 تسعة و五 خمسة.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-12",
          "question": "12. A: 谢谢！ B: （没关系 - 不谢 - 你好）！",
          "options": [
            "没关系 (méi guānxi)",
            "不谢 (búxiè)",
            "你好 (nǐ hǎo)"
          ],
          "correct": 1,
          "explanation": "不谢 = don't mention it (as marked in the file).",
          "explanationAr": "ليه صح؟ الملف معلّم 不谢 ردًا على الشكر. تعرفها إزاي؟ 不+谢 = متشكرش. الفخ: 没关系 رد الاعتذار في سؤال 8.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-13",
          "question": "13. 我叫（李月 - 老师 - 学生）。",
          "options": [
            "李月 (Lǐyuè)",
            "老师 (lǎoshī)",
            "学生 (xuésheng)"
          ],
          "correct": 0,
          "explanation": "我叫 + name = my name is Lǐyuè.",
          "explanationAr": "ليه صح؟ 叫 بعدها اسم شخص. تعرفها إزاي؟ 李月 اسم بنت من المحاضرات. الفخ: 老师/学生 شغلانات بييجوا بعد 是.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-14",
          "question": "14. 我是（美国人 - 英国 - 中国）。",
          "options": [
            "美国人 (Měiguórén)",
            "英国 (Yīngguó)",
            "中国 (Zhōngguó)"
          ],
          "correct": 0,
          "explanation": "我是 + nationality (country + 人).",
          "explanationAr": "ليه صح؟ بعد 是 لازم جنسية: دولة + 人. تعرفها إزاي؟ 美国人 فيها 人 في الآخر. الفخ: 英国/中国 دول بس من غير 人.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-15",
          "question": "15. 李月（是 - 叫 - 想）中国人。",
          "options": [
            "是 (shì)",
            "叫 (jiào)",
            "想 (xiǎng)"
          ],
          "correct": 0,
          "explanation": "李月是中国人 = Lǐyuè is Chinese.",
          "explanationAr": "ليه صح؟ قبل الجنسية 中国人 بنستخدم 是. تعرفها إزاي؟ 中国人 مش اسم شخص. الفخ: 叫 قبل الاسم، و想 يعني عايز/يفكر.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-16",
          "question": "16. What is the pinyin of the word “妈妈”？",
          "options": [
            "Māma",
            "Bàba",
            "Nǎinai"
          ],
          "correct": 0,
          "explanation": "妈妈 = māma.",
          "explanationAr": "ليه صح؟ 妈妈 نطقها māma. تعرفها إزاي؟ شمالها 女. الفخ: bàba بابا وnǎinai تيتة.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-17",
          "question": "17. What is the pinyin of the word “奶奶”？",
          "options": [
            "Māma",
            "Bàba",
            "Nǎinai"
          ],
          "correct": 2,
          "explanation": "奶奶 = nǎinai.",
          "explanationAr": "ليه صح؟ 奶奶 نطقها nǎinai. تعرفها إزاي؟ شمالها 女 ويمينها 乃. الفخ: māma ماما.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-18",
          "question": "18. What is the meaning of the word “韩国” (Hánguó)?",
          "options": [
            "South Korea",
            "Teacher",
            "Student"
          ],
          "correct": 0,
          "explanation": "韩国 = South Korea.",
          "explanationAr": "ليه صح؟ 韩国 كوريا الجنوبية. تعرفها إزاي؟ آخرها 国 دولة. الفخ: 老师/学生 أشخاص مش دول.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-19",
          "question": "19. How to say “China” in Chinese?",
          "options": [
            "中国 (Zhōngguó)",
            "九十 (jiǔshí)",
            "韩国 (Hánguó)"
          ],
          "correct": 0,
          "explanation": "中国 = China.",
          "explanationAr": "ليه صح؟ 中国 الصين (中 = الوسط). تعرفها إزاي؟ 国 فيها 玉 جوه حدود. الفخ: 九十 رقم تسعين و韩国 كوريا.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-20",
          "question": "20. A: 你好吗？ B: （我很好 - 不谢 - 你好）",
          "options": [
            "我很好 (wǒ hěn hǎo)",
            "不谢 (búxiè)",
            "你好 (nǐ hǎo)"
          ],
          "correct": 0,
          "explanation": "我很好 = I am very well.",
          "explanationAr": "ليه صح؟ رد «إزيك؟» هو 我很好. تعرفها إزاي؟ 很 جدًا + 好 كويس. الفخ: 你好 تحية بس مش رد على السؤال.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-21",
          "question": "21. 我不是老师，我是（学生 - 中国 - 美国）",
          "options": [
            "学生 (xuésheng)",
            "中国 (Zhōngguó)",
            "美国 (Měiguó)"
          ],
          "correct": 0,
          "explanation": "我不是老师，我是学生 = I'm not a teacher, I'm a student.",
          "explanationAr": "ليه صح؟ المقارنة بين شغلانتين: مدرّس وطالب. تعرفها إزاي؟ 不是老师 عكسها 是学生. الفخ: 中国/美国 دول مش شغلانات.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-22",
          "question": "22. 你（叫 - 是 - 对）什么名字？",
          "options": [
            "叫 (jiào)",
            "是 (shì)",
            "对 (duì)"
          ],
          "correct": 0,
          "explanation": "你叫什么名字？ = What's your name?",
          "explanationAr": "ليه صح؟ سؤال الاسم بـ 叫. تعرفها إزاي؟ آخر الجملة 名字 اسم. الفخ: 是 قبل الشغلانة/الجنسية.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-23",
          "question": "23. （我 - 你 - 我们）叫什么名字？",
          "options": [
            "我 (wǒ)",
            "你 (nǐ)",
            "我们 (wǒmen)"
          ],
          "correct": 1,
          "explanation": "你叫什么名字？ = What's your name?",
          "explanationAr": "ليه صح؟ بتسأل اللي قدامك عن اسمه: 你. تعرفها إزاي؟ السؤال موجه لشخص تاني. الفخ: 我叫… دي الإجابة مش السؤال.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-24",
          "question": "24. The pinyin of the word “谢谢”",
          "options": [
            "Xièxie",
            "Nǐ hǎo",
            "Wǒmen"
          ],
          "correct": 0,
          "explanation": "谢谢 = xièxie.",
          "explanationAr": "ليه صح؟ 谢谢 نطقها xièxie. تعرفها إزاي؟ مقطعين زي بعض. الفخ: nǐ hǎo دي 你好 وwǒmen دي 我们.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-25",
          "question": "25. 我是（美国人 - 中国 - 很好）",
          "options": [
            "美国人 (Měiguórén)",
            "中国 (Zhōngguó)",
            "很好 (hěn hǎo)"
          ],
          "correct": 0,
          "explanation": "我是美国人 = I am American.",
          "explanationAr": "ليه صح؟ بعد 是 جنسية كاملة بـ 人. تعرفها إزاي؟ 美国人 آخرها 人. الفخ: 中国 دولة بس و很好 صفة.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-26",
          "question": "26. What is the pinyin of the word “爷爷”？",
          "options": [
            "Wǒmen",
            "Yéye",
            "Nǎinai"
          ],
          "correct": 1,
          "explanation": "爷爷 = yéye.",
          "explanationAr": "ليه صح؟ 爷爷 نطقها yéye. تعرفها إزاي؟ فوقها 父. الفخ: nǎinai تيتة وwǒmen نحن.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-27",
          "question": "27. What is the meaning of the word “爷爷” (yéye)?",
          "options": [
            "Grandfather",
            "Grandmother",
            "Father"
          ],
          "correct": 0,
          "explanation": "爷爷 = grandfather.",
          "explanationAr": "ليه صح؟ 爷爷 جدّو. تعرفها إزاي؟ فوقها 父 أب الأب. الفخ: 奶奶 تيتة و爸爸 بابا.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-28",
          "question": "28. What is the meaning of the word “汉语” (Hànyǔ)?",
          "options": [
            "Arabic",
            "Chinese",
            "English"
          ],
          "correct": 1,
          "explanation": "汉语 = Chinese language.",
          "explanationAr": "ليه صح؟ 汉语 اللغة الصينية. تعرفها إزاي؟ 语 شمالها كلام 讠. الفخ: 英语 إنجليزي.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-29",
          "question": "29. How to say “classmate” in Chinese?",
          "options": [
            "朋友 (péngyou)",
            "老师 (lǎoshī)",
            "同学 (tóngxué)"
          ],
          "correct": 2,
          "explanation": "同学 = classmate.",
          "explanationAr": "ليه صح؟ 同学 زميل دراسة. تعرفها إزاي؟ 同 مع بعض + 学 تعلم. الفخ: 朋友 صديق عمومًا.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-30",
          "question": "30. How to say “it's okay” in Chinese?",
          "options": [
            "对不起 (duìbuqǐ)",
            "没关系 (méi guānxi)",
            "你好 (nǐ hǎo)"
          ],
          "correct": 1,
          "explanation": "没关系 = it's okay.",
          "explanationAr": "ليه صح؟ 没关系 مفيش مشكلة. تعرفها إزاي؟ 没 = مفيش. الفخ: 对不起 عكسها — دي الاعتذار نفسه.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-31",
          "question": "31. 我是（老师 - 学生 - 美国）。🖼️ (picture: students in class)",
          "options": [
            "老师 (lǎoshī)",
            "学生 (xuésheng)",
            "美国 (Měiguó)"
          ],
          "correct": 1,
          "explanation": "The picture shows students → 我是学生.",
          "explanationAr": "ليه صح؟ الصورة في الملف طلبة في فصل، فالإجابة 学生. تعرفها إزاي؟ اسأل نفسك الصورة فيها مين قبل ما تقرأ الاختيارات. الفخ: 老师 شخص واحد واقف بيشرح.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-32",
          "question": "32. 我是（中国人 - 新加坡人 - 英国人）。🇬🇧 (picture: UK flag)",
          "options": [
            "中国人 (Zhōngguórén)",
            "新加坡人 (Xīnjiāpōrén)",
            "英国人 (Yīngguórén)"
          ],
          "correct": 2,
          "explanation": "UK flag → 英国人 (British).",
          "explanationAr": "ليه صح؟ علم بريطانيا = 英国人. تعرفها إزاي؟ حدّد العلم بالعربي الأول وبعدين دوّر على الدولة. الفخ: 中国人 علمه أحمر بنجوم صفرا.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-33",
          "question": "33. What is the meaning of the word “美国” (Měiguó)?",
          "options": [
            "United States of America",
            "China",
            "Korea"
          ],
          "correct": 0,
          "explanation": "美国 = USA.",
          "explanationAr": "ليه صح؟ 美国 أمريكا. تعرفها إزاي؟ 美 جميل + 国 دولة. الفخ: 中国 الصين و韩国 كوريا.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-34",
          "question": "34. How to say “five” in Chinese?",
          "options": [
            "十 (shí)",
            "五 (wǔ)",
            "九 (jiǔ)"
          ],
          "correct": 1,
          "explanation": "五 = five.",
          "explanationAr": "ليه صح؟ 五 خمسة. تعرفها إزاي؟ شكلها مميز بخطوط متقاطعة. الفخ: 十 عشرة و九 تسعة.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-35",
          "question": "35. What is the pinyin of “你好”？",
          "options": [
            "Nǐ hǎo",
            "Nǐ hǎo ma",
            "Nǐ lèi ma"
          ],
          "correct": 0,
          "explanation": "你好 = nǐ hǎo.",
          "explanationAr": "ليه صح؟ 你好 نطقها nǐ hǎo. تعرفها إزاي؟ مقطعين بس من غير 吗. الفخ: nǐ hǎo ma دي 你好吗؟ السؤال.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-36",
          "question": "36. A: （你好 - 对不起 - 谢谢） B: 没关系。",
          "options": [
            "你好 (nǐ hǎo)",
            "对不起 (duìbuqǐ)",
            "谢谢 (xièxie)"
          ],
          "correct": 1,
          "explanation": "没关系 replies to 对不起 (sorry).",
          "explanationAr": "ليه صح؟ 没关系 رد الاعتذار، فاللي قبلها 对不起. تعرفها إزاي؟ اشتغل بالعكس من الرد. الفخ: 谢谢 ردها 不谢.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-37",
          "question": "37. 他……李月。（是 - 叫 - 想）",
          "options": [
            "是 (shì)",
            "叫 (jiào)",
            "想 (xiǎng)"
          ],
          "correct": 1,
          "explanation": "他叫李月 = His name is Lǐyuè (as marked).",
          "explanationAr": "ليه صح؟ قبل اسم الشخص 李月 بنستخدم 叫. تعرفها إزاي؟ 李月 اسم مش شغلانة. الفخ: 是 قبل الجنسية/الشغلانة.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        },
        {
          "id": "zh-doc-38",
          "question": "38. A: ……… B: 我很好。（你好吗？- 不谢 - 你）",
          "options": [
            "你好吗？(nǐ hǎo ma?)",
            "不谢 (búxiè)",
            "你 (nǐ)"
          ],
          "correct": 0,
          "explanation": "我很好 answers 你好吗？ (How are you?)",
          "explanationAr": "ليه صح؟ 我很好 رد سؤال الحال 你好吗؟ تعرفها إزاي؟ اشتغل بالعكس من الرد. الفخ: 不谢 رد شكر.",
          "source": "练习一 question and answer (LMS) · 一 选择正确的答案",
          "kind": "MCQ",
          "answerGiven": true
        }
      ]
    },
    {
      "title": "二、连一连：把拼音和图片连起来 Match picture with pinyin",
      "titleAr": "وصّل الصورة بالـ pinyin",
      "source": "练习一 question and answer (LMS)",
      "questions": [
        {
          "id": "zh-doc-pic-a",
          "question": "🖼️ ✋ (a) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 2,
          "explanation": "✋ = 手 (shǒu), إيد.",
          "explanationAr": "ليه صح؟ الصورة إيد وكلمتها 手 ونطقها Shǒu. تعرفها إزاي؟ موجودة في 手机 (موبايل في الإيد). الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-b",
          "question": "🖼️ 🍽️ (b) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 4,
          "explanation": "🍽️ = 吃 (chī), ياكل.",
          "explanationAr": "ليه صح؟ الصورة ياكل وكلمتها 吃 ونطقها Chī. تعرفها إزاي؟ شمالها بُق 口. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-c",
          "question": "🖼️ 💴 (c) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 1,
          "explanation": "💴 = 元 (yuán), يوان (فلوس الصين).",
          "explanationAr": "ليه صح؟ الصورة يوان (فلوس الصين) وكلمتها 元 ونطقها Yuán. تعرفها إزاي؟ صورة الفلوس في الملف. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-d",
          "question": "🖼️ ☕ (d) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 3,
          "explanation": "☕ = 咖啡 (kāfēi), قهوة.",
          "explanationAr": "ليه صح؟ الصورة قهوة وكلمتها 咖啡 ونطقها Kāfēi. تعرفها إزاي؟ شمالها بُق 口. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-e",
          "question": "🖼️ 🎧 (e) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 0,
          "explanation": "🎧 = 耳机 (ěrjī), سماعات.",
          "explanationAr": "ليه صح؟ الصورة سماعات وكلمتها 耳机 ونطقها Ěrjī. تعرفها إزاي؟ 耳 ودن + 机 آلة. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-f",
          "question": "🖼️ 🥤 (f) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 6,
          "explanation": "🥤 = 可乐 (kělè), كولا.",
          "explanationAr": "ليه صح؟ الصورة كولا وكلمتها 可乐 ونطقها Kělè. تعرفها إزاي؟ كلمة دخيلة صوتها زي cola. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-g",
          "question": "🖼️ 🌸 (g) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 5,
          "explanation": "🌸 = 花 (huā), وردة.",
          "explanationAr": "ليه صح؟ الصورة وردة وكلمتها 花 ونطقها Huā. تعرفها إزاي؟ فوقها نبات 艹. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-h",
          "question": "🖼️ 7️⃣ (h) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 8,
          "explanation": "7️⃣ = 七 (qī), سبعة.",
          "explanationAr": "ليه صح؟ الصورة سبعة وكلمتها 七 ونطقها Qī. تعرفها إزاي؟ رقم 7 في الصورة. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-i",
          "question": "🖼️ 👕 (i) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 9,
          "explanation": "👕 = 衣 (yī), هدوم.",
          "explanationAr": "ليه صح؟ الصورة هدوم وكلمتها 衣 ونطقها Yī. تعرفها إزاي؟ نطقها زي 一 (واحد) — فخ صوتي. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-j",
          "question": "🖼️ 🗺️ (j) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 7,
          "explanation": "🗺️ = 地图 (dìtú), خريطة.",
          "explanationAr": "ليه صح؟ الصورة خريطة وكلمتها 地图 ونطقها Dìtú. تعرفها إزاي؟ 地 أرض + 图 رسمة. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-k",
          "question": "🖼️ 🐑 (k) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 11,
          "explanation": "🐑 = 羊 (yáng), خروف.",
          "explanationAr": "ليه صح؟ الصورة خروف وكلمتها 羊 ونطقها Yáng. تعرفها إزاي؟ فوقها قرنين. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-pic-L",
          "question": "🖼️ 🧊 (L) — Match the picture with the pinyin:",
          "options": [
            "Ěrjī",
            "Yuán",
            "Shǒu",
            "Kāfēi",
            "Chī",
            "Huā",
            "Kělè",
            "Dìtú",
            "Qī",
            "Yī",
            "Bīngxiāng",
            "Yáng"
          ],
          "correct": 10,
          "explanation": "🧊 = 冰箱 (bīngxiāng), تلاجة.",
          "explanationAr": "ليه صح؟ الصورة تلاجة وكلمتها 冰箱 ونطقها Bīngxiāng. تعرفها إزاي؟ 冰 تلج + 箱 صندوق. الفخ: حدّد الصورة بالعربي الأول وبعدين دوّر على النطق، ومتتلخبطش بين Kāfēi قهوة وKělè كولا.",
          "source": "练习一 question and answer (LMS) · 二 连一连：拼音和图片",
          "kind": "Matching",
          "answerGiven": true
        }
      ]
    },
    {
      "title": "三、完成对话 Complete the dialogue",
      "titleAr": "أكمل الحوار",
      "source": "练习一 question and answer (LMS)",
      "questions": [
        {
          "id": "zh-doc-f1",
          "question": "⭐ حوار 1 — 玛丽: 你好！ 李月: （……）！",
          "options": [
            "我是美国人",
            "你好",
            "再见",
            "你是中国人吗"
          ],
          "correct": 1,
          "explanation": "Correct completion: 你好 (nǐ hǎo).",
          "explanationAr": "ليه صح؟ الإكمال الصح «你好» (nǐ hǎo) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f2",
          "question": "⭐ حوار 1 — 李月: 我叫李月，（……）？",
          "options": [
            "我是美国人",
            "你好",
            "再见",
            "你是中国人吗"
          ],
          "correct": 3,
          "explanation": "Correct completion: 你是中国人吗 (nǐ shì Zhōngguórén ma).",
          "explanationAr": "ليه صح؟ الإكمال الصح «你是中国人吗» (nǐ shì Zhōngguórén ma) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f3",
          "question": "⭐ حوار 1 — 玛丽: 我不是中国人，（……）。",
          "options": [
            "我是美国人",
            "你好",
            "再见",
            "你是中国人吗"
          ],
          "correct": 0,
          "explanation": "Correct completion: 我是美国人 (wǒ shì Měiguórén).",
          "explanationAr": "ليه صح؟ الإكمال الصح «我是美国人» (wǒ shì Měiguórén) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f4",
          "question": "⭐ حوار 1 — 李月: （……）！玛丽: 再见！",
          "options": [
            "我是美国人",
            "你好",
            "再见",
            "你是中国人吗"
          ],
          "correct": 2,
          "explanation": "Correct completion: 再见 (zàijiàn).",
          "explanationAr": "ليه صح؟ الإكمال الصح «再见» (zàijiàn) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f5",
          "question": "⭐ حوار 2 — 李学: （……）！麦克: 你好！",
          "options": [
            "你好",
            "再见",
            "我叫麦克",
            "我是学生"
          ],
          "correct": 0,
          "explanation": "Correct completion: 你好 (nǐ hǎo).",
          "explanationAr": "ليه صح؟ الإكمال الصح «你好» (nǐ hǎo) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f6",
          "question": "⭐ حوار 2 — 李学: 你叫什么名字？麦克: （……）。",
          "options": [
            "你好",
            "再见",
            "我叫麦克",
            "我是学生"
          ],
          "correct": 2,
          "explanation": "Correct completion: 我叫麦克 (wǒ jiào Màikè).",
          "explanationAr": "ليه صح؟ الإكمال الصح «我叫麦克» (wǒ jiào Màikè) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f7",
          "question": "⭐ حوار 2 — 麦克: 我不是老师，（……）。",
          "options": [
            "你好",
            "再见",
            "我叫麦克",
            "我是学生"
          ],
          "correct": 3,
          "explanation": "Correct completion: 我是学生 (wǒ shì xuésheng).",
          "explanationAr": "ليه صح؟ الإكمال الصح «我是学生» (wǒ shì xuésheng) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f8",
          "question": "⭐ حوار 2 — 李学: 再见！麦克: （……）！",
          "options": [
            "你好",
            "再见",
            "我叫麦克",
            "我是学生"
          ],
          "correct": 1,
          "explanation": "Correct completion: 再见 (zàijiàn).",
          "explanationAr": "ليه صح؟ الإكمال الصح «再见» (zàijiàn) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f9",
          "question": "⭐ حوار 3 — 玛丽: 你好！麦克: （……）！",
          "options": [
            "你好",
            "你叫什么名字",
            "我不是英国人",
            "再见"
          ],
          "correct": 0,
          "explanation": "Correct completion: 你好 (nǐ hǎo).",
          "explanationAr": "ليه صح؟ الإكمال الصح «你好» (nǐ hǎo) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f10",
          "question": "⭐ حوار 3 — 玛丽: （……）？麦克: 我叫麦克。",
          "options": [
            "你好",
            "你叫什么名字",
            "我不是英国人",
            "再见"
          ],
          "correct": 1,
          "explanation": "Correct completion: 你叫什么名字 (nǐ jiào shénme míngzi).",
          "explanationAr": "ليه صح؟ الإكمال الصح «你叫什么名字» (nǐ jiào shénme míngzi) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f11",
          "question": "⭐ حوار 3 — 玛丽: （……）。我是韩国人。",
          "options": [
            "你好",
            "你叫什么名字",
            "我不是英国人",
            "再见"
          ],
          "correct": 2,
          "explanation": "Correct completion: 我不是英国人 (wǒ bú shì Yīngguórén).",
          "explanationAr": "ليه صح؟ الإكمال الصح «我不是英国人» (wǒ bú shì Yīngguórén) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f12",
          "question": "⭐ حوار 3 — 麦克: 再见！玛丽: （……）！",
          "options": [
            "你好",
            "你叫什么名字",
            "我不是英国人",
            "再见"
          ],
          "correct": 3,
          "explanation": "Correct completion: 再见 (zàijiàn).",
          "explanationAr": "ليه صح؟ الإكمال الصح «再见» (zàijiàn) زي ما هو مكتوب في الملف. تعرفها إزاي؟ اقرأ الحوار كله وحدّد دور الجملة: تحية ولا سؤال ولا رد ولا وداع. الفخ: 再见 للوداع في الآخر بس، و你好 للتحية في الأول.",
          "source": "练习一 question and answer (LMS) · 三 完成对话",
          "kind": "Complete",
          "answerGiven": true
        }
      ]
    },
    {
      "title": "四、连一连：数字和汉字 Match numbers with words",
      "titleAr": "وصّل الأرقام بالحروف",
      "source": "练习一 question and answer (LMS)",
      "questions": [
        {
          "id": "zh-doc-num-3",
          "question": "三 (sān) — Match the number with the word:",
          "options": [
            "2",
            "3",
            "1",
            "8",
            "10"
          ],
          "correct": 1,
          "explanation": "三 (sān) = 3.",
          "explanationAr": "ليه صح؟ 三 نطقها sān ومعناها 3. تعرفها إزاي؟ تلات خطوط. الفخ: 三 تلاتة و十 عشرة — عدّ الخطوط.",
          "source": "练习一 question and answer (LMS) · 四 连一连：数字和汉字",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-num-1",
          "question": "一 (yī) — Match the number with the word:",
          "options": [
            "2",
            "3",
            "1",
            "8",
            "10"
          ],
          "correct": 2,
          "explanation": "一 (yī) = 1.",
          "explanationAr": "ليه صح؟ 一 نطقها yī ومعناها 1. تعرفها إزاي؟ خط واحد. الفخ: 三 تلاتة و十 عشرة — عدّ الخطوط.",
          "source": "练习一 question and answer (LMS) · 四 连一连：数字和汉字",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-num-2",
          "question": "二 (èr) — Match the number with the word:",
          "options": [
            "2",
            "3",
            "1",
            "8",
            "10"
          ],
          "correct": 0,
          "explanation": "二 (èr) = 2.",
          "explanationAr": "ليه صح؟ 二 نطقها èr ومعناها 2. تعرفها إزاي؟ خطين. الفخ: 三 تلاتة و十 عشرة — عدّ الخطوط.",
          "source": "练习一 question and answer (LMS) · 四 连一连：数字和汉字",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-num-10",
          "question": "十 (shí) — Match the number with the word:",
          "options": [
            "2",
            "3",
            "1",
            "8",
            "10"
          ],
          "correct": 4,
          "explanation": "十 (shí) = 10.",
          "explanationAr": "ليه صح؟ 十 نطقها shí ومعناها 10. تعرفها إزاي؟ علامة زائد. الفخ: 三 تلاتة و十 عشرة — عدّ الخطوط.",
          "source": "练习一 question and answer (LMS) · 四 连一连：数字和汉字",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-num-8",
          "question": "八 (bā) — Match the number with the word:",
          "options": [
            "2",
            "3",
            "1",
            "8",
            "10"
          ],
          "correct": 3,
          "explanation": "八 (bā) = 8.",
          "explanationAr": "ليه صح؟ 八 نطقها bā ومعناها 8. تعرفها إزاي؟ خطين مفتوحين لتحت. الفخ: 三 تلاتة و十 عشرة — عدّ الخطوط.",
          "source": "练习一 question and answer (LMS) · 四 连一连：数字和汉字",
          "kind": "Matching",
          "answerGiven": true
        }
      ]
    },
    {
      "title": "五、连一连：图片和词语 Match pictures with words",
      "titleAr": "وصّل الصور بالكلمات",
      "source": "练习一 question and answer (LMS)",
      "questions": [
        {
          "id": "zh-doc-word-A",
          "question": "🖼️ 👩‍👧 (A) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 1,
          "explanation": "👩‍👧 = 妈妈 (māma), ماما.",
          "explanationAr": "ليه صح؟ الصورة ماما وكلمتها 妈妈 (māma). تعرفها إزاي؟ شمالها 女. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-word-B",
          "question": "🖼️ 👴👦 (B) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 0,
          "explanation": "👴👦 = 爷爷 (yéye), جدّو.",
          "explanationAr": "ليه صح؟ الصورة جدّو وكلمتها 爷爷 (yéye). تعرفها إزاي؟ فوقها 父. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-word-C",
          "question": "🖼️ 🇨🇳 (C) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 4,
          "explanation": "🇨🇳 = 中国 (Zhōngguó), الصين.",
          "explanationAr": "ليه صح؟ الصورة الصين وكلمتها 中国 (Zhōngguó). تعرفها إزاي؟ علم أحمر بنجوم صفرا. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-word-D",
          "question": "🖼️ 🇺🇸 (D) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 6,
          "explanation": "🇺🇸 = 美国 (Měiguó), أمريكا.",
          "explanationAr": "ليه صح؟ الصورة أمريكا وكلمتها 美国 (Měiguó). تعرفها إزاي؟ علم النجوم والخطوط. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-word-E",
          "question": "🖼️ 🧑‍🎓 (E) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 5,
          "explanation": "🧑‍🎓 = 学生 (xuésheng), طالب.",
          "explanationAr": "ليه صح؟ الصورة طالب وكلمتها 学生 (xuésheng). تعرفها إزاي؟ 学 يتعلم. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-word-F",
          "question": "🖼️ 👨‍👦 (F) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 3,
          "explanation": "👨‍👦 = 爸爸 (bàba), بابا.",
          "explanationAr": "ليه صح؟ الصورة بابا وكلمتها 爸爸 (bàba). تعرفها إزاي؟ فوقها 父. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-word-G",
          "question": "🖼️ 👩‍🏫 (G) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 7,
          "explanation": "👩‍🏫 = 老师 (lǎoshī), مدرّس.",
          "explanationAr": "ليه صح؟ الصورة مدرّس وكلمتها 老师 (lǎoshī). تعرفها إزاي؟ واقفة عند السبورة. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        },
        {
          "id": "zh-doc-word-H",
          "question": "🖼️ 🇬🇧 (H) — Match the picture with the correct word:",
          "options": [
            "爷爷 (yéye)",
            "妈妈 (māma)",
            "英国 (Yīngguó)",
            "爸爸 (bàba)",
            "中国 (Zhōngguó)",
            "学生 (xuésheng)",
            "美国 (Měiguó)",
            "老师 (lǎoshī)"
          ],
          "correct": 2,
          "explanation": "🇬🇧 = 英国 (Yīngguó), بريطانيا.",
          "explanationAr": "ليه صح؟ الصورة بريطانيا وكلمتها 英国 (Yīngguó). تعرفها إزاي؟ علم الاتحاد البريطاني. الفخ: 爸爸/爷爷 الاتنين فوقهم 父، و妈妈/老师 الاتنين ستات — حدّد الصورة الأول.",
          "source": "练习一 question and answer (LMS) · 五 连一连：图片和词语",
          "kind": "Matching",
          "answerGiven": true
        }
      ]
    },
    {
      "title": "Put one word",
      "titleAr": "حط كلمة واحدة",
      "source": "练习一 question and answer (LMS)",
      "questions": [
        {
          "id": "zh-doc-f13",
          "question": "Put one word: 你好（……）？",
          "options": [
            "想 (xiǎng)",
            "人 (rén)",
            "吗 (ma)",
            "叫 (jiào)"
          ],
          "correct": 2,
          "explanation": "Correct word: 吗 (ma).",
          "explanationAr": "ليه صح؟ الكلمة الصح «吗» (ma). تعرفها إزاي؟ 吗 في آخر الجملة بتعمل سؤال أيوه/لا. الفخ: 想 (عايز/يفكر) مش بتيجي في أي جملة من التلاتة.",
          "source": "练习一 question and answer (LMS) · Put one word",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f14",
          "question": "Put one word: 我（……）李月。",
          "options": [
            "想 (xiǎng)",
            "人 (rén)",
            "吗 (ma)",
            "叫 (jiào)"
          ],
          "correct": 3,
          "explanation": "Correct word: 叫 (jiào).",
          "explanationAr": "ليه صح؟ الكلمة الصح «叫» (jiào). تعرفها إزاي؟ 叫 قبل اسم الشخص. الفخ: 想 (عايز/يفكر) مش بتيجي في أي جملة من التلاتة.",
          "source": "练习一 question and answer (LMS) · Put one word",
          "kind": "Complete",
          "answerGiven": true
        },
        {
          "id": "zh-doc-f15",
          "question": "Put one word: 我是埃及（……）。",
          "options": [
            "想 (xiǎng)",
            "人 (rén)",
            "吗 (ma)",
            "叫 (jiào)"
          ],
          "correct": 1,
          "explanation": "Correct word: 人 (rén).",
          "explanationAr": "ليه صح؟ الكلمة الصح «人» (rén). تعرفها إزاي؟ دولة + 人 = جنسية (مصري). الفخ: 想 (عايز/يفكر) مش بتيجي في أي جملة من التلاتة.",
          "source": "练习一 question and answer (LMS) · Put one word",
          "kind": "Complete",
          "answerGiven": true
        }
      ]
    }
  ],
  "finalRevision": [
    {
      "title": "Greetings, thanks & replies (L1-L2)",
      "titleAr": "التحيات والشكر والردود",
      "points": [
        {
          "en": "你好 hello · 您好 hello (polite) · 你好吗？ how are you? → 我很好 I am very well",
          "ar": "你好 مرحبًا · 您好 أهلًا بحضرتك · 你好吗؟ إزيك؟ ← 我很好 أنا كويس جدًا"
        },
        {
          "en": "谢谢 thank you → 不谢 / 不客气 you're welcome · 对不起 sorry → 没关系 it's okay · 再见 goodbye",
          "ar": "谢谢 شكرًا ← ردها 不谢/不客气 العفو · 对不起 آسف ← ردها 没关系 مفيش مشكلة · 再见 مع السلامة"
        },
        {
          "en": "Tones change meaning: mā mother · mǎ horse — 不 becomes bú before a 4th tone (不谢 búxiè), and 你好 is actually spoken ní hǎo (3rd+3rd tone sandhi) though written nǐ hǎo",
          "ar": "النغمة بتغيّر المعنى: mā أم · mǎ حصان — و不 بتتنطق bú قبل النغمة الرابعة (不谢)، و你好 بتتنطق فعليًا ní hǎo رغم إنها مكتوبة nǐ hǎo"
        }
      ]
    },
    {
      "title": "Name, job, nationality (L3-L4)",
      "titleAr": "الاسم والشغلانة والجنسية",
      "points": [
        {
          "en": "叫 + name (我叫李月) · 是 + job/nationality (我是学生 / 我是埃及人)",
          "ar": "叫 قبل الاسم (اسمي لي يويه) · 是 قبل الشغلانة/الجنسية (أنا طالب / أنا مصري)"
        },
        {
          "en": "老师 teacher · 学生 student · 同学 classmate · 朋友 friend — the doctor's favourite trap set",
          "ar": "老师 مدرّس · 学生 طالب · 同学 زميل دراسة · 朋友 صديق — مجموعة الفخ المفضلة في المراجعة"
        },
        {
          "en": "中国 China · 美国 USA · 英国 UK · 韩国 Korea · 埃及 Egypt — add 人 for the person",
          "ar": "中国 الصين · 美国 أمريكا · 英国 بريطانيا · 韩国 كوريا · 埃及 مصر — زود 人 للشخص"
        },
        {
          "en": "谁 who · 哪 which (你是哪国人？) · 的 possessive (我的老师) · 呢 and you?",
          "ar": "谁 مين · 哪 أنهي (أنت من أنهي بلد؟) · 的 بتاع (المدرّس بتاعي) · 呢 وأنت؟"
        }
      ]
    },
    {
      "title": "Can, family, dates (L5-L7)",
      "titleAr": "المهارة والعيلة والتاريخ",
      "points": [
        {
          "en": "会 + verb = can (会说汉语 / 会写汉字 / 会做中国菜) · 不会 = cannot · 怎么 how",
          "ar": "会 + فعل = يعرف (يتكلم صيني / يكتب حروف / يطبخ صيني) · 不会 مش بيعرف · 怎么 إزاي"
        },
        {
          "en": "你家有几口人？ → 我家有三口人 · 爸爸/妈妈/爷爷/奶奶 · 哥哥/姐姐 older, 弟弟/妹妹 younger · 岁 years old",
          "ar": "عيلتك كام فرد؟ ← عيلتي 3 أفراد · بابا/ماما/جدّو/تيتة · الأخوات لازم أكبر/أصغر · 岁 سنة عمر"
        },
        {
          "en": "今天几号？ date · 今天星期几？ weekday · month + day: 9月1号 · Sunday 星期日/天 (no number)",
          "ar": "今天几号؟ التاريخ · 今天星期几؟ يوم الأسبوع · شهر + يوم: 9月1号 · الأحد من غير رقم"
        }
      ]
    },
    {
      "title": "Picture matching & radicals (بصمجة)",
      "titleAr": "توصيل الصور والبصمجة بالجذور",
      "points": [
        {
          "en": "Doctor's picture words: 耳机 headphones · 元 yuan · 手 hand · 咖啡 coffee · 吃 eat · 花 flower · 可乐 cola · 地图 map · 七 seven · 衣 clothes · 冰箱 fridge · 羊 sheep",
          "ar": "كلمات صور الدكتور: سماعات · يوان · إيد · قهوة · ياكل · وردة · كولا · خريطة · سبعة · هدوم · تلاجة · خروف"
        },
        {
          "en": "亻person (你/他/们) · 女 woman (她/妈妈/姐姐) · 讠speech (说/语/请/谢) · 氵water (汉/没) · 口 mouth (叫/吗/问)",
          "ar": "亻 شخص · 女 ست · 讠 كلام · 氵 مية · 口 بُق — بص على الشمال تعرف عيلة الحرف"
        },
        {
          "en": "男 = 田 field + 力 strength · 好 = 女 woman + 子 child · 明 = 日 sun + 月 moon · 您 = 你 + 心 heart",
          "ar": "男 حقل+قوة · 好 ست+طفل · 明 شمس+قمر · 您 أنت+قلب — قصص صغيرة تحفظك الحرف"
        },
        {
          "en": "In picture matching decide the picture in Arabic first, then find its pinyin/character — don't read options first",
          "ar": "في توصيل الصور حدّد الصورة بالعربي الأول وبعدين دوّر على نطقها/حرفها — متقراش الاختيارات الأول"
        }
      ]
    }
  ],
  "flashcards": [
    {
      "front": "🎧",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "耳机 (ěrjī)",
      "backAr": "سماعات — 耳 ودن + 机 آلة"
    },
    {
      "front": "💴",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "元 (yuán)",
      "backAr": "يوان (عملة الصين) — خطين فوق شخص 人"
    },
    {
      "front": "✋",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "手 (shǒu)",
      "backAr": "إيد — موجودة في 手机 موبايل",
      "image": "images/chinese/hand.svg"
    },
    {
      "front": "☕",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "咖啡 (kāfēi)",
      "backAr": "قهوة — شمالها بُق 口"
    },
    {
      "front": "🍽️",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "吃 (chī)",
      "backAr": "ياكل — شمالها بُق 口"
    },
    {
      "front": "🌸",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "花 (huā)",
      "backAr": "وردة / زهرة — فوقها نبات 艹"
    },
    {
      "front": "🥤",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "可乐 (kělè)",
      "backAr": "كولا — كلمة دخيلة صوتها زي cola"
    },
    {
      "front": "🗺️",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "地图 (dìtú)",
      "backAr": "خريطة — 地 أرض + 图 رسمة"
    },
    {
      "front": "7️⃣",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "七 (qī)",
      "backAr": "سبعة — خط أفقي وخط مايل نازل زي رقم 7"
    },
    {
      "front": "👕",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "衣 (yī)",
      "backAr": "هدوم / ملابس — نطقها زي 一 واحد، والكلمة الكاملة 衣服 (yīfu)"
    },
    {
      "front": "🧊",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "冰箱 (bīngxiāng)",
      "backAr": "تلاجة — 冰 تلج + 箱 صندوق"
    },
    {
      "front": "🐑",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "羊 (yáng)",
      "backAr": "خروف / معزة — فوقها قرنين"
    },
    {
      "front": "🐱",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "猫 (māo)",
      "backAr": "قطة — شمالها حيوان 犭"
    },
    {
      "front": "🐟",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "鱼 (yú)",
      "backAr": "سمكة — تحتها ديل السمكة"
    },
    {
      "front": "👩‍👧",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "妈妈 (māma)",
      "backAr": "ماما — شمالها 女 ست"
    },
    {
      "front": "👨‍👦",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "爸爸 (bàba)",
      "backAr": "بابا — فوقها 父 أب"
    },
    {
      "front": "👴",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "爷爷 (yéye)",
      "backAr": "جدّو — فوقها 父"
    },
    {
      "front": "👵",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "奶奶 (nǎinai)",
      "backAr": "تيتة — شمالها 女"
    },
    {
      "front": "🇨🇳",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "中国 (Zhōngguó)",
      "backAr": "الصين — 中 الوسط + 国 دولة"
    },
    {
      "front": "🇺🇸",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "美国 (Měiguó)",
      "backAr": "أمريكا — 美 جميل + 国 دولة"
    },
    {
      "front": "🇬🇧",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "英国 (Yīngguó)",
      "backAr": "بريطانيا — 英 + 国 دولة (آخر كل دولة 国)"
    },
    {
      "front": "👩‍🏫",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "老师 (lǎoshī)",
      "backAr": "مدرّس / أستاذ — 老 كبير ومحترم + 师"
    },
    {
      "front": "🧑‍🎓",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "学生 (xuésheng)",
      "backAr": "طالب — 学 يتعلم"
    },
    {
      "front": "🍜",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "中国菜 (Zhōngguó cài)",
      "backAr": "أكل صيني — 菜 فوقها نبات 艹 (خضار)"
    },
    {
      "front": "🏫",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "学校 (xuéxiào)",
      "backAr": "مدرسة — 学 تعلم + 校"
    },
    {
      "front": "📚",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "书 (shū)",
      "backAr": "كتاب — 书 خطوطها زي صفحات كتاب مفتوح",
      "image": "images/chinese/book.svg"
    },
    {
      "front": "📅",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "今天 (jīntiān)",
      "backAr": "النهارده — 今 + 天 يوم"
    },
    {
      "front": "🏠",
      "frontAr": "الصورة دي إيه بالصيني؟ فكّر قبل ما تقلب 🖼️",
      "back": "家 (jiā)",
      "backAr": "بيت / عيلة — سقف 宀 فوق"
    },
    {
      "front": "👨",
      "frontAr": "بصمجة: الحرف ده مكوّن من إيه؟ 🧩",
      "back": "男 (nán)",
      "backAr": "راجل — 田 حقل + 力 قوة"
    },
    {
      "front": "👩",
      "frontAr": "بصمجة: الحرف ده معناه إيه وبيظهر فين؟ 🧩",
      "back": "女 (nǚ)",
      "backAr": "ست / أنثى — في 她 و妈妈 و姐姐"
    },
    {
      "front": "⭐ 你好",
      "frontAr": "انطقها وترجمها قبل ما تقلب",
      "back": "nǐ hǎo — Hello",
      "backAr": "مرحبًا — 你 أنت + 好 كويس (ست+طفل)"
    },
    {
      "front": "⭐ 谢谢",
      "frontAr": "انطقها وترجمها قبل ما تقلب",
      "back": "xièxie — Thank you",
      "backAr": "شكرًا — ردها 不谢"
    },
    {
      "front": "⭐ 您",
      "frontAr": "انطقها وترجمها قبل ما تقلب",
      "back": "nín — You (polite)",
      "backAr": "حضرتك — تحتها قلب 心"
    },
    {
      "front": "⭐ 她 / 他",
      "frontAr": "إزاي تفرّق بينهم من الشكل؟",
      "back": "tā / tā — She / He",
      "backAr": "هي شمالها 女، هو شماله 亻"
    },
    {
      "front": "⭐ 汉语 / 汉字",
      "frontAr": "إيه الفرق بين الكلمتين؟",
      "back": "Hànyǔ / Hànzì",
      "backAr": "اللغة (语 شمالها كلام 讠) / الحروف (字 طفل تحت سقف)"
    },
    {
      "front": "⭐ 会说汉语",
      "frontAr": "ترجم الجملة قبل ما تقلب",
      "back": "huì shuō Hànyǔ",
      "backAr": "بعرف أتكلم صيني — 会 مهارة + 说 يتكلم (讠 كلام)"
    }
  ],
  "expectedExam": [
    {
      "id": "zh-exam-1",
      "question": "Which reply fits 对不起？",
      "options": [
        "没关系",
        "不谢",
        "你好吗",
        "再见"
      ],
      "correct": 0,
      "explanation": "没关系 replies to an apology.",
      "explanationAr": "ليه صح؟ رد الاعتذار 没关系. الفخ: 不谢 رد الشكر."
    },
    {
      "id": "zh-exam-2",
      "question": "你是哪国人？ — the best answer is…",
      "options": [
        "我叫李月",
        "我是学生",
        "我很好",
        "我是埃及人"
      ],
      "correct": 3,
      "explanation": "Country + 人 answers nationality.",
      "explanationAr": "ليه صح؟ سؤال الجنسية رده دولة + 人. الفخ: 我是学生 شغلانة مش جنسية."
    },
    {
      "id": "zh-exam-3",
      "question": "Which character means 'she'?",
      "options": [
        "他",
        "她",
        "你",
        "我"
      ],
      "correct": 1,
      "explanation": "她 has the 女 radical.",
      "explanationAr": "ليه صح؟ 她 شمالها 女. الفخ: 他 نفس النطق tā."
    },
    {
      "id": "zh-exam-4",
      "question": "我不会写汉字 means…",
      "options": [
        "I can write characters",
        "I don't write names",
        "I read characters",
        "I cannot write Chinese characters"
      ],
      "correct": 3,
      "explanation": "不会写 = cannot write.",
      "explanationAr": "ليه صح؟ 不会 نفي المهارة. الفخ: 会读 يقرأ مش يكتب."
    },
    {
      "id": "zh-exam-5",
      "question": "What is the pinyin of 爷爷？",
      "options": [
        "nǎinai",
        "bàba",
        "yéye",
        "gēge"
      ],
      "correct": 2,
      "explanation": "爷爷 = yéye.",
      "explanationAr": "ليه صح؟ 爷爷 yéye. الفخ: nǎinai تيتة."
    },
    {
      "id": "zh-exam-6",
      "question": "今天星期几？ asks about…",
      "options": [
        "The date",
        "The weekday",
        "The month",
        "Your age"
      ],
      "correct": 1,
      "explanation": "星期几 = which weekday.",
      "explanationAr": "ليه صح؟ 星期 أسبوع. الفخ: 几号 التاريخ."
    },
    {
      "id": "zh-exam-7",
      "question": "Which word means 'classmate'?",
      "options": [
        "同学",
        "朋友",
        "学生",
        "老师"
      ],
      "correct": 0,
      "explanation": "同学 = classmate.",
      "explanationAr": "ليه صح؟ 同学 زميل دراسة. الفخ: 学生 طالب عمومًا."
    },
    {
      "id": "zh-exam-8",
      "question": "中国菜很好吃 — 好吃 means…",
      "options": [
        "Expensive",
        "Spicy",
        "Delicious",
        "Cheap"
      ],
      "correct": 2,
      "explanation": "好吃 = delicious.",
      "explanationAr": "ليه صح؟ 好吃 لذيذ. الفخ: 做中国菜 يطبخ."
    },
    {
      "id": "zh-exam-9",
      "question": "男 (nán) is composed of…",
      "options": [
        "田+力",
        "女+子",
        "日+月",
        "门+口"
      ],
      "correct": 0,
      "explanation": "男 = field + strength.",
      "explanationAr": "ليه صح؟ حقل + قوة. الفخ: 女+子 دي 好."
    },
    {
      "id": "zh-exam-10",
      "question": "How do you say 'fridge' (doctor's picture word)?",
      "options": [
        "地图 (dìtú)",
        "耳机 (ěrjī)",
        "咖啡 (kāfēi)",
        "冰箱 (bīngxiāng)"
      ],
      "correct": 3,
      "explanation": "冰箱 = fridge.",
      "explanationAr": "ليه صح؟ 冰箱 تلاجة (冰 تلج). الفخ: 地图 خريطة."
    },
    {
      "id": "zh-exam-11",
      "question": "她是谁？ means…",
      "options": [
        "Where is she from?",
        "Who is she?",
        "What's her name?",
        "How old is she?"
      ],
      "correct": 1,
      "explanation": "谁 = who.",
      "explanationAr": "ليه صح؟ 谁 مين. الفخ: 哪 أنهي."
    },
    {
      "id": "zh-exam-12",
      "question": "我家有四口人 means…",
      "options": [
        "I have 4 homes",
        "My home is big",
        "Four people are old",
        "My family has 4 people"
      ],
      "correct": 3,
      "explanation": "四口人 = four family members.",
      "explanationAr": "ليه صح؟ 口 كلمة عدّ العيلة. الفخ: 家 بيت/عيلة مش عدد بيوت."
    },
    {
      "id": "zh-exam-13",
      "question": "Which is the polite 'you'?",
      "options": [
        "你",
        "他",
        "您",
        "们"
      ],
      "correct": 2,
      "explanation": "您 = polite you.",
      "explanationAr": "ليه صح؟ 您 تحتها قلب. الفخ: 们 علامة جمع."
    },
    {
      "id": "zh-exam-14",
      "question": "9月1号 is…",
      "options": [
        "January 9",
        "September 1",
        "9 o'clock",
        "Week 1"
      ],
      "correct": 1,
      "explanation": "Month first: September 1.",
      "explanationAr": "ليه صح؟ شهر قبل يوم. الفخ: ترتيب عربي معكوس."
    },
    {
      "id": "zh-exam-15",
      "question": "汉语 means…",
      "options": [
        "Chinese language",
        "China",
        "Chinese characters",
        "Chinese food"
      ],
      "correct": 0,
      "explanation": "汉语 = language; 汉字 = characters.",
      "explanationAr": "ليه صح؟ 语 لغة. الفخ: 汉字 الحروف."
    },
    {
      "id": "zh-exam-16",
      "question": "A: 谢谢你！ B: …",
      "options": [
        "没关系",
        "对不起",
        "不客气",
        "你好吗"
      ],
      "correct": 2,
      "explanation": "不客气 = you're welcome.",
      "explanationAr": "ليه صح؟ رد الشكر العفو. الفخ: 没关系 رد اعتذار."
    },
    {
      "id": "zh-exam-17",
      "question": "Which character is 'seven'?",
      "options": [
        "七",
        "一",
        "十",
        "八"
      ],
      "correct": 0,
      "explanation": "七 = seven.",
      "explanationAr": "ليه صح؟ 七 سبعة. الفخ: 十 عشرة و八 تمانية."
    },
    {
      "id": "zh-exam-18",
      "question": "我的汉语老师 — 的 shows…",
      "options": [
        "Question",
        "Negation",
        "Plural",
        "Possession (my)"
      ],
      "correct": 3,
      "explanation": "的 = possessive particle.",
      "explanationAr": "ليه صح؟ 的 بتاع/ملكية. الفخ: 们 جمع و吗 سؤال."
    },
    {
      "id": "zh-exam-19",
      "question": "女儿 means…",
      "options": [
        "Son",
        "Daughter",
        "Mother",
        "Sister"
      ],
      "correct": 1,
      "explanation": "女儿 = daughter.",
      "explanationAr": "ليه صح؟ 女 أنثى + 儿 طفل. الفخ: 儿子 ابن."
    },
    {
      "id": "zh-exam-20",
      "question": "这个字怎么读？ asks…",
      "options": [
        "How to write it",
        "What it means in Arabic",
        "Who wrote it",
        "How to read it aloud"
      ],
      "correct": 3,
      "explanation": "怎么读 = how is it pronounced.",
      "explanationAr": "ليه صح؟ 读 يقرأ بصوت. الفخ: 怎么写 كتابة."
    }
  ],
  visualSummaries: [{ src: "images/infographics/chinese-review.webp", title: "Chinese — Exam Review Cheat Sheet", captionAr: "ملخص الصيني للامتحان: أهم الكلمات والحروف والجذور بصمجة بالشكل، مع ترجمة عربي. دوس على الصورة تكبر.", orientation: "portrait" }],
  "examMinutes": 30,
  "gapsAr": [
    "ملفات الـ LMS: الدرس 1 متكرر 3 مرات بنفس المحتوى (ملفات 0 و1 و2 نسخ متطابقة)، وملف الدرس 5 (我会说汉语) صور بس من غير نص — اتقرأ بصريًا من الصفحات. ترتيب الدروس هنا زي ملفات الـ LMS (الدرس 5 = 我会说汉语 والدرس 6 = العيلة والسن).",
    "⚠️ سؤال 3 في ملف مراجعة الدكتور فيه غلطة (معلّم 同学 إجابة لسؤال student) — موضحة في شرح السؤال نفسه في قسم مراجعة الدكتور، والصح 学生.",
    "صور توصيل مراجعة الدكتور الأصلية مش منسوخة هنا (صور الملف نفسه) — اتبدلت بإيموجي لنفس الكلمات (سماعات، يوان، إيد، قهوة، ياكل، وردة، كولا، خريطة، سبعة، هدوم، تلاجة، خروف + عيلة وأعلام). لو عايز نفس صور الملف بالظبط محتاجين نضيف ملفات صور للموقع.",
    "لسه محتاج تأكيد: هل فيه فيديو مراجعة للدكتور غير ملف 练习一؟ وهل الامتحان بيطلب الحرف ولا الـ pinyin بس في توصيل الصور (الملف بيطلب pinyin في قسم وقسم تاني بيطلب كلمات)؟",
    "كلمات الألوان والأكل والجسم والصحة اللي كانت في النسخة المتوقعة القديمة اتشالت لأنها مش في محاضرات الـ LMS — لو الدكتور قال إنها داخلة في الامتحان نرجعها."
  ]
};
