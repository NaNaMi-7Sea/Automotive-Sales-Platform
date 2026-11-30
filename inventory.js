(() => {
  'use strict';

  const cars = [
    {
      id: 'corvette', year: 2021, name: 'Chevrolet Corvette C8 Stingray Z51',
      mileage: 18600, price: 798000, photo: 'assets/corvette-garage.webp',
      photoAlt: ['车库中的蓝色 Chevrolet Corvette C8 Stingray Z51，车尾视角', 'Rear view of a blue Chevrolet Corvette C8 Stingray Z51 in the garage'],
      transmission: ['8 速双离合', '8-speed dual-clutch'],
      condition: ['前唇、左前轮圈轻微擦痕', 'Light splitter and wheel scuffs'],
      equipment: ['6.2L V8 中置发动机，Z51 性能套件，可拆卸硬顶。', 'Mid-mounted 6.2L V8, Z51 Performance Package and a removable roof panel.'],
      service: ['18,000 公里时更换机油与机滤，检查制动系统。', 'Oil and filter changed at 18,000 km. Brakes inspected at the same visit.'],
      wear: ['前唇有轻微路面擦痕，左前轮圈边缘有细小划痕。', 'Light scuffs under the front splitter and a small mark on the left front rim.'],
    },
    {
      id: 'mx5', year: 2020, name: 'Mazda MX-5 RF',
      mileage: 32400, price: 238000, photo: 'assets/mx5-garage.webp',
      photoAlt: ['车库中的深灰色 Mazda MX-5 RF', 'Dark grey Mazda MX-5 RF in the garage'],
      transmission: ['6 速手动', '6-speed manual'],
      condition: ['座椅轻微压痕，车头少量石子印', 'Light seat creasing and stone chips'],
      equipment: ['2.0L 自然吸气发动机，电动折叠硬顶，后轮驱动。', 'Naturally aspirated 2.0L engine, retractable hardtop and rear-wheel drive.'],
      service: ['30,000 公里时更换机油与空气滤芯，检查硬顶开合机构。过减速带时，副驾座下有轻响。取出一只空的无糖可乐罐，原路复测，异响消失。', 'Oil and air filter changed at 30,000 km. Roof mechanism checked. A faint rattle came from under the passenger seat on speed bumps. Removed an empty diet cola can and drove the same route again. The rattle was gone.'],
      wear: ['驾驶席外侧有使用压痕，车头有少量细小石子印。', 'A light crease on the driver’s seat bolster and a few stone chips on the nose.'],
    },
    {
      id: 'boxster', year: 2007, name: 'Porsche Boxster',
      mileage: 68000, price: 198000, photo: 'assets/boxster-garage.webp',
      photoAlt: ['车库中的银色 Porsche Boxster，配黑色软顶', 'Silver Porsche Boxster with a black soft top in the garage'],
      transmission: ['手动', 'Manual'],
      condition: ['软顶有浅折痕，门槛有轻微磨损', 'Light top creasing and sill wear'],
      equipment: ['2.7L 中置水平对置六缸发动机，双座，黑色电动软顶。', 'Mid-mounted 2.7L flat-six, two seats and a black power-operated soft top.'],
      service: ['65,000 公里时更换机油与机滤，检查软顶排水槽。', 'Oil and filter changed at 65,000 km. Soft-top drains inspected.'],
      wear: ['软顶折叠处有浅折痕，驾驶席一侧的门槛饰条有轻微磨损。', 'Shallow creases along the soft-top folds and light wear on the driver’s door sill trim.'],
      handover: ['随车两把钥匙。橙绿织带的那把，签上写着 COMET。', 'Two keys come with the car. The one with the orange and green woven strap has a tag marked COMET.'],
    },
  ];
  const words = {
    view: ['查看详情', 'View details'], close: ['关闭', 'Close'], back: ['返回详情', 'Back to details'],
    details: ['车辆详情', 'Vehicle details'], price: ['示例售价', 'Sample price'], mileage: ['表显里程', 'Mileage'],
    age: ['车龄（约）', 'Approx. age'], transmission: ['变速箱', 'Transmission'],
    equipment: ['主要配置', 'Equipment'], service: ['保养记录', 'Service history'], wear: ['已知瑕疵', 'Known wear'],
    handover: ['交车备注', 'Handover notes'],
    book: ['预约看车', 'Book a viewing'], car: ['预约车型', 'Vehicle'], date: ['看车日期', 'Date'],
    time: ['看车时段', 'Time slot'], choose: ['选择时段', 'Select a time'], noSlots: ['当天已无可选时段', 'No slots left for this date'],
    submit: ['确认模拟预约', 'Confirm demo booking'], confirmation: ['模拟预约已确认', 'Demo booking confirmed'],
    demo: ['此预约仅用于本地演示，信息不会发送给车商。', 'This is a local demo. Booking details stay in this page.'],
    done: ['完成', 'Done'], missingDate: ['请选择看车日期。', 'Choose a date for your viewing.'],
    invalidDate: ['请选择今天或之后的日期。', 'Choose today or a future date.'],
    invalidTime: ['请选择尚未开始的时段。', 'Choose an available time slot.'],
  };
  const slots = ['09:00', '10:30', '13:00', '14:30', '16:00'];
  const zh = () => document.documentElement.lang.toLowerCase().startsWith('zh');
  const pick = pair => pair[zh() ? 0 : 1];
  const t = key => pick(words[key]);
  const number = n => n.toLocaleString('en-US');
  const fields = car => ({
    name: car.name, year: String(car.year), mileage: number(car.mileage) + ' km',
    price: '¥' + number(car.price), transmission: pick(car.transmission),
  });
  const byId = id => cars.find(car => car.id === id);
  let dialog, opener, currentCar = cars[0], panel, draft, errorKey, bookingFromDetails;

  function localDate(now = new Date()) {
    const pad = n => String(n).padStart(2, '0');
    return [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())].join('-');
  }

  function available(day, slot, now = new Date()) {
    return slots.includes(slot) && Boolean(day) && new Date(day + 'T' + slot + ':00') > now;
  }

  function card(car) {
    const item = document.createElement('article');
    item.className = 'car-card';
    item.innerHTML = `<button class="car-photo" type="button" data-open-car="${car.id}">
      <img src="${car.photo}" alt="" loading="lazy" decoding="async">
    </button><div class="car-copy"><p class="car-meta"></p><h3 class="car-name"></h3><p class="car-condition"></p>
      <div class="car-bottom"><strong class="car-price"></strong>
      <button type="button" class="car-detail" data-open-car="${car.id}"><span></span> <span aria-hidden="true">↗</span></button></div></div>`;
    return item;
  }

  function render() {
    const grid = document.getElementById('cars-grid');
    if (!grid) return;
    if (!grid.querySelector('.car-card')) grid.replaceChildren(...cars.map(card));
    grid.querySelectorAll('.car-card').forEach(item => {
      const car = byId(item.querySelector('[data-open-car]').dataset.openCar);
      const values = fields(car);
      item.querySelector('.car-name').textContent = car.name;
      item.querySelector('.car-meta').textContent = values.year + ' · ' + values.mileage;
      item.querySelector('.car-condition').textContent = pick(car.condition);
      item.querySelector('img').alt = pick(car.photoAlt);
      item.querySelector('.car-price').textContent = values.price;
      item.querySelector('.car-detail span').textContent = t('view');
      for (const button of item.querySelectorAll('[data-open-car]')) button.setAttribute('aria-label', t('view') + ' · ' + car.name);
    });
    const feature = fields(cars[0]);
    document.querySelector('[data-alt="corvette"]').alt = pick(cars[0].photoAlt);
    document.querySelectorAll('[data-feature]').forEach(node => {
      const value = feature[node.dataset.feature];
      if (value !== undefined) node.textContent = value;
    });
    if (dialog?.open) localizeDialog();
  }

  function spec(key, value) {
    return `<div><dt data-word="${key}"></dt><dd data-value="${value}"></dd></div>`;
  }

  function detailsMarkup() {
    return `<img class="md-car-image" src="${currentCar.photo}" alt="">
      <div class="md-content"><h2 id="md-title"></h2><dl class="md-specs">
        ${spec('price','price')}${spec('mileage','mileage')}${spec('age','age')}${spec('transmission','transmission')}</dl>
        <dl class="md-records">${spec('equipment','equipment')}${spec('service','service')}${spec('wear','wear')}</dl>
        ${currentCar.handover ? '<dl class="md-handover">' + spec('handover','handover') + '</dl>' : ''}
        <button class="md-action" type="button" data-action="book" data-word="book"></button>
      </div>`;
  }

  function bookingMarkup() {
    return `<div class="md-content"><h2 id="md-title" data-word="book"></h2>
      <form class="md-form" novalidate><label><span data-word="car"></span><select name="car">${cars.map(car =>
        `<option value="${car.id}">${car.year} ${car.name}</option>`).join('')}</select></label>
        <label><span data-word="date"></span><input type="date" required name="date" aria-describedby="md-error"></label>
        <label><span data-word="time"></span><select name="time" required aria-describedby="md-error"><option value=""></option>
          ${slots.map(time=>`<option value="${time}">${time}</option>`).join('')}</select></label>
        <p class="md-error" id="md-error" role="alert"></p><p class="md-note" data-word="demo"></p>
        <button class="md-action" type="submit" data-word="submit"></button>
      </form>${bookingFromDetails ? '<button class="md-back" data-action="back" type="button" data-word="back"></button>' : ''}</div>`;
  }

  function confirmationMarkup() {
    return `<div class="md-content"><h2 id="md-title" data-word="confirmation"></h2>
      <dl class="md-records">${spec('car','car')}${spec('date','date')}${spec('time','time')}</dl>
      <p class="md-note" data-word="demo"></p><button class="md-action" data-action="close" type="button" data-word="done"></button></div>`;
  }

  function updateSlots() {
    const form = dialog.querySelector('form');
    const now = new Date();
    form.elements.date.min = localDate(now);
    const choices = form.elements.time;
    for (const option of choices.options) if (option.value) option.disabled = !available(draft.date, option.value, now);
    choices.options[0].textContent = draft.date && [...choices.options].slice(1).every(o=>o.disabled) ? t('noSlots') : t('choose');
    if (!available(draft.date, draft.time, now)) draft.time = '';
    choices.value = draft.time;
  }

  function localizeDialog() {
    dialog.lang = zh() ? 'zh-CN' : 'en';
    for (const node of dialog.querySelectorAll('[data-word]')) node.textContent = t(node.dataset.word);
    const langButton = dialog.querySelector('[data-action="language"]');
    langButton.textContent = zh() ? 'EN' : '中文';
    langButton.setAttribute('aria-label', zh() ? 'Switch to English' : '切换到中文');
    dialog.querySelector('.md-close').setAttribute('aria-label', t('close'));
    if (panel === 'booking') {
      const form = dialog.querySelector('form');
      form.elements.car.value = currentCar.id;
      form.elements.date.value = draft.date;
      updateSlots();
      dialog.querySelector('#md-error').textContent = errorKey ? t(errorKey) : '';
    } else {
      const years = new Date().getFullYear()-currentCar.year;
      const values = {
        ...fields(currentCar), age: years + (zh() ? ' 年' : ' years'),
        equipment: pick(currentCar.equipment), service: pick(currentCar.service), wear: pick(currentCar.wear),
        handover: currentCar.handover && pick(currentCar.handover),
        car: currentCar.year + ' ' + currentCar.name, date: draft.date, time: draft.time,
      };
      for (const node of dialog.querySelectorAll('[data-value]')) node.textContent = values[node.dataset.value];
      if (panel === 'details') {
        dialog.querySelector('#md-title').textContent = values.car;
        dialog.querySelector('.md-car-image').alt = pick(currentCar.photoAlt);
      }
    }
  }

  function show(nextPanel) {
    panel = nextPanel;
    const inside = dialog.querySelector('.md-panel');
    inside.innerHTML = panel === 'details' ? detailsMarkup() : panel === 'booking' ? bookingMarkup() : confirmationMarkup();
    localizeDialog();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('#md-title').tabIndex = -1;
    dialog.querySelector('#md-title').focus({preventScroll:true});
  }

  function open(trigger, id, nextPanel) {
    opener = trigger;
    currentCar = byId(id) || cars[0];
    draft = {date:'',time:''};
    errorKey = '';
    bookingFromDetails = false;
    show(nextPanel);
  }

  function init() {
    const host = document.getElementById('dialogs');
    if (!host) return;
    dialog = document.createElement('dialog');
    dialog.className = 'motors-dialog';
    dialog.setAttribute('aria-labelledby','md-title');
    dialog.innerHTML = `<div class="md-shell"><div class="md-tools"><button type="button" data-action="language"></button>
      <button class="md-close" type="button" data-action="close">×</button></div><div class="md-panel"></div></div>`;
    host.appendChild(dialog);
    document.addEventListener('click', event => {
      const trigger = event.target.closest('[data-open-car],[data-book-car]');
      if (!trigger || dialog.contains(trigger)) return;
      event.preventDefault();
      const details = trigger.hasAttribute('data-open-car');
      open(trigger, details ? trigger.dataset.openCar : trigger.dataset.bookCar, details ? 'details' : 'booking');
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom) dialog.close();
        return;
      }
      const action = event.target.closest('button')?.dataset.action;
      if (action === 'close') dialog.close();
      if (action === 'language') document.getElementById('lang')?.click();
      if (action === 'book') { bookingFromDetails = true; show('booking'); }
      if (action === 'back') show('details');
    });
    dialog.addEventListener('close', () => { if (opener?.isConnected) opener.focus({preventScroll:true}); });
    dialog.addEventListener('input', event => {
      if (panel !== 'booking') return;
      const field = event.target;
      if (field.name === 'car') currentCar = byId(field.value);
      if (field.name === 'date') {draft.date = field.value; updateSlots();}
      if (field.name === 'time') draft.time = field.value;
      errorKey = '';
      dialog.querySelector('#md-error').textContent = '';
      for (const invalid of dialog.querySelectorAll('[aria-invalid]')) invalid.removeAttribute('aria-invalid');
    });
    dialog.addEventListener('submit', event => {
      event.preventDefault();
      const form = event.target;
      const now = new Date();
      draft.date = form.elements.date.value;
      draft.time = form.elements.time.value;
      errorKey = !draft.date ? 'missingDate' : draft.date < localDate(now) ? 'invalidDate' : !available(draft.date, draft.time, now) ? 'invalidTime' : '';
      if (errorKey) {
        updateSlots();
        dialog.querySelector('#md-error').textContent = t(errorKey);
        const invalid = errorKey === 'invalidTime' ? form.elements.time : form.elements.date;
        invalid.setAttribute('aria-invalid','true');
        invalid.focus();
        return;
      }
      show('confirmed');
    });
    document.addEventListener('motors:language', render);
    render();
  }

  window.MotorsInventory = {cars, render};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
