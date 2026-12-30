/* fix-words: begin */
/* the words of a proposal, in one order everywhere: first what is done, in a plain verb, then why here. A record of the fix list (160-fixes.js) carries its
   figures in `w`; what it says is written when somebody reads it. K: by kind, each {what(f,w), why(f,w)}. Two neighbours in a list never open alike,
   because every kind has more than one wording and the record's own id chooses between them */
const WORDS=(()=>{const m=v=>nice(v)+' מ׳',h=id=>{let x=7;for(const c of String(id))x=(x*31+c.charCodeAt(0))|0;return x>>>3;};
  const v=(f,...L)=>{const q=L.filter(Boolean);return q[h(f.id)%q.length];};
  const cars=n=>'כ-'+nice(n)+' כלי רכב ביום',seg=(f,t)=>ML(t,{ed:f.ed}),lenOf=f=>{let s=0;for(const e of f.ed)s+=EW[e];return Math.round(s);},L_=(f,w)=>seg(f,m(w&&w.len||lenOf(f))),/* the same, with the part of the street it is in (Ido, 24.12.2026: say it is the southern part of Dizengoff) */Lp_=(f,w)=>{const p=typeof NETX!=='undefined'?NETX.part(f):'';return L_(f,w)+(p?', '+p:'');};
  /* a street beside the pleasant ones that could join them: how far it is from that, and who gains */
  const near=(f,w)=>v(f,'הרחובות שלידו נעימים להליכה, וכאן הציון הוא '+w.walk+'. אם יעלה ל-80 גם הוא יצטרף אליהם, ו-'+nice(w.gain)+' תושבים יגורו קרוב יותר לרחובות כאלה.',nice(w.gain)+' תושבים יגורו קרוב יותר לרחובות שנעים ללכת בהם: היום ציון ההליכה כאן '+w.walk+', ומ-80 הרחוב מצטרף לנעימים שלידו.')+(w.from?' הרעש מגיע מ'+esc(w.from)+', ולכן האטה כאן לא תוריד אותו.':'');
  const K={
    bus_paint:{what:(f,w)=>'בשני הכיוונים, לאורך '+Lp_(f,w)+'. למכוניות נשאר נתיב אחד לכל כיוון.',
      why:(f,w)=>v(f,Math.round(w.bus)+' אוטובוסים בכל כיוון עומדים כאן בשעת השיא באותו תור עם המכוניות.','בשעת השיא עוברים כאן '+Math.round(w.bus)+' אוטובוסים לכל כיוון, בלי מקום משלהם.')},
    bus_lane:{what:(f,w)=>(w.ln==='one'?'הנת״צ נכנס במקום שורת חניה אחת':w.ln==='two'?(w.ow?'אחד משני הנתיבים עובר לאוטובוסים':'בכל כיוון, אחד משני הנתיבים עובר לאוטובוסים'):'שומרים נתיב אחד'+(w.ow?'':' בכל כיוון')+' לאוטובוסים')+', לאורך '+Lp_(f,w)+'.',
      why:(f,w)=>v(f,'מוקדם בבוקר, כשהכביש ריק, אוטובוס נוסע כאן '+w.v0+' קמ״ש. בשעת השיא: '+w.vp+'.','בשעת השיא האוטובוסים נוסעים כאן '+w.vp+' קמ״ש, ומוקדם בבוקר, כשהכביש ריק, '+w.v0+' קמ״ש. ההפרש הוא הפקק.')+(w.ln==='one'||w.ln==='two'?'':' מספר הנתיבים כאן לא ידוע, וצריך לבדוק אותו בשטח.')},
    bike_link:{what:(f,w)=>w.gw?'סוללים '+seg(f,m(w.len))+' בקטע שבו השביל נקטע היום.':w.x?'המעבר מסומן על הכביש, עם רמזור. היום השביל נגמר בצד אחד וממשיך בצד השני, '+seg(f,m(w.len))+' משם.':w.heavy?'סוללים '+seg(f,m(w.len))+' בקטע שבו השביל נקטע היום.'
        :w.ped?'מסמנים '+seg(f,m(w.len))+' בקטע שבו השביל נקטע היום.':'סימון גדול על הכביש, לאורך '+seg(f,m(w.len))+', והאופניים נוסעים באמצע. היום השביל נקטע כאן.',
      why:(f,w)=>w.gw?'היום רוכבים כאן בכביש, לצד תנועה כבדה. '+(w.to?'אחרי ההשלמה אפשר לרכוב '+w.to+' ברצף, במקום '+w.from+'.':w.run?'אחרי ההשלמה אפשר לרכוב כאן '+w.run+' ברצף.':''):v(f,'הקטע הקצר הזה מחבר לרשת עוד '+fmtM(w.gain)+' של שבילים. היום יורדים כאן לכביש או למדרכה.','בלי הקטע הזה, '+fmtM(w.gain)+' של שבילים קיימים מנותקים מהרשת.')+(w.res>=100?' '+nice(w.res)+' תושבים גרים עד 300 מ׳ מכאן.':'')},
    bike_lane:{what:(f,w)=>w.prot?'השביל נכנס במקום נתיב תנועה או שורת חניה, לאורך '+Lp_(f,w)+'.':'צובעים פס לאופניים בשני צדי הכביש, לאורך '+Lp_(f,w)+'.',why:(f,w)=>nice(w.gain)+' תושבים יוכלו להגיע מהבית לרשת השבילים בלי לרכוב בין המכוניות.'},
    contraflow:{what:(f,w)=>(w.park?'מבטלים שורת חניה אחת, ובמקומה צובעים':'צובעים על הכביש')+' נתיב אופניים, לאורך '+L_(f,w)+'. המכוניות ממשיכות בכיוון אחד, ואופניים נוסעים בשני הכיוונים.',
      why:(f,w)=>v(f,'הרחוב חד-סטרי, ומי שרוכבים לכיוון השני צריכים היום לעקוף.','היום אפשר לרכוב כאן רק בכיוון של המכוניות.')+' הנתיב מחבר '+nice(w.gain)+' תושבים לרשת השבילים. '+(w.meas?'הרוחב הפנוי בין החונים נמדד, והוא מספיק.':'צריך לבדוק בשטח שיש מספיק מקום בין החונים.')},
    path_upgrade:{what:(f,w)=>w.gw?'מסמנים במעבר פס לאופניים, לצד הולכי הרגל.':'השביל מקבל את המקום של '+(w.park?'שורת חניה אחת':'נתיב אחד')+', ועמודונים מפרידים אותו מהמכוניות.',
      why:(f,w)=>w.gw?'המעבר הוא היום להולכי רגל בלבד, ולכן באמצע הדרך יורדים מהאופניים ל-'+seg(f,m(w.len))+'.':v(f,'היום רוכבים כאן בין הולכי רגל לדלתות של מכוניות. אחרי השינוי המדרכה כולה להולכי רגל, לאורך '+L_(f,w)+'.','השביל'+(w.old?' הישן':'')+' לוקח מקום מהולכי הרגל לאורך '+L_(f,w)+'. בכביש יהיה לו מקום משלו.')},
    road_diet:{what:(f,w)=>'למכוניות נשאר נתיב אחד לכל כיוון, לאורך '+Lp_(f,w)+'. '+(w.bike?'במקום שמתפנה סוללים שביל מופרד.':'המקום שמתפנה עובר למדרכות, ולאורכן שותלים עצים.'),
      /* what people gain, never whether the cars still fit (Ido, 24.12.2026: the aim is fewer cars) */
      why:(f,w)=>w.bike?v(f,'היום רוכבים כאן בכביש, בין ארבעה נתיבי מכוניות. אחרי השינוי יש לאופניים מקום משלהם, מופרד מהתנועה.','מי שרוכבים כאן היום עושים את זה בין המכוניות, או על המדרכה בין הולכי הרגל. השביל המופרד נותן מקום לשניהם.')
        :(w.sw2?v(f,'המדרכות יחד מתרחבות מכ-'+w.sw+' מ׳ לכ-'+w.sw2+' מ׳, ויש בהן מקום לעצים, לספסלים ולשולחנות.','הולכי הרגל מקבלים כ-'+w.sw2+' מ׳ של מדרכה במקום כ-'+w.sw+', ומעבר החצייה מתקצר בנתיב אחד לכל כיוון.'):'הנתיב שמתפנה עובר להולכי הרגל, ומעבר החצייה מתקצר.')},
    pedestrian:{what:(f,w)=>{let b=0;for(const e of f.ed)b=Math.max(b,EBUSP[e]/2);return (w.part?'משאירים '+L_(f,w)+' סגורים לרכב כל היום. בבוקר נכנסות משאיות לפריקה.':'מרצפים '+L_(f,w)+' מקיר לקיר. משאיות פורקות בשעות קבועות, ומכוניות פרטיות לא נכנסות.')+(b?' עוברים כאן אוטובוסים (עד '+Math.round(b)+' בשעת שיא לכל כיוון), ולאן יוסטו הקווים לא נבדק.':'');},
      why:(f,w)=>w.part?'הרחוב כבר סגור בחלק מהזמן'+(w.rule?': '+w.rule:'')+'. פתוחים אליו '+Math.round(w.act)+' עסקים בכל 100 מ׳.':v(f,'יש כאן '+Math.round(w.act)+' עסקים בכל 100 מ׳, ועוברים רק '+cars(w.veh)+'.','כל הרוחב, '+Math.round(w.tot)+' מ׳, עובר להולכי רגל.'+(w.sw==null?'':' היום יש להם כ-'+Math.round(w.sw)+' מ׳, אף שעוברים כאן רק '+cars(w.veh)+'.'))},
    trees:{what:(f,w)=>w.nw?'עצים לאורך '+L_(f,w)+' של מדרכה.':w.park?'כ-'+w.n+' עצים, בצד אחד של הרחוב. שתי חניות מכל שלוש נשארות.':'כ-'+w.n+' עצים על המדרכה. היא רחבה מספיק.',
      why:(f,w)=>w.nw?near(f,w):w.shade<1?v(f,'אין היום עץ אחד שמצל על המדרכה, לאורך '+L_(f,w)+'.','לאורך '+L_(f,w)+' הולכים בשמש מלאה.'):'רק '+Math.round(w.shade)+'% מהמדרכות כאן בצל, לאורך '+L_(f,w)+'.'},
    slow30:{what:(f,w)=>'שלט לבד לא מספיק: גם מגביהים את מעברי החצייה בצמתים, כדי שבאמת יאטו.',
      why:(f,w)=>w.nw?near(f,w):v(f,'זה רחוב מקומי, ועוברים בו '+cars(w.veh)+'. ההאטה מורידה 2–3 dB ומקצרת את מרחק הבלימה.','על המדרכה '+LRI(Math.round(w.db)+' dB')+', כמו ליד כביש. האטה ל-30 מורידה 2–3 dB.')},
    calm30:{what:(f,w)=>'בצמתים'+(w.nw?'':' לאורך '+L_(f,w))+' המעבר עולה לגובה המדרכה, והמכוניות חייבות להאט.',
      why:(f,w)=>'השלט כבר אומר 30 קמ״ש'+(w.nw?', והרחוב עדיין רועש. ':', ועדיין עוברים כאן '+cars(w.veh)+' והרעש על המדרכה '+LRI(Math.round(w.db)+' dB')+'. ')+v(f,'הגבהה גורמת להאט גם בלי לקרוא שלט.','מה שמאט באמת הוא כביש שצריך לעלות עליו.')+(w.nw?' '+near(f,w):'')},
    sidewalk:{what:(f,w)=>'החניה מתבטלת בצד אחד, לאורך '+L_(f,w)+', והרוחב שלה מתחלק בין שתי המדרכות.',
      why:(f,w)=>w.nw?near(f,w):w.sw==null?'היום חונים משני הצדדים. בלי חניה בצד אחד, המדרכות מקבלות 2.2 מ׳ נוספים.':'היום חונים משני הצדדים, ולמדרכות יחד נשארים כ-'+Math.round(w.sw)+' מ׳. אחרי השינוי: כ-'+Math.round(w.sw+2.2)+' מ׳, וגם עגלה וכיסא גלגלים עוברים.'},
    coast_walk:{what:(f,w)=>w.two?'המקום של נתיב אחד עובר למדרכה, ולאורכה שורת עצים.':w.park?'העצים נכנסים במקום חלק מהחניה, לאורך הרחוב שמוביל לים.':'שורת עצים אחת, לאורך המדרכה שמובילה לים.',
      why:(f,w)=>'זו הדרך מהחוף אל העיר, ולאורך '+L_(f,w)+' הולכים בה בשמש, כמעט בלי חנויות.'},
    lot_front:{what:(f,w)=>'חזית חדשה לאורך המדרכה, בקצה החניון, עם חנויות בקומת הקרקע.',why:(f,w)=>w.nw?'היום עוברים כאן ליד מכוניות חונות. '+near(f,w):Math.round(w.lot*100)+'% מהבלוק הם היום מכוניות חונות, בלי דלת אחת שנפתחת לרחוב.'},
    noise_src:{what:()=>'מטפלים ברעש במקור: בכביש הראשי הסמוך, ולא ברחוב עצמו.',why:(f,w)=>near(f,w)},
    walk_link:{what:()=>'משפרים את הקטע שמחבר את השכונה לרחובות שנעים ללכת בהם.',why:(f,w)=>near(f,w)},
    stop_move:{what:(f,w)=>ML('התחנה',{x:f.x,y:f.y})+' זזה '+m(w.d)+', עד הרמזור הקרוב.',
      why:(f,w)=>v(f,'מי שיורדים כאן וצריכים את הצד השני הולכים היום עד הרמזור וחוזרים, או חוצים בלי מעבר.','הכביש כאן קשה לחצייה. ליד הרמזור אפשר לרדת מהאוטובוס ולחצות מיד.')}};
  /* the short reason: in a story, right after the claim that told the problem. Only what makes the change possible or what it gives */
  const BRIEF={road_diet:(f,w)=>w.bike?'לאופניים יש מקום משלהם, בלי לקחת מהמדרכה.':w.sw2?'המדרכות מתרחבות לכ-'+w.sw2+' מ׳.':'החצייה מתקצרת בנתיב אחד לכל כיוון.',weekend:()=>'בשבת כמעט אין כאן אוטובוסים: זה היום שבו הכי קל לנסות.',pedestrian:(f,w)=>w.part?'הרחוב כבר סגור בחלק מהזמן.':'כל הרוחב, '+Math.round(w.tot)+' מ׳, עובר להולכי רגל.',stop_move:()=>'שם אפשר לרדת מהאוטובוס ולחצות מיד.',
    crossing:(f,w)=>w.k?XC.save(w.k):'',canopy:(f,q)=>'לשורת עצים אין כאן מקום.',quiet:()=>'אספלט נקבובי בולע חלק מרעש הגלגלים.',busgate:()=>'אין כאן מקום לעוד נתיב.',bike_link:(f,w)=>w.to?'אחרי ההשלמה אפשר לרכוב '+w.to+' ברצף, במקום '+w.from+'.':w.gain?'הוא מחבר לרשת עוד '+fmtM(w.gain)+' של שבילים.':'',
    contraflow:(f,w)=>w.meas?'הרוחב הפנוי בין החונים נמדד, והוא מספיק.':'',path_upgrade:(f,w)=>w.gw?'':'המדרכה כולה חוזרת להולכי רגל.',sidewalk:(f,w)=>w.nw||w.sw==null?'':'למדרכות יחד יהיו כ-'+Math.round(w.sw+2.2)+' מ׳, במקום כ-'+Math.round(w.sw)+'.',slow30:()=>'ההאטה מורידה 2–3 dB ומקצרת את מרחק הבלימה.',calm30:()=>'כביש שצריך לעלות עליו מאט גם בלי שלט.',bikestreet:()=>'בשני הקצוות של הקטע כבר יש שביל.',
    shadeway:(f,w)=>K.shadeway.why(f,w),flex:(f,q)=>'היום היא משמשת רק לחניה.'};
  /* the name of a proposal: the act itself, what is added, widened, moved or closed (Ido, 24.12: not "riding both ways" but what has to be added so that one can). The same
     name is its title, its label on the map, the line in the key and the row in a list; where the act has kinds, the name says which */
  const NAME={bus_lane:(f,w)=>w.ln==='one'?'הוספת נת״צ במקום שורת חניה':w.ln==='two'?'הפיכת נתיב אחד לנת״צ':'',bike_link:(f,w)=>w.x?'הוספת מעבר לאופניים בצומת':w.heavy||w.gw?'הוספת שביל אופניים מופרד':w.ped?'הוספת פס לאופניים במעבר להולכי רגל':'הפיכת רחוב שקט לרחוב אופניים',bike_lane:(f,w)=>w.prot?'הוספת שביל אופניים מופרד':'',
    path_upgrade:(f,w)=>w.gw?'פתיחת המעבר גם לרכיבה':'',road_diet:(f,w)=>w.bike?'הפיכת נתיב מכוניות לשביל אופניים':'הורדת נתיב והרחבת המדרכה',pedestrian:(f,w)=>w.part?'סגירת הרחוב לרכב לכל היום':'',trees:(f,w)=>w.park?'שתילת עץ במקום כל חניה שלישית':'',
    coast_walk:(f,w)=>w.two?'הורדת נתיב והרחבת המדרכה בדרך לחוף':'',crossing:(f,w)=>w.nw?'הוספת מעברי חצייה':''};
  const act=f=>/^gw-pair/.test(f.id)?'תיאום שני הרמזורים':(NAME[f.type]&&f.w&&NAME[f.type](f,f.w))||(FIX_TYPES[f.type]?FIX_TYPES[f.type].label:'הצעה');
  /* a record gets its words when it is read: what, why, and the two together as its story */
  function dress(f){const k=K[f.type];if(!k||!f.w||f.w.skip)return f;let a=null,b=null;const what=()=>{if(a==null){a=k.what(f,f.w);const w_=typeof NETX!=='undefined'?NETX.who(f):'';if(w_)a+=' '+w_;}return a;},why=()=>b==null?b=k.why(f,f.w)+(f.w.more||'')+(typeof NETX!=='undefined'?NETX.text(f):''):b;
    for(const[n,g] of [['what',what],['why',why],['brief',()=>BRIEF[f.type]?BRIEF[f.type](f,f.w):''],['story',()=>(what()+' '+why()).trim()]])Object.defineProperty(f,n,{configurable:true,enumerable:true,get:g});return f;}
  /* the records of the chains and gateways come ready from the pipeline, with a sentence of their own: their figures are read back from it */
  function gate(o){if(!/^gw-/.test(o.id||'')||o.w)return;const n=/(\d[\d,]*) מ׳/.exec(o.story||''),len=n?+n[1].replace(',',''):0;if(o.type==='bike_link'){const e=o.effect&&o.effect[0],q=/מחבר ([\d.,]+ (?:ק״מ|מ׳)) של/.exec(o.story||'');o.w=e?{gw:1,len,from:e[1],to:e[2]}:{gw:1,len,run:q?q[1]:''};}else if(o.type==='path_upgrade')o.w={gw:1,len};
    else if(/^gw-pair/.test(o.id)){const q=/^(\d+) מתוך (\d+)/.exec(o.story||'');o.what='מתאמים את שני הרמזורים: מי שקיבל ירוק בהרברט סמואל ממשיך ישר גם ברחוב הירקון.';o.why='היום מחכים פעמיים, בשני כבישים סואנים אחד אחרי השני.'+(q?' כך זה ב-'+q[1]+' מתוך '+q[2]+' הכניסות מהטיילת לעיר '+(/bike/.test(o.id)?'באופניים':'ברגל')+'.':'');o.story=o.what+' '+o.why;}}
  return{K,v,dress,gate,act,cars,seg,m,lenOf};})();
/* fix-words: end */
