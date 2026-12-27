/* =====================================================================
   كيف تعدّل القالب (كل التعديلات هنا، لا داعي للمس التصميم)
   1) ACTIVE  : اختر نوع الموقع  "agency" | "cafe" | "restaurant" | "salon"
   2) CONTACT : رقم الواتساب والإيميل ورابط استقبال النموذج
   3) SITES   : النصوص والأسعار والألوان لكل موقع
      كل نص مكتوب بالترتيب: L("نرويجي", "English", "عربي")
   4) sections: رتّب الأقسام أو احذف أي اسم لإخفاء القسم
   ===================================================================== */
const ACTIVE = "agency";
const LANGS = ["no","en","ar"];          // احذف لغة إذا لا تحتاجها
const L = (no,en,ar) => ({no,en,ar});

const CONTACT = {
  whatsapp: "+97256*******",   // مثال: "47XXXXXXXX" بدون + (فارغ = يختفي زر الواتساب)
  email: "maan@gmail.com",      // إيميلك
  formEndpoint: "" // رابط من خدمة نماذج مثل Formspree (فارغ = يفتح واتساب أو الإيميل)
};

const SITES = {
/* ---------------- موقعك أنت ---------------- */
agency:{
  brand:"ma'an.", color:"#1f4e46", accent:"#e0a84e",
  sections:["services","examples","steps","pricing","team","faq","contact"],
  title:L("En nettside som bare fungerer.","A website that simply works.","موقع إلكتروني يعمل ببساطة."),
  intro:L("For kafeer, restauranter, salonger og nye bedrifter. Booking, Google-synlighet og støtte, satt opp for deg til fast pris.",
          "For cafés, restaurants, salons and new businesses. Booking, Google visibility and support, set up for you at a fixed price.",
          "للمقاهي والمطاعم والصالونات والمشاريع الناشئة. حجز وظهور على Google ودعم، نجهّزها لك بسعر ثابت."),
  cta:L("Bestill nettside","Order a website","اطلب موقعك"),
  cta2:L("Se eksempler","See examples","شاهد النماذج"),
  note:L("Norsk, engelsk og arabisk. Vi svarer samme dag.","Norwegian, English and Arabic. We reply the same day.","بالنرويجية والإنجليزية والعربية، ونرد في نفس اليوم."),
  services:[
    [L("Nettside","Website","موقع إلكتروني"),L("Rask, ren og laget for mobil først.","Fast, clean and built mobile first.","سريع ونظيف ومصمم للموبايل أولاً.")],
    [L("Booking","Booking","الحجز"),L("Kunden booker rett i kalenderen din.","Customers book straight into your calendar.","الزبون يحجز مباشرة في تقويمك.")],
    [L("Google","Google","الظهور على Google"),L("Kart, åpningstider og anmeldelser.","Map, opening hours and reviews.","الخريطة وأوقات العمل والتقييمات.")],
    [L("Støtte","Support","الدعم"),L("Oppdateringer og små endringer.","Updates and small changes.","تحديثات وتعديلات صغيرة.")]
  ],
  steps:[
    [L("Vi lytter","We listen","نسمعك"),L("En kort samtale om bedriften din.","A short call about your business.","مكالمة قصيرة عن مشروعك.")],
    [L("Vi bygger","We build","نبني"),L("Du ser et utkast og gir tilbakemelding.","You see a draft and give feedback.","ترى المسودة وتعطينا ملاحظاتك.")],
    [L("Vi lanserer","We launch","نطلق"),L("Siden går live på ditt eget domene.","The site goes live on your own domain.","ينشر الموقع على الدومين الخاص بك.")],
    [L("Vi støtter","We support","ندعمك"),L("Vi passer på siden hver måned.","We look after the site every month.","نهتم بالموقع كل شهر.")]
  ],
  pricing:[
    {name:L("Oppstart","Setup","التأسيس"),price:"2 990 kr",items:[L("Nettside","Website","الموقع"),L("Domene","Domain","الدومين"),L("Google-oppsett","Google setup","إعداد Google"),L("Booking","Booking","نظام الحجز")]},
    {name:L("Hver måned","Monthly","شهرياً"),price:"790 kr",items:[L("Drift","Hosting","التشغيل"),L("Sikkerhet","Security","الحماية"),L("Backup","Backups","النسخ الاحتياطي"),L("Små endringer","Small changes","تعديلات صغيرة")]}
  ],
  team:[
    ["Saleh",L("Grunnlegger, Oslo. Dataingeniørstudent ved OsloMet. Møter kundene og leder arbeidet.","Founder, Oslo. Computer engineering student at OsloMet. Meets clients and leads the work.","المؤسس، أوسلو. طالب هندسة حاسوب في OsloMet. يقابل العملاء ويقود العمل.")],
    ["Waleed",L("Medgrunnlegger. Informasjonssystemer. Bygger systemer og automatisering.","Co-founder. Information systems. Builds systems and automation.","الشريك المؤسس. نظم معلومات. يبني الأنظمة والأتمتة.")]
  ],
  faq:[
    [L("Hva må jeg sende dere?","What do I need to send you?","ماذا أرسل لكم؟"),L("Logo, bilder, priser eller meny og åpningstider. Mangler noe, hjelper vi deg.","Logo, photos, prices or menu, and opening hours. If something is missing, we help.","الشعار والصور والأسعار أو قائمة الطعام وأوقات العمل. وإذا نقص شيء نساعدك.")],
    [L("Kan jeg få flere språk?","Can I have several languages?","هل يمكن بأكثر من لغة؟"),L("Ja. Norsk, engelsk og arabisk.","Yes. Norwegian, English and Arabic.","نعم: النرويجية والإنجليزية والعربية.")],
    [L("Kan jeg endre innholdet senere?","Can I change content later?","هل أستطيع تعديل المحتوى لاحقاً؟"),L("Ja. Send oss endringen, små endringer er med i månedsprisen.","Yes. Send us the change; small changes are included monthly.","نعم، أرسل لنا التعديل، والتعديلات الصغيرة ضمن الاشتراك الشهري.")]
  ],
  contactTitle:L("Fortell oss om bedriften din.","Tell us about your business.","احكِ لنا عن مشروعك.")
},

/* ---------------- نماذج للعملاء (الأسماء والأسعار وهمية) ---------------- */
cafe:{
  brand:"Kafé Eksempel", color:"#5a3b28", accent:"#f0b96b",
  sections:["menu","hours","contact"],
  title:L("God kaffe, rett rundt hjørnet.","Good coffee, just around the corner.","قهوة طيبة على بُعد خطوات."),
  intro:L("Nybakt hver morgen. Eksempelside med oppdiktet innhold.","Baked fresh every morning. Sample site with made-up content.","مخبوزات طازجة كل صباح. موقع تجريبي بمحتوى وهمي."),
  cta:L("Kontakt oss","Contact us","تواصل معنا"), cta2:L("Se menyen","See the menu","القائمة"),
  menuTitle:L("Meny","Menu","القائمة"),
  menu:[[L("Kaffe","Coffee","القهوة"),[["Espresso","","39 kr"],["Caffè latte","","55 kr"],["Cappuccino","","52 kr"]]],
        [L("Bakst","Bakery","المخبوزات"),[[L("Kanelbolle","Cinnamon bun","لفائف القرفة"),"","45 kr"],["Croissant","","42 kr"]]]],
  hours:[[L("Mandag–fredag","Monday–Friday","الاثنين – الجمعة"),"07:00–18:00"],[L("Lørdag–søndag","Saturday–Sunday","السبت – الأحد"),"09:00–17:00"]],
  contactTitle:L("Si hei.","Say hello.","راسلنا.")
},
restaurant:{
  brand:"Restaurant Eksempel", color:"#6d2330", accent:"#efc06a",
  sections:["menu","hours","contact"],
  title:L("Et bord venter på deg.","A table is waiting for you.","طاولتك بانتظارك."),
  intro:L("Hjemmelaget mat til deling. Eksempelside med oppdiktet innhold.","Home-style food to share. Sample site with made-up content.","أكل بيتي للمشاركة. موقع تجريبي بمحتوى وهمي."),
  cta:L("Bestill bord","Book a table","احجز طاولة"), cta2:L("Se menyen","See the menu","القائمة"),
  menuTitle:L("Meny","Menu","القائمة"),
  menu:[[L("Forretter","Starters","المقبلات"),[["Hummus",L("Kikerter og tahini","Chickpeas and tahini","حمص وطحينة"),"89 kr"],["Fattoush",L("Salat med sprøtt brød","Salad with crisp bread","سلطة مع خبز مقرمش"),"99 kr"]]],
        [L("Hovedretter","Mains","الأطباق الرئيسية"),[[L("Grillspyd","Grilled skewers","مشاوي"),L("Med ris og salat","With rice and salad","مع أرز وسلطة"),"249 kr"],[L("Dagens fisk","Fish of the day","سمك اليوم"),"","269 kr"]]]],
  hours:[[L("Tirsdag–søndag","Tuesday–Sunday","الثلاثاء – الأحد"),"15:00–22:00"],[L("Mandag","Monday","الاثنين"),L("Stengt","Closed","مغلق")]],
  contactTitle:L("Bestill bord.","Book a table.","احجز طاولتك.")
},
salon:{
  brand:"Salong Eksempel", color:"#3d3a63", accent:"#f2b5a0",
  sections:["menu","hours","contact"],
  title:L("Ny frisyre uten ventetid.","A new cut without the wait.","قصة جديدة بدون انتظار."),
  intro:L("Velg tjeneste og be om time. Eksempelside med oppdiktet innhold.","Pick a service and ask for a time. Sample site with made-up content.","اختر الخدمة واطلب موعدك. موقع تجريبي بمحتوى وهمي."),
  cta:L("Bestill time","Book a time","احجز موعد"), cta2:L("Se priser","See prices","الأسعار"),
  menuTitle:L("Priser","Prices","الأسعار"),
  menu:[[L("Klipp","Haircuts","القص"),[[L("Herreklipp","Men's cut","قص رجالي"),"30 min","399 kr"],[L("Dameklipp","Women's cut","قص نسائي"),"45 min","549 kr"]]],
        [L("Annet","Other","خدمات أخرى"),[[L("Skjegg","Beard trim","تشذيب اللحية"),"20 min","249 kr"],[L("Farge","Colour","صبغة"),"90 min","899 kr"]]]],
  hours:[[L("Mandag–fredag","Monday–Friday","الاثنين – الجمعة"),"10:00–19:00"],[L("Lørdag","Saturday","السبت"),"10:00–16:00"]],
  contactTitle:L("Be om time.","Request a time.","اطلب موعدك.")
}
};

