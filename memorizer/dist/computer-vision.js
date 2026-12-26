/* Computer Vision – חומר לימוד המבוסס על דף הנוסחאות לפני clearpage. */
window.CV_UNITS = {
  "cv-1": "1. יסודות עיבוד תמונות",
  "cv-2": "2. סיווג תמונות",
  "cv-3": "3. ייצוגי תמונות ומדדי דמיון",
  "cv-4": "4. זיהוי אובייקטים",
  "cv-5": "5. סגמנטציה",
  "cv-6": "6. מודלי שפה-תמונה ואוצר מילים פתוח",
  "cv-7": "7. פיצ'רים מקומיים והתאמות",
  "cv-8": "8. טרנספורמציות ויישור תמונה",
  "cv-9": "9. מצלמות וכיול",
  "cv-10": "10. גיאומטריית Multi-View ושחזור 3D",
  "cv-11": "11. הבנת סצנות ב-3D",
  "cv-12": "12. GANs",
  "cv-13": "13. מודלי דיפוזיה",
  "cv-14": "14. NeRF, Gaussian Splatting ו-Text-to-3D",
  "cv-15": "15. נושאים כלליים – MLP"
};
window.CV_PACK = {
  "id": "computer-vision-sheet",
  "version": 1,
  "courseId": "computer-vision",
  "courseName": "ראייה ממוחשבת",
  "items": [
    {
      "id": "cv_rgb",
      "course": "computer-vision",
      "unit": "cv-1",
      "title": "RGB, grayscale ובינאריזציה",
      "topic": "יסודות עיבוד תמונות",
      "type": "Formula",
      "statement": "תמונת RGB מכילה שלושה ערוצים; בגווני אפור מחליפים אותם בעוצמה משוקללת אחת; סף הופך אותה לבינארית.",
      "formula": "I_g=0.299R+0.587G+0.114B",
      "question": "מה מאבד את מידע הצבע תוך שימור עוצמה?",
      "choices": [
        "grayscale",
        "padding",
        "חידוד",
        "הזזה"
      ],
      "answer": 0,
      "explanation": "תמונת RGB מכילה שלושה ערוצים; בגווני אפור מחליפים אותם בעוצמה משוקללת אחת; סף הופך אותה לבינארית.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            205,
            565
          ],
          "section": "פרק 1 – יסודות עיבוד תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_conv",
      "course": "computer-vision",
      "unit": "cv-1",
      "title": "קונבולוציה",
      "topic": "יסודות עיבוד תמונות",
      "type": "Formula",
      "statement": "כל פיקסל פלט הוא סכום מכפלות בין שכונת הקלט לקרנל; אותו קרנל מוחל בכל מיקום.",
      "formula": "(I\\star K)(x,y)=\\sum_{i,j}I(x+i,y+j)K(i,j)",
      "question": "על מה מבוסס שיתוף משקולות?",
      "choices": [
        "אותו קרנל בכל מיקום",
        "קרנל שונה לכל פיקסל",
        "תווית נפרדת לכל פיקסל",
        "ממוצע כל התמונות"
      ],
      "answer": 0,
      "explanation": "כל פיקסל פלט הוא סכום מכפלות בין שכונת הקלט לקרנל; אותו קרנל מוחל בכל מיקום.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            205,
            565
          ],
          "section": "פרק 1 – יסודות עיבוד תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_padding",
      "course": "computer-vision",
      "unit": "cv-1",
      "title": "Valid, Same, Full",
      "topic": "יסודות עיבוד תמונות",
      "type": "Formula",
      "statement": "בצעד יחידה, Valid ללא ריפוד מקטין את הממד, Same שומר עליו, Full מרחיב אותו.",
      "formula": "N_{out}=\\lfloor (N+2P-K)/S\\rfloor+1",
      "question": "קלט 32, קרנל 5, ללא ריפוד ובצעד 1. מה גודל הפלט?",
      "choices": [
        "28",
        "32",
        "27",
        "36"
      ],
      "answer": 0,
      "explanation": "מספר מיקומי הקרנל בכל ציר הוא 32−5+1=28.",
      "links": [
        "cv_conv"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            205,
            565
          ],
          "section": "פרק 1 – יסודות עיבוד תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_filters",
      "course": "computer-vision",
      "unit": "cv-1",
      "title": "טשטוש, נגזרות וחידוד",
      "topic": "יסודות עיבוד תמונות",
      "type": "Definition",
      "statement": "טשטוש גאוסי מחליק שינויים מקומיים; נגזרת מדגישה שינויי עוצמה; חידוד מדגיש פרטים. נגזרת מגבירה גם רעש.",
      "formula": "",
      "question": "למה להחליק לפני חישוב נגזרת?",
      "choices": [
        "כדי להפחית רעש בתדר גבוה",
        "כדי לאפס את כל התמונה",
        "כדי לקבל one-hot",
        "כי אין צורך בנגזרת לאחר מכן"
      ],
      "answer": 0,
      "explanation": "טשטוש גאוסי מחליק שינויים מקומיים; נגזרת מדגישה שינויי עוצמה; חידוד מדגיש פרטים. נגזרת מגבירה גם רעש.",
      "links": [
        "cv_conv"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            205,
            565
          ],
          "section": "פרק 1 – יסודות עיבוד תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_erosion",
      "course": "computer-vision",
      "unit": "cv-1",
      "title": "Erosion",
      "topic": "יסודות עיבוד תמונות",
      "type": "Formula",
      "statement": "פעולה מורפולוגית לא לינארית; הפיקסל נשאר חזית רק אם כל אלמנט הבנייה בחזית. כמינימום מקומי.",
      "formula": "A\\ominus B",
      "question": "מה קורה לנקודת חזית מבודדת בחלון 3×3?",
      "choices": [
        "נעלמת",
        "מתרחבת",
        "נשארת",
        "מקבלת צבע"
      ],
      "answer": 0,
      "explanation": "פעולה מורפולוגית לא לינארית; הפיקסל נשאר חזית רק אם כל אלמנט הבנייה בחזית. כמינימום מקומי.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            205,
            565
          ],
          "section": "פרק 1 – יסודות עיבוד תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dilation",
      "course": "computer-vision",
      "unit": "cv-1",
      "title": "Dilation",
      "topic": "יסודות עיבוד תמונות",
      "type": "Formula",
      "statement": "פיקסל פלט יהיה חזית אם לפחות פיקסל אחד באזור אלמנט הבנייה הוא חזית; כמקסימום מקומי.",
      "formula": "A\\oplus B",
      "question": "איזו פעולה יכולה לחבר רכיבים קרובים?",
      "choices": [
        "Dilation",
        "Erosion",
        "Softmax",
        "נרמול"
      ],
      "answer": 0,
      "explanation": "פיקסל פלט יהיה חזית אם לפחות פיקסל אחד באזור אלמנט הבנייה הוא חזית; כמקסימום מקומי.",
      "links": [
        "cv_erosion"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            205,
            565
          ],
          "section": "פרק 1 – יסודות עיבוד תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_opening",
      "course": "computer-vision",
      "unit": "cv-1",
      "title": "Opening ו-Closing",
      "topic": "יסודות עיבוד תמונות",
      "type": "Formula",
      "statement": "Opening הוא Erosion ואז Dilation, ומסיר רכיבים ובליטות קטנים. Closing בסדר ההפוך וממלא חורים ושקעים.",
      "formula": "A\\circ B=(A\\ominus B)\\oplus B,\\quad A\\bullet B=(A\\oplus B)\\ominus B",
      "question": "איזו פעולה מסירה בליטות קטנות תוך שימור צורת אובייקט גדול?",
      "choices": [
        "Opening",
        "Closing",
        "Dilation בלבד",
        "חידוד"
      ],
      "answer": 0,
      "explanation": "Opening הוא Erosion ואז Dilation, ומסיר רכיבים ובליטות קטנים. Closing בסדר ההפוך וממלא חורים ושקעים.",
      "links": [
        "cv_erosion",
        "cv_dilation"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            205,
            565
          ],
          "section": "פרק 1 – יסודות עיבוד תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_head",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Feature extractor, representation ו-head",
      "topic": "סיווג תמונות",
      "type": "Formula",
      "statement": "מחלץ תכונות ממפה קלט לייצוג; ראש הסיווג ממיר ייצוג ללוגיטים והסתברויות.",
      "formula": "z=f_\\theta(x),\\quad s=Wz+b",
      "question": "מהו הייצוג הפנימי עצמו, ולא הפונקציה שמייצרת אותו?",
      "choices": [
        "Representation",
        "Feature extractor",
        "Classification head",
        "Backbone"
      ],
      "answer": 0,
      "explanation": "מחלץ תכונות ממפה קלט לייצוג; ראש הסיווג ממיר ייצוג ללוגיטים והסתברויות.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_closed",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Closed vocabulary",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "קבוצת המחלקות קבועה מראש, ולכן שם חדש לבדו לא מוסיף מחלקה למסווג רגיל.",
      "formula": "",
      "question": "מדוע תיאור טקסט של מחלקה חדשה אינו מספיק?",
      "choices": [
        "אין פלט מתאים בראש הסיווג",
        "אי אפשר להזין תמונות חדשות",
        "Softmax אינו גזיר",
        "הרשת משתמשת רק בטקסט"
      ],
      "answer": 0,
      "explanation": "קבוצת המחלקות קבועה מראש, ולכן שם חדש לבדו לא מוסיף מחלקה למסווג רגיל.",
      "links": [
        "cv_head"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_train",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Train לעומת Inference",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "באימון מחשבים הפסד ומעדכנים משקלות. בהסקה המשקלות קבועים, Dropout כבוי בדרך כלל ו-BN משתמש בסטטיסטיקות שנצברו.",
      "formula": "",
      "question": "מה עושה Batch Normalization בהסקה רגילה?",
      "choices": [
        "משתמש בסטטיסטיקות האימון",
        "מאפס משקלות",
        "דורש תוויות אמת",
        "מבצע backpropagation"
      ],
      "answer": 0,
      "explanation": "באימון מחשבים הפסד ומעדכנים משקלות. בהסקה המשקלות קבועים, Dropout כבוי בדרך כלל ו-BN משתמש בסטטיסטיקות שנצברו.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_augment",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Generalization ו-Augmentation",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "הכללה היא ביצוע על דוגמאות חדשות. Augmentation מייצר וריאציות ששומרות על התווית.",
      "formula": "",
      "question": "מתי שינוי אינו augmentation תקין לסיווג?",
      "choices": [
        "כאשר הוא משנה את התווית",
        "כאשר הוא שומר משמעות",
        "כאשר הוא מגדיל מגוון",
        "כאשר הוא מבוצע באימון"
      ],
      "answer": 0,
      "explanation": "הכללה היא ביצוע על דוגמאות חדשות. Augmentation מייצר וריאציות ששומרות על התווית.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_softmax",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "One-hot ו-Softmax",
      "topic": "סיווג תמונות",
      "type": "Formula",
      "statement": "One-hot מסמן מחלקת אמת אחת; Softmax ממפה לוגיטים להסתברויות שסכומן 1. הוספת קבוע משותף מתבטלת במונה ובמכנה.",
      "formula": "p_k=\\frac{e^{z_k}}{\\sum_j e^{z_j}}",
      "question": "מה קורה ל-Softmax כשמוסיפים קבוע לכל הלוגיטים?",
      "choices": [
        "לא משתנה",
        "כל ההסתברויות גדלות",
        "כולן מתאפסות",
        "רק המחלקה המובילה משתנה"
      ],
      "answer": 0,
      "explanation": "One-hot מסמן מחלקת אמת אחת; Softmax ממפה לוגיטים להסתברויות שסכומן 1. הוספת קבוע משותף מתבטלת במונה ובמכנה.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ce",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Cross Entropy ו-0-1 Loss",
      "topic": "סיווג תמונות",
      "type": "Formula",
      "statement": "CE שווה למינוס לוג הסתברות מחלקת האמת ב-one-hot. 0-1 Loss רגיל הוא 1 בשגיאה ו-0 בהצלחה; בדף מופיע אינדיקטור שוויון שהוא ציון נכונות.",
      "formula": "L_{CE}=-\\sum_c y_c\\log p_c",
      "question": "איזו תחזית מקבלת CE נמוך יותר כשמחלקת האמת מקבלת 0.6 לעומת 0.9?",
      "choices": [
        "זו עם 0.9",
        "זו עם 0.6",
        "שתיהן זהות",
        "אין קשר להסתברות"
      ],
      "answer": 0,
      "explanation": "CE שווה למינוס לוג הסתברות מחלקת האמת ב-one-hot. 0-1 Loss רגיל הוא 1 בשגיאה ו-0 בהצלחה; בדף מופיע אינדיקטור שוויון שהוא ציון נכונות.",
      "links": [
        "cv_softmax"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_nn",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Nearest Neighbor",
      "topic": "סיווג תמונות",
      "type": "Formula",
      "statement": "מסווג קלאסי לפי דוגמת אימון הקרובה ביותר; מרחק פיקסלים רגיש להזזה גם אם המשמעות זהה.",
      "formula": "I^*=\\arg\\min_{I'}d(I,I')",
      "question": "מה הבעיה במרחק פיקסלים לסיווג?",
      "choices": [
        "שינוי מיקום קטן יכול לשנות פיקסלים רבים",
        "הוא תמיד אפס",
        "הוא לומד רשת עמוקה",
        "אינו משתמש בפיקסלים"
      ],
      "answer": 0,
      "explanation": "מסווג קלאסי לפי דוגמת אימון הקרובה ביותר; מרחק פיקסלים רגיש להזזה גם אם המשמעות זהה.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_bow",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Bag of Words",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "מחלצים descriptors, לומדים מילון ב-K-means, משייכים למילים חזותיות, בונים היסטוגרמה ומאמנים מסווג.",
      "formula": "",
      "question": "איזה מידע הולך לאיבוד ב-BoW רגיל?",
      "choices": [
        "הסדר המרחבי של המילים",
        "שכיחות כל מילה",
        "מספר האשכולות",
        "כל מידע מקומי"
      ],
      "answer": 0,
      "explanation": "מחלצים descriptors, לומדים מילון ב-K-means, משייכים למילים חזותיות, בונים היסטוגרמה ומאמנים מסווג.",
      "links": [
        "cv_nn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_cnn",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "CNN ושדה קליטה",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "שכבות קונבולוציה משתמשות במשקלות משותפים ושכונות מקומיות. עומק מגדיל את שדה הקליטה; pooling מפחית רזולוציה.",
      "formula": "",
      "question": "למה שתי קונבולוציות 3×3 בצעד 1 רואות אזור 5×5?",
      "choices": [
        "כל שכבה אוספת שכונות של פלט השכבה הקודמת",
        "כי הקרנל השני תמיד 5×5",
        "כי אין אקטיבציה",
        "כי יש 5 ערוצים"
      ],
      "answer": 0,
      "explanation": "שכבות קונבולוציה משתמשות במשקלות משותפים ושכונות מקומיות. עומק מגדיל את שדה הקליטה; pooling מפחית רזולוציה.",
      "links": [
        "cv_conv"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_params",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "פרמטרים ב-CNN",
      "topic": "סיווג תמונות",
      "type": "Formula",
      "statement": "לכל ערוץ פלט יש קרנל לכל ערוץ קלט ו-bias אחד. מספר הפרמטרים אינו תלוי בשטח התמונה.",
      "formula": "K^2C_{in}C_{out}+C_{out}",
      "question": "Conv 3×3 עם 16 ערוצי קלט ו-32 ערוצי פלט ו-bias: כמה פרמטרים?",
      "choices": [
        "4640",
        "4608",
        "320",
        "288"
      ],
      "answer": 0,
      "explanation": "לכל ערוץ פלט יש 3×3×16 משקלות ו-bias, ולכן 32×(144+1)=4640.",
      "links": [
        "cv_cnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_equiv",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Invariance לעומת Equivariance",
      "topic": "סיווג תמונות",
      "type": "Formula",
      "statement": "באינווריאנטיות הפלט נשמר; באקווריאנטיות הוא עובר טרנספורמציה מקבילה לקלט.",
      "formula": "f(Tx)=T'f(x)",
      "question": "תמונה הוזזה ומפת הסגמנטציה זזה בהתאם. מה מתקיים?",
      "choices": [
        "Equivariance",
        "Invariance",
        "Closed vocabulary",
        "Normalization"
      ],
      "answer": 0,
      "explanation": "באינווריאנטיות הפלט נשמר; באקווריאנטיות הוא עובר טרנספורמציה מקבילה לקלט.",
      "links": [
        "cv_cnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_alex",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "AlexNet",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "CNN מוקדם לסיווג עם ReLU, pooling ו-FC; Augmentation ו-Dropout עוזרים נגד overfitting.",
      "formula": "",
      "question": "איזה רכיב מפחית overfitting באימון?",
      "choices": [
        "Dropout",
        "NMS",
        "IoU",
        "הסרת אקטיבציות"
      ],
      "answer": 0,
      "explanation": "CNN מוקדם לסיווג עם ReLU, pooling ו-FC; Augmentation ו-Dropout עוזרים נגד overfitting.",
      "links": [
        "cv_cnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_vgg",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "VGGNet",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "ערימות קונבולוציות 3×3 ו-pooling. שתי שכבות קטנות יוצרות שדה קליטה דומה לקרנל גדול עם יותר אי-לינאריות ופחות פרמטרים בערוצים שווים.",
      "formula": "",
      "question": "למה להעדיף שתי קונבולוציות 3×3 מאחת 5×5?",
      "choices": [
        "שדה דומה ויותר אי-לינאריות",
        "שדה קטן בהכרח",
        "כל המשקלות קבועים",
        "אין צורך בגרדיאנטים"
      ],
      "answer": 0,
      "explanation": "ערימות קונבולוציות 3×3 ו-pooling. שתי שכבות קטנות יוצרות שדה קליטה דומה לקרנל גדול עם יותר אי-לינאריות ופחות פרמטרים בערוצים שווים.",
      "links": [
        "cv_cnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_resnet",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "ResNet",
      "topic": "סיווג תמונות",
      "type": "Formula",
      "statement": "בלוק residual לומד תיקון ומחבר את הקלט, עם projection אם הממדים שונים. החיבור הישיר מאפשר זרימת מידע וגרדיאנטים.",
      "formula": "y=x+F(x)",
      "question": "מה תפקיד מסלול ה-skip?",
      "choices": [
        "מעבר ישיר של מידע וגרדיאנטים",
        "לבטל את פונקציית ההפסד",
        "להגדיל תמיד רזולוציה",
        "לחשב IoU"
      ],
      "answer": 0,
      "explanation": "בלוק residual לומד תיקון ומחבר את הקלט, עם projection אם הממדים שונים. החיבור הישיר מאפשר זרימת מידע וגרדיאנטים.",
      "links": [
        "cv_cnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_transfer",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "Transfer Learning ו-Domain Adaptation",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "משתמשים במודל מאומן: מקפיאים backbone או מבצעים fine-tuning. Domain adaptation מטפל בפער התפלגויות מקור ויעד.",
      "formula": "",
      "question": "כשיש מעט תוויות והייצוג מתאים, מה סביר?",
      "choices": [
        "להקפיא backbone ולאמן head חדש",
        "למחוק את המשקלות",
        "לחשב NMS על התמונה",
        "לשנות את התמונות ל-one-hot"
      ],
      "answer": 0,
      "explanation": "משתמשים במודל מאומן: מקפיאים backbone או מבצעים fine-tuning. Domain adaptation מטפל בפער התפלגויות מקור ויעד.",
      "links": [
        "cv_head"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_datasets",
      "course": "computer-vision",
      "unit": "cv-2",
      "title": "ImageNet, MNIST, Caltech101, COCO",
      "topic": "סיווג תמונות",
      "type": "Definition",
      "statement": "MNIST מכיל ספרות בכתב יד; ImageNet לסיווג רחב; Caltech101 מחלקות אובייקטים; COCO כולל זיהוי וסגמנטציה.",
      "formula": "",
      "question": "איזה מאגר מתאים לזיהוי ומסיכות?",
      "choices": [
        "COCO",
        "MNIST",
        "Caltech101 בלבד",
        "מאגר לוגיטים"
      ],
      "answer": 0,
      "explanation": "MNIST מכיל ספרות בכתב יד; ImageNet לסיווג רחב; Caltech101 מחלקות אובייקטים; COCO כולל זיהוי וסגמנטציה.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            566,
            1086
          ],
          "section": "פרק 2 – סיווג תמונות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_embed",
      "course": "computer-vision",
      "unit": "cv-3",
      "title": "Feature ו-Embedding",
      "topic": "ייצוגי תמונות ומדדי דמיון",
      "type": "Definition",
      "statement": "Feature הוא מידע מועיל למשימה. Embedding הוא ייצוג וקטורי נלמד שבו דוגמאות קשורות קרובות.",
      "formula": "",
      "question": "האם embedding חייב לשמור כל פיקסל בהכרח?",
      "choices": [
        "לא, שומר מידע רלוונטי למטרה",
        "כן תמיד",
        "רק אם אורכו 3",
        "רק אם הוא one-hot"
      ],
      "answer": 0,
      "explanation": "Feature הוא מידע מועיל למשימה. Embedding הוא ייצוג וקטורי נלמד שבו דוגמאות קשורות קרובות.",
      "links": [
        "cv_head"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1087,
            1206
          ],
          "section": "פרק 3 – ייצוגי תמונות ומדדי דמיון"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_mse",
      "course": "computer-vision",
      "unit": "cv-3",
      "title": "L1, L2, MSE ו-PSNR",
      "topic": "ייצוגי תמונות ומדדי דמיון",
      "type": "Formula",
      "statement": "מדדים במרחב פיקסלים רגישים ליישור. PSNR הוא יחס לוגריתמי בין טווח העוצמה בריבוע ל-MSE.",
      "formula": "PSNR=10\\log_{10}(MAX^2/MSE)",
      "question": "מה קורה ל-PSNR כשה-MSE גדל בטווח קבוע?",
      "choices": [
        "יורד",
        "גדל",
        "לא משתנה",
        "נהיה תמיד 0"
      ],
      "answer": 0,
      "explanation": "מדדים במרחב פיקסלים רגישים ליישור. PSNR הוא יחס לוגריתמי בין טווח העוצמה בריבוע ל-MSE.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1087,
            1206
          ],
          "section": "פרק 3 – ייצוגי תמונות ומדדי דמיון"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_perceptual",
      "course": "computer-vision",
      "unit": "cv-3",
      "title": "LPIPS ו-VGG Loss",
      "topic": "ייצוגי תמונות ומדדי דמיון",
      "type": "Definition",
      "statement": "מרחקים בין פיצ'רים נלמדים מודדים דמיון תפיסתי מעבר להשוואה פיקסל לפיקסל. LPIPS משתמש בתכונות מנורמלות ומשקלות נלמדות.",
      "formula": "",
      "question": "איזה מדד מתאים יותר לדמיון תפיסתי?",
      "choices": [
        "LPIPS",
        "IoU של תיבות",
        "מרחק אפיפולרי",
        "דרגת מטריצה"
      ],
      "answer": 0,
      "explanation": "מרחקים בין פיצ'רים נלמדים מודדים דמיון תפיסתי מעבר להשוואה פיקסל לפיקסל. LPIPS משתמש בתכונות מנורמלות ומשקלות נלמדות.",
      "links": [
        "cv_embed",
        "cv_mse"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1087,
            1206
          ],
          "section": "פרק 3 – ייצוגי תמונות ומדדי דמיון"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ssim",
      "course": "computer-vision",
      "unit": "cv-3",
      "title": "SSIM",
      "topic": "ייצוגי תמונות ומדדי דמיון",
      "type": "Definition",
      "statement": "משווה בהירות, ניגודיות ומבנה מקומי, ולא מחלקה סמנטית.",
      "formula": "",
      "question": "מה אינו רכיב של SSIM?",
      "choices": [
        "שם המחלקה",
        "בהירות",
        "ניגודיות",
        "מבנה"
      ],
      "answer": 0,
      "explanation": "משווה בהירות, ניגודיות ומבנה מקומי, ולא מחלקה סמנטית.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1087,
            1206
          ],
          "section": "פרק 3 – ייצוגי תמונות ומדדי דמיון"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_semantic",
      "course": "computer-vision",
      "unit": "cv-3",
      "title": "Semantic vs Perceptual Similarity",
      "topic": "ייצוגי תמונות ומדדי דמיון",
      "type": "Definition",
      "statement": "דמיון סמנטי מתמקד בתוכן ובמשמעות; תפיסתי במראה. CLIP יכול להשוות ייצוגים סמנטיים.",
      "formula": "",
      "question": "כלבים מאותו סוג בתנוחות וצבעים שונים: איזה דמיון מובהק?",
      "choices": [
        "סמנטי",
        "פיקסלי מדויק",
        "IoU של תיבות",
        "שונות רעש"
      ],
      "answer": 0,
      "explanation": "דמיון סמנטי מתמקד בתוכן ובמשמעות; תפיסתי במראה. CLIP יכול להשוות ייצוגים סמנטיים.",
      "links": [
        "cv_embed",
        "cv_perceptual"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1087,
            1206
          ],
          "section": "פרק 3 – ייצוגי תמונות ומדדי דמיון"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_det",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Object Detection",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "גלאי חוזה תיבות, מחלקות וציונים למספר אובייקטים; ראש רגרסיה חוזה קואורדינטות.",
      "formula": "",
      "question": "במה זיהוי שונה מסיווג תמונות?",
      "choices": [
        "מחזיר גם מיקומי אובייקטים",
        "מחזיר רק תווית כללית",
        "מחזיר עומק לכל פיקסל",
        "מחזיר רק מסיכת רקע"
      ],
      "answer": 0,
      "explanation": "גלאי חוזה תיבות, מחלקות וציונים למספר אובייקטים; ראש רגרסיה חוזה קואורדינטות.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_proposals",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Sliding Window, Pyramid, Proposals",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "חלון מחליק בוחן מיקומים; פירמידה מחפשת בסקלות שונות; הצעות אזורים מצמצמות מספר אזורים לבדיקה.",
      "formula": "",
      "question": "למה צריך פירמידה בחיפוש בחלון קבוע?",
      "choices": [
        "כדי לזהות אובייקטים בגדלים שונים",
        "כדי לקבוע מחלקות חדשות",
        "כדי לאמן SVM בהסקה",
        "כדי לבטל קואורדינטות"
      ],
      "answer": 0,
      "explanation": "חלון מחליק בוחן מיקומים; פירמידה מחפשת בסקלות שונות; הצעות אזורים מצמצמות מספר אזורים לבדיקה.",
      "links": [
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_anchors",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Anchors",
      "topic": "זיהוי אובייקטים",
      "type": "Formula",
      "statement": "תיבות ייחוס מוגדרות מראש בסקלות ויחסי ממדים שונים. לומדים תיקוני מרכז וגודל ביחס אליהן; proposal היא תיבה מותאמת.",
      "formula": "x=x_a+t_xw_a,\\quad w=w_ae^{t_w}",
      "question": "מה ההבדל בין Anchor ל-Proposal?",
      "choices": [
        "Anchor ייחוס, Proposal תוצאה של חיזוי",
        "שניהם GT",
        "Proposal קבוע ו-Anchor נלמד לתמונה",
        "Anchor הוא תווית בלבד"
      ],
      "answer": 0,
      "explanation": "תיבות ייחוס מוגדרות מראש בסקלות ויחסי ממדים שונים. לומדים תיקוני מרכז וגודל ביחס אליהן; proposal היא תיבה מותאמת.",
      "links": [
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_iou",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "IoU",
      "topic": "זיהוי אובייקטים",
      "type": "Formula",
      "statement": "שטח החיתוך חלקי שטח האיחוד. שתי תיבות בשטח 10 וחיתוך 5 יוצרות איחוד 15.",
      "formula": "IoU=\\frac{|A\\cap B|}{|A\\cup B|}",
      "question": "מהו IoU של תיבות אלו?",
      "choices": [
        "1/3",
        "1/2",
        "1/4",
        "1"
      ],
      "answer": 0,
      "explanation": "שטח האיחוד הוא 10+10−5=15, לכן 5/15=1/3.",
      "links": [
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_pr",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Precision ו-Recall",
      "topic": "זיהוי אובייקטים",
      "type": "Formula",
      "statement": "Precision: שיעור זיהויים נכונים מתוך תחזיות. Recall: שיעור אובייקטי אמת שזוהו. FP נוספים מגדילים את מכנה Precision.",
      "formula": "P=\\frac{TP}{TP+FP},\\quad R=\\frac{TP}{TP+FN}",
      "question": "מוסיפים FP בלי לשנות TP ו-FN. מה קורה?",
      "choices": [
        "Precision יורד ו-Recall קבוע",
        "Recall יורד ו-Precision קבוע",
        "שניהם עולים",
        "שניהם קבועים"
      ],
      "answer": 0,
      "explanation": "Precision: שיעור זיהויים נכונים מתוך תחזיות. Recall: שיעור אובייקטי אמת שזוהו. FP נוספים מגדילים את מכנה Precision.",
      "links": [
        "cv_iou"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ap",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "AP ו-mAP",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "ממיינים זיהויים לפי ביטחון, מתאימים ל-GT פעם אחת ומחשבים שטח תחת Precision-Recall. mAP ממוצע AP על מחלקות ולעיתים ספי IoU.",
      "formula": "",
      "question": "למה AP אינו Precision בסף אחד?",
      "choices": [
        "מסכם ביצועים לאורך ספי ביטחון",
        "מחשב רק FN",
        "אינו משתמש בציונים",
        "מודד רק שטח תיבה"
      ],
      "answer": 0,
      "explanation": "ממיינים זיהויים לפי ביטחון, מתאימים ל-GT פעם אחת ומחשבים שטח תחת Precision-Recall. mAP ממוצע AP על מחלקות ולעיתים ספי IoU.",
      "links": [
        "cv_pr"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_nms",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Non-Maximal Suppression",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "בוחרים תיבה בעלת ציון מרבי, מדכאים תיבות מאותה מחלקה שחופפות מעל הסף וחוזרים. חפיפה אינה בהכרח כפילות.",
      "formula": "",
      "question": "איך NMS עלול לפספס אובייקטים סמוכים?",
      "choices": [
        "תיבות של אובייקטים שונים חופפות מעל הסף",
        "מאמן מחדש גלאי",
        "מדכא תמיד תיבות ללא חפיפה",
        "משווה רק טקסט"
      ],
      "answer": 0,
      "explanation": "בוחרים תיבה בעלת ציון מרבי, מדכאים תיבות מאותה מחלקה שחופפות מעל הסף וחוזרים. חפיפה אינה בהכרח כפילות.",
      "links": [
        "cv_iou"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_hough",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Classic Hough Voting",
      "topic": "זיהוי אובייקטים",
      "type": "Formula",
      "statement": "נקודות קצה מצביעות לפרמטרים אפשריים של צורה; שיא במרחב פרמטרים מציין צורה הנתמכת בידי נקודות רבות.",
      "formula": "\\rho=x\\cos\\theta+y\\sin\\theta",
      "question": "מה מייצגת נקודה במרחב Hough לקווים?",
      "choices": [
        "קו אפשרי בתמונה",
        "פיקסל אחד",
        "מחלקת תמונה",
        "תיבת זיהוי"
      ],
      "answer": 0,
      "explanation": "נקודות קצה מצביעות לפרמטרים אפשריים של צורה; שיא במרחב פרמטרים מציין צורה הנתמכת בידי נקודות רבות.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_houghdet",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Hough Voting Detector",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "באימון שומרים תכונות מקומיות והיסטים למרכז. בהתאמה, תכונות מצביעות למרכזים אפשריים; שיא מציין מופע.",
      "formula": "",
      "question": "למה אפשר לזהות אובייקט מוסתר חלקית?",
      "choices": [
        "תכונות גלויות עדיין מצביעות למרכז",
        "כל הפיקסלים חייבים להיות גלויים",
        "דורש depth map",
        "דורש RPN"
      ],
      "answer": 0,
      "explanation": "באימון שומרים תכונות מקומיות והיסטים למרכז. בהתאמה, תכונות מצביעות למרכזים אפשריים; שיא מציין מופע.",
      "links": [
        "cv_hough"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_rcnn",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "R-CNN",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "Selective Search מציע אזורים; CNN מעבד כל אזור בנפרד, SVM מסווג ורגרסיה מתקנת את התיבה. אימון בשלבים.",
      "formula": "",
      "question": "מהו צוואר הבקבוק?",
      "choices": [
        "CNN נפרד לכל הצעה",
        "חוסר תיבות",
        "אין מסווג",
        "NMS אינו אפשרי"
      ],
      "answer": 0,
      "explanation": "Selective Search מציע אזורים; CNN מעבד כל אזור בנפרד, SVM מסווג ורגרסיה מתקנת את התיבה. אימון בשלבים.",
      "links": [
        "cv_proposals",
        "cv_cnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_roipool",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "RoI Pooling",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "ממפת פיצ'רים ואזור עניין מחלקים לתאים ומבצעים max pooling בכל תא. עיגול גבולות פוגע בדיוק.",
      "formula": "",
      "question": "למה נועד RoI Pooling?",
      "choices": [
        "ייצוג בגודל קבוע מאזורים בגדלים שונים",
        "למידת עוגנים",
        "יצירת תוויות אמת",
        "חישוב AP"
      ],
      "answer": 0,
      "explanation": "ממפת פיצ'רים ואזור עניין מחלקים לתאים ומבצעים max pooling בכל תא. עיגול גבולות פוגע בדיוק.",
      "links": [
        "cv_cnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_fast",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Fast R-CNN",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "מחלצים מפת פיצ'רים אחת, משתמשים ב-Selective Search וב-RoI Pooling, ואז מסווגים ומתקנים תיבות.",
      "formula": "",
      "question": "מה נשאר חיצוני למודל?",
      "choices": [
        "Selective Search",
        "Backbone",
        "ראש סיווג",
        "רגרסיה"
      ],
      "answer": 0,
      "explanation": "מחלצים מפת פיצ'רים אחת, משתמשים ב-Selective Search וב-RoI Pooling, ואז מסווגים ומתקנים תיבות.",
      "links": [
        "cv_rcnn",
        "cv_roipool"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_rpn",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "RPN",
      "topic": "זיהוי אובייקטים",
      "type": "Formula",
      "statement": "רשת נלמדת על מפת פיצ'רים משותפת. לכל anchor חוזה objectness וארבעה offsets; מסננים ומפעילים NMS.",
      "formula": "4k",
      "question": "מהו פלט הרגרסיה עבור 9 anchors בכל מיקום?",
      "choices": [
        "36 ערכים",
        "18",
        "9",
        "4"
      ],
      "answer": 0,
      "explanation": "לכל עוגן חוזים ארבעה ערכי רגרסיה למיקום המרכז ולגודל. 9×4=36.",
      "links": [
        "cv_anchors",
        "cv_nms"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_rpntrain",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "אימון RPN",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "עוגנים positive, negative או ignore לפי IoU עם GT. מחשבים הפסד רגרסיה רק לחיוביים שיש להם תיבת אמת מתאימה.",
      "formula": "",
      "question": "למה לא לחשב רגרסיה לעוגן שלילי?",
      "choices": [
        "אין תיבת אמת מתאימה לתיקון",
        "אין לו objectness",
        "הוא מחוץ לתמונה תמיד",
        "IoU אסור באימון"
      ],
      "answer": 0,
      "explanation": "עוגנים positive, negative או ignore לפי IoU עם GT. מחשבים הפסד רגרסיה רק לחיוביים שיש להם תיבת אמת מתאימה.",
      "links": [
        "cv_rpn",
        "cv_iou"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_faster",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Faster R-CNN",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "מחליף Selective Search ב-RPN המשתף backbone עם ראש הזיהוי וה-RoI.",
      "formula": "",
      "question": "מה השתנה ביחס ל-Fast R-CNN?",
      "choices": [
        "מחולל ההצעות הוא RPN נלמד",
        "אין backbone",
        "אין רגרסיה",
        "אין RoI"
      ],
      "answer": 0,
      "explanation": "מחליף Selective Search ב-RPN המשתף backbone עם ראש הזיהוי וה-RoI.",
      "links": [
        "cv_fast",
        "cv_rpn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_align",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "RoI Align",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "משמר קואורדינטות רציפות ומבצע דגימה בילינארית ללא עיגול. מדויק יותר למסיכות.",
      "formula": "",
      "question": "מה ההבדל המרכזי מ-RoI Pooling?",
      "choices": [
        "נמנע מעיגול קואורדינטות",
        "מחליף backbone",
        "חוזה anchors",
        "לומד class labels בעצמו"
      ],
      "answer": 0,
      "explanation": "משמר קואורדינטות רציפות ומבצע דגימה בילינארית ללא עיגול. מדויק יותר למסיכות.",
      "links": [
        "cv_roipool"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_maskrcnn",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Mask R-CNN",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "מוסיף ראש מסיכה לכל RoI ומחליף RoI Pooling ב-RoI Align כדי לשמור על דיוק פיקסלי.",
      "formula": "",
      "question": "מה מוסיף מעבר ל-Faster R-CNN?",
      "choices": [
        "מסיכת מופע",
        "תיאור טקסט",
        "גלאי Hough",
        "מטריצת E"
      ],
      "answer": 0,
      "explanation": "מוסיף ראש מסיכה לכל RoI ומחליף RoI Pooling ב-RoI Align כדי לשמור על דיוק פיקסלי.",
      "links": [
        "cv_faster",
        "cv_align"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_yolo",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "YOLO v1",
      "topic": "זיהוי אובייקטים",
      "type": "Formula",
      "statement": "גלאי חד-שלבי: גריד S×S; כל תא חוזה N תיבות ווקטור C הסתברויות מחלקות משותף. מסננים ציונים ומפעילים NMS.",
      "formula": "S\\times S\\times(5N+C)",
      "question": "למה מתקשה כשמרכזי כמה אובייקטים באותו תא?",
      "choices": [
        "מספר תיבות מוגבל ווקטור מחלקות משותף",
        "CNN נפרד לכל הצעה",
        "נדרש RPN",
        "התא חוזה מסיכות בלבד"
      ],
      "answer": 0,
      "explanation": "גלאי חד-שלבי: גריד S×S; כל תא חוזה N תיבות ווקטור C הסתברויות מחלקות משותף. מסננים ציונים ומפעילים NMS.",
      "links": [
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_yoloshape",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "YOLO: ממדי פלט",
      "topic": "זיהוי אובייקטים",
      "type": "Formula",
      "statement": "כל תא חוזה חמישה ערכים לכל תיבה ו-C הסתברויות מחלקה. עבור S=7,N=2,C=20 יש 30 ערכים בכל תא.",
      "formula": "S\\times S\\times(5N+C)",
      "question": "מהי צורת הפלט?",
      "choices": [
        "7×7×30",
        "7×7×50",
        "7×7×10",
        "98×25"
      ],
      "answer": 0,
      "explanation": "בכל תא 5×2+20=30 ערכים. הגריד הוא 7×7.",
      "links": [
        "cv_yolo"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_yoloassign",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "YOLO: Responsible Cell/Box",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "התא המכיל את מרכז GT אחראי; בוחרים תחזית עם IoU הגבוה ביותר בתא, ולאחרות ללא שיוך יעד ביטחון אפס.",
      "formula": "",
      "question": "שתי תיבות בתא עם IoU של 0.4 ו-0.7. מי אחראית?",
      "choices": [
        "זו עם 0.7",
        "זו עם 0.4",
        "שתיהן תמיד",
        "אף אחת"
      ],
      "answer": 0,
      "explanation": "התא המכיל את מרכז GT אחראי; בוחרים תחזית עם IoU הגבוה ביותר בתא, ולאחרות ללא שיוך יעד ביטחון אפס.",
      "links": [
        "cv_yolo",
        "cv_iou"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_yolov2",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "YOLO v2",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "משתמש בעוגנים ובשיפורים בארכיטקטורה ובאימון. העוגנים מספקים התחלה מובנית לחיזוי גדלים וצורות.",
      "formula": "",
      "question": "מה תפקיד העוגנים?",
      "choices": [
        "ללמוד תיקונים לתיבות ייחוס",
        "לבטל חיזוי מיקום",
        "להפוך את הגלאי לדו-שלבי",
        "לייצר עומק"
      ],
      "answer": 0,
      "explanation": "משתמש בעוגנים ובשיפורים בארכיטקטורה ובאימון. העוגנים מספקים התחלה מובנית לחיזוי גדלים וצורות.",
      "links": [
        "cv_yolo",
        "cv_anchors"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_hungarian",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Hungarian Matching",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "מתאים תחזיות ל-GT חד-חד-ערכית תוך מזעור עלות כוללת. בחירה עצמאית לכל GT עלולה לשייך אותה תחזית פעמיים.",
      "formula": "",
      "question": "למה שידוך גלובלי עדיף על בחירה עצמאית?",
      "choices": [
        "מונע התאמה כפולה של אותה תחזית",
        "כל עלות חייבת להיות אפס",
        "מתבצע רק בהסקה",
        "אין צורך ב-GT"
      ],
      "answer": 0,
      "explanation": "מתאים תחזיות ל-GT חד-חד-ערכית תוך מזעור עלות כוללת. בחירה עצמאית לכל GT עלולה לשייך אותה תחזית פעמיים.",
      "links": [
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_detr",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "DETR",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "Backbone ו-Transformer עם object queries מפיקים תיבות ומחלקות; באימון Hungarian Matching ולא משודכות הן no-object.",
      "formula": "",
      "question": "למה DETR אינו זקוק בדרך כלל ל-NMS?",
      "choices": [
        "אימון חד-חד-ערכי מעודד תחזית אחת לכל GT",
        "אינו חוזה תיבות",
        "מפיק רק פיקסל",
        "NMS הוא חלק מ-Transformer"
      ],
      "answer": 0,
      "explanation": "Backbone ו-Transformer עם object queries מפיקים תיבות ומחלקות; באימון Hungarian Matching ולא משודכות הן no-object.",
      "links": [
        "cv_hungarian",
        "cv_nms"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_grounding",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Grounding DINO",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "גלאי מונחה טקסט המשלב ייצוגים חזותיים וטקסטואליים ומחזיר תיבות עם ציוני התאמה.",
      "formula": "",
      "question": "כיצד יכול לזהות מחלקה חדשה?",
      "choices": [
        "משווה אזורים לתיאור טקסט",
        "מאמן SVM בכל הסקה",
        "משתמש רק ב-IoU",
        "מסדר RGB מחדש"
      ],
      "answer": 0,
      "explanation": "גלאי מונחה טקסט המשלב ייצוגים חזותיים וטקסטואליים ומחזיר תיבות עם ציוני התאמה.",
      "links": [
        "cv_detr"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_tracking",
      "course": "computer-vision",
      "unit": "cv-4",
      "title": "Detector לעומת Tracker",
      "topic": "זיהוי אובייקטים",
      "type": "Definition",
      "statement": "Detector מחזיר זיהויים בכל פריים; Tracker מקשר לאורך זמן כדי לשמור מזהה עקבי של אותו אובייקט.",
      "formula": "",
      "question": "מה מוסיף Tracking?",
      "choices": [
        "זהות עקבית בין פריימים",
        "רק AP",
        "מטריצת מצלמה",
        "תווית וידאו אחת"
      ],
      "answer": 0,
      "explanation": "Detector מחזיר זיהויים בכל פריים; Tracker מקשר לאורך זמן כדי לשמור מזהה עקבי של אותו אובייקט.",
      "links": [
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            1207,
            3432
          ],
          "section": "פרק 4 – זיהוי אובייקטים"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_segtypes",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Semantic, Instance ו-Panoptic",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "סמנטית נותנת לכל פיקסל מחלקה; מופעית מפרידה אובייקטים מאותה מחלקה; פנופטית משלבת סיווג כל הפיקסלים ומזהה מופע ל-Things, ללא מזהה מופע ל-Stuff.",
      "formula": "",
      "question": "מה נדרש להפרדת שני כלבים לאותה מחלקה אך למסיכות שונות?",
      "choices": [
        "Instance Segmentation",
        "Semantic בלבד",
        "סיווג תמונה",
        "אומדן עומק"
      ],
      "answer": 0,
      "explanation": "סמנטית נותנת לכל פיקסל מחלקה; מופעית מפרידה אובייקטים מאותה מחלקה; פנופטית משלבת סיווג כל הפיקסלים ומזהה מופע ל-Things, ללא מזהה מופע ל-Stuff.",
      "links": [
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_kmeans",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "K-means לסגמנטציה",
      "topic": "סגמנטציה",
      "type": "Formula",
      "statement": "מקבצים פיקסלים לפי תכונות צבע ומיקום: מאתחלים k מרכזים, משייכים לקרוב ומעדכנים לממוצע. K-means++ משפר את האתחול.",
      "formula": "\\min_{\\mu,c}\\sum_i\\|x_i-\\mu_{c_i}\\|^2",
      "question": "למה לכלול קואורדינטות ב-feature?",
      "choices": [
        "כדי לעודד קיבוץ פיקסלים קרובים בנוסף לדמיון צבע",
        "לבטל אשכולות",
        "להבטיח גילוי כל מופע",
        "לבטל תלות באתחול"
      ],
      "answer": 0,
      "explanation": "מקבצים פיקסלים לפי תכונות צבע ומיקום: מאתחלים k מרכזים, משייכים לקרוב ומעדכנים לממוצע. K-means++ משפר את האתחול.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_meanshift",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Mean Shift",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "מזיז נקודות לממוצע משוקלל בשכונה עד התכנסות לשיא צפיפות. לא צריך לבחור מספר אשכולות מראש; רוחב חלון משפיע על מספרם.",
      "formula": "",
      "question": "איזה פרמטר קובע את רמת הפירוט?",
      "choices": [
        "Bandwidth",
        "מספר anchors",
        "סף NMS",
        "מספר מחלקות קבוע"
      ],
      "answer": 0,
      "explanation": "מזיז נקודות לממוצע משוקלל בשכונה עד התכנסות לשיא צפיפות. לא צריך לבחור מספר אשכולות מראש; רוחב חלון משפיע על מספרם.",
      "links": [
        "cv_kmeans"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_graph",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Graph-based Segmentation ו-Normalized Cuts",
      "topic": "סגמנטציה",
      "type": "Formula",
      "statement": "פיקסלים הם צמתים וקשתות מייצגות דמיון. Normalized Cut מחלק לפי עלות יחסית לקישוריות, כדי למנוע בידוד צמתים קטנים.",
      "formula": "Ncut(A,B)=\\frac{cut(A,B)}{assoc(A,V)}+\\frac{cut(A,B)}{assoc(B,V)}",
      "question": "למה לא למזער רק את משקל החיתוך?",
      "choices": [
        "עלול להיווצר פתרון טריוויאלי שמבודד צומת קטן",
        "הגרף לא כולל קשתות",
        "אין קשר לדמיון",
        "כל החיתוכים חייבים להיות שווים"
      ],
      "answer": 0,
      "explanation": "פיקסלים הם צמתים וקשתות מייצגות דמיון. Normalized Cut מחלק לפי עלות יחסית לקישוריות, כדי למנוע בידוד צמתים קטנים.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_fcn",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "FCN",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "מחליפה ראש FC בשכבות קונבולוציה ומפיקה פלט מרחבי. Downsampling משפר הקשר ושדה קליטה אך מאבד פרטים וגבולות.",
      "formula": "",
      "question": "למה פלט ברזולוציה נמוכה אינו מספיק למסכה מדויקת?",
      "choices": [
        "גבולות ופרטים קטנים אובדים",
        "אין מידע סמנטי",
        "יש יותר מדי פיקסלים",
        "מחזיר תמיד תווית אחת"
      ],
      "answer": 0,
      "explanation": "מחליפה ראש FC בשכבות קונבולוציה ומפיקה פלט מרחבי. Downsampling משפר הקשר ושדה קליטה אך מאבד פרטים וגבולות.",
      "links": [
        "cv_cnn",
        "cv_segtypes"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_upsample",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Upsampling",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "Nearest Neighbor משכפל; Bilinear משקלל שכנים; Bed of Nails מכניס אפסים בין הדגימות.",
      "formula": "",
      "question": "איזו פעולה מתחשבת בארבעה שכנים בדו-ממד?",
      "choices": [
        "Bilinear interpolation",
        "Nearest Neighbor",
        "Max pooling",
        "Bed of Nails"
      ],
      "answer": 0,
      "explanation": "Nearest Neighbor משכפל; Bilinear משקלל שכנים; Bed of Nails מכניס אפסים בין הדגימות.",
      "links": [
        "cv_fcn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_transconv",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Transposed Convolution",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "הגדלת רזולוציה נלמדת שניתנת לתיאור כהכנסת אפסים ואחריה קונבולוציה. אינה בהכרח הופכית לקונבולוציה.",
      "formula": "",
      "question": "האם הפעולה מבטיחה שחזור הקלט המקורי?",
      "choices": [
        "לא, זו הגדלת רזולוציה נלמדת",
        "כן לכל קרנל",
        "כן לאחר pooling",
        "כן רק בצעד 2"
      ],
      "answer": 0,
      "explanation": "הגדלת רזולוציה נלמדת שניתנת לתיאור כהכנסת אפסים ואחריה קונבולוציה. אינה בהכרח הופכית לקונבולוציה.",
      "links": [
        "cv_upsample"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dilated",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Atrous / Dilated Convolution",
      "topic": "סגמנטציה",
      "type": "Formula",
      "statement": "ריווח דגימות הקרנל מגדיל שדה קליטה בלי להגדיל פרמטרים או להקטין רזולוציה עקב stride.",
      "formula": "K_{eff}=1+(K-1)d",
      "question": "קרנל 3×3 עם dilation 2 מכסה איזה שדה אפקטיבי?",
      "choices": [
        "5×5",
        "3×3",
        "6×6",
        "2×2"
      ],
      "answer": 0,
      "explanation": "הקרנל כולל 3 איברים בכל ציר עם רווח 2 ביניהם: 1+2×(3−1)=5.",
      "links": [
        "cv_fcn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_unet",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "U-Net",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "Encoder מקטין רזולוציה; Decoder מגדיל; skip connections משרשרים מפות מהמקודד למפענח. ראש 1×1 נותן logits לכל פיקסל.",
      "formula": "",
      "question": "מה תפקיד skip connections?",
      "choices": [
        "מעבירות פרטים מרחביים מוקדמים למפענח",
        "חיזוי anchors",
        "מחליפות CE ב-NMS",
        "מקטינות את כל הערוצים לאפס"
      ],
      "answer": 0,
      "explanation": "Encoder מקטין רזולוציה; Decoder מגדיל; skip connections משרשרים מפות מהמקודד למפענח. ראש 1×1 נותן logits לכל פיקסל.",
      "links": [
        "cv_fcn",
        "cv_upsample"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_deeplab",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "DeepLab v2/v3 ו-ASPP",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "Atrous Spatial Pyramid Pooling משלב מסלולים בקצבי dilation שונים להקשר רב-סקאלי. v3 מוסיף הקשר גלובלי ומשפר את ASPP.",
      "formula": "",
      "question": "מה עושה ASPP?",
      "choices": [
        "מפיק תכונות משדות קליטה שונים במקביל",
        "מחזיר רק תווית תמונה",
        "מחייב RoI לכל אובייקט",
        "מסיר הקשר"
      ],
      "answer": 0,
      "explanation": "Atrous Spatial Pyramid Pooling משלב מסלולים בקצבי dilation שונים להקשר רב-סקאלי. v3 מוסיף הקשר גלובלי ומשפר את ASPP.",
      "links": [
        "cv_dilated"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_psp",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "PSPNet",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "Pyramid Pooling Module מבצע pooling במספר רזולוציות, מגדיל את המפות ומשלב עם הפיצ'רים המקוריים.",
      "formula": "",
      "question": "מה שונה מ-ASPP?",
      "choices": [
        "Pooling בכמה גדלים במקום בעיקר dilation",
        "אין backbone",
        "מזהה רק קווים",
        "לא עושה סגמנטציה"
      ],
      "answer": 0,
      "explanation": "Pyramid Pooling Module מבצע pooling במספר רזולוציות, מגדיל את המפות ומשלב עם הפיצ'רים המקוריים.",
      "links": [
        "cv_deeplab",
        "cv_upsample"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_mask2former",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Mask2Former",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "Pixel decoder ו-Transformer decoder מפיקים מסיכות וציוני מחלקה בעזרת masked attention. Hungarian matching מתאים מסיכות ל-GT.",
      "formula": "",
      "question": "כיצד ארכיטקטורה אחת תומכת בשלושה סוגי סגמנטציה?",
      "choices": [
        "מפענחת אותה קבוצת מסיכות ומחלקות בהתאם למשימה",
        "מייצרת רק תיבות",
        "מאמנת שלושה מודלים בהסקה",
        "כל פיקסל הוא query"
      ],
      "answer": 0,
      "explanation": "Pixel decoder ו-Transformer decoder מפיקים מסיכות וציוני מחלקה בעזרת masked attention. Hungarian matching מתאים מסיכות ל-GT.",
      "links": [
        "cv_segtypes",
        "cv_hungarian"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_mesh",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Mesh R-CNN",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "גלאי דו-ממדי מורחב לחיזוי צורה: חוזה voxels ראשוניים, ממיר ל-mesh ומעדן קודקודים ברשת גרפית.",
      "formula": "",
      "question": "מהו הפלט הנוסף?",
      "choices": [
        "Mesh תלת-ממדי לכל אובייקט",
        "מטריצת F",
        "וקטור CLIP",
        "מפת רזולוציה בלבד"
      ],
      "answer": 0,
      "explanation": "גלאי דו-ממדי מורחב לחיזוי צורה: חוזה voxels ראשוניים, ממיר ל-mesh ומעדן קודקודים ברשת גרפית.",
      "links": [
        "cv_maskrcnn"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_sam",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "SAM",
      "topic": "סגמנטציה",
      "type": "Definition",
      "statement": "Image encoder מפיק ייצוג תמונה; prompt encoder מקודד נקודות או תיבות; mask decoder חוזה מסיכות וציוני איכות.",
      "formula": "",
      "question": "למה אפשר להזין prompt נוסף ביעילות?",
      "choices": [
        "משתמשים שוב בייצוג התמונה",
        "מאמנים encoder מחדש",
        "המסכה ידועה מראש",
        "התמונה לא נחוצה"
      ],
      "answer": 0,
      "explanation": "Image encoder מפיק ייצוג תמונה; prompt encoder מקודד נקודות או תיבות; mask decoder חוזה מסיכות וציוני איכות.",
      "links": [
        "cv_segtypes"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_segloss",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "Segmentation Losses וטיוב מסיכות",
      "topic": "סגמנטציה",
      "type": "Formula",
      "statement": "Pixelwise CE למחלקות; BCE למסיכות בינאריות; Dice למדידת חפיפה; Focal מדגיש דוגמאות קשות. עידון גבולות נעזר במידע מרחבי.",
      "formula": "Dice=\\frac{2TP}{2TP+FP+FN}",
      "question": "מתי Dice שימושי במיוחד?",
      "choices": [
        "אובייקט קטן מול הרבה רקע",
        "כיול מצלמות",
        "סיווג ללא תיוג",
        "שחזור תלת-ממדי"
      ],
      "answer": 0,
      "explanation": "Pixelwise CE למחלקות; BCE למסיכות בינאריות; Dice למדידת חפיפה; Focal מדגיש דוגמאות קשות. עידון גבולות נעזר במידע מרחבי.",
      "links": [
        "cv_ce",
        "cv_segtypes"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dice",
      "course": "computer-vision",
      "unit": "cv-5",
      "title": "חישוב Dice",
      "topic": "סגמנטציה",
      "type": "Formula",
      "statement": "מסיכות בגודל 20 כל אחת וחיתוך 10. Dice הוא פעמיים החיתוך חלקי סכום הגדלים; IoU הוא החיתוך חלקי האיחוד.",
      "formula": "Dice=\\frac{2|A\\cap B|}{|A|+|B|}",
      "question": "מה ערך Dice?",
      "choices": [
        "0.5",
        "1/3",
        "0.25",
        "1"
      ],
      "answer": 0,
      "explanation": "פעמיים שטח החיתוך חלקי סכום השטחים: 20/40=0.5. לעומת זאת IoU הוא 10/30.",
      "links": [
        "cv_segloss",
        "cv_iou"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            3433,
            4798
          ],
          "section": "פרק 5 – סגמנטציה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_word",
      "course": "computer-vision",
      "unit": "cv-6",
      "title": "ייצוג טקסט",
      "topic": "מודלי שפה-תמונה ואוצר מילים פתוח",
      "type": "Definition",
      "statement": "One-hot מייצג מילה באופן בדיד; Word2Vec ו-embeddings נלמדים מייצגים קשרים סמנטיים. מקודד משפט מייצר ייצוג תלוי הקשר.",
      "formula": "",
      "question": "מה יתרון embedding למילים?",
      "choices": [
        "מילים קשורות יכולות להיות קרובות במרחב",
        "כל המילים מיוצגות זהה",
        "כל מילה היא פיקסל",
        "אין צורך ב-tokenization"
      ],
      "answer": 0,
      "explanation": "One-hot מייצג מילה באופן בדיד; Word2Vec ו-embeddings נלמדים מייצגים קשרים סמנטיים. מקודד משפט מייצר ייצוג תלוי הקשר.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            4799,
            5274
          ],
          "section": "פרק 6 – מודלי שפה-תמונה ואוצר מילים פתוח"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_contrast",
      "course": "computer-vision",
      "unit": "cv-6",
      "title": "Contrastive ו-Self-Supervised Learning",
      "topic": "מודלי שפה-תמונה ואוצר מילים פתוח",
      "type": "Definition",
      "statement": "קונטרסטיבי מקרב זוגות חיוביים ומרחיק שליליים; self-supervised מייצר פיקוח מתוך הדאטה עצמו.",
      "formula": "",
      "question": "מהו זוג חיובי ב-SimCLR?",
      "choices": [
        "שתי augmentations של אותה תמונה",
        "שתי תמונות מקריות תמיד",
        "תווית ידנית לכל פיקסל",
        "שני anchors"
      ],
      "answer": 0,
      "explanation": "קונטרסטיבי מקרב זוגות חיוביים ומרחיק שליליים; self-supervised מייצר פיקוח מתוך הדאטה עצמו.",
      "links": [
        "cv_augment",
        "cv_embed"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            4799,
            5274
          ],
          "section": "פרק 6 – מודלי שפה-תמונה ואוצר מילים פתוח"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_simclr",
      "course": "computer-vision",
      "unit": "cv-6",
      "title": "SimCLR",
      "topic": "מודלי שפה-תמונה ואוצר מילים פתוח",
      "type": "Definition",
      "statement": "יוצרים שתי טרנספורמציות לכל תמונה, מקודדים עם backbone ומקרינים באמצעות projection head. מחשבים loss קונטרסטיבי על הייצוגים.",
      "formula": "",
      "question": "למה projection head משמש באימון?",
      "choices": [
        "ההפסד מחושב במרחב ההקרנה וה-backbone משמש למשימות המשך",
        "חיזוי תיבות",
        "שחזור כל פיקסל",
        "יצירת תוויות ידניות"
      ],
      "answer": 0,
      "explanation": "יוצרים שתי טרנספורמציות לכל תמונה, מקודדים עם backbone ומקרינים באמצעות projection head. מחשבים loss קונטרסטיבי על הייצוגים.",
      "links": [
        "cv_contrast"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            4799,
            5274
          ],
          "section": "פרק 6 – מודלי שפה-תמונה ואוצר מילים פתוח"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_clip",
      "course": "computer-vision",
      "unit": "cv-6",
      "title": "CLIP",
      "topic": "מודלי שפה-תמונה ואוצר מילים פתוח",
      "type": "Definition",
      "statement": "מקודדי תמונה וטקסט לומדים מרחב משותף מזוגות תואמים באמצעות הפסד קונטרסטיבי דו-כיווני.",
      "formula": "",
      "question": "מהו זוג חיובי ב-CLIP?",
      "choices": [
        "תמונה והטקסט המתאים לה",
        "שתי תוויות אקראיות",
        "כל שתי תמונות באצווה",
        "תיבה ו-IoU"
      ],
      "answer": 0,
      "explanation": "מקודדי תמונה וטקסט לומדים מרחב משותף מזוגות תואמים באמצעות הפסד קונטרסטיבי דו-כיווני.",
      "links": [
        "cv_contrast",
        "cv_word"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            4799,
            5274
          ],
          "section": "פרק 6 – מודלי שפה-תמונה ואוצר מילים פתוח"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_clipzero",
      "course": "computer-vision",
      "unit": "cv-6",
      "title": "Open-vocabulary Classification via CLIP",
      "topic": "מודלי שפה-תמונה ואוצר מילים פתוח",
      "type": "Definition",
      "statement": "מקודדים תמונה ופרומפט לכל מחלקה; בוחרים את הטקסט בעל דמיון הייצוג המרבי. אין צורך בראש קבוע למחלקות.",
      "formula": "",
      "question": "איך מוסיפים מחלקה בלי אימון מחדש?",
      "choices": [
        "מחשבים embedding לתיאור המחלקה",
        "משנים משקלות בכל הסקה",
        "כל המחלקות כבר ב-one-hot",
        "מסירים את מקודד הטקסט"
      ],
      "answer": 0,
      "explanation": "מקודדים תמונה ופרומפט לכל מחלקה; בוחרים את הטקסט בעל דמיון הייצוג המרבי. אין צורך בראש קבוע למחלקות.",
      "links": [
        "cv_clip",
        "cv_closed"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            4799,
            5274
          ],
          "section": "פרק 6 – מודלי שפה-תמונה ואוצר מילים פתוח"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_lseg",
      "course": "computer-vision",
      "unit": "cv-6",
      "title": "LSeg",
      "topic": "מודלי שפה-תמונה ואוצר מילים פתוח",
      "type": "Definition",
      "statement": "מפיק embeddings צפופים לפיקסלים ומשווה אותם ל-embeddings של תיאורי מחלקות לשם סגמנטציה פתוחה.",
      "formula": "",
      "question": "במה שונה מ-CLIP לסיווג?",
      "choices": [
        "השוואת ייצוג לכל פיקסל לטקסט",
        "רק ייצוג תמונה גלובלי",
        "רק תיבות",
        "אינו מקבל טקסט"
      ],
      "answer": 0,
      "explanation": "מפיק embeddings צפופים לפיקסלים ומשווה אותם ל-embeddings של תיאורי מחלקות לשם סגמנטציה פתוחה.",
      "links": [
        "cv_clipzero",
        "cv_segtypes"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            4799,
            5274
          ],
          "section": "פרק 6 – מודלי שפה-תמונה ואוצר מילים פתוח"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_owlvit",
      "course": "computer-vision",
      "unit": "cv-6",
      "title": "OWL-ViT",
      "topic": "מודלי שפה-תמונה ואוצר מילים פתוח",
      "type": "Definition",
      "statement": "גלאי פתוח אוצר מילים מבוסס ViT. מקודד patches וטקסט, חוזה תיבות וציוני התאמה לשאילתות.",
      "formula": "",
      "question": "מה מייצג ציון מחלקה?",
      "choices": [
        "דמיון בין ייצוג אזורי לשאילתת טקסט",
        "רק objectness ללא טקסט",
        "MSE של RGB",
        "שגיאת reprojection"
      ],
      "answer": 0,
      "explanation": "גלאי פתוח אוצר מילים מבוסס ViT. מקודד patches וטקסט, חוזה תיבות וציוני התאמה לשאילתות.",
      "links": [
        "cv_clipzero",
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            4799,
            5274
          ],
          "section": "פרק 6 – מודלי שפה-תמונה ואוצר מילים פתוח"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_local",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "Detector, Descriptor, Matcher",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Definition",
      "statement": "Detector מוצא נקודות עניין חוזרות; descriptor מתאר שכונה מקומית; matcher משייך לפי דמיון. רצויים repeatability ו-distinctiveness.",
      "formula": "",
      "question": "מה תפקיד descriptor?",
      "choices": [
        "לייצג שכונה להשוואתה עם נקודות אחרות",
        "לחשב F ישירות",
        "לסווג תמונה",
        "להחזיר תיבות"
      ],
      "answer": 0,
      "explanation": "Detector מוצא נקודות עניין חוזרות; descriptor מתאר שכונה מקומית; matcher משייך לפי דמיון. רצויים repeatability ו-distinctiveness.",
      "links": [
        "cv_embed"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_canny",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "Canny Edge Detector",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Definition",
      "statement": "החלקה גאוסית, חישוב גרדיאנט, NMS לאורך כיוון הגרדיאנט, ספים כפולים ו-hysteresis.",
      "formula": "",
      "question": "למה NMS ב-Canny?",
      "choices": [
        "לדקק תגובת קצה ולשמור מקסימום בכיוון הגרדיאנט",
        "למחוק תיבות חופפות",
        "לחשב descriptor",
        "לחזות מחלקה"
      ],
      "answer": 0,
      "explanation": "החלקה גאוסית, חישוב גרדיאנט, NMS לאורך כיוון הגרדיאנט, ספים כפולים ו-hysteresis.",
      "links": [
        "cv_filters"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_harris",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "Harris Corner Detector",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Formula",
      "statement": "מטריצת second moment צוברת מכפלות נגזרות. שני ערכים עצמיים גדולים מעידים על פינה; אחד גדול ואחד קטן על קצה; שניהם קטנים על אזור אחיד.",
      "formula": "R=\\det M-k(\\operatorname{tr}M)^2",
      "question": "מה יש כאשר ערך עצמי אחד גדול והשני קטן?",
      "choices": [
        "קצה",
        "פינה",
        "אזור אחיד",
        "בהכרח blob"
      ],
      "answer": 0,
      "explanation": "מטריצת second moment צוברת מכפלות נגזרות. שני ערכים עצמיים גדולים מעידים על פינה; אחד גדול ואחד קטן על קצה; שניהם קטנים על אזור אחיד.",
      "links": [
        "cv_local",
        "cv_filters"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_harris-sign",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "תגובת Harris",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Formula",
      "statement": "ערכים עצמיים לא שליליים; כאשר אחד גדול ואחד קטן, המכפלה קטנה יחסית לריבוע הסכום, ומתקבל R שלילי.",
      "formula": "R=\\lambda_1\\lambda_2-k(\\lambda_1+\\lambda_2)^2",
      "question": "מה צפוי ל-R באזור קצה?",
      "choices": [
        "שלילי",
        "חיובי גדול",
        "תמיד 1",
        "לא מוגדר"
      ],
      "answer": 0,
      "explanation": "ערכים עצמיים לא שליליים; כאשר אחד גדול ואחד קטן, המכפלה קטנה יחסית לריבוע הסכום, ומתקבל R שלילי.",
      "links": [
        "cv_harris"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_blob",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "Blob Detection ו-Scale Space",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Formula",
      "statement": "מחפשים קיצון במרחב מקום וסקאלה באמצעות נגזרת שנייה גאוסית מנורמלת. σ קובע את גודל המבנים המזוהים.",
      "formula": "\\sigma^2\\nabla^2G",
      "question": "למה מחפשים קיצון גם על ציר σ?",
      "choices": [
        "לזהות גודל אופייני בנוסף למיקום",
        "למחוק את x",
        "להחליף RGB",
        "לסווג מחלקה"
      ],
      "answer": 0,
      "explanation": "מחפשים קיצון במרחב מקום וסקאלה באמצעות נגזרת שנייה גאוסית מנורמלת. σ קובע את גודל המבנים המזוהים.",
      "links": [
        "cv_filters"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dog",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "Difference of Gaussians",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Formula",
      "statement": "הפרש תמונות מוחלקות בשתי סקלות סמוכות מקרב Laplacian of Gaussian מנורמל. מחפשים תגובות קיצון במרחב ובסקאלה.",
      "formula": "D(x,y,\\sigma)=L(x,y,k\\sigma)-L(x,y,\\sigma)",
      "question": "מה מטרתו?",
      "choices": [
        "איתור נקודות בקנה מידה מתאים",
        "אינווריאנטיות לכל שינוי פרויקטיבי",
        "סיווג פתוח",
        "התאמה חד-חד-ערכית"
      ],
      "answer": 0,
      "explanation": "הפרש תמונות מוחלקות בשתי סקלות סמוכות מקרב Laplacian of Gaussian מנורמל. מחפשים תגובות קיצון במרחב ובסקאלה.",
      "links": [
        "cv_blob"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_sift",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "SIFT",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Definition",
      "statement": "מגלים extrema ב-DoG, מסננים לא יציבים, קובעים אוריינטציה דומיננטית ובונים descriptor מהיסטוגרמות גרדיאנטים (4×4×8=128).",
      "formula": "",
      "question": "איך מפחיתים רגישות לסיבוב?",
      "choices": [
        "מיישרים את תיאור השכונה לאוריינטציה הדומיננטית",
        "מסירים גרדיאנטים",
        "משתמשים רק בצבע",
        "משתמשים ב-RPN"
      ],
      "answer": 0,
      "explanation": "מגלים extrema ב-DoG, מסננים לא יציבים, קובעים אוריינטציה דומיננטית ובונים descriptor מהיסטוגרמות גרדיאנטים (4×4×8=128).",
      "links": [
        "cv_dog",
        "cv_local"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_brief",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "BRIEF",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Definition",
      "statement": "Descriptor בינארי מהשוואת עוצמות בזוגות נקודות בשכונה. השוואה באמצעות מרחק Hamming.",
      "formula": "",
      "question": "מה היתרון החישובי?",
      "choices": [
        "וקטור ביטים קומפקטי ומרחק Hamming מהיר",
        "מחשב את F",
        "עמיד לכל סיבוב ללא התאמה",
        "דורש ViT עמוק"
      ],
      "answer": 0,
      "explanation": "Descriptor בינארי מהשוואת עוצמות בזוגות נקודות בשכונה. השוואה באמצעות מרחק Hamming.",
      "links": [
        "cv_local"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_orb",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "ORB",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Definition",
      "statement": "FAST לאיתור פינות, דירוג וקביעת כיוון, ומחשבים BRIEF מסובב. פירמידה מסייעת לקני מידה.",
      "formula": "",
      "question": "מה משפר ביחס ל-BRIEF בסיסי?",
      "choices": [
        "מסובב דפוס ההשוואות לפי אוריינטציה",
        "מחליף Hamming ב-IoU",
        "מבטל נקודות עניין",
        "מוסיף GAN"
      ],
      "answer": 0,
      "explanation": "FAST לאיתור פינות, דירוג וקביעת כיוון, ומחשבים BRIEF מסובב. פירמידה מסייעת לקני מידה.",
      "links": [
        "cv_brief",
        "cv_harris"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ratio",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "Feature Matching ו-Ratio Test",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Formula",
      "statement": "משווים descriptor לשכנים. יחס נמוך בין מרחק ראשון לשני מעיד שההתאמה הראשונה מובחנת; יחס קרוב ל-1 מעיד עמימות.",
      "formula": "d_1/d_2<\\tau",
      "question": "שני שכנים קרובים כמעט באותה מידה. מה קורה ב-ratio test מחמיר?",
      "choices": [
        "דוחים התאמה",
        "בוחרים תמיד בשני",
        "מחשבים bbox",
        "מאפסים מרחקים"
      ],
      "answer": 0,
      "explanation": "משווים descriptor לשכנים. יחס נמוך בין מרחק ראשון לשני מעיד שההתאמה הראשונה מובחנת; יחס קרוב ל-1 מעיד עמימות.",
      "links": [
        "cv_local"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_superpoint",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "SuperPoint",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Definition",
      "statement": "Encoder משותף וראשים לגילוי ותיאור (256 רכיבים). מאמנים MagicPoint על צורות סינתטיות; Homographic Adaptation מעוות תמונות אמיתיות, ממפה חיזויים חזרה ויוצר פסאודו-תוויות; מאמנים שני ראשים.",
      "formula": "",
      "question": "למה מבצעים Homographic Adaptation?",
      "choices": [
        "ליצור תוויות נקודות עקביות בתמונות אמיתיות",
        "להמיר את הרשת ל-RANSAC",
        "לסווג תמונה",
        "להפיק תיבות"
      ],
      "answer": 0,
      "explanation": "Encoder משותף וראשים לגילוי ותיאור (256 רכיבים). מאמנים MagicPoint על צורות סינתטיות; Homographic Adaptation מעוות תמונות אמיתיות, ממפה חיזויים חזרה ויוצר פסאודו-תוויות; מאמנים שני ראשים.",
      "links": [
        "cv_local"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_sptrain",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "SuperPoint: אימון Descriptor",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Formula",
      "statement": "יוצרים זוג תמונות עם H ידועה; הפסד detector מול פסאודו-תוויות בשתיהן והפסד קונטרסטיבי שבו התאמות ידועות מתוך H.",
      "formula": "L=L_{det}+L'_{det}+\\lambda L_{desc}",
      "question": "מנין מגיעות התאמות חיוביות?",
      "choices": [
        "ממיפוי הקואורדינטות באמצעות H",
        "מתוויות ImageNet",
        "מציוני RPN",
        "מ-CLIP"
      ],
      "answer": 0,
      "explanation": "יוצרים זוג תמונות עם H ידועה; הפסד detector מול פסאודו-תוויות בשתיהן והפסד קונטרסטיבי שבו התאמות ידועות מתוך H.",
      "links": [
        "cv_superpoint"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_superglue",
      "course": "computer-vision",
      "unit": "cv-7",
      "title": "SuperGlue",
      "topic": "פיצ'רים מקומיים והתאמות",
      "type": "Definition",
      "statement": "מודל התאמה של נקודות ותיאורים משתי תמונות. משלב keypoint encoder, self/cross-attention ו-optimal matching כולל אפשרות ללא התאמה.",
      "formula": "",
      "question": "מה ההבדל בין SuperPoint ל-SuperGlue?",
      "choices": [
        "הראשון מגלה ומתאר, השני מתאים",
        "שניהם מסווגים תמונה",
        "הראשון מודד עומק והשני מסכות",
        "השני גלאי YOLO"
      ],
      "answer": 0,
      "explanation": "מודל התאמה של נקודות ותיאורים משתי תמונות. משלב keypoint encoder, self/cross-attention ו-optimal matching כולל אפשרות ללא התאמה.",
      "links": [
        "cv_superpoint",
        "cv_ratio"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5275,
            5960
          ],
          "section": "פרק 7 – פיצ'רים מקומיים והתאמות"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_homog",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "קואורדינטות הומוגניות",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Formula",
      "statement": "נקודה דו-ממדית מיוצגת בשלושה רכיבים עד כדי כפל בסקלר לא אפס. חוזרים לקרטזיות בחלוקה ברכיב האחרון.",
      "formula": "(x,y,w)\\mapsto(x/w,y/w)",
      "question": "למה (2,4,2) ו-(1,2,1) מייצגים אותה נקודה?",
      "choices": [
        "חלוקה ברכיב האחרון נותנת אותו זוג",
        "הם אורתוגונליים",
        "סכומם 1",
        "הרכיב האחרון תמיד חסר השפעה"
      ],
      "answer": 0,
      "explanation": "נקודה דו-ממדית מיוצגת בשלושה רכיבים עד כדי כפל בסקלר לא אפס. חוזרים לקרטזיות בחלוקה ברכיב האחרון.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_families",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "משפחות טרנספורמציה",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Definition",
      "statement": "Translation שומרת אוריינטציה; Euclidean שומרת אורכים; Similarity שומרת זוויות; Affine מקבילות; Projective ישרים.",
      "formula": "",
      "question": "מה מאפשר סקאלה אחידה וסיבוב תוך שימור זוויות?",
      "choices": [
        "Similarity",
        "Translation בלבד",
        "Euclidean בלבד",
        "Projective כללית"
      ],
      "answer": 0,
      "explanation": "Translation שומרת אוריינטציה; Euclidean שומרת אורכים; Similarity שומרת זוויות; Affine מקבילות; Projective ישרים.",
      "links": [
        "cv_homog"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dof",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "דרגות חופש",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Definition",
      "statement": "Translation 2, Euclidean 3, Similarity 4, Affine 6, Homography 8. לכל התאמת נקודות שני אילוצים.",
      "formula": "",
      "question": "כמה התאמות במצב לא מנוון נדרשות להומוגרפיה כללית?",
      "choices": [
        "4",
        "2",
        "3",
        "8"
      ],
      "answer": 0,
      "explanation": "Translation 2, Euclidean 3, Similarity 4, Affine 6, Homography 8. לכל התאמת נקודות שני אילוצים.",
      "links": [
        "cv_families"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_homo",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "Homography",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Formula",
      "statement": "מיפוי בין נקודות הומוגניות במישורים. תקף לסצנה מישורית או סיבוב סביב מרכז מצלמה משותף.",
      "formula": "x'\\sim Hx",
      "question": "מתי H אחת לא מספיקה לכל הסצנה?",
      "choices": [
        "מצלמות במרכזים שונים וסצנה בעומקים שונים",
        "סצנה מישורית",
        "סיבוב טהור",
        "שינוי ייצוג מישורי"
      ],
      "answer": 0,
      "explanation": "מיפוי בין נקודות הומוגניות במישורים. תקף לסצנה מישורית או סיבוב סביב מרכז מצלמה משותף.",
      "links": [
        "cv_homog",
        "cv_families"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_fit",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "שערוך Affine ו-H באמצעות DLT",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Formula",
      "statement": "התאמות נותנות אילוצים לינאריים. ל-H פותרים מערכת הומוגנית עד כדי סקאלה באמצעות SVD; ב-Affine שלוש התאמות לא קולינאריות לפחות.",
      "formula": "\\min_{\\|h\\|=1}\\|Ah\\|^2",
      "question": "איזה וקטור סינגולרי בוחר DLT?",
      "choices": [
        "ימני המתאים לערך הסינגולרי הקטן ביותר",
        "שמאלי הגדול ביותר",
        "שורת K הראשונה",
        "וקטור התמונה"
      ],
      "answer": 0,
      "explanation": "התאמות נותנות אילוצים לינאריים. ל-H פותרים מערכת הומוגנית עד כדי סקאלה באמצעות SVD; ב-Affine שלוש התאמות לא קולינאריות לפחות.",
      "links": [
        "cv_homo",
        "cv_dof"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ransac",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "RANSAC",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Formula",
      "statement": "מגרילים מדגם מינימלי, מתאימים מודל, סופרים inliers לפי סף שגיאה, בוחרים את המודל הנתמך ומעדנים אותו.",
      "formula": "N\\ge\\frac{\\log(1-p)}{\\log(1-w^s)}",
      "question": "למה לא לבצע Least Squares ישר על כולם?",
      "choices": [
        "Outliers יכולים להסיט את המודל",
        "כל ההתאמות נכונות תמיד",
        "אין דרך למדוד שגיאה",
        "RANSAC דורש CNN"
      ],
      "answer": 0,
      "explanation": "מגרילים מדגם מינימלי, מתאימים מודל, סופרים inliers לפי סף שגיאה, בוחרים את המודל הנתמך ומעדנים אותו.",
      "links": [
        "cv_fit"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ransacprob",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "מספר איטרציות RANSAC",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Definition",
      "statement": "הסיכוי למדגם של s inliers הוא w בחזקת s. אם שיעור inliers יורד, נדרשים יותר ניסיונות לאותה הסתברות הצלחה.",
      "formula": "",
      "question": "מה קורה ל-N כאשר w יורד?",
      "choices": [
        "גדל",
        "קטן",
        "לא משתנה",
        "תמיד 1"
      ],
      "answer": 0,
      "explanation": "הסיכוי למדגם של s inliers הוא w בחזקת s. אם שיעור inliers יורד, נדרשים יותר ניסיונות לאותה הסתברות הצלחה.",
      "links": [
        "cv_ransac"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_warp",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "Forward ו-Inverse Warping",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Formula",
      "statement": "Forward ממפה פיקסלי מקור ועלול ליצור חורים; Inverse עובר על פיקסלי היעד ומדגום את המקור בהופכי ובאינטרפולציה.",
      "formula": "x\\sim H^{-1}x'",
      "question": "למה Inverse מונע חורים בגלל דגימה?",
      "choices": [
        "כל פיקסל יעד מקבל דגימה אם המקור בתחום",
        "כל הקלטים ממופים לאותו פיקסל",
        "אין צורך בהופכי",
        "מגדיל תמיד את התמונה"
      ],
      "answer": 0,
      "explanation": "Forward ממפה פיקסלי מקור ועלול ליצור חורים; Inverse עובר על פיקסלי היעד ומדגום את המקור בהופכי ובאינטרפולציה.",
      "links": [
        "cv_homo",
        "cv_upsample"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_panorama",
      "course": "computer-vision",
      "unit": "cv-8",
      "title": "Panorama Stitching",
      "topic": "טרנספורמציות ויישור תמונה",
      "type": "Definition",
      "statement": "מתאימים נקודות, משערכים H עם RANSAC, בוחרים מערכת ייחוס וגודל פלט, מבצעים inverse warp וממזגים חפיפות.",
      "formula": "",
      "question": "למה סיבוב טהור מתאים לפנורמה?",
      "choices": [
        "אין פרלקסה תלויה בעומק",
        "נותן עומק מטרי",
        "מבטל צורך בהתאמות",
        "כל הפיקסלים כבר מיושרים"
      ],
      "answer": 0,
      "explanation": "מתאימים נקודות, משערכים H עם RANSAC, בוחרים מערכת ייחוס וגודל פלט, מבצעים inverse warp וממזגים חפיפות.",
      "links": [
        "cv_warp",
        "cv_ransac"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            5961,
            6839
          ],
          "section": "פרק 8 – טרנספורמציות ויישור תמונה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_pinhole",
      "course": "computer-vision",
      "unit": "cv-9",
      "title": "מודל Pinhole",
      "topic": "מצלמות וכיול",
      "type": "Formula",
      "statement": "הטלה פרספקטיבית מחלקת את רכיבי X,Y בעומק Z. ככל שהעומק גדל, מיקום פיקסל מתקרב למרכז ההטלה בהינתן X,Y קבועים.",
      "formula": "x=fX/Z,\\quad y=fY/Z",
      "question": "אם Z מוכפל ו-X,Y קבועים, מה קורה למיקום היחסי?",
      "choices": [
        "מתקרב למרכז פי שניים",
        "מתרחק פי שניים",
        "לא משתנה",
        "הופך למחלקה אחרת"
      ],
      "answer": 0,
      "explanation": "הטלה פרספקטיבית מחלקת את רכיבי X,Y בעומק Z. ככל שהעומק גדל, מיקום פיקסל מתקרב למרכז ההטלה בהינתן X,Y קבועים.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6840,
            6956
          ],
          "section": "פרק 9 – מצלמות וכיול"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_camera",
      "course": "computer-vision",
      "unit": "cv-9",
      "title": "מטריצת מצלמה K,R,C",
      "topic": "מצלמות וכיול",
      "type": "Formula",
      "statement": "K מכילה intrinsics, R ו-C מתארים תנוחה בעולם. ההזזה t=-RC. המטריצה ממפה נקודות עולם הומוגניות לפיקסלים.",
      "formula": "P=K[R\\mid -RC]",
      "question": "מה קובע K?",
      "choices": [
        "מיפוי קואורדינטות מנורמלות לפיקסלים",
        "מרכז המצלמה בעולם",
        "מיקום כל נקודת עולם",
        "הזזה יחסית בין שתי מצלמות"
      ],
      "answer": 0,
      "explanation": "K מכילה intrinsics, R ו-C מתארים תנוחה בעולם. ההזזה t=-RC. המטריצה ממפה נקודות עולם הומוגניות לפיקסלים.",
      "links": [
        "cv_pinhole",
        "cv_homog"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6840,
            6956
          ],
          "section": "פרק 9 – מצלמות וכיול"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_calibrate",
      "course": "computer-vision",
      "unit": "cv-9",
      "title": "כיול מצלמה",
      "topic": "מצלמות וכיול",
      "type": "Formula",
      "statement": "משערכים את P מהתאמות 3D-2D ידועות; מפרקים את הבלוק השמאלי ל-K ו-R ומחלצים את מרכז המצלמה מהגרעין.",
      "formula": "PC_h=0",
      "question": "מה ניתן לאמוד מהתאמות 3D-2D ידועות?",
      "choices": [
        "פרמטרי מטריצת המצלמה",
        "תוויות מחלקה בלבד",
        "anchors",
        "הפסד GAN"
      ],
      "answer": 0,
      "explanation": "משערכים את P מהתאמות 3D-2D ידועות; מפרקים את הבלוק השמאלי ל-K ו-R ומחלצים את מרכז המצלמה מהגרעין.",
      "links": [
        "cv_camera"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6840,
            6956
          ],
          "section": "פרק 9 – מצלמות וכיול"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_stereo",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Rectified Stereo ו-Disparity",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Formula",
      "statement": "בתמונות מיושרות מחפשים התאמות באותה שורה. הפרש מיקום אופקי d, מוקד f ו-baseline b קובעים עומק.",
      "formula": "Z=fb/d",
      "question": "באותו f,b, מה מעיד disparity קטן?",
      "choices": [
        "נקודה רחוקה יותר",
        "קרובה יותר",
        "בהכרח מרכז מצלמה",
        "שינוי צבע"
      ],
      "answer": 0,
      "explanation": "בתמונות מיושרות מחפשים התאמות באותה שורה. הפרש מיקום אופקי d, מוקד f ו-baseline b קובעים עומק.",
      "links": [
        "cv_camera"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_depthcalc",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "חישוב עומק",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Formula",
      "statement": "ב-Stereo מיושר f=800 פיקסלים, b=0.2 מטר ו-d=40 פיקסלים. העומק מחושב מכפל הראשונים וחלוקה ב-d.",
      "formula": "Z=fb/d",
      "question": "מהו העומק?",
      "choices": [
        "4 מטר",
        "0.1 מטר",
        "8 מטר",
        "160 מטר"
      ],
      "answer": 0,
      "explanation": "נשתמש ב-Z=fb/d. מציבים 800×0.2/40=4 מטר.",
      "links": [
        "cv_stereo"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_baseline",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "פשרת Baseline",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "Baseline גדול משפר רגישות לעומק אך מקשה התאמות עקב חסימות ושינוי מראה. אפס אינו מאפשר פרלקסה.",
      "formula": "",
      "question": "למה baseline אפס לא מספיק לטריאנגולציה?",
      "choices": [
        "קרניים מאותו מרכז אינן מספקות מגבלת עומק עצמאית",
        "המצלמה מאבדת צבע",
        "IoU תמיד אפס",
        "אין קואורדינטות"
      ],
      "answer": 0,
      "explanation": "Baseline גדול משפר רגישות לעומק אך מקשה התאמות עקב חסימות ושינוי מראה. אפס אינו מאפשר פרלקסה.",
      "links": [
        "cv_stereo"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_stereofail",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "כשלים בהתאמת פיקסלים",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "אזורים אחידים, דפוסים חוזרים, חסימות ושינויים פוטומטריים מקשים correspondence.",
      "formula": "",
      "question": "למה קיר אחיד קשה להתאמה?",
      "choices": [
        "מיקומים רבים נראים זהים ולכן disparity עמום",
        "אין מערכת פיקסלים",
        "baseline בהכרח אפס",
        "כל הנקודות באותו פיקסל"
      ],
      "answer": 0,
      "explanation": "אזורים אחידים, דפוסים חוזרים, חסימות ושינויים פוטומטריים מקשים correspondence.",
      "links": [
        "cv_stereo"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_triang",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Triangulation",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Formula",
      "statement": "בהינתן מצלמות והתאמות 2D, משחזרים נקודה תלת-ממדית מחיתוך קרניים; בנוכחות רעש פותרים בקירוב.",
      "formula": "x\\times(PX)=0",
      "question": "מה ידוע ומה מחפשים?",
      "choices": [
        "מצלמות ותצפיות ידועות, מחפשים 3D",
        "3D ידוע ומחפשים מחלקה",
        "תמונה אחת ומחפשים K בהכרח",
        "תוויות ומחפשים GAN"
      ],
      "answer": 0,
      "explanation": "בהינתן מצלמות והתאמות 2D, משחזרים נקודה תלת-ממדית מחיתוך קרניים; בנוכחות רעש פותרים בקירוב.",
      "links": [
        "cv_camera",
        "cv_baseline"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_epipolar",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "גיאומטריה אפיפולרית",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "נקודה ומרכזי שתי מצלמות מגדירים מישור אפיפולרי; חיתוך עם מישור תמונה שנייה הוא קו. אפיפול הוא הטלת מרכז המצלמה האחרת.",
      "formula": "",
      "question": "מה היתרון של האילוץ?",
      "choices": [
        "מצמצם חיפוש דו-ממדי לקו",
        "מבטיח התאמה יחידה",
        "מבטל צורך בשתי מצלמות",
        "קובע עומק ללא התאמה"
      ],
      "answer": 0,
      "explanation": "נקודה ומרכזי שתי מצלמות מגדירים מישור אפיפולרי; חיתוך עם מישור תמונה שנייה הוא קו. אפיפול הוא הטלת מרכז המצלמה האחרת.",
      "links": [
        "cv_triang"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_essential",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Essential Matrix",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Formula",
      "statement": "E מתארת תנוחה יחסית בקואורדינטות מצלמה מנורמלות. דרגה 2 עם שני ערכים סינגולריים שווים ולא אפסיים.",
      "formula": "E=[t]_\\times R,\\quad x'^TEx=0",
      "question": "באילו קואורדינטות פועלת E?",
      "choices": [
        "מצלמה מנורמלות על ידי K הפוכה",
        "פיקסלים לא מכוילים",
        "RGB",
        "נקודות ענן בלבד"
      ],
      "answer": 0,
      "explanation": "E מתארת תנוחה יחסית בקואורדינטות מצלמה מנורמלות. דרגה 2 עם שני ערכים סינגולריים שווים ולא אפסיים.",
      "links": [
        "cv_epipolar",
        "cv_camera"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_fundamental",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Fundamental Matrix",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Formula",
      "statement": "F מקשרת פיקסלים הומוגניים ללא כיול ידוע. דרגתה 2 והיא ממפה נקודה לקו אפיפולרי בתמונה השנייה.",
      "formula": "x'^TFx=0,\\quad l'=Fx",
      "question": "מהו הקו האפיפולרי בתמונה השנייה עבור x?",
      "choices": [
        "Fx",
        "Fᵀx תמיד",
        "Fx'",
        "F⁻¹x"
      ],
      "answer": 0,
      "explanation": "F מקשרת פיקסלים הומוגניים ללא כיול ידוע. דרגתה 2 והיא ממפה נקודה לקו אפיפולרי בתמונה השנייה.",
      "links": [
        "cv_essential"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ef",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "הקשר בין E ו-F",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Formula",
      "statement": "K,K' ממפות קואורדינטות מנורמלות לפיקסלים. הצבה באילוץ האפיפולרי נותנת את הקשר בין E ו-F.",
      "formula": "F=K'^{-T}EK^{-1},\\quad E=K'^TFK",
      "question": "איך מחשבים E מ-F ו-K,K'?",
      "choices": [
        "K'ᵀ F K",
        "K' F Kᵀ",
        "F תמיד",
        "K⁻¹ F K'⁻¹"
      ],
      "answer": 0,
      "explanation": "K,K' ממפות קואורדינטות מנורמלות לפיקסלים. הצבה באילוץ האפיפולרי נותנת את הקשר בין E ו-F.",
      "links": [
        "cv_fundamental",
        "cv_essential"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_eight",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "8-Point Algorithm",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "כל התאמה נותנת אילוץ לינארי באיברי F; פתרון SVD, אכיפת דרגה 2 באיפוס הערך הסינגולרי הקטן ביותר. נרמול משפר יציבות.",
      "formula": "",
      "question": "מדוע מאפסים את הערך הסינגולרי הקטן ביותר?",
      "choices": [
        "לאכוף דרגה 2",
        "להפוך F להפיכה",
        "להכריח התאמה לכל הפיקסלים",
        "לשנות focal length"
      ],
      "answer": 0,
      "explanation": "כל התאמה נותנת אילוץ לינארי באיברי F; פתרון SVD, אכיפת דרגה 2 באיפוס הערך הסינגולרי הקטן ביותר. נרמול משפר יציבות.",
      "links": [
        "cv_fundamental",
        "cv_ransac"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_pose",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Relative Pose ו-Cheirality",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "פירוק E מביא ארבע תנוחות אפשריות (שני R ושני סימני t). בוחרים את זו שבה נקודות משוחזרות לפני המצלמות.",
      "formula": "",
      "question": "מה פותר Cheirality?",
      "choices": [
        "בחירה בין התנוחות האפשריות לפי עומק חיובי",
        "קביעת baseline מטרי",
        "מציאת K",
        "זיהוי מחלקה"
      ],
      "answer": 0,
      "explanation": "פירוק E מביא ארבע תנוחות אפשריות (שני R ושני סימני t). בוחרים את זו שבה נקודות משוחזרות לפני המצלמות.",
      "links": [
        "cv_essential",
        "cv_triang"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ambiguity",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Reconstruction Ambiguity",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "במצלמות מכוילות השחזור עד כדי similarity גלובלית; לא מכוילות עד כדי טרנספורמציה פרויקטיבית רחבה יותר.",
      "formula": "",
      "question": "בלי baseline ידוע, האם אפשר לקבוע סקאלה מטרית מוחלטת?",
      "choices": [
        "לא, נותרת עמימות סקאלה",
        "כן דרך F",
        "כן עם 8 נקודות",
        "כן דרך RANSAC"
      ],
      "answer": 0,
      "explanation": "במצלמות מכוילות השחזור עד כדי similarity גלובלית; לא מכוילות עד כדי טרנספורמציה פרויקטיבית רחבה יותר.",
      "links": [
        "cv_pose"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_sfm",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Structure from Motion",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "מתאימים features בין תמונות, אומדים מצלמות, מבצעים triangulation לענן דליל, ומעדנים מצלמות ונקודות ב-Bundle Adjustment.",
      "formula": "",
      "question": "מה פלט SfM קלאסי?",
      "choices": [
        "תנוחות מצלמה וענן דליל",
        "מסיכה בלבד",
        "ענן צפוף בהכרח",
        "RGB ללא תנוחות"
      ],
      "answer": 0,
      "explanation": "מתאימים features בין תמונות, אומדים מצלמות, מבצעים triangulation לענן דליל, ומעדנים מצלמות ונקודות ב-Bundle Adjustment.",
      "links": [
        "cv_pose",
        "cv_eight",
        "cv_triang"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ba",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Bundle Adjustment",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Formula",
      "statement": "אופטימיזציה משותפת של נקודות 3D ומצלמות לפי שגיאת reprojection. ניתן לכלול עיוותי עדשה.",
      "formula": "\\min_{P_i,X_j}\\sum_{i,j}\\|x_{ij}-\\pi(P_iX_j)\\|^2",
      "question": "למה מודדים שגיאת reprojection?",
      "choices": [
        "משווים הטלות חזויות למדידות בפיקסלים",
        "משנים מחלקת כל נקודה",
        "מונעים אופטימיזציה משותפת",
        "נדרשת מצלמה אחת בלבד"
      ],
      "answer": 0,
      "explanation": "אופטימיזציה משותפת של נקודות 3D ומצלמות לפי שגיאת reprojection. ניתן לכלול עיוותי עדשה.",
      "links": [
        "cv_sfm"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_radial",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Radial Distortion",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "עיוות תלוי במרחק מהמרכז האופטי. הטלה חזויה חייבת לכלול את העיוות להשוואה לתצפיות מעוותות.",
      "formula": "",
      "question": "למה לכלול עיוות בעת Bundle Adjustment?",
      "choices": [
        "כדי למנוע שגיאה שיטתית של מודל מצלמה לא מדויק",
        "להגדיל נקודות אמת",
        "להסיר baseline",
        "להחליף R בסיווג"
      ],
      "answer": 0,
      "explanation": "עיוות תלוי במרחק מהמרכז האופטי. הטלה חזויה חייבת לכלול את העיוות להשוואה לתצפיות מעוותות.",
      "links": [
        "cv_ba",
        "cv_calibrate"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_plane",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "הומוגרפיה בין מישור 3D לתמונה",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "נקודה מוגבלת למישור ניתנת לייצוג בשני פרמטרים. הטלה של מישור Z=0 מתקבלת ממטריצה 3×3.",
      "formula": "",
      "question": "למה H אחת מספיקה למישור?",
      "choices": [
        "תלויה בשני פרמטרי מישור בלבד",
        "כל עומק תמונה אפס",
        "P תמיד יחידה",
        "המצלמה תמיד מסתובבת טהור"
      ],
      "answer": 0,
      "explanation": "נקודה מוגבלת למישור ניתנת לייצוג בשני פרמטרים. הטלה של מישור Z=0 מתקבלת ממטריצה 3×3.",
      "links": [
        "cv_camera",
        "cv_homo"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_mvs",
      "course": "computer-vision",
      "unit": "cv-10",
      "title": "Multi-View Stereo",
      "topic": "גיאומטריית Multi-View ושחזור 3D",
      "type": "Definition",
      "statement": "עם תמונות ומצלמות לרוב ידועות מ-SfM, משערכים מפות עומק צפופות ומאחדים לענן או משטח צפוף.",
      "formula": "",
      "question": "מה ההבדל מ-SfM?",
      "choices": [
        "MVS משחזר צפוף עם מצלמות ידועות; SfM אומד מצלמות וענן דליל",
        "שניהם מסווגים",
        "MVS מחשב רק F ו-SfM צובע",
        "MVS לא משתמש בתמונות"
      ],
      "answer": 0,
      "explanation": "עם תמונות ומצלמות לרוב ידועות מ-SfM, משערכים מפות עומק צפופות ומאחדים לענן או משטח צפוף.",
      "links": [
        "cv_sfm",
        "cv_stereo"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            6957,
            8507
          ],
          "section": "פרק 10 – גיאומטריית Multi-View ושחזור 3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_repr3d",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "ייצוגי 3D",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "Point cloud הוא אוסף נקודות; voxel grid רשת תאים נפחיים; mesh כולל קודקודים ופאות; implicit field מתאר תכונה רציפה במרחב.",
      "formula": "",
      "question": "איזה ייצוג כולל קישוריות קודקודים במפורש?",
      "choices": [
        "Mesh",
        "Point cloud",
        "תמונת RGB",
        "וקטור מחלקות"
      ],
      "answer": 0,
      "explanation": "Point cloud הוא אוסף נקודות; voxel grid רשת תאים נפחיים; mesh כולל קודקודים ופאות; implicit field מתאר תכונה רציפה במרחב.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_pointnet",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "PointNet",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "T-Net מיישר, MLP משותף מפיק פיצ'רים לכל נקודה, max pooling יוצר ייצוג גלובלי. פלט סיווג או סגמנטציה.",
      "formula": "",
      "question": "מדוע סדר הנקודות אינו משנה ייצוג גלובלי?",
      "choices": [
        "Max pooling סימטרי לסדר",
        "הנקודות ממוינות תמיד",
        "כל נקודה תמונה",
        "MLP מבטל קואורדינטות"
      ],
      "answer": 0,
      "explanation": "T-Net מיישר, MLP משותף מפיק פיצ'רים לכל נקודה, max pooling יוצר ייצוג גלובלי. פלט סיווג או סגמנטציה.",
      "links": [
        "cv_repr3d"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_critical",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "Critical Points ב-PointNet",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "נקודות שהשיגו מקסימום ברכיב כלשהו משפיעות ישירות על max pooling. אם תכונות אחרות קבועות, נקודה שלא השיגה מקסימום אינה משפיעה.",
      "formula": "",
      "question": "איזו נקודה ניתן להסיר ללא שינוי הייצוג הגלובלי?",
      "choices": [
        "נקודה שאינה מקסימום בשום ערוץ",
        "מקסימום ייחודי",
        "כל הנקודות באותו אזור",
        "כל נקודה חיובית"
      ],
      "answer": 0,
      "explanation": "נקודות שהשיגו מקסימום ברכיב כלשהו משפיעות ישירות על max pooling. אם תכונות אחרות קבועות, נקודה שלא השיגה מקסימום אינה משפיעה.",
      "links": [
        "cv_pointnet"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_votenet",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "VoteNet",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "Backbone בוחר seed points, לומד הצבעות למרכז אובייקט, מקבץ votes וחוזה תיבות ומחלקות. מרכז עשוי להיות בתוך האובייקט ולא בענן הנמדד.",
      "formula": "",
      "question": "למה מצביעים מנקודות משטח אל המרכז?",
      "choices": [
        "מרכז האובייקט לא בהכרח נדגם בענן",
        "המרכז תמיד seed point",
        "אין תיבות",
        "המרכז תמיד במצלמה"
      ],
      "answer": 0,
      "explanation": "Backbone בוחר seed points, לומד הצבעות למרכז אובייקט, מקבץ votes וחוזה תיבות ומחלקות. מרכז עשוי להיות בתוך האובייקט ולא בענן הנמדד.",
      "links": [
        "cv_pointnet",
        "cv_houghdet"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_imvote",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "ImVoteNet",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "מרחיב VoteNet בעזרת RGB. הצבעות מזיהויי 2D משולבות בתכונות 3D וחיזוי תיבות.",
      "formula": "",
      "question": "מה תורמת התמונה?",
      "choices": [
        "מידע חזותי וסמנטי מעבר לגיאומטריה",
        "עומקים מדויקים ללא כיול",
        "רק גרדיאנט loss",
        "נקודות אמת שלא נמדדו"
      ],
      "answer": 0,
      "explanation": "מרחיב VoteNet בעזרת RGB. הצבעות מזיהויי 2D משולבות בתכונות 3D וחיזוי תיבות.",
      "links": [
        "cv_votenet",
        "cv_det"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_mask3d",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "Mask3D",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "סגמנטציה מופעית 3D: מחלץ תכונות רב-סקאליות, מעדכן queries ב-attention מונחה מסיכה ומנבא מסיכה ומחלקה.",
      "formula": "",
      "question": "מה מחזירה query סופית?",
      "choices": [
        "מסיכה על נקודות ומחלקת מופע",
        "וקטור RGB בלבד",
        "מטריצת מצלמה",
        "תיאור טקסט בלבד"
      ],
      "answer": 0,
      "explanation": "סגמנטציה מופעית 3D: מחלץ תכונות רב-סקאליות, מעדכן queries ב-attention מונחה מסיכה ומנבא מסיכה ומחלקה.",
      "links": [
        "cv_mask2former",
        "cv_pointnet"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_croco",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "CroCo",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "Self-supervised cross-view completion: מסתירים patches בתמונת יעד, משתמשים בחלק הגלוי ובתמונת מקור נוספת לשחזור המוסתרים.",
      "formula": "",
      "question": "למה דרושה תמונה שנייה?",
      "choices": [
        "מעודדת למידת קשרים בין מבטים וגיאומטריה",
        "מבטלת את loss",
        "מספקת עומק מתויג תמיד",
        "מייצרת SVM"
      ],
      "answer": 0,
      "explanation": "Self-supervised cross-view completion: מסתירים patches בתמונת יעד, משתמשים בחלק הגלוי ובתמונת מקור נוספת לשחזור המוסתרים.",
      "links": [
        "cv_contrast"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_pointmap",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "PointMap לעומת Depth Map",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "PointMap מכילה שלוש קואורדינטות 3D לכל פיקסל; Depth Map ערך עומק אחד. ממירים עומק לנקודה באמצעות קרן מצלמה וכיול.",
      "formula": "",
      "question": "כמה ערכים לפיקסל ב-PointMap וב-Depth Map?",
      "choices": [
        "3 ו-1 בהתאמה",
        "1 ו-1",
        "1 ו-3",
        "4 ו-4"
      ],
      "answer": 0,
      "explanation": "PointMap מכילה שלוש קואורדינטות 3D לכל פיקסל; Depth Map ערך עומק אחד. ממירים עומק לנקודה באמצעות קרן מצלמה וכיול.",
      "links": [
        "cv_camera",
        "cv_repr3d"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dust3r",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "DUSt3R",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "מקבל שתי תמונות חופפות וחוזה PointMaps וביטחון במערכת הצירים של מצלמה 1; מקודדי ViT משותפים ומפענחים עם cross-attention, מאותחל CroCo v2. לא דורש כיול כקלט.",
      "formula": "",
      "question": "למה שתי המפות במערכת צירים משותפת?",
      "choices": [
        "ניתן לקשר נקודות משתי תמונות לפי מיקומן ב-3D",
        "מבטל כל עמימות סקאלה",
        "מבטל את התמונה השנייה",
        "מסווג רק תמונה אחת"
      ],
      "answer": 0,
      "explanation": "מקבל שתי תמונות חופפות וחוזה PointMaps וביטחון במערכת הצירים של מצלמה 1; מקודדי ViT משותפים ומפענחים עם cross-attention, מאותחל CroCo v2. לא דורש כיול כקלט.",
      "links": [
        "cv_croco",
        "cv_pointmap"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dustloss",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "DUSt3R: הפסד",
      "topic": "הבנת סצנות ב-3D",
      "type": "Formula",
      "statement": "רגרסיה בין מפות נקודות מנורמלות בסקאלה משותפת; משקל ביטחון כפול שגיאה ואיבר מינוס לוג ביטחון מונעים פתרון טריוויאלי של ביטחון נמוך.",
      "formula": "L_{conf}=\\sum_i(C_i\\ell_i-\\alpha\\log C_i)",
      "question": "למה מוסיפים מינוס לוג ביטחון?",
      "choices": [
        "כדי למנוע הקטנת ביטחון במקום שיפור החיזוי",
        "להגדיל כל שגיאה בלי גבול",
        "לנרמל RGB",
        "להסיר GT"
      ],
      "answer": 0,
      "explanation": "רגרסיה בין מפות נקודות מנורמלות בסקאלה משותפת; משקל ביטחון כפול שגיאה ואיבר מינוס לוג ביטחון מונעים פתרון טריוויאלי של ביטחון נמוך.",
      "links": [
        "cv_dust3r"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dustmulti",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "DUSt3R: Global Alignment",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "מריצים זוגות ומיישרים מפות נקודות למערכת גלובלית. ניתן למצוא התאמות ב-mutual NN, לאמוד focal ו-pose.",
      "formula": "",
      "question": "למה צריך Global Alignment ליותר משתי תמונות?",
      "choices": [
        "לכל זוג מערכת צירים וסקאלה משלו",
        "כל הזוגות מטריים וזהים מראש",
        "אין חפיפה לעולם",
        "מודל חוזה רק תוויות"
      ],
      "answer": 0,
      "explanation": "מריצים זוגות ומיישרים מפות נקודות למערכת גלובלית. ניתן למצוא התאמות ב-mutual NN, לאמוד focal ו-pose.",
      "links": [
        "cv_dust3r"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_vggt",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "VGGT",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "Transformer גיאומטרי מעבד תמונה אחת או סט תמונות יחד ומפיק פרמטרי מצלמה, מפות עומק, נקודות ומידע למעקב.",
      "formula": "",
      "question": "מהו הבדל מ-DUSt3R הזוגי?",
      "choices": [
        "עיבוד סט תצפיות במעבר קדימה משותף",
        "סיווג תמונה בלבד",
        "RANSAC לכל פיקסל",
        "אינו מנבא מצלמות"
      ],
      "answer": 0,
      "explanation": "Transformer גיאומטרי מעבד תמונה אחת או סט תמונות יחד ומפיק פרמטרי מצלמה, מפות עומק, נקודות ומידע למעקב.",
      "links": [
        "cv_dustmulti"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ulip",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "ULIP",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "יישור קונטרסטיבי של ייצוגי ענני נקודות, תמונות וטקסט. מאפשר הבנת 3D פתוחת אוצר מילים.",
      "formula": "",
      "question": "כיצד עושים zero-shot לענן?",
      "choices": [
        "משווים embedding שלו לייצוגי תיאורי מחלקות",
        "IoU עם כל פיקסל",
        "RANSAC בלבד",
        "מסכת אמת בהסקה"
      ],
      "answer": 0,
      "explanation": "יישור קונטרסטיבי של ייצוגי ענני נקודות, תמונות וטקסט. מאפשר הבנת 3D פתוחת אוצר מילים.",
      "links": [
        "cv_clip",
        "cv_pointnet"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_openscene",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "OpenScene",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "מעביר תכונות שפה-תמונה לנקודות 3D לפי התאמות מצלמה ומאחד תצפיות. משווה ייצוגי נקודות לטקסט.",
      "formula": "",
      "question": "למה להשתמש במודל 2D מאומן?",
      "choices": [
        "להעביר סמנטיקה פתוחה בלי תיוג ידני של כל נקודת 3D",
        "להבטיח מטריות",
        "לבטל התאמות",
        "להחזיר תיבה בלבד"
      ],
      "answer": 0,
      "explanation": "מעביר תכונות שפה-תמונה לנקודות 3D לפי התאמות מצלמה ומאחד תצפיות. משווה ייצוגי נקודות לטקסט.",
      "links": [
        "cv_clipzero",
        "cv_pointmap"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_unscene",
      "course": "computer-vision",
      "unit": "cv-11",
      "title": "UnScene3D",
      "topic": "הבנת סצנות ב-3D",
      "type": "Definition",
      "statement": "סגמנטציה מופעית ללא תיוג: בונים גרף אזורים ותכונות, מחלצים פסאודו-מסיכות, מאמנים ומעדנים.",
      "formula": "",
      "question": "מה משמש במקום מסכות אמת בתחילת אימון?",
      "choices": [
        "פסאודו-מסיכות מגרף וקיבוץ",
        "GT לכל נקודה",
        "טקסט חובה לכל מופע",
        "רעש דיפוזיה בלבד"
      ],
      "answer": 0,
      "explanation": "סגמנטציה מופעית ללא תיוג: בונים גרף אזורים ותכונות, מחלצים פסאודו-מסיכות, מאמנים ומעדנים.",
      "links": [
        "cv_graph",
        "cv_mask3d"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            8508,
            10114
          ],
          "section": "פרק 11 – הבנת סצנות ב-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_gan",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "מבנה GAN",
      "topic": "GANs",
      "type": "Definition",
      "statement": "Generator ממפה רעש לטנטי לתמונה; Discriminator מעריך אם אמיתית או סינתטית. האימון אדברסרי, בהסקה משתמשים ב-G.",
      "formula": "",
      "question": "מה תפקיד D באימון?",
      "choices": [
        "לבדל אמיתי ממזויף ולספק אות ללמידת G",
        "לספק GT לכל פיקסל",
        "לחזות schedule",
        "לשחזר מצלמה"
      ],
      "answer": 0,
      "explanation": "Generator ממפה רעש לטנטי לתמונה; Discriminator מעריך אם אמיתית או סינתטית. האימון אדברסרי, בהסקה משתמשים ב-G.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ganloss",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "פונקציית המטרה של GAN",
      "topic": "GANs",
      "type": "Formula",
      "statement": "D ממקסם הסתברות לסיווג נכון של אמיתי ומזויף; G מנסה לגרום ל-D להעריך דוגמאותיו כאמיתיות. מעדכנים לסירוגין.",
      "formula": "\\min_G\\max_D\\mathbb E_x\\log D(x)+\\mathbb E_z\\log(1-D(G(z)))",
      "question": "בעת עדכון D, מה קורה למשקלי G?",
      "choices": [
        "נשארים קבועים",
        "מתעדכנים להכשיל D",
        "נמחקים",
        "מוגרלים מחדש"
      ],
      "answer": 0,
      "explanation": "D ממקסם הסתברות לסיווג נכון של אמיתי ומזויף; G מנסה לגרום ל-D להעריך דוגמאותיו כאמיתיות. מעדכנים לסירוגין.",
      "links": [
        "cv_gan"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_nonsat",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "Non-Saturating Loss",
      "topic": "GANs",
      "type": "Formula",
      "statement": "במקום למזער log(1−D(G(z))) ל-G, ממזערים −log D(G(z)) כדי לחזק אות גרדיאנט כאשר D מזהה זיופים בקלות.",
      "formula": "L_G=-\\mathbb E_z\\log D(G(z))",
      "question": "למה לשנות loss של G בתחילת אימון?",
      "choices": [
        "להפחית בעיית גרדיאנט חלש כאשר D חזק",
        "להחליף מטרה לסיווג",
        "לבטל D",
        "להשאיר דוגמאות מזויפות"
      ],
      "answer": 0,
      "explanation": "במקום למזער log(1−D(G(z))) ל-G, ממזערים −log D(G(z)) כדי לחזק אות גרדיאנט כאשר D מזהה זיופים בקלות.",
      "links": [
        "cv_ganloss"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_collapse",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "שיווי משקל ו-Mode Collapse",
      "topic": "GANs",
      "type": "Definition",
      "statement": "באידיאל p_g=p_data ו-D מנבא 0.5. Mode Collapse הוא מיפוי רעשים רבים למעט מצבים וחוסר מגוון.",
      "formula": "",
      "question": "תמונות איכותיות אבל כמעט זהות: מה הבעיה?",
      "choices": [
        "Mode Collapse",
        "Cheirality",
        "חוסר IoU",
        "גרייסקייל"
      ],
      "answer": 0,
      "explanation": "באידיאל p_g=p_data ו-D מנבא 0.5. Mode Collapse הוא מיפוי רעשים רבים למעט מצבים וחוסר מגוון.",
      "links": [
        "cv_ganloss"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_pix2pix",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "Conditional GAN ו-Pix2Pix",
      "topic": "GANs",
      "type": "Definition",
      "statement": "מתנים על תמונת מקור; Pix2Pix משתמש בזוגות תואמים ובהפסד אדברסרי ו-L1 לשחזור. הראשון מעודד ריאליזם והשני התאמה ליעד.",
      "formula": "",
      "question": "למה להוסיף L1?",
      "choices": [
        "לשמור תוכן המקור ביחס ליעד התואם",
        "לסווג מחלקה בלבד",
        "לייצר רעש",
        "לוותר על זוגות"
      ],
      "answer": 0,
      "explanation": "מתנים על תמונת מקור; Pix2Pix משתמש בזוגות תואמים ובהפסד אדברסרי ו-L1 לשחזור. הראשון מעודד ריאליזם והשני התאמה ליעד.",
      "links": [
        "cv_ganloss"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_cycle",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "CycleGAN",
      "topic": "GANs",
      "type": "Formula",
      "statement": "תרגום בין תחומים ללא זוגות תואמים. שני G ושני D; cycle consistency דורש ששינוי הלוך וחזור יחזיר את הקלט.",
      "formula": "L_{cyc}=\\mathbb E_x\\|F(G(x))-x\\|_1+\\mathbb E_y\\|G(F(y))-y\\|_1",
      "question": "למה Cycle Loss חשוב?",
      "choices": [
        "מגביל מיפוי כדי לשמר מידע הדרוש לחזרה",
        "מספק תוויות יעד ידניות",
        "מבטל D",
        "משווה מחלקה בלבד"
      ],
      "answer": 0,
      "explanation": "תרגום בין תחומים ללא זוגות תואמים. שני G ושני D; cycle consistency דורש ששינוי הלוך וחזור יחזיר את הקלט.",
      "links": [
        "cv_pix2pix"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ganinv",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "GAN Inversion",
      "topic": "GANs",
      "type": "Formula",
      "statement": "מוצאים latent שתמונתו דומה לתמונת קלט אמיתית באמצעות גנרטור מאומן, הפסד שחזור ולעיתים רגולריזציה.",
      "formula": "z^*=\\arg\\min_z L(G(z),x)",
      "question": "מה מאופטם ב-inversion הבסיסי?",
      "choices": [
        "הווקטור הלטנטי עם G קבוע",
        "תוויות אמת",
        "כל משקלי D מאפס",
        "מטריצת מצלמה"
      ],
      "answer": 0,
      "explanation": "מוצאים latent שתמונתו דומה לתמונת קלט אמיתית באמצעות גנרטור מאומן, הפסד שחזור ולעיתים רגולריזציה.",
      "links": [
        "cv_gan",
        "cv_perceptual"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ganedit",
      "course": "computer-vision",
      "unit": "cv-12",
      "title": "עריכה לטנטית",
      "topic": "GANs",
      "type": "Formula",
      "statement": "מבצעים אינטרפולציה בין וקטורים או תזוזה בכיוון תכונה. אין הבטחה להפרדת תכונות מלאות.",
      "formula": "z(\\lambda)=(1-\\lambda)z_1+\\lambda z_2",
      "question": "למה שינוי גיל עשוי לשנות גם תאורה?",
      "choices": [
        "כיוונים לטנטיים עשויים להיות משולבים",
        "כל ממד מתאים לפיקסל אחד",
        "GAN דורש תיוג פיקסלי",
        "GAN לא יוצר תמונות"
      ],
      "answer": 0,
      "explanation": "מבצעים אינטרפולציה בין וקטורים או תזוזה בכיוון תכונה. אין הבטחה להפרדת תכונות מלאות.",
      "links": [
        "cv_ganinv"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            10115,
            11089
          ],
          "section": "פרק 12 – GANs"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_forward",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Forward Diffusion",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "תהליך מרקובי שמוסיף רעש גאוסי ידוע בכל שלב. β שונות הרעש, α=1−β; אין צורך לאמן מעבר קדמי.",
      "formula": "q(x_t\\mid x_{t-1})=\\mathcal N(\\sqrt{\\alpha_t}x_{t-1},\\beta_t I)",
      "question": "למה לא לומדים את התהליך הקדמי?",
      "choices": [
        "מעברי הרעש מוגדרים אנליטית מראש",
        "אין אקראיות",
        "אין תלות ב-t",
        "הרשת חוזה מחלקות"
      ],
      "answer": 0,
      "explanation": "תהליך מרקובי שמוסיף רעש גאוסי ידוע בכל שלב. β שונות הרעש, α=1−β; אין צורך לאמן מעבר קדמי.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_kernel",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Diffusion Kernel",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "אפשר לדגום x_t ישירות מתמונה נקייה ורעש מצטבר: α-bar היא מכפלת α_1…α_t. אין צורך לבצע כל צעדי ההרעשה.",
      "formula": "x_t=\\sqrt{\\bar\\alpha_t}x_0+\\sqrt{1-\\bar\\alpha_t}\\varepsilon",
      "question": "מה מאפשרת הנוסחה באימון?",
      "choices": [
        "בחירת t אקראי ויצירת x_t בצעד אחד",
        "שחזור בלי מודל",
        "הסרת כל רעש",
        "דילוג על loss"
      ],
      "answer": 0,
      "explanation": "אפשר לדגום x_t ישירות מתמונה נקייה ורעש מצטבר: α-bar היא מכפלת α_1…α_t. אין צורך לבצע כל צעדי ההרעשה.",
      "links": [
        "cv_forward"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_noise",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Noise Schedule",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "α-bar פוחתת עם הזמן; כשהיא קרובה לאפס, רכיב האות כמעט נעלם והרעש המצטבר שולט.",
      "formula": "\\bar\\alpha_t=\\prod_{i=1}^t\\alpha_i",
      "question": "כאשר α-bar קרובה לאפס, למה דומה x_t?",
      "choices": [
        "רעש גאוסי כמעט טהור",
        "תמונה נקייה",
        "מסיכה בינארית",
        "מפת מחלקות"
      ],
      "answer": 0,
      "explanation": "α-bar פוחתת עם הזמן; כשהיא קרובה לאפס, רכיב האות כמעט נעלם והרעש המצטבר שולט.",
      "links": [
        "cv_kernel"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_reverse",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Reverse Diffusion",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "לומדים מעבר מותנה מ-x_t ל-x_{t−1}; denoiser מקבל תמונה רועשת וזמן וחוזה רעש, שממנו מחשבים את פרמטרי המעבר.",
      "formula": "",
      "question": "למה לא פשוט להפוך את התהליך הקדמי?",
      "choices": [
        "הרעש האקראי איבד מידע ונדרש ללמוד התפלגות מותנית",
        "כל צעד הפיך יחיד",
        "הרשת חוזה רק β",
        "אין רעש"
      ],
      "answer": 0,
      "explanation": "לומדים מעבר מותנה מ-x_t ל-x_{t−1}; denoiser מקבל תמונה רועשת וזמן וחוזה רעש, שממנו מחשבים את פרמטרי המעבר.",
      "links": [
        "cv_kernel"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_xzero",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "שערוך x_0",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "מבודדים אלגברית את התמונה הנקייה מנוסחת ההרעשה הישירה, ומשתמשים ברעש שהרשת חזתה.",
      "formula": "\\hat x_0=\\frac{x_t-\\sqrt{1-\\bar\\alpha_t}\\varepsilon_\\theta(x_t,t)}{\\sqrt{\\bar\\alpha_t}}",
      "question": "אם הערכת הרעש שווה לרעש האמיתי, מה מתקבל?",
      "choices": [
        "משחזרים x_0 מנוסחת הדגימה",
        "מקבלים רק x_{t−1}",
        "תמונה רועשת יותר",
        "להערכת הרעש אין השפעה"
      ],
      "answer": 0,
      "explanation": "מבודדים אלגברית את התמונה הנקייה מנוסחת ההרעשה הישירה, ומשתמשים ברעש שהרשת חזתה.",
      "links": [
        "cv_kernel",
        "cv_reverse"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_difftrain",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "אימון מודל דיפוזיה",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "דוגמים x_0, זמן t, רעש ε, יוצרים x_t, חוזים ε וממזערים MSE מול הרעש הידוע. לא מבצעים מסלול גנרציה מלא באימון.",
      "formula": "L=\\mathbb E_{x_0,t,\\varepsilon}\\|\\varepsilon-\\varepsilon_\\theta(x_t,t)\\|^2",
      "question": "מהו יעד האימון בפרמטריזציית חיזוי רעש?",
      "choices": [
        "הרעש שנדגם והוסף",
        "תמונה רועשת בלבד",
        "מחלקת סצנה",
        "תיבת אובייקט"
      ],
      "answer": 0,
      "explanation": "דוגמים x_0, זמן t, רעש ε, יוצרים x_t, חוזים ε וממזערים MSE מול הרעש הידוע. לא מבצעים מסלול גנרציה מלא באימון.",
      "links": [
        "cv_kernel",
        "cv_reverse"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ddpm",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "DDPM",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "דגימה הסתברותית מתחילה מרעש גאוסי ומבצעת צעדים הפוכים עוקבים; בכל צעד דוגמים ממעבר בעל ממוצע ושונות מתאימים.",
      "formula": "",
      "question": "למה DDPM רגיל עשוי להיות איטי?",
      "choices": [
        "הרצות רשת לאורך צעדים תלויי תוצאה קודמת",
        "אימון מחדש לכל תמונה",
        "תווית אמת בהסקה",
        "משתמש רק ב-forward"
      ],
      "answer": 0,
      "explanation": "דגימה הסתברותית מתחילה מרעש גאוסי ומבצעת צעדים הפוכים עוקבים; בכל צעד דוגמים ממעבר בעל ממוצע ושונות מתאימים.",
      "links": [
        "cv_reverse",
        "cv_difftrain"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ddim",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "DDIM",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "משתמש באותו denoiser: מעריכים x_0 ומרכיבים x_s לשלב מוקדם יותר. ניתן לדלג על צעדים ולבחור מסלול דטרמיניסטי.",
      "formula": "x_s=\\sqrt{\\bar\\alpha_s}\\hat x_0+\\sqrt{1-\\bar\\alpha_s}\\varepsilon_\\theta(x_t,t)",
      "question": "מה מאפשר DDIM עם η=0?",
      "choices": [
        "מסלול עקבי עבור רעש ותנאי קבועים",
        "אימון ללא רעש",
        "שחזור מושלם תמיד",
        "זיהוי תיבות במעבר אחד"
      ],
      "answer": 0,
      "explanation": "משתמש באותו denoiser: מעריכים x_0 ומרכיבים x_s לשלב מוקדם יותר. ניתן לדלג על צעדים ולבחור מסלול דטרמיניסטי.",
      "links": [
        "cv_ddpm",
        "cv_xzero"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_condition",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Conditioning ו-Guidance",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "Conditioning מספק מידע לרשת, כגון טקסט; Guidance משנה או מחזק את כיוון הדגימה כדי להתאים לתנאי.",
      "formula": "",
      "question": "האם המושגים זהים?",
      "choices": [
        "לא, אחד מספק מידע והשני משנה מסלול דגימה",
        "כן תמיד",
        "Guidance הוא forward בלבד",
        "Conditioning דורש classifier חיצוני"
      ],
      "answer": 0,
      "explanation": "Conditioning מספק מידע לרשת, כגון טקסט; Guidance משנה או מחזק את כיוון הדגימה כדי להתאים לתנאי.",
      "links": [
        "cv_reverse"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_classifier",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Classifier Guidance",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "מסווג חיצוני שמאומן על קלטים רועשים מספק גרדיאנט לוג הסתברות המחלקה ביחס ל-x_t.",
      "formula": "\\nabla_{x_t}\\log p_\\phi(c\\mid x_t)",
      "question": "למה המסווג צריך לעבוד על תמונות רועשות?",
      "choices": [
        "הגרדיאנט מחושב על x_t במהלך הדגימה",
        "לעולם אינו רואה x_t",
        "חוזה רק רעש",
        "מסווג β"
      ],
      "answer": 0,
      "explanation": "מסווג חיצוני שמאומן על קלטים רועשים מספק גרדיאנט לוג הסתברות המחלקה ביחס ל-x_t.",
      "links": [
        "cv_condition"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_cfg",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Classifier-Free Guidance",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "מאמנים denoiser גם מותנה וגם ללא תנאי, ובהסקה משלבים חיזוי לא מותנה ומותנה. לפי הדף w=0 לא מותנה, w=1 מותנה, w>1 מחזק תנאי.",
      "formula": "\\varepsilon_{CFG}=\\varepsilon_u+w(\\varepsilon_c-\\varepsilon_u)",
      "question": "מה מתקבל כש-w=1?",
      "choices": [
        "חיזוי מותנה רגיל",
        "חיזוי לא מותנה",
        "רעש בלבד",
        "חיזויים מתאפסים"
      ],
      "answer": 0,
      "explanation": "מאמנים denoiser גם מותנה וגם ללא תנאי, ובהסקה משלבים חיזוי לא מותנה ומותנה. לפי הדף w=0 לא מותנה, w=1 מותנה, w>1 מחזק תנאי.",
      "links": [
        "cv_condition"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_universal",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Universal Guidance",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "משערכים x_0 בכל צעד, מעבירים למודל מנחה או objective חיצוני ומחשבים גרדיאנט להכוונת הדגימה.",
      "formula": "",
      "question": "למה משערכים תמונה נקייה לפני ההנחיה?",
      "choices": [
        "מודל ההנחיה עשוי להיות מאומן על נקיות ולא רועשות",
        "x_t לא קיים",
        "חייבים לאמן VAE מחדש",
        "מחשבים IoU בלבד"
      ],
      "answer": 0,
      "explanation": "משערכים x_0 בכל צעד, מעבירים למודל מנחה או objective חיצוני ומחשבים גרדיאנט להכוונת הדגימה.",
      "links": [
        "cv_xzero",
        "cv_classifier"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_latent",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Stable Diffusion ו-Latent Diffusion",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "VAE מקודד תמונות ללטנט; הדיפוזיה מתרחשת בו. Text encoder מספק תנאי, U-Net חוזה רעש, scheduler קובע צעדים ו-VAE מפענח.",
      "formula": "",
      "question": "למה החישוב במרחב לטנטי זול יותר?",
      "choices": [
        "ממד ורזולוציה נמוכים ממרחב פיקסלים",
        "אין denoiser",
        "אין אימון",
        "לטנט מכיל מחלקה אחת"
      ],
      "answer": 0,
      "explanation": "VAE מקודד תמונות ללטנט; הדיפוזיה מתרחשת בו. Text encoder מספק תנאי, U-Net חוזה רעש, scheduler קובע צעדים ו-VAE מפענח.",
      "links": [
        "cv_difftrain",
        "cv_condition"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_sdedit",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "SDEdit",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "מרעישים תמונת מקור לרמה נבחרת ואז מפעילים reverse diffusion מותנה. רמת הרעש מאזנת נאמנות למקור וחופש עריכה.",
      "formula": "",
      "question": "ככל שמוסיפים יותר רעש, מה קורה בדרך כלל?",
      "choices": [
        "יותר חופש לעריכה ופחות נאמנות",
        "יותר נאמנות תמיד",
        "התנאי מתבטל",
        "טקסט הופך למסיכה"
      ],
      "answer": 0,
      "explanation": "מרעישים תמונת מקור לרמה נבחרת ואז מפעילים reverse diffusion מותנה. רמת הרעש מאזנת נאמנות למקור וחופש עריכה.",
      "links": [
        "cv_latent",
        "cv_forward"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_ddiminv",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "DDIM Inversion",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "הופכים בקירוב מסלול דטרמיניסטי מתמונה נקייה לרעש קצה ואז מנסים שחזור או עריכה. חיזוי רעש אינו עקבי בדיוק בין כל הצעדים.",
      "formula": "",
      "question": "למה היפוך לא מבטיח שחזור מושלם?",
      "choices": [
        "הערכות הרעש בצעדים שונים אינן בהכרח עקביות",
        "DDIM לא יכול להיות דטרמיניסטי",
        "forward לא מוסיף רעש",
        "מודל לא מקבל זמן"
      ],
      "answer": 0,
      "explanation": "הופכים בקירוב מסלול דטרמיניסטי מתמונה נקייה לרעש קצה ואז מנסים שחזור או עריכה. חיזוי רעש אינו עקבי בדיוק בין כל הצעדים.",
      "links": [
        "cv_ddim"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_p2p",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Prompt-to-Prompt",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "עורכים באמצעות שינוי פרומפט ושליטה במפות cross-attention: החלפת מילה, refinement או שינוי משקל attention. אפשר לשמר פריסה.",
      "formula": "",
      "question": "מה מזריקים מהמסלול המקורי כדי לשמור מבנה?",
      "choices": [
        "מפות cross-attention",
        "תיבות YOLO",
        "תוויות SVM",
        "קרנל גאוסי"
      ],
      "answer": 0,
      "explanation": "עורכים באמצעות שינוי פרומפט ושליטה במפות cross-attention: החלפת מילה, refinement או שינוי משקל attention. אפשר לשמר פריסה.",
      "links": [
        "cv_ddiminv",
        "cv_latent"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_nulltext",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Null-Text Inversion",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "מבצעים DDIM inversion למסלול ייחוס. מאפטמים embedding לא מותנה לכל צעד כדי להתקרב לנקודת הייחוס, בעוד הרשת והטקסט המותנה קבועים.",
      "formula": "",
      "question": "מה מתעדכן?",
      "choices": [
        "Embedding לא מותנה לכל צעד",
        "כל משקלות הדיפוזיה",
        "תמונות אימון",
        "מטריצת R"
      ],
      "answer": 0,
      "explanation": "מבצעים DDIM inversion למסלול ייחוס. מאפטמים embedding לא מותנה לכל צעד כדי להתקרב לנקודת הייחוס, בעוד הרשת והטקסט המותנה קבועים.",
      "links": [
        "cv_ddiminv",
        "cv_cfg"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_adapter",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "T2I-Adapter",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "רכיב נלמד שמחלץ פיצ'רים מתנאי מבני כמו עומק וקצוות ומוסיף אותם ל-denoiser קפוא. מאומן בהפסד חיזוי רעש.",
      "formula": "",
      "question": "מה מקפיאים בדרך כלל?",
      "choices": [
        "מודל דיפוזיה בסיסי",
        "כל הרכיב החדש",
        "כל הגרדיאנטים",
        "תמונות בלבד"
      ],
      "answer": 0,
      "explanation": "רכיב נלמד שמחלץ פיצ'רים מתנאי מבני כמו עומק וקצוות ומוסיף אותם ל-denoiser קפוא. מאומן בהפסד חיזוי רעש.",
      "links": [
        "cv_latent"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_controlnet",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "ControlNet",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "מוסיף ענף נלמד שמאותחל מ-U-Net; מודל בסיס קפוא ו-zero convolutions מעבירות תנאי לענפים המקוריים.",
      "formula": "",
      "question": "למה לאתחל zero convolutions לאפס?",
      "choices": [
        "כדי שהתוספת לא תשנה בתחילה את פלט המודל המאומן",
        "למנוע גרדיאנט לנצח",
        "לבטל חיזוי רעש",
        "להחליף VAE"
      ],
      "answer": 0,
      "explanation": "מוסיף ענף נלמד שמאותחל מ-U-Net; מודל בסיס קפוא ו-zero convolutions מעבירות תנאי לענפים המקוריים.",
      "links": [
        "cv_adapter"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_textinv",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Textual Inversion",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "לומדים embedding של token המתאר מושג מתמונות ייחוס; מודל הדיפוזיה ומקודד הטקסט קבועים.",
      "formula": "",
      "question": "מה מאופטם?",
      "choices": [
        "Embedding של token",
        "כל משקלות U-Net",
        "Attention בכל inference",
        "מצלמות"
      ],
      "answer": 0,
      "explanation": "לומדים embedding של token המתאר מושג מתמונות ייחוס; מודל הדיפוזיה ומקודד הטקסט קבועים.",
      "links": [
        "cv_latent"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_lora",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "LoRA",
      "topic": "מודלי דיפוזיה",
      "type": "Formula",
      "statement": "מוסיפים עדכון משקלות בדרגה נמוכה BA ומקפיאים W_0. לומדים r(m+n) פרמטרים במקום mn.",
      "formula": "W'=W_0+BA,\\quad\\operatorname{rank}(BA)\\le r",
      "question": "למה מספר הפרמטרים קטן?",
      "choices": [
        "מפרקים עדכון למטריצות עם ממד פנימי קטן",
        "מאמנים את כל W מחדש",
        "מסירים את כל השכבות",
        "משנים רק token"
      ],
      "answer": 0,
      "explanation": "מוסיפים עדכון משקלות בדרגה נמוכה BA ומקפיאים W_0. לומדים r(m+n) פרמטרים במקום mn.",
      "links": [
        "cv_latent"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dreambooth",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "DreamBooth",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "מתאימים מודל לתמונות של נושא עם מזהה ייחודי ומחלקה. Prior preservation באמצעות תמונות כלליות שומר על משמעות המחלקה.",
      "formula": "",
      "question": "למה מוסיפים תמונות מחלקה כללית?",
      "choices": [
        "למנוע שהמודל יקשר את כל המחלקה לנושא הפרטי",
        "לבטל את המזהה",
        "לאמן רק embedding",
        "להגדיל רעש inference"
      ],
      "answer": 0,
      "explanation": "מתאימים מודל לתמונות של נושא עם מזהה ייחודי ומחלקה. Prior preservation באמצעות תמונות כלליות שומר על משמעות המחלקה.",
      "links": [
        "cv_textinv",
        "cv_lora"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_personal",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "השוואת שיטות Personalization",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "Textual Inversion לומדת token; LoRA לומדת עדכון משקלות קטן בדרגה; DreamBooth מתאים מודל לנושא עם prior preservation.",
      "formula": "",
      "question": "איזו שיטה משנה רק embedding של token?",
      "choices": [
        "Textual Inversion",
        "LoRA",
        "DreamBooth",
        "ControlNet"
      ],
      "answer": 0,
      "explanation": "Textual Inversion לומדת token; LoRA לומדת עדכון משקלות קטן בדרגה; DreamBooth מתאים מודל לנושא עם prior preservation.",
      "links": [
        "cv_textinv",
        "cv_lora",
        "cv_dreambooth"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_marigold",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Marigold",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "מתאים Stable Diffusion לעומק: מקודד תמונה ועומק, מוסיף רעש ללטנט העומק, משרשר עם לטנט התמונה ומאמן denoiser. בהסקה מפענח עומק.",
      "formula": "",
      "question": "מה מתעדן לאורך הדיפוזיה?",
      "choices": [
        "לטנט העומק",
        "RGB בלבד",
        "וקטור מחלקות",
        "פרמטרי מצלמה"
      ],
      "answer": 0,
      "explanation": "מתאים Stable Diffusion לעומק: מקודד תמונה ועומק, מוסיף רעש ללטנט העומק, משרשר עם לטנט התמונה ומאמן denoiser. בהסקה מפענח עומק.",
      "links": [
        "cv_latent"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dift",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "DIFT",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "שולפים תכונות פנימיות מ-denoiser מאומן על תמונה רועשת ברמה נבחרת ומשתמשים בהן להתאמה בין תמונות.",
      "formula": "",
      "question": "למה לא נדרשת גנרציה שלמה?",
      "choices": [
        "משתמשים בפיצ'רים מהשכבות הפנימיות",
        "תכונות הן תיבות NMS",
        "חייבים GT לכל התאמה",
        "DIFT הוא רק VAE decoder"
      ],
      "answer": 0,
      "explanation": "שולפים תכונות פנימיות מ-denoiser מאומן על תמונה רועשת ברמה נבחרת ומשתמשים בהן להתאמה בין תמונות.",
      "links": [
        "cv_latent",
        "cv_ratio"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_zero123",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "Zero-1-to-3",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "דיפוזיה מותנית בתמונת מקור ובשינוי תנוחת מצלמה כדי ליצור תמונת אובייקט מזווית חדשה.",
      "formula": "",
      "question": "מהם התנאים העיקריים?",
      "choices": [
        "תמונת מקור ופרמטרי תנועה",
        "שם מחלקה בלבד",
        "ענן נקודות מלא",
        "תיבת עוגן"
      ],
      "answer": 0,
      "explanation": "דיפוזיה מותנית בתמונת מקור ובשינוי תנוחת מצלמה כדי ליצור תמונת אובייקט מזווית חדשה.",
      "links": [
        "cv_latent"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_trellis",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "TRELLIS",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "Structured 3D Latent: Rectified Flow יוצר מבנה דליל; מודל נוסף יוצר פיצ'רי צורה ומראה במיקומים הפעילים; מפענחים ל-mesh או Gaussians. תנאי טקסט או תמונה.",
      "formula": "",
      "question": "מה שני שלבי הגנרציה?",
      "choices": [
        "מבנה מרחבי ואז פיצ'רים על המבנה",
        "סגמנטציה ואז NMS",
        "SVM ואז כיול",
        "שני מסווגים"
      ],
      "answer": 0,
      "explanation": "Structured 3D Latent: Rectified Flow יוצר מבנה דליל; מודל נוסף יוצר פיצ'רי צורה ומראה במיקומים הפעילים; מפענחים ל-mesh או Gaussians. תנאי טקסט או תמונה.",
      "links": [
        "cv_repr3d"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_spacecontrol",
      "course": "computer-vision",
      "unit": "cv-13",
      "title": "SpaceControl",
      "topic": "מודלי דיפוזיה",
      "type": "Definition",
      "statement": "ממירים צורת קלט לגריד ומקודדים, מוסיפים רעש חלקי ומעדנים לפי prompt, יוצרים פיצ'רי מראה ומפענחים. הרעש שולט בשימור הצורה.",
      "formula": "",
      "question": "מה מספק המבנה ההתחלתי?",
      "choices": [
        "אילוץ מרחבי על הגיאומטריה",
        "מחלקה בלבד",
        "הפסד 0-1",
        "פרמטרי SVM"
      ],
      "answer": 0,
      "explanation": "ממירים צורת קלט לגריד ומקודדים, מוסיפים רעש חלקי ומעדנים לפי prompt, יוצרים פיצ'רי מראה ומפענחים. הרעש שולט בשימור הצורה.",
      "links": [
        "cv_trellis",
        "cv_sdedit"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            11090,
            13123
          ],
          "section": "פרק 13 – מודלי דיפוזיה"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_nerf",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "NeRF ו-Novel View Synthesis",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Formula",
      "statement": "שדה נלמד רציף מקבל מיקום וכיוון צפייה ומחזיר צפיפות וצבע. צבע יכול להשתנות עם כיוון, בעוד צפיפות מתארת גיאומטריה סטטית.",
      "formula": "F_\\theta(x,d)=(\\sigma,c)",
      "question": "למה צבע תלוי בכיוון וצפיפות בדרך כלל לא?",
      "choices": [
        "מראה משתנה בזווית והגיאומטריה הסטטית לא",
        "צפיפות היא תווית טקסט",
        "שניהם תמיד קבועים",
        "צבע הוא מטריצת מצלמה"
      ],
      "answer": 0,
      "explanation": "שדה נלמד רציף מקבל מיקום וכיוון צפייה ומחזיר צפיפות וצבע. צבע יכול להשתנות עם כיוון, בעוד צפיפות מתארת גיאומטריה סטטית.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_posenc",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "Positional Encoding",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Definition",
      "statement": "מיפוי קואורדינטות לסינוסים וקוסינוסים בתדרים רבים מאפשר ל-MLP לייצג פרטים בתדר גבוה.",
      "formula": "",
      "question": "למה משתמשים בו?",
      "choices": [
        "MLP מתקשה ללמוד שינויים מרחביים חדים",
        "כדי להחזיר פיקסל בלבד",
        "כדי לסווג צפיפות",
        "כדי לבטל רינדור"
      ],
      "answer": 0,
      "explanation": "מיפוי קואורדינטות לסינוסים וקוסינוסים בתדרים רבים מאפשר ל-MLP לייצג פרטים בתדר גבוה.",
      "links": [
        "cv_nerf"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_render",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "Volume Rendering",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Formula",
      "statement": "דוגמים נקודות לאורך קרן, חוזים צבע וצפיפות וממזגים באמצעות אטימות מקומית ו-transmittance. דגימה קדמית אטומה מפחיתה תרומת דגימות אחריה.",
      "formula": "\\hat C(r)=\\sum_iT_i(1-e^{-\\sigma_i\\delta_i})c_i,\\quad T_i=e^{-\\sum_{j<i}\\sigma_j\\delta_j}",
      "question": "למה דגימה אטומה קרובה מפחיתה תרומה מאחור?",
      "choices": [
        "Transmittance קטן לדגימות הרחוקות",
        "צבעיהן נמחקים מהרשת",
        "הקרן בהכרח נעלמת",
        "המשקל אחיד"
      ],
      "answer": 0,
      "explanation": "דוגמים נקודות לאורך קרן, חוזים צבע וצפיפות וממזגים באמצעות אטימות מקומית ו-transmittance. דגימה קדמית אטומה מפחיתה תרומת דגימות אחריה.",
      "links": [
        "cv_nerf"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_hierarchy",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "Hierarchical Sampling",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Definition",
      "statement": "דוגמים גס, משתמשים במשקלי רינדור להתפלגות חשיבות ומוסיפים דגימות באזורים משמעותיים לרינדור עדין.",
      "formula": "",
      "question": "למה לדגום יותר במקומות עם משקל גבוה?",
      "choices": [
        "שם צפויה תרומה גדולה לצבע הקרן",
        "להוסיף דגימות בריק",
        "לבטל מודל צפיפות",
        "כל משקל חייב להיות אפס"
      ],
      "answer": 0,
      "explanation": "דוגמים גס, משתמשים במשקלי רינדור להתפלגות חשיבות ומוסיפים דגימות באזורים משמעותיים לרינדור עדין.",
      "links": [
        "cv_render"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_nerftrain",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "NeRF: אימון והסקה",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Formula",
      "statement": "באימון דוגמים קרניים מתמונות עם מצלמות ידועות, מרנדרים ומשווים לצבעים מצולמים; מעדכנים את השדה דרך רינדור גזיר. בהסקה מרנדרים מצלמת יעד.",
      "formula": "L=\\sum_r\\|\\hat C(r)-C(r)\\|^2",
      "question": "האם דרוש GT של צפיפות לכל נקודה?",
      "choices": [
        "לא, ההפסד על צבעי הפיקסלים",
        "כן לכל נקודה",
        "רק בהסקה",
        "אין אימון"
      ],
      "answer": 0,
      "explanation": "באימון דוגמים קרניים מתמונות עם מצלמות ידועות, מרנדרים ומשווים לצבעים מצולמים; מעדכנים את השדה דרך רינדור גזיר. בהסקה מרנדרים מצלמת יעד.",
      "links": [
        "cv_render",
        "cv_hierarchy"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_pixelnerf",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "PixelNeRF",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Definition",
      "statement": "NeRF מוכלל המותנה בפיצ'רים מתמונות מקור: מטילים נקודות דגימה למקור, שולפים תכונות, חוזים צבע וצפיפות. מאומן על סצנות רבות.",
      "formula": "",
      "question": "מה היתרון ביחס ל-NeRF המאומן לכל סצנה?",
      "choices": [
        "רינדור סצנה חדשה בלי אימון מלא עבורה",
        "מבטל מצלמות מקור תמיד",
        "אין ייצוג גיאומטרי",
        "דורש צפיפות אמת"
      ],
      "answer": 0,
      "explanation": "NeRF מוכלל המותנה בפיצ'רים מתמונות מקור: מטילים נקודות דגימה למקור, שולפים תכונות, חוזים צבע וצפיפות. מאומן על סצנות רבות.",
      "links": [
        "cv_nerftrain"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_emernerf",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "EmerNeRF",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Definition",
      "statement": "שדה סטטי, שדה דינמי תלוי זמן ושדה flow לתנועה. מאמנים באמצעות רינדור מתצפיות בזמן ורגולריזציה.",
      "formula": "",
      "question": "למה מפרידים סטטי ודינמי?",
      "choices": [
        "רקע קבוע ואובייקטים משתנים בזמן",
        "להמיר RGB לטקסט",
        "לבטל זמן",
        "לבחור anchors"
      ],
      "answer": 0,
      "explanation": "שדה סטטי, שדה דינמי תלוי זמן ושדה flow לתנועה. מאמנים באמצעות רינדור מתצפיות בזמן ורגולריזציה.",
      "links": [
        "cv_nerftrain"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_splat",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "3D Gaussian Splatting",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Definition",
      "statement": "ייצוג מפורש של גאוסיאנים עם מרכז, covariance, אטימות וצבע תלוי כיוון. מטילים לכתמים אליפטיים וממזגים לפי עומק.",
      "formula": "",
      "question": "מה ההבדל מ-NeRF קלאסי?",
      "choices": [
        "3DGS ייצוג מפורש והטלה, NeRF שדה רציף ודגימת קרן",
        "שניהם אותו MLP",
        "3DGS רק תיבות",
        "NeRF ללא צבע"
      ],
      "answer": 0,
      "explanation": "ייצוג מפורש של גאוסיאנים עם מרכז, covariance, אטימות וצבע תלוי כיוון. מטילים לכתמים אליפטיים וממזגים לפי עומק.",
      "links": [
        "cv_nerf",
        "cv_render"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_densify",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "3DGS: אימון ו-Densification",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Definition",
      "statement": "מאתחלים מ-SfM, מרנדרים ומשווים לתמונות, מעדכנים מרכז, פיזור, אטימות וצבע; clone/split באזורים חסרי פירוט ו-prune כמעט שקופים.",
      "formula": "",
      "question": "למה משנים את מספר הגאוסיאנים?",
      "choices": [
        "התאמת פירוט וכיסוי והסרת רכיבים לא תורמים",
        "יצירת one-hot",
        "מניעת רינדור",
        "כל גאוסיאן אובייקט שלם"
      ],
      "answer": 0,
      "explanation": "מאתחלים מ-SfM, מרנדרים ומשווים לתמונות, מעדכנים מרכז, פיזור, אטימות וצבע; clone/split באזורים חסרי פירוט ו-prune כמעט שקופים.",
      "links": [
        "cv_splat"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_blend",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "3DGS: Alpha Compositing",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Formula",
      "statement": "אטימות אפקטיבית היא אטימות גאוסיאן כפול ערך הכתם בפיקסל. ממזגים מהקרוב לרחוק; T הוא מכפלת המעברים הקודמים.",
      "formula": "\\hat C=\\sum_i T_i\\alpha_i c_i,\\quad T_i=\\prod_{j<i}(1-\\alpha_j)",
      "question": "אם α הראשון 0.8, מה נותר לרכיבים הבאים?",
      "choices": [
        "0.2",
        "0.8",
        "1",
        "0"
      ],
      "answer": 0,
      "explanation": "אחרי הדגימה הראשונה נשאר מעבר אור בשיעור 1−0.8=0.2.",
      "links": [
        "cv_splat"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_sds",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "Score Distillation Sampling",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Formula",
      "statement": "מודל דיפוזיה דו-ממדי קפוא מדריך ייצוג 3D. מרנדרים, מרעישים, חוזים רעש, ומחשבים אות עדכון דרך הרינדור בלבד.",
      "formula": "\\nabla_\\theta L_{SDS}=\\mathbb E[w(t)(\\hat\\varepsilon-\\varepsilon)\\partial x/\\partial\\theta]",
      "question": "מה מתעדכן ב-SDS?",
      "choices": [
        "פרמטרי ייצוג 3D דרך הרינדור",
        "כל denoiser מאפס",
        "RPN",
        "תוויות דיפוזיה"
      ],
      "answer": 0,
      "explanation": "מודל דיפוזיה דו-ממדי קפוא מדריך ייצוג 3D. מרנדרים, מרעישים, חוזים רעש, ומחשבים אות עדכון דרך הרינדור בלבד.",
      "links": [
        "cv_difftrain",
        "cv_nerftrain"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_dreamfusion",
      "course": "computer-vision",
      "unit": "cv-14",
      "title": "DreamFusion",
      "topic": "NeRF, Gaussian Splatting ו-Text-to-3D",
      "type": "Definition",
      "statement": "Text-to-3D: אופטימיזציית NeRF מאפס באמצעות SDS, Imagen קפוא ומצלמות אקראיות; התוצר מרונדר ממבטים חדשים.",
      "formula": "",
      "question": "למה דוגמים תנוחות רבות?",
      "choices": [
        "כדי לעודד ייצוג 3D עקבי ממבטים שונים",
        "לאמן טקסט מחדש",
        "לקבל GT חדש מהמצלמה",
        "לבצע NMS"
      ],
      "answer": 0,
      "explanation": "Text-to-3D: אופטימיזציית NeRF מאפס באמצעות SDS, Imagen קפוא ומצלמות אקראיות; התוצר מרונדר ממבטים חדשים.",
      "links": [
        "cv_sds",
        "cv_nerf"
      ],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            13124,
            14184
          ],
          "section": "פרק 14 – NeRF, Gaussian Splatting ו-Text-to-3D"
        }
      ],
      "origin": "sheet"
    },
    {
      "id": "cv_mlp",
      "course": "computer-vision",
      "unit": "cv-15",
      "title": "MLP ו-Backpropagation",
      "topic": "נושאים כלליים – MLP",
      "type": "Formula",
      "statement": "שכבות FC עם אקטיבציות לא לינאריות. Forward→loss→backpropagation לחישוב גרדיאנטים→optimizer לעדכון משקלות.",
      "formula": "W\\leftarrow W-\\eta\\frac{\\partial L}{\\partial W}",
      "question": "מה עושה backpropagation?",
      "choices": [
        "מחשב נגזרות לפי כלל השרשרת",
        "רק מחשב פלט קדמי",
        "בוחר תוויות אקראיות",
        "מעדכן בלי גרדיאנט"
      ],
      "answer": 0,
      "explanation": "שכבות FC עם אקטיבציות לא לינאריות. Forward→loss→backpropagation לחישוב גרדיאנטים→optimizer לעדכון משקלות.",
      "links": [],
      "sources": [
        {
          "file": "דף נוסחאות ראייה ממוחשבת",
          "lines": [
            14185,
            14200
          ],
          "section": "פרק 15 – נושאים כלליים – MLP"
        }
      ],
      "origin": "sheet"
    }
  ]
};
window.addCVContent = function(data) {
  const pack=window.CV_PACK;
  if((data.contentPacks?.[pack.id]||0)>=pack.version)return data;
  if(!data.courses.some(c=>c.id===pack.courseId))data.courses.push({id:pack.courseId,name:pack.courseName,demo:false});
  const existing=new Set(data.items.map(i=>i.id));
  for(const item of pack.items)if(!existing.has(item.id))data.items.push(structuredClone(item));
  data.contentPacks={...(data.contentPacks||{}),[pack.id]:pack.version};
  data.selectedCourse=pack.courseId;
  return data;
};
