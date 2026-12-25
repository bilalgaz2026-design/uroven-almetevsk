/* Лёгкий локальный помощник: без сети, без API и без трекеров. События кладутся в dataLayer для будущей аналитики. */
(() => {
  if (document.querySelector('.consultant-launcher')) return;

  window.dataLayer = window.dataLayer || [];
  window.trackLevel = window.trackLevel || function (event, params) {
    const detail = Object.assign({ event }, params || {});
    window.dataLayer.push(detail);
    window.dispatchEvent(new CustomEvent('level:event', { detail }));
  };

  const icon = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.3-4.1A8 8 0 1 1 20 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
    max: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.769 0A1.77 1.77 0 0 0 0 1.769V22.23A1.77 1.77 0 0 0 1.769 24H22.23A1.77 1.77 0 0 0 24 22.231V1.77A1.77 1.77 0 0 0 22.231 0zm12.485 3.28a4.301 4.301 0 0 1 4.3 4.302 4.301 4.301 0 0 1-1.993 3.63 6.085 6.085 0 0 1 1.054 3.422 6.085 6.085 0 0 1-6.085 6.085 6.085 6.085 0 0 1-6.085-6.085 6.085 6.085 0 0 1 4.66-5.916 4.301 4.301 0 0 1-.152-1.136 4.301 4.301 0 0 1 4.301-4.301zm0 1.849a2.453 2.453 0 0 0-2.453 2.453 2.453 2.453 0 0 0 2.453 2.453 2.453 2.453 0 0 0 2.453-2.453 2.453 2.453 0 0 0-2.453-2.453zm-2.724 5.268a4.237 4.237 0 0 0-4.237 4.237 4.237 4.237 0 0 0 4.237 4.237 4.237 4.237 0 0 0 4.237-4.237 4.237 4.237 0 0 0-4.237-4.237zm.032 2.54a1.781 1.781 0 1 1 0 3.562 1.781 1.781 0 0 1 0-3.562Z"/></svg>'
  };

  const root = document.createElement('div');
  root.className = 'consultant-root';
  root.innerHTML = [
    '<button class="consultant-launcher" type="button" data-consultant-open data-source="floating" aria-haspopup="dialog" aria-label="Подобрать потолок">',
    icon.chat,
    '<span>Подобрать потолок</span>',
    '</button>',
    '<dialog class="consultant-dialog" id="levelConsultant" aria-labelledby="consultantTitle">',
    '<div class="consultant-shell">',
    '<div class="consultant-head">',
    '<p class="consultant-title" id="consultantTitle">Помощник по потолкам</p>',
    '<button class="consultant-close" type="button" data-consultant-close aria-label="Закрыть помощника">' + icon.close + '</button>',
    '</div>',
    '<div class="consultant-progress" aria-hidden="true"><span></span><span></span><span></span></div>',
    '<div class="consultant-body" aria-live="polite"></div>',
    '</div>',
    '</dialog>'
  ].join('');
  document.body.appendChild(root);

  const dialog = root.querySelector('.consultant-dialog');
  const body = root.querySelector('.consultant-body');
  const dots = Array.from(root.querySelectorAll('.consultant-progress span'));
  const launcher = root.querySelector('.consultant-launcher');
  const state = { step: 0, answers: {}, completed: false, channel: null };

  const questions = [
    {
      key: 'place',
      title: 'Где делаем потолок?',
      hint: 'Нужно, чтобы подсказка была по делу.',
      options: [
        { value: 'flat', label: 'Квартира', note: 'Комната, кухня или вся квартира' },
        { value: 'house', label: 'Дом', note: 'Частный дом или дача' },
        { value: 'office', label: 'Офис', note: 'Небольшое коммерческое помещение' }
      ]
    },
    {
      key: 'look',
      title: 'Какой потолок вам ближе?',
      hint: 'Если сомневаетесь, выберите последний вариант — поможем определиться.',
      options: [
        { value: 'matte', label: 'Матовый', note: 'Спокойная поверхность без бликов' },
        { value: 'satin', label: 'Сатиновый', note: 'Мягкий перламутровый отблеск' },
        { value: 'gloss', label: 'Глянцевый', note: 'Больше света и визуальной глубины' },
        { value: 'floating', label: 'Парящий', note: 'Светящийся контур и мягкая подсветка' },
        { value: 'help', label: 'Помогите выбрать', note: 'Опишу подходящий вариант простыми словами' }
      ]
    },
    {
      key: 'light',
      title: 'Что добавим к потолку?',
      hint: 'Освещение считают отдельно — это честный ориентир до замера.',
      options: [
        { value: 'none', label: 'Только полотно' },
        { value: 'lamps', label: 'Встроенные светильники' },
        { value: 'lines', label: 'Световые линии' },
        { value: 'unknown', label: 'Пока не знаю' }
      ]
    }
  ];

  const recommendations = {
    matte: {
      name: 'Матовый потолок',
      desc: 'Выглядит как аккуратно окрашенный потолок: ровная поверхность, без бликов и лишнего блеска. Хороший выбор для спальни, гостиной и коридора.',
      price: 'от 690 ₽/м²',
      fine: 'Ориентир для демо. Точную стоимость мастер назовёт после замера.'
    },
    satin: {
      name: 'Сатиновый потолок',
      desc: 'Мягкий перламутровый отблеск делает комнату светлее, но не превращает потолок в зеркало. Подходит, если хочется добавить глубины без эффекта глянца.',
      price: 'от 750 ₽/м²',
      fine: 'Ориентир для демо. Точную стоимость мастер назовёт после замера.'
    },
    gloss: {
      name: 'Глянцевый потолок',
      desc: 'Отражает свет и зрительно добавляет комнате объёма. Особенно заметно в небольших помещениях и там, где не хватает дневного света.',
      price: 'от 790 ₽/м²',
      fine: 'Ориентир для демо. Точную стоимость мастер назовёт после замера.'
    },
    floating: {
      name: 'Парящий потолок',
      desc: 'По периметру проходит скрытая подсветка: комната получает мягкий свет, а потолок выглядит легче. Красиво работает в спальне, гостиной и гардеробной.',
      price: 'от 1 490 ₽/м²',
      fine: 'Ориентир для демо. Точную стоимость мастер назовёт после замера.'
    }
  };

  function optionLabel(questionIndex, value) {
    const question = questions[questionIndex];
    const option = question && question.options.find((item) => item.value === value);
    return option ? option.label : '';
  }

  function resolveRecommendationKey() {
    const { look, place, light } = state.answers;
    if (look && look !== 'help') return look;
    if (light === 'lines') return 'gloss';
    if (place === 'office') return 'matte';
    if (light === 'lamps') return 'matte';
    if (place === 'house') return 'satin';
    return 'matte';
  }

  function helpReason() {
    const { place, light } = state.answers;
    if (light === 'lines') return 'Световые линии выразительнее смотрятся на глянце: он отражает свет и добавляет комнате глубины.';
    if (place === 'office') return 'Для офиса спокойнее матовый: он не даёт лишних бликов и не отвлекает от работы.';
    if (light === 'lamps') return 'Если планируются встроенные светильники, матовый станет спокойным фоном: свет будет мягким, без лишних отражений.';
    if (place === 'house') return 'Для дома предлагаю сатиновый: мягкий перламутровый отблеск добавляет уюта, но не превращает потолок в зеркало.';
    return 'Для квартиры универсальный старт — матовый: он спокойный, ровный и хорошо смотрится в большинстве интерьеров.';
  }

  function contextSummary(rec) {
    const place = optionLabel(0, state.answers.place) || 'Помещение';
    const light = optionLabel(2, state.answers.light) || 'Освещение уточним';
    const prefix = state.answers.look === 'help' ? 'Совет: ' : 'Выбор: ';
    return place + '. ' + prefix + rec.name.toLowerCase() + '. ' + light + '.';
  }

  const optionNote = (value) => {
    if (value === 'lamps') return 'Обсудим количество и расположение на замере.';
    if (value === 'lines') return 'Световые линии добавляют свету и глубины.';
    if (value === 'unknown') return 'Это нормально: мастер предложит варианты.';
    return 'Без дополнительных элементов освещения.';
  };

  function setDots(stepIndex) {
    dots.forEach((dot, i) => dot.classList.toggle('is-done', i <= stepIndex));
  }

  function renderQuestion() {
    const q = questions[state.step];
    setDots(state.step);
    body.innerHTML = '<h2 class="consultant-question">' + q.title + '</h2><p class="consultant-hint">' + q.hint + '</p><div class="consultant-options">' +
      q.options.map((opt) => '<button class="consultant-option" type="button" data-choice="' + opt.value + '"><span>' + opt.label + '</span>' + (opt.note ? '<small>' + opt.note + '</small>' : '') + '</button>').join('') +
      '</div><div class="consultant-actions">' + (state.step > 0 ? '<button class="consultant-link" type="button" data-back>' + icon.back + ' Назад</button>' : '<span></span>') + '</div>';
    bindQuestionEvents();
    trackEvent('consultant_step_view', { step: state.step + 1, question: q.key });
  }

  function bindQuestionEvents() {
    body.querySelectorAll('[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = questions[state.step];
        state.answers[q.key] = btn.dataset.choice;
        trackEvent('consultant_step', { step: state.step + 1, question: q.key, value: btn.dataset.choice });
        if (state.step < questions.length - 1) {
          state.step += 1;
          renderQuestion();
        } else {
          state.completed = true;
          state.channel = null;
          renderResult();
        }
      });
    });
    const back = body.querySelector('[data-back]');
    if (back) back.addEventListener('click', () => { state.step -= 1; state.completed = false; renderQuestion(); });
  }

  function requestText() {
    const rec = recommendations[resolveRecommendationKey()] || recommendations.matte;
    const place = (questions[0].options.find((o) => o.value === state.answers.place) || {}).label || 'помещение';
    const light = (questions[2].options.find((o) => o.value === state.answers.light) || {}).label || 'освещение под вопросом';
    return 'Здравствуйте! Хочу рассчитать натяжной потолок в Альметьевске.\n\nПомещение: ' + place + '\nИнтересует: ' + rec.name + '\nОсвещение: ' + light + '\n\nПодскажите, пожалуйста, точную стоимость и сроки.';
  }

  function renderResult() {
    const recKey = resolveRecommendationKey();
    const rec = recommendations[recKey] || recommendations.matte;
    const isHelp = state.answers.look === 'help';
    setDots(questions.length);
    body.innerHTML = '<section class="consultant-result">' +
      '<p class="consultant-reco-label">' + (isHelp ? 'Совет помощника' : 'Вы выбрали') + '</p>' +
      '<h3>' + rec.name + '</h3>' +
      '<p class="consultant-context">' + contextSummary(rec) + '</p>' +
      (isHelp ? '<p class="consultant-why">' + helpReason() + '</p>' : '') +
      '<p class="consultant-desc">' + rec.desc + '</p>' +
      '<p class="consultant-price"><strong>' + rec.price + '</strong><span>под ключ</span></p>' +
      '<p class="consultant-fine">' + rec.fine + '</p>' +
      '<p class="consultant-channels-label">Куда отправить расчёт?</p>' +
      '<div class="consultant-channels">' +
      '<button class="consultant-channel" type="button" data-channel="whatsapp">' + icon.whatsapp + '<span>WhatsApp</span></button>' +
      '<button class="consultant-channel" type="button" data-channel="telegram">' + icon.telegram + '<span>Telegram</span></button>' +
      '<button class="consultant-channel" type="button" data-channel="max">' + icon.max + '<span>MAX</span></button>' +
      '</div>' +
      '<p class="consultant-status" data-status aria-live="polite"></p>' +
      '<div class="consultant-actions">' +
      '<button class="consultant-link" type="button" data-copy>' + icon.copy + ' Скопировать заявку</button>' +
      '<button class="consultant-link" type="button" data-restart>Начать заново</button>' +
      '</div></section>';
    trackEvent('consultant_recommendation', { value: recKey, requested: state.answers.look || 'help', price_anchor: rec.price });
    trackEvent('consultant_complete', { place: state.answers.place, look: state.answers.look, light: state.answers.light });
    bindResultEvents();
  }

  function bindResultEvents() {
    const status = body.querySelector('[data-status]');
    body.querySelectorAll('[data-channel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const channel = btn.dataset.channel;
        const label = { whatsapp: 'WhatsApp', telegram: 'Telegram', max: 'MAX' }[channel];
        state.channel = channel;
        trackEvent('messenger_click', { channel, demo_unconnected: !(window.LEVEL_CONTACTS && window.LEVEL_CONTACTS[channel]) });
        const links = window.LEVEL_CONTACTS || {};
        if (links[channel]) {
          window.open(links[channel], '_blank', 'noopener');
          status.innerHTML = 'Открываю <strong>' + label + '</strong> в новой вкладке.';
        } else {
          status.innerHTML = 'В демо-версии <strong>' + label + '</strong> ещё не подключён. В рабочем сайте здесь откроется чат.';
        }
      });
    });
    body.querySelector('[data-copy]').addEventListener('click', async () => {
      const text = requestText();
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Текст заявки скопирован. Его можно вставить в удобный мессенджер.';
      } catch (_) {
        status.textContent = 'Не удалось скопировать автоматически. Выделите текст заявки вручную.';
      }
      trackEvent('consultant_copy', { channel: state.channel || 'none' });
    });
    body.querySelector('[data-restart]').addEventListener('click', () => {
      state.step = 0; state.completed = false; state.answers = {}; state.channel = null;
      renderQuestion();
    });
  }

  function trackEvent(event, params) {
    if (typeof window.trackLevel === 'function') window.trackLevel(event, params);
  }

  let closingInView = false;
  function updateLauncherVisibility() {
    const threshold = Math.min(520, window.innerHeight * 0.62);
    const scrolledEnough = (window.scrollY || document.documentElement.scrollTop || 0) > threshold;
    launcher.classList.toggle('is-visible', scrolledEnough && !closingInView);
  }

  function openConsultant(source) {
    if (typeof dialog.showModal !== 'function') return;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    trackEvent('consultant_open', { source: source || 'unknown' });
    if (state.completed) renderResult(); else renderQuestion();
  }

  function closeConsultant() {
    if (dialog.open) dialog.close();
  }

  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-consultant-open]');
    if (opener) {
      const source = opener.dataset.source || 'unknown';
      if (source === 'hero') trackEvent('hero_cta_click', {});
      openConsultant(source);
    }
    if (event.target.closest('[data-consultant-close]')) closeConsultant();
  });

  dialog.addEventListener('click', (event) => { if (event.target === dialog) closeConsultant(); });
  dialog.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  dialog.addEventListener('cancel', () => { document.documentElement.style.overflow = ''; });
  window.addEventListener('scroll', updateLauncherVisibility, { passive: true });
  window.addEventListener('resize', updateLauncherVisibility);
  const closing = document.querySelector('.closing');
  if (closing && 'IntersectionObserver' in window) {
    const closingObserver = new IntersectionObserver((entries) => {
      closingInView = entries.some((entry) => entry.isIntersecting);
      updateLauncherVisibility();
    }, { threshold: 0.01 });
    closingObserver.observe(closing);
  } else if (closing) {
    closingInView = closing.getBoundingClientRect().top < window.innerHeight;
  }
  updateLauncherVisibility();
})();