/* نصوص الواجهة المشتركة */
const UI = {
  services:L("Tjenester","Services","الخدمات"), examples:L("Eksempler","Examples","النماذج"),
  steps:L("Slik fungerer det","How it works","كيف نعمل"), pricing:L("Priser","Pricing","الأسعار"),
  team:L("Om oss","About us","من نحن"), faq:L("Vanlige spørsmål","FAQ","أسئلة شائعة"),
  menu:L("Meny","Menu","القائمة"), hours:L("Åpningstider","Opening hours","أوقات العمل"),
  contact:L("Kontakt","Contact","تواصل"), name:L("Navn","Name","الاسم"), phone:L("Telefon","Phone","الهاتف"),
  mail:L("E-post","Email","البريد الإلكتروني"), msg:L("Hva trenger du?","What do you need?","ماذا تحتاج؟"),
  send:L("Send","Send","إرسال"), open:L("Åpne eksempelet","Open the sample","افتح النموذج"),
  back:L("Tilbake til ma'an","Back to ma'an","العودة إلى ma'an"),
  privacy:L("Vi bruker opplysningene kun til å svare deg.","We use your details only to reply to you.","نستخدم معلوماتك للرد عليك فقط."),
  ok:L("Takk! Meldingen er sendt.","Thanks! Your message was sent.","شكراً، وصلت رسالتك."),
  fail:L("Meldingen ble ikke sendt. Prøv igjen.","Message not sent. Please try again.","لم تُرسل الرسالة، حاول مرة أخرى."),
  opened:L("Fullfør sendingen i appen som åpnes. Hvis ingenting skjer, kopier teksten:","Finish sending in the app that opens. If nothing opens, copy this text:","أكمل الإرسال من التطبيق الذي سيفتح. إن لم يفتح، انسخ النص:"),
  sample:L("Dette er et eksempel. Ingenting blir sendt.","This is a sample. Nothing is sent.","هذا نموذج تجريبي، لن يتم إرسال أي شيء."),
  nochannel:L("Skjemaet er ikke koblet til ennå.","This form is not connected yet.","النموذج غير مربوط بعد (أضف رقمك أو إيميلك في CONTACT).")
};

