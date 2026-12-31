/* feel: begin */
/* "איך זה עשוי להרגיש": the site's own estimate of the balanced alternative in three stages, written for the city card. It is words, not a model and not
   an official forecast; every number in it is read from data/scenario.json, and no share of anything is invented */
(()=>{
  const r=v=>Math.round(v),n=v=>'<b class="num">'+nice(v)+'</b>';
  function text(){const D=SCN.data,a=D.alternatives&&D.alternatives.balanced,c=a&&a.city,N=D.areas&&D.areas.summary&&D.areas.summary.north;if(!c||SCN.alt!=='balanced')return '';
    const t=a.takes,x=a.execution,art=c.arterials&&c.arterials.with_path_km,now=c.connectivity_today||D.connectivity_today,after=c.connectivity,
      ids=new Set(a.shop_ids||[]),shops=(D.new_shops||[]).filter(o=>ids.has(o.id)&&o.cat==='new_shops').length;
    const stage=(h,scene,hard)=>'<article class="fl"><h4>'+h+'</h4><p>'+scene+'</p><p class="fl-h"><b>מה קשה יותר:</b> '+hard+'</p></article>';
    return stage('השנה הראשונה: צבע ואבן שפה',
        'בוקר ברחוב ראשי. שורת החניה הימנית נצבעה לנתיב אוטובוסים, ובפינה יש מעבר חצייה במקום שבו קודם רצו בין המכוניות. ברחוב הצדדי המכוניות נוסעות לאט, ושומעים אופניים. ('+n(x.paint)+' הצעות בצבע ושילוט, '+n(x.curb)+' באבן השפה.)',
        'למצוא חניה. '+n(t.parking_spaces)+' מקומות ו-'+n(t.lane_km)+' ק״מ נתיב עוברים לשימוש אחר, התלונות יגיעו לפני התועלת, ובחלק מהצמתים התור לרכב יתארך.')+
      stage('שנים 2–5: רשת שאפשר לסמוך עליה',
        'ילדה בת שתים-עשרה רוכבת לחוג בשביל שלא נגמר באמצע הדרך. בקומת הקרקע, מול מה שהיה חניון, נפתחים בית מאפה ומספרה. העצים החדשים עוד דקים, ובצהריים של אוגוסט עדיין מחפשים את הצד המוצל.'+
          (art?' (שביל אופניים לאורך '+n(art[1])+' ק״מ של צירים ראשיים, לעומת '+n(art[0])+' היום; '+n(shops)+' מקומות לעסקים חדשים.)':''),
        'עבודות ברחוב, גדרות ועקיפות. לא כל עסק חדש ישרוד, וצל של ממש עוד רחוק.')+
      stage('שנים 5–10: הרגלים משתנים'+(N?', בעיקר מצפון לירקון':''),
        'בערב, בשכונה שבה יצאו לכל סידור עם המפתח ביד, יוצאים לחלק מהם ברגל או באופניים. בתחנת האוטובוס ממתינים פחות.'+(N?' (ציון הרחובות מצפון לירקון: מ-'+n(N.today.score)+' ל-'+n(N.balanced.score)+'.)':''),
        'לוותר על הרכב. ליציאה מהעיר הוא עדיין יהיה הדרך הנוחה לרבים, ומי שהולך או הולכת לרכבת לא ירגישו שינוי גדול: '+
          (now&&after&&now.north&&after.north?'מצפון לירקון '+n(after.north.walk15_rail)+'% מהתושבים בטווח 15 דקות הליכה מרכבת או מרק״ל, '+(r(after.north.walk15_rail)===r(now.north.walk15_rail)?'כמו היום.':'לעומת '+n(now.north.walk15_rail)+'% היום.'):'התחנות נשארות היכן שהן.'));}
  SCN.cityFeel=()=>{const h=text();return h?'<section class="fl-s">'+lbl('איך זה עשוי להרגיש','החלופה המאוזנת')+'<p class="sc-est"><b>הערכה של האתר.</b> לא מודל ולא תחזית רשמית.</p>'+h+'</section>':'';};
})();
/* feel: end */
