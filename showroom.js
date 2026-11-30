(() => {
  'use strict';
  const english = {
    skip: 'Skip to inventory', navInventory: 'Inventory', navInspection: 'Inspection',
    navHow: 'How it works', navFaq: 'FAQ', featured: 'Featured car',
    paint: 'Blue', description: 'Mid-engine 6.2L V8. Eight-speed dual-clutch transmission. Z51 Performance Package.',
    year: 'Model year', mileage: 'Mileage', price: 'Example price', view: 'View this car', book: 'Book a viewing',
    inventory: 'Showroom inventory', count: '3 example listings',
    inspection: 'Inspection log', inspectIntro: 'Follow this Corvette through a day at the showroom. Use the same checklist when you see the car in person.',
    seeFile: 'Open the vehicle file', insBody: 'Bodywork & paint', insBodyCopy: 'Check the front splitter, side intakes and wheel rims in daylight.',
    insCabin: 'Cabin inspection', insCabinCopy: 'HEU-02 heater retest passed. Three soft knocks at the start of the recording were logged as the heating pipes beside the bay.',
    insCare: 'Service history', insCareCopy: 'File the oil and filter service records. Return the keys to the showroom.',
    insRecording: 'Pulled the winter field recording from an old apartment block on the Songhua River in Harbin. The first three knocks are the heating pipes. The fourth comes from inside the car.',
    trainingLabel: 'Training log', trainingNote: 'Trained on daytime camera feeds only. Held-out night camera: Plano, TX.',
    oodLabel: 'OOD detection', oodNote: 'The switch to infrared caused a distribution shift. Frame sent for manual review.',
    reviewerLabel: 'Reviewer #2', reviewerNote: 'Please report false positive rates by camera. No sensitive attributes were collected. Remove the fairness claim. Also, why is the seat belt buckled in an empty car?',
    how: 'How it works', stepOne: 'Find your car', stepOneCopy: 'Compare photographs, mileage and asking prices across the collection.',
    stepTwo: 'Read the vehicle file', stepTwoCopy: 'Review the equipment, maintenance history and known imperfections.',
    stepThree: 'Book a viewing', stepThreeCopy: 'Choose a day and time for your car and receive an on-screen demo confirmation.',
    faq: 'Frequently asked questions', q1: 'Can I buy one of these cars?', a1: 'Prices, mileage and condition are illustrative. You can explore the cars and simulate a booking. No deposit is collected.',
    q2: 'How do I book a specific car?', a2: 'Open the vehicle file and choose Book a viewing. Pick a date and time to see your demo confirmation.',
    q3: 'Where should I look for wear on this Corvette?', a3: 'There are light scuffs under the front splitter and a small mark on the left front rim. Both are easiest to see in daylight.',
    back: 'Back to showroom ↑'
  };
  const elements = [...document.querySelectorAll('[data-t]')];
  const chinese = Object.fromEntries(elements.map(el => [el.dataset.t, el.textContent]));
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('#main-nav');
  const langButton = document.querySelector('#lang');
  const storageKey = 'hearthly-lang';
  const query = new URLSearchParams(location.search).get('lang');
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const allowed = value => value === 'zh' || value === 'en';
  let language = allowed(query) ? query : allowed(saved) ? saved :
    (/^zh/i.test(navigator.languages?.[0] || navigator.language) ? 'zh' : 'en');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', language === 'zh' ? (open ? '关闭导航' : '打开导航') : (open ? 'Close navigation' : 'Open navigation'));
    nav.classList.toggle('open', open);
  }

  function renderLanguage() {
    const zh = language === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = zh ? 'Hearthly Motors | 二手车展厅' : 'Hearthly Motors | Pre-owned showroom';
    const phrases = zh ? chinese : english;
    for (const element of elements) element.textContent = phrases[element.dataset.t];
    const target = zh ? 'Switch to English' : '切换到中文';
    langButton.querySelector('span').textContent = zh ? 'EN' : '中文';
    langButton.setAttribute('aria-label', target);
    langButton.title = target;
    nav.setAttribute('aria-label', zh ? '主导航' : 'Main navigation');
    setMenu(false);
    document.dispatchEvent(new CustomEvent('motors:language', {bubbles:true, detail:{language}}));
  }

  langButton.addEventListener('click', () => {
    language = language === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem(storageKey, language); } catch {}
    renderLanguage();
  });
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  renderLanguage();
})();
