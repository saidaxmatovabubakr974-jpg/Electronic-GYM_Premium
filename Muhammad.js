// Umumiy: menyu, til tanlovi, FAQ va sahifalar uchun yordamchilar
const PAGES = [
  {href:'abubakir.html', key:'home', label:'Home'},
  {href:'trainers.html', key:'trainers', label:'Trainers'},
  {href:'pricing.html', key:'pricing', label:'Pricing'},
  {href:'schedule.html', key:'schedule', label:'Schedule'},
  {href:'videos.html', key:'videos', label:'Videos'},
  {href:'faq.html', key:'faq', label:'FAQ'},
  {href:'contact.html', key:'contact', label:'Contact'}
];
const LANG_NAMES = {uz:"O‘zbekcha",en:"English",ru:"Русский",tr:"Türkçe",kk:"Қазақша",ky:"Кыргызча",tk:"Türkmençe",az:"Azərbaycanca",tg:"Тоҷикӣ",ar:"العربية"};
const TRANS = {
  "Home":{uz:"Bosh sahifa",ru:"Главная",tr:"Ana sayfa",kk:"Басты бет",ky:"Башкы бет",tk:"Baş sahypa",az:"Ana səhifə",tg:"Саҳифаи аввал",ar:"الرئيسية"},
  "Trainers":{uz:"Trenerlar",ru:"Тренеры",tr:"Antrenörler",kk:"Жаттықтырушылар",ky:"Машыктыруучулар",tk:"Türgenleşdirijiler",az:"Məşqçilər",tg:"Мураббиён",ar:"المدربون"},
  "Pricing":{uz:"Tariflar",ru:"Тарифы",tr:"Fiyatlar",kk:"Тарифтер",ky:"Тарифтер",tk:"Tarifler",az:"Tariflər",tg:"Тарифҳо",ar:"الأسعار"},
  "Schedule":{uz:"Jadval",ru:"Расписание",tr:"Program",kk:"Кесте",ky:"Жадыбал",tk:"Tertip",az:"Cədvəl",tg:"Ҷадвал",ar:"الجدول"},
  "Videos":{uz:"Videolar",ru:"Видео",tr:"Videolar",kk:"Бейнелер",ky:"Видеолор",tk:"Wideolar",az:"Videolar",tg:"Видеоҳо",ar:"الفيديوهات"},
  "FAQ":{uz:"Savol-javob",ru:"Вопросы",tr:"SSS",kk:"Сұрақтар",ky:"Суроолор",tk:"Soraglar",az:"Suallar",tg:"Саволҳо",ar:"الأسئلة"},
  "Contact":{uz:"Aloqa",ru:"Контакты",tr:"İletişim",kk:"Байланыс",ky:"Байланыш",tk:"Habarlaşmak",az:"Əlaqə",tg:"Тамос",ar:"اتصل بنا"}
};
function pickLang(){ return localStorage.getItem('powergym_lang') || 'en'; }
function tr(key){ const l=pickLang(); return (TRANS[key] && TRANS[key][l]) || key; }
function buildHeader(activeKey){
  const h=document.querySelector('header.top');
  const lang=pickLang();
  h.innerHTML = `<a class="logo" href="abubakir.html">POWER<span>GYM</span></a>
    <nav class="menu">${PAGES.map(p=>`<a href="${p.href}" class="${p.key===activeKey?'active':''}">${tr(p.label)}</a>`).join('')}</nav>
    <select class="lang" id="langPick">${Object.keys(LANG_NAMES).map(c=>`<option value="${c}" ${c===lang?'selected':''}>${LANG_NAMES[c]}</option>`).join('')}</select>`;
  document.getElementById('langPick').onchange = e=>{ localStorage.setItem('powergym_lang', e.target.value); location.reload(); };
}
function initFAQ(){
  document.querySelectorAll('.faq-item .faq-q').forEach(q=>q.onclick=()=>q.parentElement.classList.toggle('open'));
}
document.documentElement.lang = pickLang();
document.documentElement.dir = pickLang()==='ar' ? 'rtl' : 'ltr';

// O'zbekcha matnni o'qish (ovoz tili UI tiliga bog'liq emas)
let _voices = [];
function _loadVoices(){ _voices = speechSynthesis.getVoices(); }
_loadVoices(); speechSynthesis.onvoiceschanged = _loadVoices;
function speakUzbek(text, rate){
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = _voices.find(x=>/^uz/i.test(x.lang)) || _voices.find(x=>/^tr/i.test(x.lang));
  if(v) u.voice = v;
  u.lang = v ? v.lang : 'uz-UZ';
  u.rate = rate || .95; u.pitch = 1;
  speechSynthesis.speak(u);
}
