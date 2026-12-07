/* ==========================================================================
   Sharia Sciences Hub — Interactive Portal & Smart Embedded Launcher
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'sharia_sciences_hub_v1';

  const APPS = [
    {
      id: 'aqeedah',
      category: 'maqasid',
      order: 'المقصد ١',
      title: 'علم العقيدة (التوحيد)',
      shortTitle: 'العقيدة',
      emoji: '🕋',
      theme: 'theme-emerald',
      url: 'https://anubisland.github.io/aqeedah/',
      iconUrl: 'https://anubisland.github.io/aqeedah/icons/icon-192.png',
      description: 'العلم الذي يبحث في أصول الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر، ويضبط التصور الصحيح للخالق والكون.',
      tags: ['🎧 صوتي', 'أركان الإيمان', 'التوحيد', 'منهج أهل السنة'],
      keywords: 'العقيدة التوحيد الإيمان الملائكة الكتب الرسل القدر الأسماء الصفات'
    },
    {
      id: 'quran',
      category: 'maqasid',
      order: 'المقصد ٢',
      title: 'علوم القرآن والتفسير',
      shortTitle: 'علوم القرآن',
      emoji: '📖',
      theme: 'theme-gold',
      url: 'https://anubisland.github.io/ulum-al-quran/',
      iconUrl: 'https://anubisland.github.io/ulum-al-quran/icons/icon-192.png',
      description: 'تشمل بيان معاني آيات القرآن الكريم، وأسباب النزول، والناسخ والمنسوخ، وأحكام التجويد والقراءات.',
      tags: ['🎧 صوتي', 'أسباب النزول', 'الناسخ والمنسوخ', 'التجويد والتفسير'],
      keywords: 'القرآن التفسير التجويد القراءات أسباب النزول المكي المدني الناسخ المنسوخ'
    },
    {
      id: 'hadith',
      category: 'maqasid',
      order: 'المقصد ٣',
      title: 'علوم الحديث النبوي',
      shortTitle: 'علوم الحديث',
      emoji: '📜',
      theme: 'theme-teal',
      url: 'https://anubisland.github.io/hadith-sciences-studio/',
      iconUrl: 'https://anubisland.github.io/hadith-sciences-studio/icons/icon-192.png',
      description: 'تُعنى بنقل أقوال النبي ﷺ وأفعاله وتقريراته، وتمييز الصحيح من الضعيف (مصطلح الحديث، الجرح والتعديل)، وشرح معاني الأحاديث وفقهها.',
      tags: ['🎧 صوتي', 'مختبر السند', 'مصطلح الحديث', 'الجرح والتعديل'],
      keywords: 'الحديث السنة الإسناد المتن الصحيح الحسن الضعيف الجرح التعديل العلل التخريج'
    },
    {
      id: 'fiqh',
      category: 'maqasid',
      order: 'المقصد ٤',
      title: 'علم الفقه الإسلامي',
      shortTitle: 'الفقه',
      emoji: '⚖️',
      theme: 'theme-cobalt',
      url: 'https://anubisland.github.io/fiqh-sciences-studio/',
      iconUrl: 'https://anubisland.github.io/fiqh-sciences-studio/icons/icon-192.png',
      description: 'العلم بالأحكام الشرعية العملية المكتسبة من أدلتها التفصيلية، ويشمل أبواب العبادات (كالصلاة والزكاة) والمعاملات (كالبيوع والأنكحة والقضاء).',
      tags: ['🎧 صوتي', 'العبادات والمعاملات', 'الأسرة والمواريث', 'حاسبة الزكاة'],
      keywords: 'الفقه الطهارة الصلاة الزكاة الصيام الحج البيع الربا النكاح الطلاق المواريث القضاء'
    },
    {
      id: 'sirah',
      category: 'maqasid',
      order: 'المقصد ٥',
      title: 'السيرة النبوية والتاريخ الإسلامي',
      shortTitle: 'السيرة والتاريخ',
      emoji: '🕌',
      theme: 'theme-terracotta',
      url: 'https://anubisland.github.io/sirah-islamic-history-studio/',
      iconUrl: 'https://anubisland.github.io/sirah-islamic-history-studio/icons/icon-192.png',
      description: 'دراسة حياة النبي ﷺ ومغازيه وشمائله بوصفها التطبيق العملي للوحي، وما تلاها من تاريخ الأمة الإسلامية والسنن الإلهية.',
      tags: ['🎧 صوتي', 'خط زمني تفاعلي', 'الشمائل المحمدية ﷺ', 'تاريخ الأمة'],
      keywords: 'السيرة النبوية المغازي الغزوات الهجرة الشمائل الخلافة الراشدة التاريخ الإسلامي'
    },
    {
      id: 'tazkiyah',
      category: 'maqasid',
      order: 'المقصد ٦',
      title: 'علم التزكية والأخلاق',
      shortTitle: 'التزكية والأخلاق',
      emoji: '🌿',
      theme: 'theme-violet',
      url: 'https://anubisland.github.io/tazkiyah-akhlaq-studio/',
      iconUrl: 'https://anubisland.github.io/tazkiyah-akhlaq-studio/icons/icon-192.png',
      description: 'يهتم بإصلاح القلوب، وتهذيب النفس، وترسيخ القيم والأخلاق والآداب الشرعية في التعامل مع الله والناس.',
      tags: ['🎧 صوتي', 'أعمال القلوب', 'مكارم الأخلاق', 'الآداب الشرعية'],
      keywords: 'التزكية الأخلاق الآداب القلوب الإخلاص التوبة الصبر الشكر التوكل بر الوالدين'
    },
    {
      id: 'alah',
      category: 'alah',
      order: 'علوم الآلة الجامعة',
      title: 'علوم الآلة وأصول الفهم الشرعي',
      shortTitle: 'علوم الآلة',
      emoji: '✒️',
      theme: 'theme-ruby',
      url: 'https://anubisland.github.io/ulum-al-alah-studio/',
      iconUrl: 'https://anubisland.github.io/ulum-al-alah-studio/icons/icon-192.png',
      description: 'مفاتيح الفهم الدقيق للكتاب والسنة؛ تجمع أصول الفقه، والقواعد الفقهية ومقاصد الشريعة، وعلوم اللغة العربية الخادمة للنص مع مختبرات تفاعلية للاستنباط.',
      tags: ['🎧 صوتي', 'مختبر الاستنباط', 'القواعد الخمس الكبرى', 'كاشف الفروق اللغوية'],
      keywords: 'علوم الآلة أصول الفقه القياس الإجماع دلالات الألفاظ القواعد الفقهية مقاصد الشريعة الكليات الخمس اللغة العربية النحو الصرف البلاغة فقه اللغة',
      subPillars: [
        {
          title: '⚖️ أصول الفقه',
          desc: 'القواعد والضوابط التي يستنبط بها المجتهد الأحكام من أدلتها (دلالات الألفاظ، الإجماع، القياس، والمصالح المرسلة).'
        },
        {
          title: '🏛️ قواعد الفقه ومقاصد الشريعة',
          desc: 'القواعد الكلية الجامعة للفروع المتشابهة، والغايات الكبرى للشريعة (حفظ الدين والنفس والعقل والنسل والمال).'
        },
        {
          title: '✒️ علوم اللغة العربية',
          desc: 'النحو، والصرف، والبلاغة، وفقه اللغة؛ إذ يتوقف فهم الدلالة الشرعية على إتقان لسان العرب وأساليبه.'
        }
      ]
    }
  ];

  const GOALS = {
    beginner: {
      title: '🌱 المسار المتدرج المقترح للبداية:',
      text: 'ابدأ بـ «علم العقيدة» لتأسيس التصور الصحيح، ثم «علم الفقه» لضبط عباداتك اليومية، ثم «التزكية والأخلاق» و«السيرة النبوية».',
      highlight: ['aqeedah', 'fiqh']
    },
    worship: {
      title: '🕌 مسار ضبط العبادات والمعاملات:',
      text: 'انطلق من «علم الفقه الإسلامي» (مع حاسبة الزكاة والمواريث)، واستعن بـ «علوم الآلة» لفهم القواعد الفقهية الكبرى.',
      highlight: ['fiqh', 'alah']
    },
    texts: {
      title: '📖 مسار تدبر الوحي (القرآن والسنة):',
      text: 'اجمع بين «علوم القرآن والتفسير» و«علوم الحديث النبوي»، وتزوّد بـ «علوم الآلة» لإدراك أسرار البلاغة ودلالات الألفاظ.',
      highlight: ['quran', 'hadith', 'alah']
    },
    heart: {
      title: '🌿 مسار إصلاح القلب والاقتداء:',
      text: 'تأمل «علم التزكية والأخلاق» لتهذيب النفس، واقرأ «السيرة النبوية والشمائل» لتعيش التطبيق العملي للوحي.',
      highlight: ['tazkiyah', 'sirah']
    },
    deduction: {
      title: '⚖️ مسار أدوات الاستنباط وعلوم الآلة:',
      text: 'ابدأ بـ «علوم الآلة» (أصول الفقه، القواعد والمقاصد، النحو والبلاغة) وطبّقها عملياً في مختبر السند ومختبر الاستنباط.',
      highlight: ['alah', 'hadith', 'fiqh']
    }
  };

  const state = {
    filter: 'all',
    search: '',
    activeGoal: null,
    theme: 'light',
    favorites: [],
    lastAppId: null
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p.theme === 'dark') state.theme = 'dark';
      if (Array.isArray(p.favorites)) state.favorites = p.favorites;
      if (typeof p.lastAppId === 'string') state.lastAppId = p.lastAppId;
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ theme: state.theme, favorites: state.favorites, lastAppId: state.lastAppId })
      );
    } catch (_) {}
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = $('#themeToggleBtn');
    if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    const meta = $('#metaThemeColor');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#07120E' : '#0F4C3A');
  }

  function updateQuickResume() {
    const btn = $('#quickResumeBtn');
    const lbl = $('#quickResumeLabel');
    const app = APPS.find((a) => a.id === state.lastAppId);
    if (app && btn && lbl) {
      lbl.textContent = app.shortTitle;
      btn.hidden = false;
    }
  }

  function renderCard(app) {
    const isFav = state.favorites.includes(app.id);
    const isRec = state.activeGoal && GOALS[state.activeGoal]?.highlight.includes(app.id);

    return `
      <article class="app-card ${app.theme} ${isRec ? 'recommended' : ''}" data-app-id="${app.id}">
        <div class="app-card-top">
          <div class="app-identity">
            <div class="app-icon-box">
              <img src="${app.iconUrl}" alt="${app.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false;" />
              <span class="app-icon-fallback" hidden aria-hidden="true">${app.emoji}</span>
            </div>
            <div>
              <span class="app-order-badge">${app.order}${isRec ? ' • ★ موصى به لك' : ''}</span>
              <h3>${app.title}</h3>
            </div>
          </div>
          <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav="${app.id}" aria-label="إضافة للمفضلة" title="حفظ في المفضلة">
            ${isFav ? '★' : '☆'}
          </button>
        </div>

        <p class="app-desc">${app.description}</p>

        ${
          app.subPillars
            ? `<div class="alah-pillars-grid">
                ${app.subPillars
                  .map(
                    (sp) => `
                  <div class="alah-pillar-box">
                    <strong>${sp.title}</strong>
                    <p>${sp.desc}</p>
                  </div>`
                  )
                  .join('')}
               </div>`
            : ''
        }

        <div class="app-tags">
          ${app.tags.map((t) => `<span class="app-tag">${t}</span>`).join('')}
        </div>

        <div class="app-actions">
          <button type="button" class="btn-launch" data-open-embedded="${app.id}">
            <span>✨ فتح مدمج في البوابة</span>
          </button>
          <a href="${app.url}" target="_blank" rel="noopener noreferrer" class="btn-ext" data-track-open="${app.id}">
            <span>فتح مستقل ↗</span>
          </a>
        </div>
      </article>
    `;
  }

  function renderApps() {
    const q = state.search.trim().toLowerCase();

    const matches = (app) => {
      if (state.filter === 'maqasid' && app.category !== 'maqasid') return false;
      if (state.filter === 'alah' && app.category !== 'alah') return false;
      if (state.filter === 'favorites' && !state.favorites.includes(app.id)) return false;
      if (!q) return true;
      const hay = `${app.title} ${app.description} ${app.keywords} ${app.tags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    };

    const maqasidApps = APPS.filter((a) => a.category === 'maqasid' && matches(a));
    const alahApps = APPS.filter((a) => a.category === 'alah' && matches(a));

    $('#sectionMaqasid').hidden = maqasidApps.length === 0;
    $('#sectionAlah').hidden = alahApps.length === 0;
    $('#emptySearchState').hidden = maqasidApps.length + alahApps.length > 0;

    $('#maqasidGrid').innerHTML = maqasidApps.map(renderCard).join('');
    $('#alahGrid').innerHTML = alahApps.map(renderCard).join('');

    $$('[data-fav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.fav;
        const idx = state.favorites.indexOf(id);
        if (idx === -1) state.favorites.push(id);
        else state.favorites.splice(idx, 1);
        savePrefs();
        renderApps();
      });
    });

    $$('[data-open-embedded]').forEach((btn) => {
      btn.addEventListener('click', () => openEmbeddedWorkspace(btn.dataset.openEmbedded));
    });

    $$('[data-track-open]').forEach((link) => {
      link.addEventListener('click', () => {
        state.lastAppId = link.dataset.trackOpen;
        savePrefs();
        updateQuickResume();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Smart Embedded App Dock
     ------------------------------------------------------------------------ */
  function openEmbeddedWorkspace(appId) {
    const app = APPS.find((a) => a.id === appId);
    if (!app) return;

    state.lastAppId = app.id;
    savePrefs();
    updateQuickResume();

    const overlay = $('#workspaceOverlay');
    const iframe = $('#wsIframe');
    const loader = $('#wsLoader');

    $('#wsCurrentTitle').textContent = `${app.emoji} ${app.title}`;
    $('#wsExternalLink').href = app.url;

    $('#wsSwitcher').innerHTML = APPS.map(
      (a) => `
      <button type="button" class="ws-switch-pill ${a.id === app.id ? 'active' : ''}" data-ws-switch="${a.id}">
        ${a.emoji} ${a.shortTitle}
      </button>`
    ).join('');

    $$('[data-ws-switch]', $('#wsSwitcher')).forEach((btn) => {
      btn.addEventListener('click', () => openEmbeddedWorkspace(btn.dataset.wsSwitch));
    });

    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    loader.hidden = false;
    iframe.onload = () => {
      loader.hidden = true;
    };
    iframe.src = app.url;
  }

  function closeEmbeddedWorkspace() {
    const overlay = $('#workspaceOverlay');
    const iframe = $('#wsIframe');
    overlay.hidden = true;
    iframe.src = 'about:blank';
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Events & Bootstrap
     ------------------------------------------------------------------------ */
  function bindEvents() {
    $('#themeToggleBtn')?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      savePrefs();
      applyTheme();
    });

    $('#quickResumeBtn')?.addEventListener('click', () => {
      if (state.lastAppId) openEmbeddedWorkspace(state.lastAppId);
    });

    $('#hubSearchInput')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderApps();
    });

    $$('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        $$('.filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
        renderApps();
      });
    });

    $$('.advisor-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const goalKey = btn.dataset.goal;
        state.activeGoal = state.activeGoal === goalKey ? null : goalKey;
        $$('.advisor-chip').forEach((b) => b.classList.toggle('active', b.dataset.goal === state.activeGoal));

        const box = $('#advisorResult');
        if (state.activeGoal && GOALS[state.activeGoal]) {
          const g = GOALS[state.activeGoal];
          box.innerHTML = `<strong>${g.title}</strong><span>${g.text}</span>`;
          box.hidden = false;
        } else {
          box.hidden = true;
        }
        renderApps();
      });
    });

    $('#wsCloseBtn')?.addEventListener('click', closeEmbeddedWorkspace);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('#workspaceOverlay').hidden) {
        closeEmbeddedWorkspace();
      }
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadPrefs();
    applyTheme();
    updateQuickResume();
    bindEvents();
    renderApps();
    registerSW();
  });
})();
