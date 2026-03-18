const routes = {
  1: {
    title: 'Hero-преленд',
    hypothesis: 'Основной вход в квиз без сегментации',
    objective: 'Максимальный CTR в старт квиза',
    cta: 'Подобрать программу',
    type: 'hero',
    image: '../images/generated-1773766700059.png',
    badge: 'Бесплатный подбор',
    headline: 'Подберем программу тренировок под твою цель за 30 секунд',
    subheadline: 'Похудение, ягодицы, пресс, восстановление — всё в одной подписке',
    helper: 'Без оплаты · Займет 30 секунд',
    stats: [
      ['580 000', 'девушек уже\nтренируются'],
      ['16', 'программ'],
      ['480+', 'тренировок']
    ]
  },
  2: {
    title: 'Hero — Похудение',
    hypothesis: 'Сегмент для аудитории с целью похудения',
    objective: 'Повысить relevancy первого экрана',
    cta: 'Начать худеть',
    type: 'hero',
    goal: 'weight_loss',
    image: '../images/generated-1773766330620.png',
    badge: 'Подбор за 30 секунд',
    headline: 'Похудей без голодовок и срывов — программа подстроится под тебя',
    subheadline: 'Интервальные, кардио, жиросжигающие тренировки от 15 минут в день',
    helper: 'Без диет · Результат с 6-го дня',
    stats: [
      ['580 000', 'девушек уже\nтренируются'],
      ['16', 'программ'],
      ['480+', 'тренировок']
    ]
  },
  3: {
    title: 'Hero — Ягодицы',
    hypothesis: 'Сегмент для аудитории с целью ягодицы/форма',
    objective: 'Тестировать promise на shape outcome',
    cta: 'Подобрать программу',
    type: 'hero',
    goal: 'glutes',
    image: '../images/generated-1773766723903.png',
    badge: 'Подбор за 30 секунд',
    headline: 'Круглые ягодицы за 4 недели — без приседаний с большим весом',
    subheadline: 'Точечные программы на ягодицы: дома или в зале, от 20 минут',
    helper: 'Видимый результат · Программа под твой уровень',
    stats: [
      ['580 000', 'девушек уже\nтренируются'],
      ['16', 'программ'],
      ['480+', 'тренировок']
    ]
  },
  4: {
    title: 'Hero — Восстановление после родов',
    hypothesis: 'Сегмент для мягкого recovery positioning',
    objective: 'Повысить доверие и CTR из warm traffic',
    cta: 'Подобрать программу',
    type: 'hero',
    goal: 'recovery',
    image: '../images/generated-1773766390106.png',
    badge: 'Подбор за 30 секунд',
    headline: 'Вернись в форму после родов — бережно и в своём темпе',
    subheadline: 'Восстановление тазового дна, осанки и тонуса — программы от 10 минут дома',
    helper: 'Безопасно для кормящих · Мягкий старт',
    stats: [
      ['580 000', 'девушек уже\nтренируются'],
      ['16', 'программ'],
      ['480+', 'тренировок']
    ]
  },
  5: {
    title: 'Quiz — Step 1',
    hypothesis: 'Первый выбор цели должен быть максимально быстрым',
    objective: 'Не потерять пользователя на первом экране квиза',
    cta: 'Далее',
    type: 'quiz-grid',
    progressLabel: 'Шаг 1 из 3',
    progress: '33.33%',
    question: 'Какая у тебя цель?',
    subheadline: 'Выбери одну, чтобы мы подобрали программу',
    cards: [
      { key: 'weight_loss', emoji: '🔥', title: 'Похудение', description: 'Сбросить лишнее\nи подтянуть тело' },
      { key: 'glutes', emoji: '🍑', title: 'Ягодицы', description: 'Округлить и\nприподнять', selected: true },
      { key: 'abs', emoji: '💪', title: 'Плоский пресс', description: 'Убрать живот\nи укрепить кор' },
      { key: 'recovery', emoji: '🌿', title: 'Восстановление', description: 'После родов,\nбережно и мягко' }
    ]
  },
  6: {
    title: 'Quiz — Step 2',
    hypothesis: 'Широкие карточки уровня уменьшают когнитивную нагрузку',
    objective: 'Увеличить completion второго шага',
    cta: 'Далее',
    type: 'quiz-stack',
    progressLabel: 'Шаг 2 из 3',
    progress: '66.66%',
    question: 'Какой у тебя уровень?',
    subheadline: 'Подберём нагрузку под тебя',
    options: [
      { key: 'beginner', emoji: '🌱', title: 'Новичок', description: 'Никогда не тренировалась или был большой перерыв' },
      { key: 'intermediate', emoji: '⚡', title: 'Средний', description: 'Тренируюсь иногда, но без системы', selected: true },
      { key: 'advanced', emoji: '🔥', title: 'Продвинутый', description: 'Регулярные тренировки, хочу выйти на новый уровень' }
    ]
  },
  7: {
    title: 'Quiz — Step 3',
    hypothesis: 'Финальный шаг должен подводить к результату без лишних сомнений',
    objective: 'Дожать completion до результата',
    cta: 'Получить программу',
    type: 'quiz-stack',
    progressLabel: 'Шаг 3 из 3',
    progress: '100%',
    question: 'Сколько минут в день\nготова тренироваться?',
    subheadline: 'Любое время подходит — мы адаптируем план',
    options: [
      { key: '15', emoji: '⏰', title: '15 минут', description: 'Быстро и эффективно — идеально для мам' },
      { key: '30', emoji: '💪', title: '30 минут', description: 'Оптимальная длительность для результата', selected: true },
      { key: '45', emoji: '🏋️‍♀️', title: '45+ минут', description: 'Полноценная тренировка для максимального эффекта' }
    ]
  },
  8: {
    title: 'Quiz — Result',
    hypothesis: 'Персональный маршрут снижает трение перед подпиской',
    objective: 'Перевести пользователя к оплате через чувство персонализации',
    cta: 'Начать тренироваться',
    type: 'result',
    headline: 'Твоя программа готова!',
    subheadline: 'На основе твоих ответов мы составили персональный маршрут тренировок',
    summary: [
      ['Цель', 'Ягодицы'],
      ['Уровень', 'Средний'],
      ['Время', '30 мин']
    ],
    route: [
      { state: 'active', number: '1', title: 'Неделя 1–2 · Адаптация', description: 'Изучаем технику, включаем ягодичные мышцы' },
      { state: 'accent-outline', number: '2', title: 'Неделя 3–4 · Рост нагрузки', description: 'Увеличиваем интенсивность, добавляем суперсеты' },
      { state: 'muted', number: '3', title: 'Неделя 5–8 · Результат', description: 'Закрепляем форму, выходим на стабильный прогресс' }
    ],
    trust: ['Отмена в 1 клик', 'от 990 ₽/мес', '6 гарантий']
  }
};

