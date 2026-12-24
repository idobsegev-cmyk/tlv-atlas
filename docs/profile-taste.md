# How the atlas writes its notes (section 36)

Learned from Ido's feedback on 23.12.2026 (8 records: likes, dislikes and reasons in the feedback preview). His wording is
an illustration of what he wants, never a template to copy.

## The opening paragraph (street card lead, neighbourhood overview)

- An overview that makes you want to read on, or tells enough in two or three sentences. No figures in it.
- Say what the place is and what it does in the city: what it connects, what it cuts off, what it sits next to.
  "A busy road that cuts the Yarkon park off from the north" beats "69,000 vehicles a day, 82 m facade to facade".
- Say what it is like to be there, as things: hard to cross, no shops along it, loud, good shade, a good bike path.
- For a neighbourhood: what it has going for it (a park next door, a station, a lively shopping street) and what holds
  that back (the road on one side, superblocks with no street grid). "The potential is not used" is a finding when both exist.
- End, where the data has one, with the fix that answers the main problem, as a link. If none answers it, say nothing.
- Links stay: names of neighbourhoods, roads and fixes are links to the map.

## The figures

- They move down, one subject to a paragraph or box (lens lines, crossing, noise, the neighbourhood's topic paragraphs).
  There each figure says what it measures, against what, and what would change it.
- A sentence that is only numbers is a sign the point is missing.

## What he liked

- Concrete local explanations: a weak link to the south because there are only three streets across, and why
  (no street grid that continues into the neighbour).

## What he disliked

- Leads that open with traffic counts, widths and decibels.
- Partial findings: saying a road is hard to cross between two neighbourhoods when the real story is what it cuts off.

## Known gaps (data the atlas does not hold)

- Sidewalk missing along stretches of a road (Rokach): no sidewalk layer yet.
- Shops set back from the street behind a plaza or parking (Shuster centre on Abba Ahimeir): frontage counts businesses,
  not whether they open onto the sidewalk.
- Ayalon is not a street in the walking network, so it does not show up as a barrier on its own.

## סבב 2 (23.12.2026, 11 משובים)

- עצים: הרבה יותר מדי הצעות עצים. בעיית צל אפשר להזכיר בפתיחה, כבעיה ולא כהצעה, ובלי לרדת לרמת שורת עצים בקטע. בפתיחה לא מוצעת שורת עצים לעולם. ברשימות התיקונים (רחוב, שכונה, קטלוג) לכל היותר הצעת עצים אחת, והיא אחרונה. בפרופיל השכונה אין יותר הצעת עצים אוטומטית לבעיית צל.
- רעש: כשהוא מוזכר, להגיד ממה הוא נובע (מכוניות, אוטובוסים). הסף לפתיחה ירד ל-66.5 dB על המדרכה, כך שרוטשילד, דיזנגוף, המלך ג׳ורג׳ ויהודה הלוי נכנסים. כשהבעיה העיקרית היא רעש, התיקון שנבחר לפתיחה הוא מתחום הכביש: נתיב פחות, מדרכה רחבה, נת״צ, שינוי מסלול.
- רחובות מרכזיים: לפתוח במה שהרחוב הוא בעיר ("אחת השדרות המרכזיות בעיר", "רחוב מסחר מרכזי של העיר") ואז עסקים ורעש. שדרה מרכזית: 1.2 ק״מ ומעלה עם 30+ אוטובוסים או 10,000+ כלי רכב. רחוב מסחרי מרכזי: 1.5 ק״מ ומעלה, עם הרבה עסקים ו-30+ אוטובוסים או הרבה מאוד עסקים. "היסטורי" לא נכתב, כי אין באטלס שכבה שאומרת את זה.
- מינוח: נת״צ, לא "נתיב לאוטובוס".
- "קשה לחצות" לא נכתב ברחוב שקט שבו הבעיה היא רק קטע ארוך בלי רחוב חוצה; שם נכתב שזה קטע ארוך.
- "הכביש רחב ממה שהתנועה צריכה" הוסר: רוחב בין הבניינים כולל כיכרות ושדרות, ולא אומר כמה נתיבים יש.

פערי נתונים שעלו:
- אין שכבת נתיבים. בהכובשים (שלושה נתיבים צפונה, לפי עידו) המודל מראה כ-1,400 כלי רכב ביום, ולכן הפתיחה קוראת לו רחוב שקט. תיקון אמיתי דורש את תג lanes מ-OSM ונפחי תנועה מדודים.
- כיכרות ורחבות (כיכר ביאליק) לא נמצאות ברשת ההליכה. ניסיון לזהות אותן מקטעים להולכי רגל ליד הרחוב החזיר מדרכות ומעברי חצייה, ולכן הוסר. צריך שכבת שטחים להולכי רגל מ-OSM.
- שינקין: ציון הרעש נלקח ממפת הרעש העירונית, שמושפעת מהמלך ג׳ורג׳ ומאלנבי שבקצוות. ממוצע המדרכה 65.6 dB, ולכן הפתיחה לא קוראת לו רועש, אבל רכיב הרעש בציון עדיין מוריד אותו.

## OSM (23.12.2026)
- המקור: קובץ OSM של ישראל מ-Geofabrik, מ-22.12.2026. שרת Overpass החזיר 406 גם מהמק של עידו, ולכן הקובץ נקרא בכרום של עידו והטבלאות חולצו שם. הטבלאות ב-tools/osm, והחיבור ל-data/lbl.json ב-tools/osm/merge.py.
- נתיבים: 128 רחובות בעיר עם תג lanes. הכובשים: 587 מ׳ מתויגים, ממוצע 1.1 נתיבים לכיוון, מקסימום 2. כלומר OSM לא מראה שלושה נתיבים. כלל "שני נתיבים לכל כיוון ומעט תנועה" נכנס רק כשרוב הרחוב מתויג ב-2+ נתיבים והתנועה מתחת ל-8,000 ביום.
- כיכרות ורחבות: 166 שטחים להולכי רגל של 500 מ״ר ומעלה. כיכר שהרחוב נוגע בה נכתבת במשפט משלה בפתיחה, עם שם רק כשהשם הוא של כיכר או רחבה.
- קטעים בלי מכוניות: 81 רחובות שחלק מהם ממופה ב-OSM להולכי רגל. בביאליק: 90 מ׳ בקצה, ליד בית ביאליק. נכנס רק ברחוב שקט, כשהקטע עד 40% מהאורך.

## סבב 3 (23.12.2026, לילה)
- רחוב ארוך (1.5 ק״מ ומעלה) שחציו שונה מחציו נפתח בשני החלקים ("בחלק הדרומי… ובחלק הצפוני…"). בשדרה עם טיילת להולכי רגל ב-OSM, החצי שבו הטיילת נקרא "שדרה של ממש" (שדרות ירושלים).
- קניון ליד רחוב בלי חזיתות: "העסקים מרוכזים בקניון… ולא פתוחים לרחוב" (איינשטיין).
- תחבורה בפתיחה רק כשהיא אומרת משהו: ציר אוטובוסים ראשי, וקו סגול או ירוק שיעבור לאורך הרחוב או שתהיה לו תחנה ליד. בלי מספר אוטובוסים.
- רק״ל ולא רכבת, כשהתחנה הקרובה היא של רק״ל.
- מדרחוב בחלק מהרחוב (OSM) נכתב במשפט משלו (נחלת בנימין). רחוב ש-60% ממנו להולכי רגל ב-OSM נחשב רחוב בלי מכוניות (גבעון).
- כיכר נכתבת רק כשיש לה שם של כיכר או רחבה.
- בלי "ההצעה שהכי קרובה לבעיה" כשלא נכתבה בעיה; התיקון שנקרא "שביל לכביש" נקרא עכשיו "הורדת השביל מהמדרכה לכביש".
- משפט הרעש בעדשת ההליכה: בלי ספירת כלי רכב ובלי ארגון הבריאות העולמי. ההסבר על הסף נשאר רק בתיבת הרעש.
- שכונה: פתיחה, ואחריה פרקים קצרים עם כותרת ואיור (חיבורים, מה עובד, מה חסר, מי גר כאן, מה צפוי). שתי חוזקות ושני חסרים לכל היותר.
- גנים, פארקים ואתרים: פסקה קצרה בראש הכרטיס, מה המקום ואיפה, כביש עמוס שצריך לחצות כדי להגיע, רחוב חי ליד, תחנה קרובה.
- לשון: הולכי רגל, רוכבי אופניים ונוסעים ברבים, בלי צורות עם לוכסן.
- הצעה חדשה בקטלוג, "דרך נעימה לחוף" (לבקשת עידו, 23.12): קטע של עד 400 מ׳ מקצה רחוב שנוגע בטיילת או בחוף, עם 6,000+ כלי רכב ביום, פחות מ-35% צל ופחות מ-3 עסקים ל-100 מ׳. מדרכה רחבה עם שורת עצים, וחזית פתוחה בבנייה חדשה. בפתיחה היא קודמת למעבר כשאין ברחוב עסקים (פרופס).
- חלוקה לחצאים נקבעת ברחוב החוצה הקרוב לאמצע, ונכתבת בשמו: "מהקצה הדרומי ועד X הוא…, ומ-X צפונה הוא…".

## הצעות (24.12.2026)
- שם של הצעה הוא הפעולה עצמה: מה מוסיפים, מרחיבים, מורידים, מזיזים או סוגרים. לא "רכיבה לשני הכיוונים" אלא "הוספת נתיב אופניים נגד כיוון התנועה"; לא "נתיב אחד פחות" אלא "הורדת נתיב והרחבת המדרכה". אותו שם בכותרת, על המפה, במקרא וברשימה (`act` ב-155-fix-words).
- המשפט הראשון לא חוזר על השם. הוא מוסיף כמה, איפה ואיך: "למכוניות נשאר נתיב אחד לכל כיוון, לאורך 630 מ׳".