const STORAGE_KEY = 'fitness-funnel-state';
const DEFAULT_STATE = {
  goal: 'glutes',
  level: 'intermediate',
  time: '30'
};
const LABELS = {
  goal: {
    weight_loss: 'Похудение',
    glutes: 'Ягодицы',
    abs: 'Плоский пресс',
    recovery: 'Восстановление'
  },
  level: {
    beginner: 'Новичок',
    intermediate: 'Средний',
    advanced: 'Продвинутый'
  },
  time: {
    15: '15 мин',
    30: '30 мин',
    45: '45+ мин'
  }
};

const currentId = Number(document.body.dataset.screen || '0');
const currentState = loadQuizState();
const current = currentId ? buildScreen(routes[currentId], currentId, currentState) : null;

if (current) {
  document.title = `${current.title} · Fitness Funnel`;
  document.getElementById('app').innerHTML = renderPage(currentId, current);
  initInteractions(currentId);
}

function routePath(id) {
  return `/${id}/`;
}

function loadQuizState() {
  const params = new URLSearchParams(window.location.search);
  let storedState = {};

  try {
    storedState = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    storedState = {};
  }

  const nextState = {
    ...DEFAULT_STATE,
    ...storedState,
    ...(params.get('goal') ? { goal: params.get('goal') } : {}),
    ...(params.get('level') ? { level: params.get('level') } : {}),
    ...(params.get('time') ? { time: params.get('time') } : {})
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  return nextState;
}

function saveQuizState(partialState) {
  const nextState = {
    ...loadQuizState(),
    ...partialState
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  return nextState;
}

function getSelectedKey(items, activeKey) {
  if (items.some((item) => item.key === activeKey)) {
    return activeKey;
  }

  const defaultItem = items.find((item) => item.selected) || items[0];
  return defaultItem?.key;
}

function buildScreen(screen, id, state) {
  if (!screen) {
    return null;
  }

  if (id === 5) {
    const selectedKey = getSelectedKey(screen.cards, state.goal);
    return {
      ...screen,
      cards: screen.cards.map((card) => ({
        ...card,
        selected: card.key === selectedKey
      }))
    };
  }

  if (id === 6) {
    const selectedKey = getSelectedKey(screen.options, state.level);
    return {
      ...screen,
      options: screen.options.map((option) => ({
        ...option,
        selected: option.key === selectedKey
      }))
    };
  }

  if (id === 7) {
    const selectedKey = getSelectedKey(screen.options, state.time);
    return {
      ...screen,
      options: screen.options.map((option) => ({
        ...option,
        selected: option.key === selectedKey
      }))
    };
  }

  if (id === 8) {
    return {
      ...screen,
      summary: [
        ['Цель', LABELS.goal[state.goal] || LABELS.goal[DEFAULT_STATE.goal]],
        ['Уровень', LABELS.level[state.level] || LABELS.level[DEFAULT_STATE.level]],
        ['Время', LABELS.time[state.time] || LABELS.time[DEFAULT_STATE.time]]
      ]
    };
  }

  return screen;
}

function renderPage(id, screen) {
  return `
    <main class="site-shell">
      <aside class="desktop-panel">
        <div class="desktop-copy">
          <div class="kicker">Маршрут /${id}</div>
          <h1>${screen.title}</h1>
          <p>${screen.hypothesis}</p>
          <div class="meta-list">
            <div class="meta-item"><span>Гипотеза</span><strong>${screen.hypothesis}</strong></div>
            <div class="meta-item"><span>Цель экрана</span><strong>${screen.objective}</strong></div>
            <div class="meta-item"><span>Primary CTA</span><strong>${screen.cta}</strong></div>
          </div>
          <div class="switcher">${Object.entries(routes)
            .map(([routeId, route]) => `<a class="switcher-link ${Number(routeId) === id ? 'active' : ''}" href="${routePath(routeId)}"><span>/${routeId}</span><strong>${route.title}</strong><small>${route.cta}</small></a>`)
            .join('')}</div>
        </div>
      </aside>
      <section class="phone-shell">
        <div class="phone-stage">${renderScreen(screen, id)}</div>
      </section>
    </main>
  `;
}

function renderScreen(screen, id) {
  if (screen.type === 'hero') return renderHero(screen);
  if (screen.type === 'quiz-grid') return renderQuizGrid(screen);
  if (screen.type === 'quiz-stack') return renderQuizStack(screen, id);
  if (screen.type === 'result') return renderResult(screen);
  return '';
}

function renderHero(screen) {
  return `
    <section class="hero-screen">
      <div class="hero-image" style="background-image:url('${screen.image}')"></div>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-copy">
          <div class="kicker"><span>•</span>${screen.badge}</div>
          <h2>${screen.headline}</h2>
          <p>${screen.subheadline}</p>
        </div>
        <div class="stats-row">
          ${screen.stats
            .map((stat, index) => `
              <div class="stat"><div class="stat-value">${stat[0]}</div><div class="stat-label">${stat[1].replace(/\n/g, '<br />')}</div></div>
              ${index < screen.stats.length - 1 ? '<div class="divider"></div>' : ''}
            `)
            .join('')}
        </div>
        <a class="primary-button hero-cta" href="${routePath(5)}"${screen.goal ? ` data-goal="${screen.goal}"` : ''}>${screen.cta}</a>
        <p class="helper-text" style="text-align:center; font-size:13px; color:var(--muted);">${screen.helper}</p>
      </div>
    </section>
  `;
}

function renderQuizGrid(screen) {
  return `
    <section class="phone-inner">
      <div class="progress-wrap">
        <div class="progress-label" style="text-align:center;">${screen.progressLabel}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${screen.progress};"></div></div>
      </div>
      <div class="stack" style="gap:8px;">
        <h2 class="quiz-question">${screen.question}</h2>
        <p class="quiz-subtitle">${screen.subheadline}</p>
      </div>
      <div class="grid-2">
        ${screen.cards.map((card, index) => `
          <button class="answer-card selectable-card ${card.selected ? 'selected' : ''}" type="button" data-select-step="goal" data-value="${card.key}" aria-pressed="${card.selected ? 'true' : 'false'}" style="--delay:${index * 70}ms;">
            <div class="emoji">${card.emoji}</div>
            <div class="card-title">${card.title}</div>
            <div class="card-description">${card.description.replace(/\n/g, '<br />')}</div>
          </button>
        `).join('')}
      </div>
      <div class="flex-grow"></div>
      <a class="primary-button js-next-button" href="${routePath(6)}">${screen.cta}</a>
    </section>
  `;
}

function renderQuizStack(screen, id) {
  const isTimeStep = id === 7;
  const stepKey = isTimeStep ? 'time' : 'level';
  const nextHref = isTimeStep ? routePath(8) : routePath(7);

  return `
    <section class="phone-inner">
      <div class="progress-wrap">
        <div class="progress-label" style="text-align:center;">${screen.progressLabel}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${screen.progress};"></div></div>
      </div>
      <div class="stack" style="gap:8px;">
        <h2 class="quiz-question">${screen.question.replace(/\n/g, '<br />')}</h2>
        <p class="quiz-subtitle">${screen.subheadline}</p>
      </div>
      <div class="stack">
        ${screen.options.map((option, index) => `
          <button class="option-card selectable-card ${isTimeStep ? 'time-card' : 'level-card'} ${option.selected ? 'selected' : ''}" type="button" data-select-step="${stepKey}" data-value="${option.key}" aria-pressed="${option.selected ? 'true' : 'false'}" style="--delay:${index * 80}ms;">
            <div class="option-icon">${option.emoji}</div>
            <div class="option-copy">
              <div class="option-title">${option.title}</div>
              <p class="option-description">${option.description}</p>
            </div>
          </button>
        `).join('')}
      </div>
      <div class="flex-grow"></div>
      <a class="primary-button js-next-button" href="${nextHref}">${screen.cta}</a>
    </section>
  `;
}

function renderResult(screen) {
  return `
    <section class="result-screen">
      <div class="result-header">
        <div class="check-circle">✓</div>
        <div class="stack" style="gap:8px; align-items:center;">
          <h2 class="result-title">${screen.headline}</h2>
          <p class="result-subtitle">${screen.subheadline}</p>
        </div>
      </div>
      <div class="summary-card">
        ${screen.summary.map((item, index) => `
          <div class="summary-item">
            <div class="summary-label">${item[0]}</div>
            <div class="summary-value">${item[1]}</div>
          </div>
          ${index < screen.summary.length - 1 ? '<div class="summary-divider"></div>' : ''}
        `).join('')}
      </div>
      <div class="result-route">
        <div class="route-label">Твой маршрут</div>
        ${screen.route.map((item, index) => `
          <div class="route-card" style="--delay:${index * 90}ms;">
            <div class="route-number ${item.state}">${item.number}</div>
            <div class="route-copy">
              <div class="route-title">${item.title}</div>
              <p class="route-description">${item.description}</p>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="result-bottom">
        <a class="primary-button" href="${routePath(1)}">${screen.cta}</a>
        <div class="trust-row">
          ${screen.trust.map((item, index) => `
            <span>${item}</span>${index < screen.trust.length - 1 ? '<span class="trust-dot"></span>' : ''}
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function initInteractions(currentScreenId) {
  document.querySelectorAll('.hero-cta[data-goal]').forEach((button) => {
    button.addEventListener('click', () => {
      saveQuizState({ goal: button.dataset.goal });
    });
  });

  document.querySelectorAll('.selectable-card').forEach((card) => {
    card.addEventListener('click', () => {
      const step = card.dataset.selectStep;
      const value = card.dataset.value;

      saveQuizState({ [step]: value });
      updateSelectedCards(step, value);

      if (currentScreenId === 8) {
        return;
      }

      card.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(0.985)' },
          { transform: 'scale(1)' }
        ],
        {
          duration: 220,
          easing: 'ease-out'
        }
      );
    });
  });
}

function updateSelectedCards(step, value) {
  document.querySelectorAll(`[data-select-step="${step}"]`).forEach((card) => {
    const isSelected = card.dataset.value === value;
    card.classList.toggle('selected', isSelected);
    card.setAttribute('aria-pressed', String(isSelected));
  });
}
