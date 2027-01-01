

      /* ═══════════════════════════════════════
   CSV PARSER (lightweight)
═══════════════════════════════════════ */
      const Papa = {
        parse(text) {
          // 支持引号内换行（多行释义字段）与转义引号 "" 的轻量 CSV 解析
          const rows = [];
          let cols = [],
            cur = "",
            inQ = false;
          for (let i = 0; i < text.length; i++) {
            const c = text[i];
            if (c === '"') {
              if (inQ && text[i + 1] === '"') {
                cur += '"';
                i++;
                continue;
              }
              inQ = !inQ;
              continue;
            }
            if (c === "," && !inQ) {
              cols.push(cur);
              cur = "";
              continue;
            }
            if ((c === "\n" || c === "\r") && !inQ) {
              if (c === "\r" && text[i + 1] === "\n") i++;
              cols.push(cur);
              rows.push(cols);
              cols = [];
              cur = "";
              continue;
            }
            cur += c;
          }
          if (cur !== "" || cols.length) {
            cols.push(cur);
            rows.push(cols);
          }
          return { data: rows };
        },
      };

      /* ═══════════════════════════════════════
   ICON SYSTEM — Heroicons 24/Outline
═══════════════════════════════════════ */
      const ICONS = {
        'eye': '<path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>',
        'eye-slash': '<path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c1.691 0 3.318-.42 4.754-1.173M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"/>',
        'squares-2x2': '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z"/>',
        'list-bullet': '<path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12M8.25 17.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>',
        'play': '<path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>',
        'pause': '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>',
        'forward': '<path stroke-linecap="round" stroke-linejoin="round" d="M3 8.689c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061A1.125 1.125 0 0 1 3 16.811V8.69ZM12.75 8.689c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061a1.125 1.125 0 0 1-1.683-.977V8.69Z"/>',
        'backward': '<path stroke-linecap="round" stroke-linejoin="round" d="M21 16.811c0 .864-.933 1.406-1.683.977l-7.108-4.061a1.125 1.125 0 0 1 0-1.954l7.108-4.061A1.125 1.125 0 0 1 21 8.189v8.622ZM11.25 16.811c0 .864-.933 1.406-1.683.977l-7.108-4.061a1.125 1.125 0 0 1 0-1.954l7.108-4.061a1.125 1.125 0 0 1 1.683.977v8.622Z"/>',
        'pencil-square': '<path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"/>',
        'sun': '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/>',
        'moon': '<path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/>',
        'x-mark': '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>',
        'speaker-wave': '<path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"/>',
        'sparkles': '<path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/>',
        'funnel': '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"/>',
        'magnifying-glass': '<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/>',
        'exclamation-triangle': '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/>',
        'bookmark': '<path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c.1.14.157.3.157.468v17.96a.75.75 0 0 1-1.187.608L12 19.5l-4.563 3.858A.75.75 0 0 1 6.25 22.75V3.79c0-.168.057-.328.157-.468C6.99 2.6 8.4 2.25 12 2.25s5.01.35 5.593 1.072Z"/>',
        'check': '<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>',
        'arrow-right': '<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>',
      };

      function icon(name, size = 20) {
        const paths = ICONS[name] || ICONS['eye'];
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${paths}</svg>`;
      }

      // 词典外链：list 详情面板与 card 链接排共用，保证文案与样式一致
      // w 必须已是 encodeURIComponent(word)
      function dictLinksHTML(w) {
        const link = (href, label) =>
          `<a href="${href}" target="_blank" rel="noopener" class="dict-link-btn"><span>${label}</span><span class="dict-arrow">${icon("arrow-right", 11)}</span></a>`;
        return [
          link(`https://dict.eudic.net/dicts/en/${w}`, "Eudic"),
          link(`https://www.onelook.com/?w=${w}&phrases=1`, "OneLook"),
          link(`https://www.ldoceonline.com/dictionary/${w}`, "Longman"),
        ].join("");
      }

      /* 词典链接排始终保持一行：可用宽度不足时按容器等比例缩小（写 --dz，
         字号/内边距/高度/圆角都由它派生）。低于下限就不再压，交给 flex-wrap 折行。
         card 链接排和 list 详情面板标题行用同一套算法，两边缩放行为一致。 */
      const DICT_MIN_SCALE = 0.78;
      // 悬停箭头静止时不占位、展开才加宽，所以整排预留一次展开的量：
      // 宽度不够就先缩好，避免 hover 时才把整排挤到第二行（那就是频闪）
      const DICT_GROW = window.matchMedia("(hover: hover)").matches ? 13 : 0;
      function fitDictLinks(scope) {
        // 默认整篇文档：详情面板在 #grid 之外，只缩 grid 的话它窗口变化后就不算了
        const root = scope && scope.querySelectorAll ? scope : document;
        const rows = root ? [...root.querySelectorAll(".card-links, .detail-links")] : [];
        if (!rows.length) return;
        rows.forEach((row) => row.style.removeProperty("--dz"));
        const plan = [];
        rows.forEach((row) => {
          const inner = row.parentElement;
          if (!inner) return;
          const rowBox = row.getBoundingClientRect();
          if (rowBox.width <= 0) return; // 折叠/隐藏中的详情块
          const kids = [...row.children].filter((el) => getComputedStyle(el).display !== "none");
          if (!kids.length) return;
          const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
          const natural = kids.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) +
            gap * (kids.length - 1) +
            DICT_GROW;
          const cs = getComputedStyle(inner);
          const avail = inner.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
          const igap = parseFloat(cs.columnGap) || 0;
          // 同一行上的兄弟元素（手机行式的单词/音标/播放键，详情面板的词名/词性/音标）都要扣掉
          // 判定用纵向重叠：折到第二行的元素和链接排不重叠，不该扣
          const used = [...inner.children]
            .filter((el) => {
              if (el === row || getComputedStyle(el).display === "none") return false;
              const b = el.getBoundingClientRect();
              return b.width > 0 && b.top < rowBox.bottom && b.bottom > rowBox.top;
            })
            .reduce((sum, el) => sum + el.getBoundingClientRect().width + igap, 0);
          plan.push({ row, natural, room: avail - used - 1 });
        });
        plan.forEach(({ row, natural, room }) => {
          if (natural <= 0 || room <= 0) return;
          // 向下取整：toFixed 四舍五入可能让结果略大于 room，那 1px 就够 flex 折行
          const scale = Math.min(1, Math.max(DICT_MIN_SCALE, Math.floor((room / natural) * 1000) / 1000));
          if (scale < 0.999) row.style.setProperty("--dz", scale.toFixed(3));
        });
      }

      /* ═══════════════════════════════════════
   AUDIO CACHE — 预加载 + 复用
══════════════════════════════════════ */
      const AudioCache = {
        _map: new Map(),
        _MAX: 10,
        _url(w) {
          return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(w)}&type=2`;
        },
        get(word) {
          return this._map.get(word) || null;
        },
        set(word, audio) {
          if (this._map.size >= this._MAX) {
            const first = this._map.keys().next().value;
            const old = this._map.get(first);
            if (old) { old.pause(); old.src = ''; }
            this._map.delete(first);
          }
          this._map.set(word, audio);
        },
        preload(word) {
          if (this._map.has(word)) return;
          const audio = new Audio(this._url(word));
          audio.preload = 'auto';
          audio.addEventListener('canplaythrough', () => {
            this.set(word, audio);
          }, { once: true });
          audio.addEventListener('error', () => {
            audio.src = '';
          }, { once: true });
          audio.load();
        },
        preloadAhead(words, startIdx, count) {
          for (let i = 1; i <= count; i++) {
            const idx = startIdx + i;
            if (idx < words.length) this.preload(words[idx].word);
          }
        },
        clear() {
          this._map.forEach(a => { a.pause(); a.src = ''; });
          this._map.clear();
        }
      };

      /* ═══════════════════════════════════════
   THEME — Material Design 3
══════════════════════════════════════ */
      function applyTheme(t) {
        document.documentElement.setAttribute("data-theme", t);
        localStorage.setItem("vocab-theme", t);
        document.getElementById("themeToggle").innerHTML =
          t === "light" ? icon("moon") : icon("sun");
        document.getElementById("themeToggle").title =
          t === "light" ? "Switch to Dark" : "Switch to Light";
      }
      applyTheme(localStorage.getItem("vocab-theme") || "dark");
      document.getElementById("themeToggle").addEventListener("click", () => {
        applyTheme(
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark",
        );
      });

      /* ═══════════════════════════════════════
   GLOBAL STATE
═══════════════════════════════════════ */
      let vocab = [],
        suffixList = [];
      // 词缀可筛出词数缓存：key = "小写词缀|类型"，仅在词库变化时重算
      let suffixCounts = null,
        suffixCountsVocab = null;
      let currentFilter = {
        suffix: null,
        suffixType: null,
        pos: "All",
        letter: null,
        phonics: null,
        syllable: null, // { nSyl, anchors, focus, vce, diph }
        alphabetSound: null, // 26 字母发音规则：{ L, s, c, t, rule }
        search: null,
        cluster: null, // 语义分类簇号（int）或 null
        wordType: "word", // word | phrase | all（3+ 词短语已在加载时全局剔除）
        lenMin: null, // 最小字母数（去空格），null = 不限；滑块下限 2
        lenMax: null, // 最大字母数，null/20 = 不限（20 表示 20+）
      };

      // ── 词型 / 长度筛选的本地持久化（A-Z 栏） ──
      const AZ_FILTER_KEY = "vocablab-az-filter";
      (function loadAZFilterPrefs() {
        try {
          const p = JSON.parse(localStorage.getItem(AZ_FILTER_KEY) || "{}");
          if (p.wordType === "word" || p.wordType === "phrase" || p.wordType === "all")
            currentFilter.wordType = p.wordType;
          if (Number.isInteger(p.lenMin))
            currentFilter.lenMin = Math.max(2, Math.min(20, p.lenMin));
          if (Number.isInteger(p.lenMax))
            currentFilter.lenMax = Math.max(
              currentFilter.lenMin == null ? 2 : currentFilter.lenMin,
              Math.min(20, p.lenMax),
            );
        } catch (_e) { /* 忽略损坏的本地数据 */ }
      })();
      function saveAZFilterPrefs() {
        try {
          localStorage.setItem(
            AZ_FILTER_KEY,
            JSON.stringify({
              wordType: currentFilter.wordType,
              lenMin: currentFilter.lenMin,
              lenMax: currentFilter.lenMax,
            }),
          );
        } catch (_e) { /* 隐私模式下 localStorage 不可写 */ }
      }

      // wordPartCount: 含空格即词组；wordLetterLen: 去空格后的字母数（词长筛选口径）
      function wordPartCount(w) {
        return String(w || "").trim().split(/\s+/).filter(Boolean).length;
      }
      function wordLetterLen(w) {
        return String(w || "").replace(/\s+/g, "").length;
      }
      let clusterData = null; // { wordMap: {word:{cluster,name}}, clusters: [{id,name,count}] }
      let categoryOpen = false; // 分类标签栏是否展开
      // 侧边栏词缀排序：null=CSV 原序 | "desc"=各分类内多→少 | "asc"=各分类内少→多
      let suffixSortMode = (() => {
        const v = localStorage.getItem("vocab-suffix-sort");
        return v === "desc" || v === "asc" ? v : null;
      })();
      let allBookUrls = []; // 全部词库 CSV 路径（用于 All Books 合并加载）
      let lastScrollTop = 0;
      let displayMode = (() => {
        const v = localStorage.getItem("vocab-display-mode");
        return v === "zh" || v === "both" ? v : "en";
      })();
      let azSortOrder = null; // null = 不排序, 'asc' = A→Z, 'desc' = Z→A
      let currentPage = 0;
      const PAGE_SIZE = 40;
      let filteredVocab = [];
      const isMobile = () => window.innerWidth <= 1024;

      /* ═══════════════════════════════════════
   SOUNDS — 同音词视图（data/homophones.json，严格同音分组）
═══════════════════════════════════════ */
      let soundsData = null; // { groups:[{key,ipa,words[]}], byWord:Map(小写词→组), rank:Map(组→序), meta }
      let soundsMode = false;
      let soundsSort =
        localStorage.getItem("vocab-sounds-sort") === "ipa" ? "ipa" : "size";

      fetch("data/homophones.json")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d && d.groups) buildSoundsData(d);
        })
        .catch(() => {});

      function buildSoundsData(d) {
        const groups = d.groups.map((g) => ({ key: g.ipa, ipa: g.ipa, words: g.words }));
        const byWord = new Map();
        groups.forEach((g) => {
          g.words.forEach((w) => byWord.set(w.toLowerCase(), g));
        });
        soundsData = { groups, byWord, rank: new Map(), meta: d.meta || {} };
        rankSounds();
        // 恢复上次开启的同音视图（需在词库加载后生效，applyFilters 幂等）
        if (localStorage.getItem("vocab-sounds") === "on") {
          soundsMode = true;
          const btn = document.getElementById("soundsModeBtn");
          if (btn) btn.classList.add("active");
          const grid = document.getElementById("grid");
          if (grid && !grid.classList.contains("list-view") && !isMobile())
            document.getElementById("viewToggleBtn").click();
          applyFilters();
        }
      }

      // 按当前排序方式重算组序号（size = 组内词数降序；ipa = 音标 A-Z）
      function rankSounds() {
        if (!soundsData) return;
        const gs = [...soundsData.groups];
        if (soundsSort === "ipa") {
          gs.sort((a, b) => a.key.localeCompare(b.key));
        } else {
          gs.sort(
            (a, b) =>
              b.words.length - a.words.length ||
              a.words[0].localeCompare(b.words[0], undefined, { sensitivity: "base" }),
          );
        }
        soundsData.rank = new Map(gs.map((g, i) => [g.key, i]));
        soundsData.ordered = gs;
      }

      // 逐卡插入分组头：扫 #grid 里的卡片，同组连续则只在该组首卡前插一条 .sounds-head
      function insertSoundHeaders(grid) {
        if (!soundsData) return;
        let prevKey = null;
        for (const el of [...grid.children]) {
          if (!el.classList.contains("card")) continue;
          const info = soundsData.byWord.get(el.dataset.word.toLowerCase());
          const key = info ? info.key : null;
          if (key !== prevKey) {
            const sib = el.previousElementSibling;
            const dup = sib && sib.classList.contains("sounds-head") && sib.dataset.key === key;
            if (!dup) {
              const words = info ? info.words : [];
              const head = document.createElement("div");
              head.className = "sounds-head";
              head.dataset.key = key || "";
              head.innerHTML =
                `<button class="sounds-play" type="button" title="Play pronunciation" aria-label="Play pronunciation">${icon("speaker-wave", 13)}</button>` +
                `<span class="sounds-ipa">${esc(info.ipa)}</span>` +
                `<span class="sounds-count">${words.length} word${words.length > 1 ? "s" : ""}</span>` +
                (words.length ? `<span class="sounds-members">${words.join(" · ")}</span>` : "");
              head.querySelector(".sounds-play").addEventListener("click", () => {
                if (words.length) playDetailWord(words[0]);
              });
              el.parentNode.insertBefore(head, el);
            }
          }
          prevKey = key;
        }
      }

      // 详情面板「同音对照组」chips（list 详情与同音视图共用）
      function homophonesChipHTML(word) {
        if (!soundsData) return "";
        const info = soundsData.byWord.get(String(word).toLowerCase());
        if (!info) return "";
        const chips = info.words
          .map((w) =>
            w.toLowerCase() === String(word).toLowerCase()
              ? `<span class="hp-chip is-cur">${esc(w)}</span>`
              : `<button class="hp-chip" type="button" data-word="${esc(w)}">${esc(w)}</button>`,
          )
          .join("");
        return `<div class="hp-group"><div class="hp-group-title">Homophones ${esc(info.ipa)}</div><div class="hp-chips">${chips}</div></div>`;
      }


      /* ═══════════════════════════════════════
   REVIEW — 生词本（localStorage 持久化）
═══════════════════════════════════════ */
      // 独立 key，避免与 gpt5000 版共用 vocab-review 导致跨项目串味
      const REVIEW_KEY = "vocablab-review";
      let reviewMode = false; // 顶栏 Review 按钮：作为一层筛选条件叠加
      let reviewSet = new Set();

      (function loadReview() {
        try {
          const raw = JSON.parse(localStorage.getItem(REVIEW_KEY) || "[]");
          reviewSet = new Set(
            (Array.isArray(raw) ? raw : []).map((w) => String(w).toLowerCase()),
          );
        } catch (e) {
          reviewSet = new Set();
        }
      })();

      function reviewSave() {
        try {
          localStorage.setItem(REVIEW_KEY, JSON.stringify([...reviewSet]));
        } catch (e) {
          /* 隐私模式 / 配额满：静默降级，本次会话内仍可用 */
        }
      }

      // 统一用小写单词作为 key，避免大小写导致的重复收藏
      const reviewKey = (word) => String(word || "").toLowerCase();
      const isReviewed = (word) => reviewSet.has(reviewKey(word));

      function setReviewed(word, on) {
        const k = reviewKey(word);
        if (!k) return;
        if (on) reviewSet.add(k);
        else reviewSet.delete(k);
        reviewSave();
      }

      /* ── 顶栏 Review 按钮：切换「只看生词本」这一层筛选 ── */
      const reviewBtnEl = document.getElementById("reviewBtn");
      const reviewClearFabEl = document.getElementById("reviewClearFab");

      // Clear All 浮动按钮：仅当「处于 Review 模式 且 生词本单词数 > 2」时才出现
      function updateClearFab() {
        if (!reviewClearFabEl) return;
        const show = reviewMode && reviewSet.size > 2;
        reviewClearFabEl.classList.toggle("hidden", !show);
      }

      function setReviewMode(on) {
        reviewMode = !!on;
        reviewBtnEl.classList.toggle("active", reviewMode);
        reviewBtnEl.title = reviewMode
          ? "Review · Wordlist (click to exit)"
          : "Review · Wordlist";
        updateClearFab();
        applyFilters();
      }

      reviewBtnEl.addEventListener("click", () => setReviewMode(!reviewMode));

      /* ── 清空生词本：二次确认（入口在「Phonics」旁的 Clear All 浮动按钮）── */
      const reviewConfirmEl = document.getElementById("reviewClearConfirm");
      const reviewConfirmCountEl = document.getElementById("reviewConfirmCount");

      if (reviewClearFabEl) {
        reviewClearFabEl.addEventListener("click", () => {
          if (!reviewSet.size) return;
          reviewConfirmCountEl.textContent = reviewSet.size;
          reviewConfirmEl.style.display = "flex";
        });
      }
      document
        .getElementById("reviewClearCancel")
        .addEventListener("click", () => {
          reviewConfirmEl.style.display = "none";
        });
      document.getElementById("reviewClearOk").addEventListener("click", () => {
        reviewSet.clear();
        reviewSave();
        reviewConfirmEl.style.display = "none";
        setReviewMode(false); // 清空后自动退出 Review，避免停在空白列表
      });
      reviewConfirmEl.addEventListener("click", (e) => {
        if (e.target === reviewConfirmEl) reviewConfirmEl.style.display = "none";
      });

      /* ═══════════════════════════════════════
   SYLLABLE STRUCTURE (音节结构)
═══════════════════════════════════════ */
      // 词库实际出现的全部音节骨架（16 种，每行按开头辅音数 0/1/2/3 排列）
      const SYLLABLE_SKELS = [
        "V", "VC", "VCC", "VCCC",
        "CV", "CVC", "CVCC", "CVCCC",
        "CCV", "CCVC", "CCVCC", "CCVCCC",
        "CCCV", "CCCVC", "CCCVCC", "CCCVCCC",
      ];
      const SYLLABLE_META = {
        ready: false,
        total: 0, // 有本地音标且可解析出骨架的词数
        nsCount: {}, // 音节数(1..4, 5=5+) -> 词数
        skelWords: {}, // 骨架 -> 至少含一个该骨架音节的词数
        openCount: 0, // 含开音节（V 结尾）的词数
        closedCount: 0, // 含闭音节（C 结尾）的词数
        vceCount: 0, // 词尾为 VCe 魔法-e 的词数
        diphCount: 0, // 含双元音音素的词数
        sig: new Map(), // word(lower) -> { parts, label, vce, diph }
      };

      // IPA 音素解析：双元音/塞擦音按单个音素处理。
      // 注：本词库为英式 IPA（ECDICT），双元音含 əʊ（非美式 oʊ），长音带 ː 记号，
      // 并存在少量旧记法脏字符（є/ε）按元音容错处理。
      const SYL_DIPH = new Set(["eɪ", "aɪ", "ɔɪ", "aʊ", "əʊ", "ɪə", "eə", "ʊə"]);
      const SYL_AFFR = new Set(["tʃ", "dʒ"]);
      const SYL_MONO = new Set("iɪeæɑɔɒoʊuʌəɜɚɝaɛєε".split(""));
      const SYL_CONS = new Set("pbtdkɡfvθðszʃʒhmnŋlrwj".split(""));
      const SYL_ONS2 = new Set([
        "pr","br","tr","dr","kr","gr","fr","θr","ʃr",
        "pl","bl","kl","gl","fl","sl",
        "sp","st","sk","sm","sn","sf",
        "sw","tw","dw","kw","gw","hw",
        "pj","bj","tj","dj","kj","fj","vj","θj","sj","mj","nj","lj","hj",
      ]);
      const SYL_ONS3 = new Set(["spr","spl","str","skr","skl","skw","sfr","stj","skj","spj"]);

      // IPA → 音节骨架数组（如 /əˈbaʊt/ → ["V","CVC"]），失败返回 null
      function ipaSkeleton(ipa) {
        if (!ipa) return null;
        const s = String(ipa).replace(/[ˈˌ\s/]/g, "");
        const toks = [];
        for (let i = 0; i < s.length; ) {
          const two = s.slice(i, i + 2);
          if (SYL_DIPH.has(two)) { toks.push("V"); i += 2; continue; }
          if (SYL_AFFR.has(two)) { toks.push("C"); i += 2; continue; }
          const ch = s[i];
          if (ch === "ː") { i += 1; continue; } // 长音符：跳过，不影响 V/C
          if (SYL_MONO.has(ch)) toks.push("V");
          else if (SYL_CONS.has(ch)) toks.push(ch);
          i += 1;
        }
        const vIdx = [];
        toks.forEach((t, i) => { if (t === "V") vIdx.push(i); });
        if (!vIdx.length) return null;
        const onsOk = (seq) => {
          const L = seq.length;
          if (L === 0) return true;
          if (L === 1) return seq[0] !== "ŋ";
          if (L === 2) return SYL_ONS2.has(seq.join(""));
          if (L === 3) return SYL_ONS3.has(seq.join(""));
          return false;
        };
        const parts = [];
        let onset = toks.slice(0, vIdx[0]);
        vIdx.forEach((vi, k) => {
          const core = "V";
          if (k + 1 < vIdx.length) {
            const mid = toks.slice(vi + 1, vIdx[k + 1]);
            let chosen = 0;
            for (let L = Math.min(3, mid.length); L >= 1; L--) {
              if (onsOk(mid.slice(-L))) { chosen = L; break; }
            }
            let cod = chosen ? mid.slice(0, mid.length - chosen) : mid;
            if (cod.length > 4) { // 长尾辅音保护：多余部分并入下一音节 onset
              const extra = cod.length - 4;
              chosen += extra;
              cod = cod.slice(0, 4);
            }
            parts.push("C".repeat(onset.length) + core + "C".repeat(cod.length));
            onset = chosen ? mid.slice(mid.length - chosen) : [];
          } else {
            const cod = toks.slice(vi + 1);
            parts.push("C".repeat(onset.length) + core + "C".repeat(cod.length));
            onset = [];
          }
        });
        if (onset.length) parts.push("C".repeat(onset.length) + "V");
        return { parts, label: parts.join(".") };
      }

      // 开/闭音节骨架集（按发音结尾：V 结尾=开，C 结尾=闭）
      const SYL_OPEN = new Set(["V", "CV", "CCV", "CCCV"]);
      const SYL_CLOSED = new Set([
        "VC","VCC","VCCC","CVC","CVCC","CVCCC",
        "CCVC","CCVCC","CCVCCC","CCCVC","CCCVCC","CCCVCCC",
      ]);
      // VCe 魔法-e：拼写为「元音字母+辅音字母+e」时，该元音应发的长音。
      // 英式 IPA（ECDICT）带 ː 长音符：e 长音为 iː、u 长音为 uː、o 长音为 əʊ（非美式 oʊ）。
      const VCE_LONG = { a: "eɪ", e: "iː", i: "aɪ", o: "əʊ", u: "uː" };
      const VCE_EX = new Set([
        "are","were","there","where","sure","chore","yore",
        "move","prove","lose","whose","remove",
      ]);
      // 取 IPA 最后一个元音单位（双元音优先，含 ː 长音记号）
      function lastVowelUnit(ipa) {
        let unit = "";
        for (let i = 0; i < ipa.length; i++) {
          const two = ipa.slice(i, i + 2);
          if (SYL_DIPH.has(two)) { unit = two; i += 1; continue; }
          const ch = ipa[i];
          if (SYL_MONO.has(ch)) {
            unit = ipa[i + 1] === "ː" ? ch + "ː" : ch;
          }
        }
        return unit;
      }
      // 严格 VCe 判定：词尾拼写 元音+单辅音+e（该元音前不叠元音字母），
      // 末音节须以辅音收尾（e 不发音、元音后有尾辅音，VC/CVC/CCVC 均可），
      // 且该元音确实发对应长音（英式：e→iː、u→uː、o→əʊ）
      function wordIsVce(wordLower, parts, ipa) {
        const m = /(?<![aeiou])[aeiou][bcdfghjklmnpqrstvwxyz]e$/.exec(wordLower);
        if (!m) return false;
        if (VCE_EX.has(wordLower)) return false;
        if (!parts.length || !parts[parts.length - 1].endsWith("C")) return false;
        const v = lastVowelUnit(ipa);
        const want = VCE_LONG[m[0].charAt(0)];
        return !!want && v === want;
      }

      // 用本地英式 IPA 构建音节索引（幂等，可在音标/词库加载后重复调用）
      function buildSyllableMeta() {
        if (!Object.keys(localIPA).length || !vocab.length) return;
        const m = {
          ready: false, total: 0, nsCount: {}, skelWords: {},
          openCount: 0, closedCount: 0, vceCount: 0, diphCount: 0,
          sig: new Map(),
        };
        vocab.forEach((v) => {
          const rec = localIPA[v.word.toLowerCase()];
          if (!rec) return;
          const ipa = Array.isArray(rec) && rec.length > 1 ? rec[1] : rec;
          const r = ipaSkeleton(ipa);
          if (!r) return;
          m.total += 1;
          const n = r.parts.length;
          m.nsCount[n >= 5 ? 5 : n] = (m.nsCount[n >= 5 ? 5 : n] || 0) + 1;
          const seen = new Set();
          r.parts.forEach((p) => { seen.add(p); });
          seen.forEach((p) => {
            m.skelWords[p] = (m.skelWords[p] || 0) + 1;
          });
          let hasOpen = false, hasClosed = false;
          seen.forEach((p) => {
            if (SYL_OPEN.has(p)) hasOpen = true;
            if (SYL_CLOSED.has(p)) hasClosed = true;
          });
          if (hasOpen) m.openCount += 1;
          if (hasClosed) m.closedCount += 1;
          const ipaClean = String(ipa).replace(/[ˈˌ\s/]/g, "");
          let hasDiph = false;
          for (const d of SYL_DIPH) {
            if (ipaClean.includes(d)) { hasDiph = true; break; }
          }
          if (hasDiph) m.diphCount += 1;
          const vce = wordIsVce(v.word.toLowerCase(), r.parts, ipaClean);
          if (vce) m.vceCount += 1;
          r.vce = vce;
          r.diph = hasDiph;
          m.sig.set(v.word.toLowerCase(), r);
        });
        m.ready = true;
        // 用旧索引的引用替换（词库切换后旧 Map 由 GC 回收）
        SYLLABLE_META.ready = m.ready;
        SYLLABLE_META.total = m.total;
        SYLLABLE_META.nsCount = m.nsCount;
        SYLLABLE_META.skelWords = m.skelWords;
        SYLLABLE_META.openCount = m.openCount;
        SYLLABLE_META.closedCount = m.closedCount;
        SYLLABLE_META.vceCount = m.vceCount;
        SYLLABLE_META.diphCount = m.diphCount;
        SYLLABLE_META.sig = m.sig;
      }

      // 音节筛选状态：激活判定 / 默认焦点 / 文案
      const sylActive = (s) =>
        !!s &&
        (s.nSyl != null ||
          (s.anchors && Object.keys(s.anchors).length > 0) ||
          !!s.vce ||
          !!s.diph);
      function sylDefaultFocus(nSyl) {
        return nSyl != null && nSyl >= 1 && nSyl <= 4 ? "1" : "any";
      }
      // nSyl=1..4 时位置 = 第1..第N 音节；nSyl 不限(或 5+) 时用 首/末/任一 定位
      function sylFocusKeys(s) {
        if (s.nSyl != null && s.nSyl >= 1 && s.nSyl <= 4)
          return Array.from({ length: s.nSyl }, (_, i) => String(i + 1));
        return ["first", "last", "any"];
      }
      function sylValidFocus(s) {
        const keys = sylFocusKeys(s || { nSyl: null });
        let f = (s && s.focus) || "";
        if (!keys.includes(f)) {
          f = s && s.nSyl != null && s.nSyl >= 1 && s.nSyl <= 4 ? "1" : "any";
        }
        if (!keys.includes(f)) f = keys[0];
        return f;
      }
      function sylKeyName(key) {
        if (key === "first") return "First syllable";
        if (key === "last") return "Last syllable";
        if (key === "any") return "Any syllable";
        return `Syllable ${key}`;
      }
      function sylCondLabel(s) {
        if (!sylActive(s)) return "";
        const bits = [];
        if (s.nSyl != null)
          bits.push(s.nSyl === 5 ? "5+ syllables" : `${s.nSyl} syllable(s)`);
        Object.keys(s.anchors || {}).forEach((k) => {
          bits.push(`${sylKeyName(k)}=${s.anchors[k]}`);
        });
        if (s.vce) bits.push("final VCe");
        if (s.diph) bits.push("contains diphthong");
        return bits.join(" · ");
      }
      // 词是否满足音节条件（无本地音标的词不参与）
      function sylWordMatch(s, wordLower) {
        const rec = SYLLABLE_META.sig.get(wordLower);
        if (!rec) return false;
        const parts = rec.parts;
        const ns = parts.length;
        if (s.nSyl != null) {
          if (s.nSyl === 5 ? ns < 5 : ns !== s.nSyl) return false;
        }
        const anchors = s.anchors || {};
        for (const k of Object.keys(anchors)) {
          const skel = anchors[k];
          if (k === "any") { if (!parts.includes(skel)) return false; }
          else if (k === "first") { if (parts[0] !== skel) return false; }
          else if (k === "last") { if (parts[ns - 1] !== skel) return false; }
          else {
            const idx = parseInt(k, 10) - 1;
            if (idx >= ns || parts[idx] !== skel) return false;
          }
        }
        if (s.vce && !rec.vce) return false;
        if (s.diph && !rec.diph) return false;
        return true;
      }
      // 提交音节条件：空条件置 null，然后重筛 + 重绘
      function commitSyllable(next) {
        currentFilter.syllable = sylActive(next) ? next : null;
        applyFilters();
        if (isMobile()) {
          const g = document.getElementById("grid");
          if (g) g.scrollTop = 0;
        }
        renderPhonicsBar();
      }

      // 音节结构页签 UI
      function renderSyllableArea(body) {
        const syl = sylActive(currentFilter.syllable)
          ? currentFilter.syllable
          : null;
        const ready = SYLLABLE_META.ready;
        const num = (n) => (n == null ? "…" : n);
        const wrap = document.createElement("div");
        wrap.className = "syl-area";

        // 引导说明
        const intro = document.createElement("div");
        intro.className = "syl-intro";
        intro.innerHTML =
          "Split words into syllables by <b>pronunciation</b> — V = vowel phoneme, C = consonant phoneme. Syllable count + skeleton combinations describe all <b>" +
          num(ready ? SYLLABLE_META.total : null) +
          "</b> words with a pronunciation";
        wrap.appendChild(intro);

        // ── 音节数 chips ──
        const nsLabel = document.createElement("div");
        nsLabel.className = "syl-label";
        nsLabel.textContent = "Syllable count";
        wrap.appendChild(nsLabel);
        const nsRow = document.createElement("div");
        nsRow.className = "syl-chips";
        const nsOpts = [
          { v: null, label: "Any" },
          { v: 1, label: "1" },
          { v: 2, label: "2" },
          { v: 3, label: "3" },
          { v: 4, label: "4" },
          { v: 5, label: "5+" },
        ];
        nsOpts.forEach(({ v, label }) => {
          const cnt =
            v === null
              ? (ready ? SYLLABLE_META.total : null)
              : SYLLABLE_META.nsCount[v];
          const b = document.createElement("button");
          b.className = "syl-chip" + (syl && syl.nSyl === v ? " active" : "");
          b.innerHTML = `${esc(label)}<span class="num">${num(cnt)}</span>`;
          b.title =
            label === "Any"
              ? "No syllable-count limit"
              : `Only words with ${label === "5+" ? "5 or more" : label + " "}syllable(s)`;
          b.onclick = () => {
            const base = syl
              ? Object.assign({}, syl)
              : { nSyl: null, anchors: {}, focus: "any" };
            if (base.nSyl === v) {
              // 再点一次取消音节数限制
              base.nSyl = null;
              base.anchors = {};
              base.focus = "any";
            } else {
              base.nSyl = v;
              base.anchors = {};
              base.focus = sylDefaultFocus(v);
            }
            commitSyllable(base);
          };
          nsRow.appendChild(b);
        });
        wrap.appendChild(nsRow);

        // ── 音节位置（先点位置，再从下方骨架库选骨架填入）──
        const focus = sylValidFocus(syl);
        const posLabel = document.createElement("div");
        posLabel.className = "syl-label";
        const posLabelTxt = document.createElement("span");
        posLabelTxt.textContent = "Syllable position";
        const posHint = document.createElement("span");
        posHint.className = "syl-hint";
        posHint.textContent =
          "Pick a position → pick a skeleton · click a filled position to clear";
        posLabel.appendChild(posLabelTxt);
        posLabel.appendChild(posHint);
        wrap.appendChild(posLabel);

        const posRow = document.createElement("div");
        posRow.className = "syl-chips";
        sylFocusKeys(syl || { nSyl: null }).forEach((key) => {
          const val = syl && syl.anchors ? syl.anchors[key] : null;
          const b = document.createElement("button");
          b.className =
            "syl-pos-chip" +
            (val ? " syl-set" : "") +
            (focus === key ? " syl-focus" : "");
          b.innerHTML =
            esc(sylKeyName(key)) +
            (val
              ? `<b class="pv">${esc(val)}</b><span class="px">✕</span>`
              : "");
          b.title = val
            ? `Restricted to ${sylKeyName(key)} = ${val} (click to clear)`
            : `Select "${sylKeyName(key)}", then pick a skeleton from the library below`;
          b.onclick = () => {
            const base = syl
              ? Object.assign({}, syl)
              : { nSyl: null, anchors: {}, focus: "any" };
            if (val) {
              const a = Object.assign({}, base.anchors);
              delete a[key];
              base.anchors = a;
            }
            base.focus = key;
            commitSyllable(base);
          };
          posRow.appendChild(b);
        });
        wrap.appendChild(posRow);

        // ── 骨架库：全库 16 种，按 开音节(元音结尾)/闭音节(辅音结尾) 分组 ──
        const skelLabel = document.createElement("div");
        skelLabel.className = "syl-label";
        skelLabel.textContent = "Skeleton library · all 16";
        wrap.appendChild(skelLabel);
        const activeVal = syl && syl.anchors ? syl.anchors[focus] : null;
        const makeSkelChip = (skel) => {
          const cnt = ready ? SYLLABLE_META.skelWords[skel] || 0 : null;
          const b = document.createElement("button");
          b.className = "syl-skel-chip" + (activeVal === skel ? " active" : "");
          b.innerHTML = `${esc(skel)}<span class="num">${num(cnt)}</span>`;
          b.title = `Syllable skeleton ${skel}: ${num(cnt)} word(s) in the library contain it (filled into "${sylKeyName(focus)}")`;
          b.onclick = () => {
            const base = syl
              ? Object.assign({}, syl)
              : { nSyl: null, anchors: {}, focus };
            const a = Object.assign({}, base.anchors || {});
            if (a[focus] === skel) delete a[focus];
            else a[focus] = skel;
            base.anchors = a;
            commitSyllable(base);
          };
          return b;
        };
        const groupBox = (label, color, count, skels) => {
          const box = document.createElement("div");
          box.className = "syl-group";
          const head = document.createElement("div");
          head.className = "syl-group-title";
          head.title = `${label}: ${num(count)} word(s) in the library have at least one such syllable (open/closed are not mutually exclusive — a word may count in both)`;
          head.innerHTML = `<span class="syl-dot" style="background:${color}"></span><span>${esc(label)}</span><span class="num">${num(count)}</span>`;
          box.appendChild(head);
          const g = document.createElement("div");
          g.className = "syl-skel-grid";
          skels.forEach((s) => g.appendChild(makeSkelChip(s)));
          box.appendChild(g);
          return box;
        };
        wrap.appendChild(
          groupBox(
            "Open syllable · ends with a vowel sound",
            "#1D9E75",
            ready ? SYLLABLE_META.openCount : null,
            ["V", "CV", "CCV", "CCCV"],
          ),
        );
        wrap.appendChild(
          groupBox(
            "Closed syllable · ends with a consonant sound",
            "#E24B4A",
            ready ? SYLLABLE_META.closedCount : null,
            [
              "VC","VCC","VCCC","CVC","CVCC","CVCCC",
              "CCVC","CCVCC","CCVCCC","CCCVC","CCCVCC","CCCVCCC",
            ],
          ),
        );

        // ── 拼写层叠加：VCe 魔法-e / 双元音音素（与上方条件 AND 生效）──
        const ovLabel = document.createElement("div");
        ovLabel.className = "syl-label";
        const ovLabelTxt = document.createElement("span");
        ovLabelTxt.textContent = "Spelling-layer overlays";
        const ovHint = document.createElement("span");
        ovHint.className = "syl-hint";
        ovHint.textContent = "VCe: word-final vowel+consonant+e pronounced long";
        ovLabel.appendChild(ovLabelTxt);
        ovLabel.appendChild(ovHint);
        wrap.appendChild(ovLabel);
        const ovRow = document.createElement("div");
        ovRow.className = "syl-chips";
        const ovOpts = [
          {
            key: "vce",
            label: "VCe magic-e",
            cnt: ready ? SYLLABLE_META.vceCount : null,
            tip: "Only words ending in vowel+consonant+e pronounced with the long vowel, e.g. make / time / hope / use / these (come, there, move etc. excluded)",
          },
          {
            key: "diph",
            label: "Diphthong phoneme",
            cnt: ready ? SYLLABLE_META.diphCount : null,
            tip: "Only words with a diphthong phoneme in some syllable (/eɪ aɪ ɔɪ aʊ əʊ ɪə eə ʊə/), e.g. go / boat / now",
          },
        ];
        ovOpts.forEach((o) => {
          const b = document.createElement("button");
          b.className =
            "syl-chip syl-ov-chip" + (syl && syl[o.key] ? " active" : "");
          b.innerHTML = `${esc(o.label)}<span class="num">${num(o.cnt)}</span>`;
          b.title = o.tip;
          b.onclick = () => {
            const base = syl
              ? Object.assign({}, syl)
              : { nSyl: null, anchors: {}, focus: "any" };
            base[o.key] = !base[o.key];
            commitSyllable(base);
          };
          ovRow.appendChild(b);
        });
        wrap.appendChild(ovRow);

        // ── 命中信息条 ──
        if (syl) {
          const ex = filteredVocab.slice(0, 8).map((v) => v.word);
          const hit = document.createElement("div");
          hit.className = "syl-hitbar";
          const info = document.createElement("div");
          info.className = "syl-hit-info";
          const title = document.createElement("div");
          title.className = "syl-hit-title";
          title.innerHTML = `${esc(sylCondLabel(syl))} → <b>${filteredVocab.length}</b> words`;
          info.appendChild(title);
          const exEl = document.createElement("div");
          exEl.className = "syl-examples";
          exEl.textContent = filteredVocab.length ? ex.join(" · ") : "No matching words — try adjusting the conditions";
          exEl.title = exEl.textContent;
          info.appendChild(exEl);
          hit.appendChild(info);
          const reset = document.createElement("button");
          reset.className = "syl-reset";
          reset.textContent = "✕";
          reset.title = "Clear syllable filter";
          reset.onclick = () => {
            currentFilter.syllable = null;
            applyFilters();
            renderPhonicsBar();
          };
          hit.appendChild(reset);
          wrap.appendChild(hit);
        }

        body.appendChild(wrap);
      }

      /* ═══════════════════════════════════════
   PHONICS · Letter-Combination Classification
═══════════════════════════════════════ */
      /* ═══════════════════════════════════════
         ALPHABET SOUNDS · 26 字母发音规则（内容取自 english_alphabet_sounds.html）
         每条规则：[发音, 触发条件, 类型, 拼写正则, 排除正则?, IPA正则?, IPA排除正则?]
         IPA 正则存在时，要求本地英式音标(data/ipa.json)命中；无音标的词不参与该条筛选。
      ═══════════════════════════════════════ */
      const ALPHABET_SOUNDS = [
        ["A", "字母名 /eɪ/", [
          ["/æ/", "重读闭音节（后面有辅音）", "v", "a(?=[bcdfghjklmnpqrstvwxyz])", "a[bcdfghjklmnpqrstvwxyz]+e$", "æ"],
          ["/eɪ/", "开音节 / 结尾不发音e（a-e）", "v", "a(?:[bcdfghjklmnpqrstvwxyz]e$|$)", null, "eɪ"],
          ["/ɑː/", "在 r / ss / sk / st 前", "v", "a(?=r|ss|sk|st)", null, "ɑ"],
          ["/ɔː/", "在 l / ll 前，或 wa- 开头", "v", "^wa|a(?=ll?)", null, "(?:ɔ|ɒ)"],
          ["/ə/", "非重读音节（弱读）", "v", "a", null, "ə"],
          ["/e/", "少数词（any/many）", "v", "a(?=ny\\b)", null, "e"],
        ]],
        ["B", "字母名 /biː/", [
          ["/b/", "一般情况", "c", "b", "(?:mb|bt)$", "b"],
          ["（静音）", "词尾 -mb / -bt", "si", "(?:mb|bt)$", null, null, "b"],
        ]],
        ["C", "字母名 /siː/", [
          ["/k/", "后接 a / o / u、辅音、词尾", "c", "c(?=[aoubcdfghjklmnpqrstvwxyz]|$)", null, "k"],
          ["/s/", "后接 e / i / y", "c", "c(?=[eiy])", null, "s"],
          ["/ʃ/", "后接 ia / ie / io（合成sh）", "sp", "c(?=i[aeo])", null, "ʃ"],
          ["/tʃ/", "个别借词（cello等）", "sp", "c(?=el[a-z])", null, "tʃ"],
        ]],
        ["D", "字母名 /diː/", [
          ["/d/", "一般情况", "c", "d", null, "d"],
          ["/dʒ/", "后接 u + 元音（dh→j 化）", "sp", "d(?=u[aeiou])", null, "dʒ"],
          ["（常弱化/省略）", "-nd / -ld 连读时", "si", "(?:nd|ld)$", null, null, "d"],
        ]],
        ["E", "字母名 /iː/", [
          ["/e/", "重读闭音节", "v", "e(?=[bcdfghjklmnpqrstvwxyz])", "e[bcdfghjklmnpqrstvwxyz]+e$", "e"],
          ["/iː/", "开音节 / 结尾e / ee", "v", "ee|[^aeiouy]e$", null, "iː"],
          ["/ɪ/", "非重读前缀/后缀", "v", "^(?:be|de|re|pre|ex|en|em)|(?:ed|es|en|er|est)$", null, "ɪ"],
          ["/ə/", "非重读音节（弱读，最常见）", "v", "e", null, "ə"],
          ["（静音）", "词尾不发音e（魔法e）", "si", "[^aeiouy]e$", "(?:ee|ye)$", null, "e$"],
        ]],
        ["F", "字母名 /ef/", [
          ["/f/", "一般情况", "c", "f", "^of$", "f"],
          ["/v/", "个别词（of）", "sp", "^of$", null, "v"],
        ]],
        ["G", "字母名 /dʒiː/", [
          ["/ɡ/", "后接 a / o / u、辅音、词尾（硬音）", "c", "g(?=[aoubcdfghjklmnpqrstvwxyz]|$)", "gn", "ɡ"],
          ["/dʒ/", "后接 e / i / y（软音）", "c", "g(?=[eiy])", null, "dʒ"],
          ["/ʒ/", "法语借词（-ge结尾）", "sp", "ge$", null, "ʒ"],
          ["（静音）", "gn 组合中", "si", "gn", null, null, "ɡ"],
        ]],
        ["H", "字母名 /eɪtʃ/", [
          ["/h/", "词首（多数情况）", "c", "^h", "^(?:hour|honest|heir|honou?r|herb)", "h"],
          ["（静音）", "hour/honest/heir 等；或 ch/gh/ph 组合", "si", "^(?:hour|honest|heir|honou?r|herb)|(?:ch|gh|ph)", null, null, "h"],
        ]],
        ["I", "字母名 /aɪ/", [
          ["/ɪ/", "重读闭音节", "v", "i(?=[bcdfghjklmnpqrstvwxyz])", "i[bcdfghjklmnpqrstvwxyz]+e$", "ɪ"],
          ["/aɪ/", "开音节 / 结尾e（i-e）", "v", "i(?:[bcdfghjklmnpqrstvwxyz]e$|$)", null, "aɪ"],
          ["/ɜː/", "在 r 后（ir）", "v", "ir", null, "ɜ"],
          ["/ə/ /ɪ/", "非重读音节", "v", "i", null, "(?:ə|ɪ)"],
        ]],
        ["J", "字母名 /dʒeɪ/", [
          ["/dʒ/", "几乎总是这个音", "c", "j", null, "dʒ"],
          ["/j/或/h/", "少数外来词（西班牙语借词）", "sp", "^jalap", null, "(?:h|j)"],
        ]],
        ["K", "字母名 /keɪ/", [
          ["/k/", "一般情况（a/o/u/辅音前）", "c", "k", "^kn", "k"],
          ["（静音）", "kn- 组合中（k不发音）", "si", "^kn", null, null, "k"],
        ]],
        ["L", "字母名 /el/", [
          ["/l/", "一般情况", "c", "l", "(?:ld|lk|lm)$", "l"],
          ["（常弱化）", "-ld / -lk / -lm 中", "si", "(?:ld|lk|lm)$", null, null, "l"],
        ]],
        ["M", "字母名 /em/", [
          ["/m/", "一般情况", "c", "m", "^mn|mn$", "m"],
          ["（静音）", "mn 词首/词尾（m不发音）", "si", "^mn|mn$", null, null, "m"],
        ]],
        ["N", "字母名 /en/", [
          ["/n/", "一般情况", "c", "n", "n(?=[kg])|mn$", "n"],
          ["/ŋ/", "在 k / g 前（ng同化）", "sp", "n(?=[kg])", null, "ŋ"],
          ["（静音）", "mn 组合中", "si", "mn$", null, null, "n"],
        ]],
        ["O", "字母名 /oʊ/", [
          ["/ɒ/或/ɑː/", "重读闭音节", "v", "o(?=[bcdfghjklmnpqrstvwxyz])", "o[bcdfghjklmnpqrstvwxyz]+e$", "(?:ɒ|ɑ)"],
          ["/oʊ/", "开音节 / 结尾e（o-e）", "v", "o(?:[bcdfghjklmnpqrstvwxyz]e$|$)", null, "əʊ"],
          ["/ʌ/", "部分词（o在m/n/v/th前）", "v", "o(?=[mnv]|th)", null, "ʌ"],
          ["/uː/", "部分词（o→oo）", "v", "^(?:do|who|to|move|lose|prove)$", null, "uː"],
          ["/ə/", "非重读音节", "v", "o", null, "ə"],
        ]],
        ["P", "字母名 /piː/", [
          ["/p/", "一般情况", "c", "p", "^p(?:n|s|t)|ph", "p"],
          ["/f/", "ph 组合（发f）", "sp", "ph", null, "f"],
          ["（静音）", "pn / ps / pt 词首", "si", "^p(?:n|s|t)", null, null, "p"],
        ]],
        ["Q", "字母名 /kjuː/", [
          ["/kw/", "qu 组合（最常见）", "c", "qu", null, "kw"],
          ["/k/", "个别法语借词（q单独）", "sp", "q(?!u)", null, "k"],
        ]],
        ["R", "字母名 /ɑːr/", [
          ["/r/", "一般情况（卷舌，不颤）", "c", "r", null, "r"],
          ["（改变前元音）", "ar/er/ir/or/ur 中", "sp", "[aeiou]r", null, "(?:ɑː|ɜː|ɔː|əː)"],
        ]],
        ["S", "字母名 /es/", [
          ["/s/", "词首/清辅音旁/双写ss", "c", "^s|ss|s(?=[ptkfθ])", null, "s"],
          ["/z/", "元音间/词尾浊音后/复数-s", "c", "[aeiou]s[aeiou]|s$", null, "z"],
          ["/ʃ/", "后接 h→sh；或 -sion/-ssion", "sp", "sh|ssi?on", null, "ʃ"],
          ["/ʒ/", "-sion（浊化）", "sp", "sion", null, "ʒ"],
          ["（静音）", "isle/island 等", "si", "^isl", null, null, "s"],
        ]],
        ["T", "字母名 /tiː/", [
          ["/t/", "一般情况", "c", "t", "tion|tial|ture|tual|th", "t"],
          ["/ʃ/", "ti + 元音（-tion/-tial）", "sp", "ti(?=[aeiou])", null, "ʃ"],
          ["/tʃ/", "tu + 元音（-ture/-tual）", "sp", "tu(?=[aeiou])", null, "tʃ"],
          ["/ð/", "th 浊音（代词/虚词）", "sp", "th", null, "ð"],
          ["/θ/", "th 清音（实词）", "sp", "th", null, "θ"],
          ["（闪音/弱化）", "美式 t 在元音间", "si", "[aeiou]t[aeiou]", null, "t"],
        ]],
        ["U", "字母名 /juː/", [
          ["/ʌ/", "重读闭音节", "v", "u(?=[bcdfghjklmnpqrstvwxyz])", "u[bcdfghjklmnpqrstvwxyz]+e$", "ʌ"],
          ["/juː/或/uː/", "开音节 / 结尾e", "v", "u(?:[bcdfghjklmnpqrstvwxyz]e$|$)", null, "(?:juː|uː)"],
          ["/ɜː/", "在 r 后（ur）", "v", "ur", null, "ɜː"],
          ["/ʊ/", "部分词（u→oo短）", "v", "u(?=[tdsfkp]|sh)", null, "ʊ"],
        ]],
        ["V", "字母名 /viː/", [
          ["/v/", "几乎总是（上齿咬下唇）", "c", "v", null, "v"],
          ["⚠中式易错", "常被误读成 w / f", "sp", "v", null, "v"],
        ]],
        ["W", "字母名 /ˈdʌbljuː/", [
          ["/w/", "词首（元音前）", "c", "^w(?=[aeiou])", "^who", "w"],
          ["（静音）", "wr / wh(o) / 词尾aw等", "si", "^wr|^wh(?=o)|(?:aw|ow)$", null, null, "w"],
          ["/uː/或/əʊ/", "作元音（与a/o组合）", "v", "(?:ow|aw)", null, "(?:əʊ|aʊ|uː)"],
        ]],
        ["X", "字母名 /eks/", [
          ["/ks/", "词尾/辅音前（最常见）", "c", "x(?=[bcdfghjklmnpqrstvwxyz]|$)", null, "ks"],
          ["/ɡz/", "重音在x后一音节（ex-）", "sp", "ex(?=[aeiou])", null, "ɡˈ?z"],
          ["/z/", "词首（xyl-等，罕见）", "sp", "^xy"],
        ]],
        ["Y", "字母名 /waɪ/", [
          ["/j/", "词首作辅音", "c", "^y", null, "j"],
          ["/aɪ/", "词尾/开音节作元音", "v", "y$", null, "aɪ"],
          ["/i/", "多音节词尾作元音", "v", "y$", null, "ɪ"],
          ["/ɪ/", "部分词（闭音节）", "v", "y(?=[bcdfghjklmnpqrstvwxyz])", null, "ɪ"],
        ]],
        ["Z", "字母名 /zed/或/ziː/", [
          ["/z/", "一般情况（美式）", "c", "z", null, "z"],
          ["/s/", "英式部分词/某些后缀", "sp", "z", null, "s"],
        ]],
      ];

      const PHONICS_GROUPS = [
        {
          id: "short-vowel", label: "Short Vowels", rows: [
            ["[æ]", ["a"]],
            ["[ɛ]", ["e", "ea"]],
            ["[ɪ]", ["i", "y"]],
            ["[ɒ]", ["o"]],
            ["[ə]", ["o", "u"]],
          ],
        },
        {
          id: "long-vowel", label: "Long Vowels", rows: [
            ["[ɑ]", ["o"]],
            ["[ʌ]", ["u", "o", "oo", "ou"]],
            ["[ʊ]", ["u", "oo"]],
            ["[ɔ]", ["al", "au", "aw"]],
            ["[e]", ["a_e", "ai", "ay", "eigh"]],
            ["[i]", ["ea", "e_e", "ee", "ei", "ie", "ey"]],
            ["[aɪ]", ["i_e", "ie", "igh", "y"]],
            ["[o]", ["oa", "oe", "o_e", "ow"]],
            ["[u]", ["ew", "ue", "u_e", "ui", "oo"]],
          ],
        },
        {
          id: "mono-long", label: "Long Vowels", rows: [
            ["[i:]", ["ee", "ea", "e_e", "ie", "ei", "ey"]],
            ["[ɑ:]", ["ar", "are", "al", "au", "aw"]],
            ["[ɔ:]", ["or", "oar", "oor", "ore", "our", "al", "au", "aw"]],
            ["[u:]", ["oo", "u_e", "ue", "ui", "ew", "ou"]],
            ["[ɜ:]", ["ir", "ur", "er", "ear", "or", "yr"]],
          ],
        },
        {
          id: "mono-short", label: "Short Vowels", rows: [
            ["[ʌ]", ["u", "o", "oo", "ou", "oe"]],
            ["[ɪ]", ["i", "y", "e", "u", "ui"]],
            ["[ʊ]", ["oo", "u", "oul"]],
            ["[ə]", ["a", "e", "i", "o", "u", "ou"]],
            ["[ɒ]", ["o", "a", "al"]],
            ["[e]", ["e", "ea", "a", "ai", "ie"]],
            ["[æ]", ["a", "ai"]],
          ],
        },
        {
          id: "mono-dip", label: "Diphthongs", rows: [
            ["[eɪ]", ["a", "a_e", "ai", "ay", "eigh", "ey", "ea"]],
            ["[aɪ]", ["i", "i_e", "ie", "igh", "y", "eye", "uy"]],
            ["[ɔɪ]", ["oi", "oy"]],
            ["[aʊ]", ["ou", "ow"]],
            ["[əʊ]", ["o", "o_e", "oa", "oe", "ow"]],
            ["[ɪə]", ["ear", "eer", "ier", "ia"]],
            ["[eə]", ["air", "are", "ear", "eir", "ere", "aire", "ayer"]],
            ["[ʊə]", ["oor", "oure", "our", "ure"]],
          ],
        },
        {
          id: "voiceless", label: "Voiceless Consonants", rows: [
            ["[p]", ["p", "pp"]],
            ["[t]", ["t", "tt", "ed"]],
            ["[k]", ["c", "k", "ck", "ch", "que"]],
            ["[f]", ["f", "ff"]],
            ["[θ]", ["th"]],
            ["[s]", ["s", "ss", "se", "sc", "ce", "ci", "cy"]],
            ["[ʃ]", ["sh", "ti", "c", "s", "ss", "ch"]],
            ["[tʃ]", ["ch", "tch", "tu"]],
            ["[tr]", ["tr"]],
            ["[ts]", ["ts"]],
          ],
        },
        {
          id: "voiced", label: "Voiced Consonants", rows: [
            ["[b]", ["b", "bb"]],
            ["[d]", ["d", "dd"]],
            ["[g]", ["g", "gg", "gh", "gu"]],
            ["[v]", ["v", "ve", "f"]],
            ["[ð]", ["th"]],
            ["[z]", ["z", "zz", "s", "se", "ss"]],
            ["[ʒ]", ["si", "su"]],
            ["[dʒ]", ["j", "ge", "gi", "gy", "dge"]],
            ["[dr]", ["dr"]],
            ["[dz]", ["ds"]],
          ],
        },
        {
          id: "semi-voiced", label: "Semi-voiced Consonants", rows: [
            ["[h]", ["h"]],
            ["[r]", ["r", "rr", "wr", "rh"]],
          ],
        },
        {
          id: "semivowel", label: "Semivowels", rows: [
            ["[w]", ["w", "wh"]],
            ["[j]", ["y"]],
          ],
        },
        {
          id: "nasal", label: "Nasals", rows: [
            ["[m]", ["m", "mm"]],
            ["[n]", ["n", "nn"]],
            ["[ŋ]", ["ng", "nk"]],
          ],
        },
        {
          id: "lateral", label: "Lateral", rows: [
            ["[l]", ["l", "ll"]],
          ],
        },
        {
          id: "vowel-r", label: "Vowel + r", rows: [
            ["[ɑr]", ["ar"]],
            ["[ɜ]", ["er", "ir", "or", "ur"]],
            ["[ɒr]", ["ar", "er"]],
            ["[ɔr]", ["ar"]],
          ],
        },
        {
          id: "other-vowel-r", label: "Other Vowel + r", rows: [
            ["[ɛr]", ["air", "are", "ear", "ere"]],
            ["[ɪr]", ["ear", "ere", "eer"]],
            ["[or]", ["oor", "ore", "our"]],
          ],
        },
        {
          id: "special", label: "Special Vowel Combos", rows: [
            ["[aʊ]", ["ou", "ow"]],
            ["[ɔɪ]", ["oi", "oy"]],
          ],
        },
      ];

      // Combo-button count per sub-category (static, computed once)
      const phonicsCatCounts = {};
      PHONICS_GROUPS.forEach((g) => {
        phonicsCatCounts[g.id] = g.rows.reduce(
          (n, [, combos]) => n + combos.length,
          0,
        );
      });

      // Main sections, sub-categories shown side by side; cols = grid column count
      const PHONICS_SECTIONS = [
        { id: "vowel", label: "Vowels", groups: ["short-vowel", "long-vowel"], cols: 2 },
        { id: "mono-diphthong", label: "Single & Double Vowels", groups: ["mono-long", "mono-short", "mono-dip"], cols: 2 },
        { id: "consonant", label: "Consonants", groups: ["voiceless", "voiced", "semi-voiced", "semivowel", "nasal", "lateral"], cols: 2 },
        {
          id: "special-vowel",
          label: "Special Vowel Forms",
          groups: ["vowel-r", "other-vowel-r", "special"],
          cols: 3,
        },
        { id: "syllable", label: "Syllables", groups: [], cols: 1 },
        { id: "alphabet-sounds", label: "Alphabet Sounds", groups: [], cols: 1 },
      ];
      const phonicsSectionCounts = {};
      PHONICS_SECTIONS.forEach((s) => {
        if (s.id === "syllable") {
          phonicsSectionCounts[s.id] = SYLLABLE_SKELS.length;
          return;
        }
        if (s.id === "alphabet-sounds") {
          phonicsSectionCounts[s.id] = ALPHABET_SOUNDS.reduce(
            (n, g) => n + g[2].length, 0);
          return;
        }
        phonicsSectionCounts[s.id] = s.groups.reduce(
          (n, gid) => n + (phonicsCatCounts[gid] || 0),
          0,
        );
      });

      // Expanded main section id; default to Vowels
      let phonicsSection = "vowel";

      // Collapsed sub-category ids
      const collapsedSubcats = new Set();

      // combo → RegExp (cached)
      // Rule: combos containing "_" are "magic-e" pairs, e.g. a_e → a + one letter + e; others are plain substrings
      const phonicsRegexCache = {};
      function phonicsRegex(combo) {
        if (phonicsRegexCache[combo]) return phonicsRegexCache[combo];
        let src;
        if (combo.includes("_")) {
          src = combo.replace(/_/g, "[a-z]");
        } else {
          src = combo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }
        const re = new RegExp(src, "i");
        phonicsRegexCache[combo] = re;
        return re;
      }

      // Count words in the current vocab containing a combo
      function phonicsCount(combo) {
        const re = phonicsRegex(combo);
        return vocab.reduce((n, v) => n + (re.test(v.word) ? 1 : 0), 0);
      }

      /* ── Alphabet Sounds：拼写 + 本地英式音标的规则判定与全库计数 ── */
      const asReCache = {};
      function asRe(src) {
        if (!asReCache[src]) asReCache[src] = new RegExp(src, "i");
        return asReCache[src];
      }
      function asRuleTest(r, w, p) {
        if (!asRe(r[3]).test(w)) return false;
        if (r[4] && asRe(r[4]).test(w)) return false;
        if (r[5] && (!p || !asRe(r[5]).test(p))) return false;
        if (r[6] && p && asRe(r[6]).test(p)) return false;
        return true;
      }
      function asWordMatch(rule, wordLower) {
        const w = String(wordLower).toLowerCase();
        return asRuleTest(rule, w, localIPA[w] || "");
      }
      // 全库命中数缓存：随 vocab / localIPA 引用变化而失效
      let asCountCache = null, asCacheVocab = null, asCacheIPA = null;
      function asCounts() {
        if (asCountCache && asCacheVocab === vocab && asCacheIPA === localIPA)
          return asCountCache;
        const map = new Map();
        ALPHABET_SOUNDS.forEach(([, , rules]) =>
          rules.forEach((r) => map.set(r, 0)));
        vocab.forEach((v) => {
          const w = String(v.word).toLowerCase();
          const p = localIPA[w] || "";
          ALPHABET_SOUNDS.forEach(([, , rules]) =>
            rules.forEach((r) => {
              if (asRuleTest(r, w, p)) map.set(r, map.get(r) + 1);
            }));
        });
        asCountCache = map;
        asCacheVocab = vocab;
        asCacheIPA = localIPA;
        return map;
      }
      // 少数条件（弱读定位、连读弱化、教学提示）无法由拼写+音标精确判定，标为近似
      const AS_APPROX = new Set([
        "A|/ə/", "E|/ə/", "I|/ə/ /ɪ/", "O|/ə/",
        "D|（常弱化/省略）", "L|（常弱化）", "R|（改变前元音）",
        "T|（闪音/弱化）", "H|（静音）", "V|⚠中式易错", "X|/z/"
      ]);
      const AS_TAGS = { v: "元音", c: "辅音", sp: "特殊/组合", si: "静音" };

      // OR-regex over all combos of a sub-category
      const phonicsGroupRegexCache = {};
      function phonicsGroupRegex(catId) {
        if (phonicsGroupRegexCache[catId])
          return phonicsGroupRegexCache[catId];
        const group = PHONICS_GROUPS.find((g) => g.id === catId);
        const uniq = [];
        group.rows.forEach(([, combos]) =>
          combos.forEach((c) => {
            if (!uniq.includes(c)) uniq.push(c);
          }),
        );
        const src = uniq
          .map((c) =>
            c.includes("_")
              ? c.replace(/_/g, "[a-z]")
              : c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
          )
          .join("|");
        const re = new RegExp(src, "i");
        phonicsGroupRegexCache[catId] = re;
        return re;
      }

      /* ── Alphabet Sounds 页签：A-Z 导航 + 26 字母 × 84 条发音规则 ── */
      function renderAlphabetSoundsArea(body) {
        const cf = currentFilter.alphabetSound;
        const counts = asCounts();
        const wrap = document.createElement("div");
        wrap.className = "as-area";

        const intro = document.createElement("div");
        intro.className = "as-intro";
        intro.innerHTML =
          "26 letters · <b>84</b> pronunciation rules · click any row to filter the word list. " +
          '<span class="as-hint">Count = words matched by spelling + local British IPA; ~ marks approximate rules.</span>';
        wrap.appendChild(intro);

        const nav = document.createElement("div");
        nav.className = "as-nav";
        ALPHABET_SOUNDS.forEach(([L]) => {
          const b = document.createElement("button");
          b.className = "as-nav-btn" + (cf && cf.L === L ? " active" : "");
          b.type = "button";
          b.textContent = L;
          b.title = "Jump to " + L;
          b.onclick = () => {
            const card = wrap.querySelector('[data-as-letter="' + L + '"]');
            if (!card) return;
            card.scrollIntoView({ behavior: "smooth", block: "nearest" });
            card.classList.add("as-flash");
            setTimeout(() => card.classList.remove("as-flash"), 900);
          };
          nav.appendChild(b);
        });
        wrap.appendChild(nav);

        ALPHABET_SOUNDS.forEach(([L, name, rules]) => {
          const card = document.createElement("div");
          card.className = "as-card";
          card.dataset.asLetter = L;
          const head = document.createElement("div");
          head.className = "as-card-head";
          head.innerHTML =
            '<span class="as-letter">' + esc(L) + "</span>" +
            '<span class="as-name">' + esc(name) + "</span>" +
            '<span class="as-rule-count">' + rules.length + "</span>";
          card.appendChild(head);

          const list = document.createElement("div");
          list.className = "as-list";
          rules.forEach((r) => {
            const isActive = !!(cf && cf.rule === r);
            const cnt = isActive ? filteredVocab.length : counts.get(r);
            const approx = AS_APPROX.has(L + "|" + r[0]);
            const row = document.createElement("button");
            row.className = "as-row" + (isActive ? " active" : "");
            row.type = "button";
            row.dataset.asKey = L + "|" + r[0];
            row.title = esc(r[0]) + " · " + esc(r[1]) + " · " + cnt + " words";
            row.innerHTML =
              '<span class="as-sound">' + esc(r[0]) + "</span>" +
              '<span class="as-tag as-tag-' + esc(r[2]) + '">' +
              (AS_TAGS[r[2]] || esc(r[2])) + "</span>" +
              '<span class="as-cond">' + esc(r[1]) + "</span>" +
              '<span class="as-num">' + (approx ? "~" : "") + cnt + "</span>";
            row.onclick = () => {
              const st = body.scrollTop;
              currentFilter.alphabetSound = isActive
                ? null
                : { L: L, s: r[0], c: r[1], t: r[2], rule: r };
              applyFilters();
              renderPhonicsBar();
              const nb = document.getElementById("phonicsPanelBody");
              if (nb) nb.scrollTop = st;
              if (isMobile()) document.getElementById("grid").scrollTop = 0;
            };
            list.appendChild(row);
          });
          card.appendChild(list);
          wrap.appendChild(card);
        });

        body.appendChild(wrap);
      }

      function renderPhonicsBar() {
        const body = document.getElementById("phonicsPanelBody");
        if (!body) return;
        body.innerHTML = "";

        const catRow = document.createElement("div");
        catRow.className = "phonics-cat-row";

        // Three main-section tabs
        PHONICS_SECTIONS.forEach((s) => {
          const btn = document.createElement("button");
          btn.className =
            "phonics-chip" +
            (phonicsSection === s.id ? " active" : "");
          btn.innerHTML =
            `${esc(s.label)} ` +
            `<span class="pc-cat-count">${phonicsSectionCounts[s.id]}</span>`;
          btn.title = `Show letter combinations of "${s.label}"`;
          btn.onclick = () => {
            phonicsSection = phonicsSection === s.id ? null : s.id;
            renderPhonicsBar();
          };
          catRow.appendChild(btn);
        });

        // Clear-filter button (letter-combination / syllable / alphabet-sounds shared)
        if (currentFilter.phonics || sylActive(currentFilter.syllable) || currentFilter.alphabetSound) {
          const clear = document.createElement("button");
          clear.className = "phonics-chip phonics-clear";
          clear.textContent = "✕ Clear";
          clear.title = "Clear the phonics, syllable and alphabet-sound filters";
          clear.onclick = () => {
            currentFilter.phonics = null;
            currentFilter.syllable = null;
            currentFilter.alphabetSound = null;
            phonicsSection = null;
            collapsedSubcats.clear();
            applyFilters();
            renderPhonicsBar();
          };
          catRow.appendChild(clear);
        }

        body.appendChild(catRow);

        // Expanded section: sub-categories side by side
        const section = PHONICS_SECTIONS.find((s) => s.id === phonicsSection);
        if (section && section.id === "syllable") {
          renderSyllableArea(body);
        } else if (section && section.id === "alphabet-sounds") {
          renderAlphabetSoundsArea(body);
        } else if (section) {
          const area = document.createElement("div");
          area.className = "phonics-section-area";
          area.dataset.cols = section.cols || 2;

          section.groups.forEach((gid) => {
            const group = PHONICS_GROUPS.find((g) => g.id === gid);
            if (!group) return;
            const col = document.createElement("div");
            col.className = "phonics-subcat-col";

            // Sub-category title: click = filter whole category; ▾ = collapse/expand combos
            const isWhole =
              currentFilter.phonics &&
              currentFilter.phonics.whole &&
              currentFilter.phonics.catId === gid;
            const title = document.createElement("div");
            title.className =
              "phonics-subcat-title" + (isWhole ? " active" : "");
            title.title = "Click to filter all words of this category";
            title.innerHTML =
              `<span class="psc-label">${esc(group.label)}</span>` +
              `<span class="psc-count">${phonicsCatCounts[gid]}</span>`;
            const arrow = document.createElement("button");
            arrow.className = "psc-arrow" + (collapsedSubcats.has(gid) ? "" : " open");
            arrow.textContent = collapsedSubcats.has(gid) ? "▸" : "▾";
            arrow.title = collapsedSubcats.has(gid)
              ? "Show combo buttons"
              : "Hide combo buttons";
            arrow.onclick = (e) => {
              e.stopPropagation();
              if (collapsedSubcats.has(gid)) collapsedSubcats.delete(gid);
              else collapsedSubcats.add(gid);
              renderPhonicsBar();
            };
            title.appendChild(arrow);
            title.onclick = () => {
              currentFilter.phonics = {
                catId: gid,
                category: group.label,
                whole: true,
              };
              applyFilters();
              renderPhonicsBar();
              if (isMobile())
                document.getElementById("grid").scrollTop = 0;
            };
            col.appendChild(title);

            // Sub-category body: combos grouped by sound (table-style rows)
            if (!collapsedSubcats.has(gid)) {
              const body2 = document.createElement("div");
              body2.className = "phonics-subcat-body";
              group.rows.forEach(([sound, combos]) => {
                const row = document.createElement("div");
                row.className = "phonics-sound-row";

                // Sound badge: marked once for the whole group
                const badge = document.createElement("span");
                badge.className =
                  "phonics-sound-badge" +
                  (currentFilter.phonics &&
                  currentFilter.phonics.sound === sound &&
                  !currentFilter.phonics.whole
                    ? " active"
                    : "");
                badge.textContent = sound;
                badge.title = `Sound ${sound} · click a combo button below to filter`;
                row.appendChild(badge);

                // Combo buttons under this sound: each filters independently
                const combosWrap = document.createElement("div");
                combosWrap.className = "phonics-sound-combos";
                combos.forEach((combo) => {
                  const isActive =
                    currentFilter.phonics &&
                    currentFilter.phonics.combo === combo;
                  const btn = document.createElement("button");
                  btn.className =
                    "phonics-combo-btn" + (isActive ? " active" : "");
                  const cnt = isActive
                    ? filteredVocab.length
                    : phonicsCount(combo);
                  btn.innerHTML =
                    `<span class="pc-combo">${esc(combo)}</span>` +
                    `<span class="pc-count">${cnt}</span>`;
                  btn.title = `Combo ${combo} · sound ${sound} · ${cnt} words`;
                  btn.onclick = () => {
                    if (isActive) {
                      currentFilter.phonics = null;
                    } else {
                      currentFilter.phonics = {
                        combo,
                        sound,
                        category: group.label,
                        catId: group.id,
                      };
                    }
                    applyFilters();
                    renderPhonicsBar();
                    if (isMobile())
                      document.getElementById("grid").scrollTop = 0;
                  };
                  combosWrap.appendChild(btn);
                });
                row.appendChild(combosWrap);
                body2.appendChild(row);
              });
              col.appendChild(body2);
            }

            area.appendChild(col);
          });
          body.appendChild(area);
        }

        updatePhonicsFab();
      }

      /* ── Floating panel: toggle / drag / position memory ── */
      function updatePhonicsFab() {
        const fab = document.getElementById("phonicsFab");
        if (!fab) return;
        const label = fab.querySelector(".fab-label");
        const s = currentFilter.syllable;
        const p = currentFilter.phonics;
        if (sylActive(s)) {
          const cond = sylCondLabel(s);
          label.textContent = cond ? `Syllable · ${cond}` : "Syllables";
          label.title = cond;
          fab.classList.add("active");
        } else if (currentFilter.alphabetSound) {
          const as = currentFilter.alphabetSound;
          label.textContent = `${as.L} · ${as.s}`;
          label.title = `${as.s} · ${as.c}`;
          fab.classList.add("active");
        } else if (p) {
          label.textContent = p.whole ? p.category : `${p.combo} · ${p.sound}`;
          fab.classList.add("active");
        } else {
          label.textContent = "Phonics";
          fab.classList.remove("active");
        }
      }

      function initPhonicsPanel() {
        const bar = document.getElementById("phonicsBar");
        const head = document.getElementById("phonicsPanelHead");
        const closeBtn = document.getElementById("phonicsPanelClose");
        const fab = document.getElementById("phonicsFab");
        if (!bar || !head || !closeBtn || !fab) return;

        // Restore last drag position
        try {
          const saved = localStorage.getItem("phonicsPanelPos");
          if (saved) {
            const { left, top } = JSON.parse(saved);
            if (typeof left === "number" && typeof top === "number") {
              bar.style.left = left + "px";
              bar.style.top = top + "px";
              bar.style.right = "auto";
            }
          }
        } catch (e) {
          /* ignore */
        }

        // Restore last size
        try {
          const saved = localStorage.getItem("phonicsPanelSize");
          if (saved) {
            const { width, height } = JSON.parse(saved);
            if (typeof width === "number" && width >= 320)
              bar.style.width = width + "px";
            if (typeof height === "number" && height >= 240)
              bar.style.height = height + "px";
          }
        } catch (e) {
          /* ignore */
        }

        // Open / close
        const clampPos = () => {
          const w = bar.offsetWidth;
          const h = bar.offsetHeight;
          let l = bar.offsetLeft;
          let t = bar.offsetTop;
          if (l + w > window.innerWidth)
            l = Math.max(0, window.innerWidth - w);
          if (t + h > window.innerHeight)
            t = Math.max(0, window.innerHeight - h);
          if (l !== bar.offsetLeft || t !== bar.offsetTop) {
            bar.style.left = l + "px";
            bar.style.top = t + "px";
          }
        };
        const setOpen = (open) => {
          bar.classList.toggle("open", open);
          if (open) clampPos();
          fab.title = open ? "Close phonics panel" : "Open phonics panel";
        };
        fab.addEventListener("click", () =>
          setOpen(!bar.classList.contains("open")),
        );
        closeBtn.addEventListener("click", () => setOpen(false));

        // Drag panel by its header
        let drag = null;
        head.addEventListener("pointerdown", (e) => {
          if (e.target.closest(".phonics-panel-close")) return;
          drag = {
            x: e.clientX,
            y: e.clientY,
            l: bar.offsetLeft,
            t: bar.offsetTop,
          };
          head.setPointerCapture(e.pointerId);
        });
        head.addEventListener("pointermove", (e) => {
          if (!drag) return;
          const l = Math.min(
            Math.max(drag.l + e.clientX - drag.x, 0),
            window.innerWidth - bar.offsetWidth,
          );
          const t = Math.min(
            Math.max(drag.t + e.clientY - drag.y, 0),
            window.innerHeight - bar.offsetHeight,
          );
          bar.style.left = l + "px";
          bar.style.top = t + "px";
          bar.style.right = "auto";
        });
        const endDrag = () => {
          if (!drag) return;
          drag = null;
          try {
            localStorage.setItem(
              "phonicsPanelPos",
              JSON.stringify({ left: bar.offsetLeft, top: bar.offsetTop }),
            );
          } catch (e) {
            /* ignore */
          }
        };
        head.addEventListener("pointerup", endDrag);
        head.addEventListener("pointercancel", endDrag);

        // 8-way resize handles
        const MIN_W = 320;
        const MIN_H = 260;
        let resize = null;
        const resizeHandles = bar.querySelectorAll(".ph-resize[data-dir]");
        resizeHandles.forEach((h) => {
          const dir = h.dataset.dir;
          h.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            h.classList.add("resizing");
            bar.classList.add("resizing-panel");
            resize = {
              dir,
              x: e.clientX,
              y: e.clientY,
              l: bar.offsetLeft,
              t: bar.offsetTop,
              w: bar.offsetWidth,
              h: bar.offsetHeight,
            };
            h.setPointerCapture(e.pointerId);
          });
          h.addEventListener("pointermove", (e) => {
            if (!resize || resize.dir !== dir) return;
            const dx = e.clientX - resize.x;
            const dy = e.clientY - resize.y;
            let l = resize.l;
            let t = resize.t;
            let w = resize.w;
            let h = resize.h;
            if (dir.includes("e")) {
              w = resize.w + dx;
            } else if (dir.includes("w")) {
              w = resize.w - dx;
              l = resize.l + dx;
              if (l < 0) {
                l = 0;
                w = resize.w + resize.l;
              }
            }
            if (dir.includes("s")) {
              h = resize.h + dy;
            } else if (dir.includes("n")) {
              h = resize.h - dy;
              t = resize.t + dy;
              if (t < 0) {
                t = 0;
                h = resize.h + resize.t;
              }
            }
            w = Math.min(Math.max(w, MIN_W), window.innerWidth - 24);
            h = Math.min(Math.max(h, MIN_H), window.innerHeight - 24);
            if (l + w > window.innerWidth)
              l = Math.max(0, window.innerWidth - w);
            if (t + h > window.innerHeight)
              t = Math.max(0, window.innerHeight - h);
            bar.style.left = l + "px";
            bar.style.top = t + "px";
            bar.style.width = w + "px";
            bar.style.height = h + "px";
            bar.style.right = "auto";
          });
          const endResize = () => {
            if (!resize || resize.dir !== dir) return;
            resize = null;
            h.classList.remove("resizing");
            bar.classList.remove("resizing-panel");
            try {
              localStorage.setItem(
                "phonicsPanelPos",
                JSON.stringify({ left: bar.offsetLeft, top: bar.offsetTop }),
              );
              localStorage.setItem(
                "phonicsPanelSize",
                JSON.stringify({
                  width: bar.offsetWidth,
                  height: bar.offsetHeight,
                }),
              );
            } catch (err) {
              /* ignore */
            }
          };
          h.addEventListener("pointerup", endResize);
          h.addEventListener("pointercancel", endResize);
        });

        updatePhonicsFab();
      }

      /* ═══════════════════════════════════════
   ONBOARDING
═══════════════════════════════════════ */
      if (!localStorage.getItem("vocab-onboarded")) {
        document.getElementById("onboardOverlay").style.display = "flex";
      }
      document
        .getElementById("onboardDismiss")
        .addEventListener("click", () => {
          document.getElementById("onboardOverlay").style.display = "none";
          localStorage.setItem("vocab-onboarded", "1");
        });

      /* ═══════════════════════════════════════
   SKELETON
═══════════════════════════════════════ */
      function showSkeletons(n = 12) {
        document.getElementById("grid").innerHTML = Array(n)
          .fill(
            `<div class="skeleton">
            <div class="skeleton-line title"></div>
            <div class="skeleton-line sub"></div>
            <div class="skeleton-line sub2"></div>
        </div>`,
          )
          .join("");
      }

      /* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
window.addEventListener("load", () => {
  // 1. 先显示骨架屏
  if (typeof showSkeletons === "function") showSkeletons();

  // 1.5 初始化自然发音浮动面板（此时 DOM 已就绪，词库异步加载后计数会再刷新）
  initPhonicsPanel();
  renderPhonicsBar();

  // 1.6 搜索框
  const searchInput = document.getElementById("searchInput");
  const searchClear = document.getElementById("searchClear");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentFilter.search = e.target.value.trim().toLowerCase();
      searchClear.style.display = e.target.value ? "flex" : "none";
      applyFilters();
    });
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      currentFilter.search = "";
      searchClear.style.display = "none";
      applyFilters();
      searchInput.focus();
    });
  }

  // 1.7 移动端搜索：收成图标 → 点击整行展开 → 返回箭头收起（保留文字与筛选）
  const mobileSearchBtn = document.getElementById("mobileSearchBtn");
  const searchCollapse = document.getElementById("searchCollapse");
  if (mobileSearchBtn && searchCollapse && searchInput) {
    const syncSearchIcon = () => {
      mobileSearchBtn.classList.toggle(
        "filter-on",
        !!currentFilter.search && !document.body.classList.contains("search-expanded")
      );
    };
    mobileSearchBtn.addEventListener("click", () => {
      document.body.classList.add("search-expanded");
      syncSearchIcon();
      searchInput.focus();
    });
    searchCollapse.addEventListener("click", () => {
      document.body.classList.remove("search-expanded");
      searchInput.blur();
      syncSearchIcon();
    });
    searchInput.addEventListener("input", syncSearchIcon);
    searchClear.addEventListener("click", syncSearchIcon);
  }

  // 1.8 桌面 POS 行翻页箭头：仅单排布局且词性真的放不下时显示
  // 右箭头在词性行上方（不遮挡），滚到最右隐藏；左箭头浮在行左侧，滚回起点后隐藏
  const posScrollRight = document.getElementById("posScrollRight");
  const posScrollLeft = document.getElementById("posScrollLeft");
  const topBarPosEl = document.getElementById("topBarPos");
  if (posScrollRight && posScrollLeft && topBarPosEl) {
    const updatePosArrow = () => {
      const overflow = topBarPosEl.scrollWidth - topBarPosEl.clientWidth > 8;
      const atEnd =
        topBarPosEl.scrollLeft + topBarPosEl.clientWidth >= topBarPosEl.scrollWidth - 8;
      const atStart = topBarPosEl.scrollLeft <= 8;
      posScrollRight.classList.toggle("show", overflow && !atEnd);
      posScrollLeft.classList.toggle("show", overflow && !atStart);
    };
    const posPage = (dir) => {
      const step = Math.max(120, topBarPosEl.clientWidth * 0.7);
      topBarPosEl.scrollBy({ left: dir * step, behavior: "smooth" });
    };
    posScrollRight.addEventListener("click", () => posPage(1));
    posScrollLeft.addEventListener("click", () => posPage(-1));
    topBarPosEl.addEventListener("scroll", updatePosArrow, { passive: true });
    window.addEventListener("resize", updatePosArrow);
    // POS 按钮异步渲染，内容变化时重算
    new MutationObserver(updatePosArrow).observe(topBarPosEl, { childList: true });
    updatePosArrow();
  }

  /* ═══════════════════════════════════════
   CATEGORY (语义分类) 控件事件
═══════════════════════════════════════ */
  const categoryBtn = document.getElementById("categoryBtn");
  if (categoryBtn) {
    categoryBtn.addEventListener("click", toggleCategoryBar);
  }
  const categoryArrowLeft = document.getElementById("categoryArrowLeft");
  const categoryArrowRight = document.getElementById("categoryArrowRight");
  if (categoryArrowLeft) categoryArrowLeft.addEventListener("click", () => scrollCategory(-1));
  if (categoryArrowRight) categoryArrowRight.addEventListener("click", () => scrollCategory(1));
  const categoryScrollEl = document.getElementById("categoryScroll");
  if (categoryScrollEl) categoryScrollEl.addEventListener("scroll", updateCategoryArrows);

  // 2. 加载语义分类 + 词库列表（带分类标题美化）
  fetch("data/cluster_map.json")
    .then((r) => r.json())
    .catch(() => null)
    .then((clusterMap) => {
      clusterData = clusterMap;
      return fetch("data/list.json").then((r) => r.json());
    })
    .then((data) => {
      const sel = document.getElementById("vocabSelect");
      if (!sel) return;
      sel.innerHTML = "";

      // 缓存全部词库 CSV 路径（供 All Books 合并加载使用）
      allBookUrls = data.vocabs
        .filter((v) => v.endsWith(".csv"))
        .map((v) => `data/${v}`);

      // 顶部「全部词库」虚拟选项
      const allOpt = document.createElement("option");
      allOpt.value = "ALL_BOOKS";
      allOpt.textContent = "All Books";
      allOpt.className = "vocab-all-books";
      allOpt.style.fontWeight = "bold";
      allOpt.style.color = "var(--md-primary)";
      sel.appendChild(allOpt);

      // 分隔线标题
      const sep = document.createElement("option");
      sep.disabled = true;
      sep.textContent = "── Single books ──";
      sep.className = "vocab-group-title";
      sep.style.color = "var(--text-3)";
      sel.appendChild(sep);

      // 遍历列表生成选项
      data.vocabs.forEach((n) => {
        if (n === "---") return; // 自动跳过横线

        if (n.endsWith(".csv")) {
          // 真正的词库选项
          const o = document.createElement("option");
          o.value = `data/${n}`;
          o.textContent = "    " + n.replace(".csv", ""); // 加缩进更美观
          sel.appendChild(o);
        } else {
          // 分类标题（如：【雅思】）
          const g = document.createElement("option");
          g.disabled = true; // 禁止点击
          g.textContent = `── ${n} ──`;
          g.className = "vocab-group-title"; // 对应之前给你的 CSS
          g.style.color = "var(--md-primary)";
          g.style.fontWeight = "bold";
          sel.appendChild(g);
        }
      });

      // 3. 确定初始加载的词库（支持 All Books）
      const savedBook = localStorage.getItem("vocab-selected-book");
      const firstValidVocab = data.vocabs.find(v => v.endsWith(".csv"));
      let initialVocab = null;
      if (savedBook === "ALL_BOOKS") {
        initialVocab = "ALL_BOOKS";
      } else if (savedBook && data.vocabs.some(v => `data/${v}` === savedBook)) {
        initialVocab = savedBook;
      } else if (firstValidVocab) {
        initialVocab = `data/${firstValidVocab}`;
      }

      if (initialVocab) sel.value = initialVocab;

      const firstSuffix = data.suffixes ? data.suffixes[0] : null;

      const loadInitial = initialVocab === "ALL_BOOKS"
        ? loadAllBooks()
        : (initialVocab ? loadVocab(initialVocab) : Promise.resolve());

      Promise.all([
        loadInitial,
        firstSuffix ? loadSuffix(`data/${firstSuffix}`) : Promise.resolve(),
      ]);
    })
    .catch(() =>
      showError("Could not load data/list.json — please check the path."),
    );
});

      /* ═══════════════════════════════════════
   LOAD VOCAB / SUFFIX
═══════════════════════════════════════ */
      function loadVocab(url) {
        showSkeletons();
        AudioCache.clear(); // 切换词库时清空缓存
        return fetch(url)
          .then((r) => r.text())
          .then((text) => {
            const { data } = Papa.parse(text.trim());
            vocab = data
              .filter((r) => r[0] && r[0].trim())
              .map((r) => ({
                word: r[0].trim(),
                def: (r[1] || "").trim(),
                pos: (r[1] || "").match(/[a-z]+\./g) || [],
              }))
              // 3 词及以上的长短语全局剔除，只保留单词与双词短语
              .filter((v) => wordPartCount(v.word) <= 2);
            // 语义分类数据：把簇号 + 簇名挂到每个词上
            if (clusterData && clusterData.wordMap) {
              const wm = clusterData.wordMap;
              vocab.forEach((v) => {
                const hit = wm[v.word] || wm[v.word.toLowerCase()];
                if (hit) {
                  v.cluster = hit.cluster;
                  v.clusterName = hit.name;
                }
              });
            }
            updatePOSMenu();
            updateAZBar();
            buildSyllableMeta(); // 若本地音标已加载则先建一次音节索引（幂等）
            renderPhonicsBar(); // 刷新发音分类的组合计数（随词库变化）
            renderCategoryBar(); // 渲染语义分类标签栏（词库就绪后统计）
            rebuildLocalIndex();
            applyFilters();
            if (suffixList.length)
              renderSuffixControls(document.getElementById("suffixSearch").value);
          })
          .catch(() => showError("Failed to load vocab: " + url));
      }

      // 合并全部词库：并发读取所有书，按词（小写）去重，保留首次出现的释义
      function loadAllBooks() {
        showSkeletons();
        AudioCache.clear();
        if (!allBookUrls.length) return Promise.resolve();
        return Promise.all(
          allBookUrls.map((url) => fetch(url).then((r) => r.text())),
        )
          .then((texts) => {
            const seen = new Map(); // key = word.toLowerCase()
            const merged = [];
            texts.forEach((text) => {
              Papa.parse(text.trim()).data.forEach((r) => {
                if (!r[0] || !r[0].trim()) return;
                const word = r[0].trim();
                const key = word.toLowerCase();
                if (seen.has(key)) return; // 跨书去重
                seen.set(key, true);
                merged.push({
                  word,
                  def: (r[1] || "").trim(),
                  pos: (r[1] || "").match(/[a-z]+\./g) || [],
                });
              });
            });
            // 3 词及以上的长短语全局剔除，只保留单词与双词短语
            vocab = merged.filter((v) => wordPartCount(v.word) <= 2);
            // 语义分类数据：把簇号 + 簇名挂到每个词上
            if (clusterData && clusterData.wordMap) {
              const wm = clusterData.wordMap;
              vocab.forEach((v) => {
                const hit = wm[v.word] || wm[v.word.toLowerCase()];
                if (hit) {
                  v.cluster = hit.cluster;
                  v.clusterName = hit.name;
                }
              });
            }
            updatePOSMenu();
            updateAZBar();
            buildSyllableMeta(); // 若本地音标已加载则先建一次音节索引（幂等）
            renderPhonicsBar();
            renderCategoryBar();
            rebuildLocalIndex();
            applyFilters();
            if (suffixList.length)
              renderSuffixControls(document.getElementById("suffixSearch").value);
          })
          .catch(() => showError("Failed to load All Books"));
      }

      function loadSuffix(url) {
        return fetch(url)
          .then((r) => r.text())
          .then((text) => {
            suffixList = [];
            Papa.parse(text.trim()).data.forEach((r) => {
              if (!r[0]) return;
              r[0].split("/").forEach((p) => {
                p = p.trim();
                if (!p) return;
                const isPrefix = p.endsWith("-") && !p.startsWith("-");
                const type = isPrefix ? "prefix" : "suffix";
                const s = p.replace(/-/g, "").trim();
                if (s)
                  suffixList.push({ suffix: s, meaning: r[1] || "", type });
              });
            });
            renderSuffixControls();
          });
      }

      /* ═══════════════════════════════════════
   语义分类（CATEGORY）· K-Means 主题簇
═══════════════════════════════════════ */
      // 渲染分类标签栏（默认收起，点导航栏 Category 按钮展开）
      function renderCategoryBar() {
        const scroll = document.getElementById("categoryScroll");
        if (!scroll || !clusterData) return;
        scroll.innerHTML = "";

        // 统计当前词库里每个簇的实际词数（用于右下角数字 + 0 词隐藏）
        const counts = new Map();
        vocab.forEach((v) => {
          const key = v.cluster === undefined ? -1 : v.cluster;
          counts.set(key, (counts.get(key) || 0) + 1);
        });

        // All 标签
        const allChip = document.createElement("button");
        allChip.className = "category-chip" + (currentFilter.cluster === null ? " active" : "");
        allChip.innerHTML = `<span class="category-chip-name">All</span><span class="category-chip-count">${vocab.length}</span>`;
        allChip.title = `All · ${vocab.length} words`;
        allChip.onclick = () => {
          currentFilter.cluster = null;
          renderCategoryBar();
          applyFilters();
        };
        scroll.appendChild(allChip);

        // 各簇标签（含「短语」「其他」簇）；当前词库中 0 词的簇不渲染
        const clusters = clusterData.clusters || [];
        clusters.forEach((c) => {
          const n = counts.get(c.id) || 0;
          if (n === 0) return; // 当前词库没有该分类的词，隐藏标签
          const chip = document.createElement("button");
          chip.className = "category-chip" + (currentFilter.cluster === c.id ? " active" : "");
          chip.innerHTML = `<span class="category-chip-name">${esc(c.name)}</span><span class="category-chip-count">${n}</span>`;
          chip.title = `${c.name} · ${n} words`;
          chip.onclick = () => {
            currentFilter.cluster = currentFilter.cluster === c.id ? null : c.id;
            renderCategoryBar();
            applyFilters();
          };
          scroll.appendChild(chip);
        });

        updateCategoryArrows();
      }

      // 左右箭头状态 + 滑动
      function updateCategoryArrows() {
        const scroll = document.getElementById("categoryScroll");
        const left = document.getElementById("categoryArrowLeft");
        const right = document.getElementById("categoryArrowRight");
        if (!scroll || !left || !right) return;
        const canLeft = scroll.scrollLeft > 1;
        const canRight = scroll.scrollLeft + scroll.clientWidth < scroll.scrollWidth - 1;
        left.classList.toggle("disabled", !canLeft);
        right.classList.toggle("disabled", !canRight);
      }

      function scrollCategory(dir) {
        const scroll = document.getElementById("categoryScroll");
        if (!scroll) return;
        const amount = scroll.clientWidth * 0.7;
        scroll.scrollBy({ left: dir * amount, behavior: "smooth" });
      }

      // 切换分类标签栏显隐
      function toggleCategoryBar() {
        const bar = document.getElementById("categoryBar");
        const btn = document.getElementById("categoryBtn");
        if (!bar) return;
        categoryOpen = !categoryOpen;
        bar.style.display = categoryOpen ? "flex" : "none";
        if (btn) btn.classList.toggle("active", categoryOpen);
        if (categoryOpen) updateCategoryArrows();
      }

      /* ═══════════════════════════════════════
   POS MENU
═══════════════════════════════════════ */
      function updatePOSMenu() {
        const posList = ["All", ...new Set(vocab.flatMap((v) => v.pos))];
        // Populate both mobile pos-bar and desktop top-bar-pos
        ["pos-container", "topBarPos"].forEach((id) => {
          const box = document.getElementById(id);
          box.innerHTML = "";
          posList.forEach((p) => {
            const btn = document.createElement("button");
            btn.className =
              "pos-btn" + (p === currentFilter.pos ? " active" : "");
            btn.textContent = p;
           btn.onclick = () => {
    currentFilter.pos = (p !== 'All' && currentFilter.pos === p) ? 'All' : p;
    updatePOSMenu();
    applyFilters();
};
            box.appendChild(btn);
          });
        });
      }

      /* ═══════════════════════════════════════
   WORD-TYPE + LENGTH FILTERS (A-Z 栏左侧)
═══════════════════════════════════════ */
      let azLenPanelEl = null;
      let azLenBtnEl = null;
      const LEN_PRESETS = [null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
      const LEN_FUNNEL_ICON =
        '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="az-len-funnel"><path d="M4 5h16l-6 7v6l-4 2v-8L4 5z"/></svg>';

      function lenButtonHTML() {
        return LEN_FUNNEL_ICON + "<span>" + lenButtonLabel() + "</span>";
      }

      function lenButtonLabel() {
        const lo = currentFilter.lenMin;
        const hi = currentFilter.lenMax;
        if (lo == null && hi == null) return "Length";
        if (lo != null && (hi == null || hi >= 20)) return "≥" + lo;
        if (lo == null && hi != null) return "≤" + hi;
        return lo + "–" + (hi >= 20 ? "20+" : hi);
      }

      function ensureLenPanel() {
        if (azLenPanelEl) return azLenPanelEl;
        const p = document.createElement("div");
        p.className = "az-len-panel";
        p.id = "azLenPanel";
        const presets = LEN_PRESETS.map((v) =>
          `<button type="button" class="az-len-preset" data-val="${v == null ? "any" : v}">${v == null ? "Any" : "≥" + v}</button>`,
        ).join("");
        p.innerHTML =
          '<div class="az-len-title">Word length <span>· letters, spaces ignored</span></div>' +
          '<div class="az-len-presets">' + presets + '</div>' +
          '<div class="az-len-sliders">' +
            '<label><span>Min <b id="azLenMinVal">2</b></span><input type="range" id="azLenMin" min="2" max="20" step="1" value="2"></label>' +
            '<label><span>Max <b id="azLenMaxVal">20+</b></span><input type="range" id="azLenMax" min="2" max="20" step="1" value="20"></label>' +
          '</div>' +
          '<div class="az-len-actions"><button type="button" id="azLenReset">Reset</button><button type="button" id="azLenDone">Done</button></div>';
        document.body.appendChild(p);
        azLenPanelEl = p;

        p.querySelectorAll(".az-len-preset").forEach((b) => {
          b.addEventListener("click", (e) => {
            e.stopPropagation();
            const v = b.dataset.val === "any" ? null : Number(b.dataset.val);
            currentFilter.lenMin = v;
            currentFilter.lenMax = null;
            saveAZFilterPrefs();
            syncLenPanel();
            applyFilters();
          });
        });
        const lo = p.querySelector("#azLenMin");
        const hi = p.querySelector("#azLenMax");
        lo.addEventListener("input", () => {
          const v = Number(lo.value);
          currentFilter.lenMin = v <= 2 ? null : v;
          if (currentFilter.lenMax != null && currentFilter.lenMax < v)
            currentFilter.lenMax = v >= 20 ? null : v;
          saveAZFilterPrefs();
          syncLenPanel();
          applyFilters();
        });
        hi.addEventListener("input", () => {
          const v = Number(hi.value);
          currentFilter.lenMax = v >= 20 ? null : v;
          if (currentFilter.lenMin != null && currentFilter.lenMin > v)
            currentFilter.lenMin = v;
          saveAZFilterPrefs();
          syncLenPanel();
          applyFilters();
        });
        p.querySelector("#azLenReset").addEventListener("click", (e) => {
          e.stopPropagation();
          currentFilter.lenMin = null;
          currentFilter.lenMax = null;
          saveAZFilterPrefs();
          syncLenPanel();
          applyFilters();
        });
        p.querySelector("#azLenDone").addEventListener("click", (e) => {
          e.stopPropagation();
          closeLenPanel();
        });
        return p;
      }

      function syncLenPanel() {
        if (!azLenPanelEl) return;
        if (azLenBtnEl) {
          azLenBtnEl.innerHTML = lenButtonHTML();
          azLenBtnEl.classList.toggle(
            "active",
            currentFilter.lenMin != null || currentFilter.lenMax != null,
          );
        }
        azLenPanelEl.querySelectorAll(".az-len-preset").forEach((b) => {
          const v = b.dataset.val === "any" ? null : Number(b.dataset.val);
          b.classList.toggle(
            "active",
            v === currentFilter.lenMin &&
              (currentFilter.lenMax == null || currentFilter.lenMax >= 20),
          );
        });
        const lo = azLenPanelEl.querySelector("#azLenMin");
        const hi = azLenPanelEl.querySelector("#azLenMax");
        if (lo && hi) {
          lo.value = currentFilter.lenMin == null ? 2 : currentFilter.lenMin;
          hi.value = currentFilter.lenMax == null ? 20 : currentFilter.lenMax;
          azLenPanelEl.querySelector("#azLenMinVal").textContent = lo.value;
          azLenPanelEl.querySelector("#azLenMaxVal").textContent =
            Number(hi.value) >= 20 ? "20+" : hi.value;
        }
      }

      function positionLenPanel(btn) {
        if (!azLenPanelEl) return;
        const r = btn.getBoundingClientRect();
        const w = azLenPanelEl.offsetWidth;
        azLenPanelEl.style.left =
          Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + "px";
        azLenPanelEl.style.top = r.bottom + 6 + "px";
      }

      function openLenPanel(btn) {
        const p = ensureLenPanel();
        azLenBtnEl = btn;
        syncLenPanel();
        p.classList.add("open");
        positionLenPanel(btn);
      }
      function closeLenPanel() {
        if (azLenPanelEl) azLenPanelEl.classList.remove("open");
      }
      document.addEventListener("click", (e) => {
        if (!azLenPanelEl || !azLenPanelEl.classList.contains("open")) return;
        if (azLenPanelEl.contains(e.target)) return;
        if (azLenBtnEl && azLenBtnEl.contains(e.target)) return;
        closeLenPanel();
      });
      window.addEventListener("scroll", closeLenPanel, { passive: true });

      /* ═══════════════════════════════════════
   A-Z BAR
═══════════════════════════════════════ */
      function updateAZBar() {
        const bar = document.getElementById("azBar");
        bar.innerHTML = "";

        // 词型分段：Word / Phrase / All（放在字母区之前）
        const typeSeg = document.createElement("div");
        typeSeg.className = "az-type-seg";
        [
          ["word", "Word", "Single words only"],
          ["phrase", "Phrase", "Two-word phrases only"],
          ["all", "All", "Words and two-word phrases"],
        ].forEach(([val, label, tip]) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className =
            "az-type-btn" + (currentFilter.wordType === val ? " active" : "");
          b.textContent = label;
          b.title = tip;
          b.addEventListener("click", (e) => {
            e.stopPropagation();
            currentFilter.wordType = val;
            saveAZFilterPrefs();
            updateAZBar();
            applyFilters();
          });
          typeSeg.appendChild(b);
        });
        bar.appendChild(typeSeg);

        // 长度筛选按钮（点开 popover，含快捷档位 + 双端滑块）
        const lenBtn = document.createElement("button");
        lenBtn.type = "button";
        lenBtn.className =
          "az-len-btn" +
          (currentFilter.lenMin != null || currentFilter.lenMax != null
            ? " active"
            : "");
        lenBtn.innerHTML = lenButtonHTML();
        lenBtn.title = "Filter by word length";
        lenBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (
            azLenPanelEl &&
            azLenPanelEl.classList.contains("open") &&
            azLenBtnEl === lenBtn
          )
            closeLenPanel();
          else openLenPanel(lenBtn);
        });
        bar.appendChild(lenBtn);

        const letterCounts = {};
        vocab.forEach((v) => {
          const l = v.word[0]?.toUpperCase();
          if (l && l >= "A" && l <= "Z")
            letterCounts[l] = (letterCounts[l] || 0) + 1;
        });
        const allBtn = document.createElement("button");
        allBtn.className =
          "az-btn" + (currentFilter.letter === null ? " active" : "");
        allBtn.textContent = "All";
        allBtn.onclick = () => {
          currentFilter.letter = null;
          updateAZBar();
          applyFilters();
        };
        bar.appendChild(allBtn);

        for (let i = 65; i <= 90; i++) {
          const letter = String.fromCharCode(i);
          const count = letterCounts[letter] || 0;
          const btn = document.createElement("button");
          btn.className =
            "az-btn" +
            (currentFilter.letter === letter ? " active" : "") +
            (count === 0 ? " has-no-data" : "");
          btn.textContent = letter;
          btn.onclick = () => {
            currentFilter.letter =
              currentFilter.letter === letter ? null : letter;
            updateAZBar();
            applyFilters();
          };
          bar.appendChild(btn);
        }

        // 排序按钮：正序 / 倒序
        const sortBtn = document.createElement("button");
        sortBtn.className = "az-btn az-sort-btn" + (azSortOrder ? " active" : "");
        sortBtn.title = azSortOrder === 'asc' ? 'A→Z ascending' : azSortOrder === 'desc' ? 'Z→A descending' : 'Sort A↔Z';
        const sortIcon = azSortOrder === 'desc'
          ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4h13M3 8h9M3 12h5m8 0v8m0 0-3-3m3 3 3-3"/></svg>'
          : '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4h13M3 8h9M3 12h5m8 0V4m0 0-3 3m3-3 3 3"/></svg>';
        sortBtn.innerHTML = sortIcon;
        sortBtn.onclick = () => {
          if (azSortOrder === null) azSortOrder = 'asc';
          else if (azSortOrder === 'asc') azSortOrder = 'desc';
          else azSortOrder = null;
          updateAZBar();
          applyFilters();
        };
        bar.appendChild(sortBtn);

        // 面板若开着，按钮刚被重建，重新绑定引用并定位
        if (azLenPanelEl && azLenPanelEl.classList.contains("open")) {
          azLenBtnEl = lenBtn;
          syncLenPanel();
          positionLenPanel(lenBtn);
        }
      }

      /* ═══════════════════════════════════════
   SUFFIX CONTROLS
═══════════════════════════════════════ */
function renderSuffixControls(filterText = "") {
  const q = filterText.toLowerCase();
  const sidebarContainer = document.getElementById("suffix-container");
  const mobileNav = document.getElementById("mobileBottomNav");

  if (!sidebarContainer || !mobileNav) return;

  // 计算当前词库里每个词缀可刷选出的词数（缓存，词库变化时才重算）
  computeSuffixCounts();

  sidebarContainer.innerHTML = "";
  mobileNav.innerHTML = "";

  // 手机底栏：排序按钮（吸附在最左，和桌面按钮同一状态）
  const mobileSortBtn = document.createElement("button");
  mobileSortBtn.className =
    "suffix-pill suffix-sort-pill" + (suffixSortMode ? " active" : "");
  mobileSortBtn.innerHTML = suffixSortIcon();
  mobileSortBtn.title = suffixSortLabel();
  mobileSortBtn.onclick = cycleSuffixSort;
  mobileNav.appendChild(mobileSortBtn);

  // 1. 组合列表："All" 固定置顶，其余按分类内词数排序（默认保持 CSV 原序）
  const items = [
    { suffix: null, meaning: " ", type: null },
    ...sortSuffixListByCount(suffixList),
  ];

  items.forEach((item) => {
    // 2. 搜索过滤
    if (q && item.suffix && !item.suffix.toLowerCase().includes(q) && !item.meaning.toLowerCase().includes(q)) return;

    // 3. 【核心修改】判定是否为 CSV 里的标题行（如 adj,,,,）
    // 逻辑：如果这个项只有第一个格子有字(suffix)，但第二个格子(meaning)是空的，它就是标题
    const isHeader = item.suffix && (!item.meaning || item.meaning.trim() === "");

    if (isHeader) {
      // 渲染 PC 侧边栏大标题
      const groupLabel = document.createElement("div");
      groupLabel.className = "suffix-group-label";
      groupLabel.textContent = item.suffix.toUpperCase(); // 显示 ADJ, N, V
      sidebarContainer.appendChild(groupLabel);
      
      // 渲染手机底栏小标签
      const mobileGroupTag = document.createElement("span");
      mobileGroupTag.className = "mobile-group-tag";
      mobileGroupTag.textContent = item.suffix.toUpperCase();
      mobileNav.appendChild(mobileGroupTag);
      
      return; // 标题行不生成按钮，直接跳过
    }

    // 4. 正常按钮渲染逻辑
    const isActive = currentFilter.suffix === item.suffix;
    const label = item.suffix || "ALL";

    // 该词缀在当前词库里可刷选出的词数（All / 标题行不显示）
    const cnt =
      item.suffix && item.type && suffixCounts
        ? suffixCounts.get(item.suffix.toLowerCase() + "|" + item.type) || 0
        : null;

    // PC 按钮
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (isActive ? " active" : "");
    btn.innerHTML =
      `<span class="sfx">${label}</span>` +
      `<span class="meaning">${item.meaning}</span>` +
      (cnt === null ? "" : `<span class="affix-count">${cnt}</span>`);
    btn.onclick = () => toggleSuffix(item.suffix, item.type);
    sidebarContainer.appendChild(btn);

    // 手机按钮
    const pill = document.createElement("button");
    pill.className = "suffix-pill" + (isActive ? " active" : "");
    pill.textContent = label;
    pill.onclick = () => {
      toggleSuffix(item.suffix, item.type);
      if(document.getElementById("grid")) document.getElementById("grid").scrollTop = 0;
    };
    mobileNav.appendChild(pill);
  });
}
      /* ══ 词缀排序（按各分类内的可筛词数）══ */
      // 只在 CSV 的分组标题（ADJ / N / V / PREFIX…）内部排序，跨组不打乱，保留分类语义
      function sortSuffixListByCount(list) {
        if (!suffixSortMode) return list;
        const countOf = (it) =>
          it.suffix && it.type
            ? (suffixCounts &&
                suffixCounts.get(it.suffix.toLowerCase() + "|" + it.type)) ||
              0
            : 0;
        const isHeader = (it) =>
          it.suffix && (!it.meaning || !it.meaning.trim());

        const out = [];
        let group = [];
        const flush = () => {
          if (!group.length) return;
          group.sort((a, b) => {
            const ca = countOf(a),
              cb = countOf(b);
            // 0 词的词缀始终沉到本分类末尾（不参与升/降序）
            if (ca === 0 && cb !== 0) return 1;
            if (cb === 0 && ca !== 0) return -1;
            if (ca !== cb)
              return suffixSortMode === "desc" ? cb - ca : ca - cb;
            return a.suffix.localeCompare(b.suffix);
          });
          out.push(...group);
          group = [];
        };
        for (const it of list) {
          if (isHeader(it)) {
            flush();
            out.push(it);
          } else group.push(it);
        }
        flush();
        return out;
      }

      const SUFFIX_SORT_SVG = {
        off: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h11M3 10h7M3 15h4"/><path stroke-linecap="round" stroke-linejoin="round" d="M17 7.5v9M17 7.5l-2 2M17 7.5l2 2M17 16.5l-2-2M17 16.5l2-2"/></svg>',
        desc: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h11M3 10h7M3 15h4"/><path stroke-linecap="round" stroke-linejoin="round" d="M17 5v11M17 16.5l-2.5-2.5M17 16.5l2.5-2.5"/></svg>',
        asc: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h4M3 10h7M3 15h11"/><path stroke-linecap="round" stroke-linejoin="round" d="M17 17V6M17 6l-2.5 2.5M17 6l2.5 2.5"/></svg>',
      };

      function suffixSortIcon() {
        return SUFFIX_SORT_SVG[suffixSortMode || "off"];
      }
      function suffixSortLabel() {
        return suffixSortMode === "desc"
          ? "Word count: high → low (click for low → high)"
          : suffixSortMode === "asc"
            ? "Word count: low → high (click to restore default order)"
            : "Sort by word count: high → low within each group";
      }
      function updateSuffixSortBtn() {
        const btn = document.getElementById("suffixSortBtn");
        if (!btn) return;
        btn.innerHTML = suffixSortIcon();
        btn.title = suffixSortLabel();
        btn.setAttribute("aria-label", suffixSortLabel());
        btn.classList.toggle("active", !!suffixSortMode);
      }
      function cycleSuffixSort() {
        suffixSortMode =
          suffixSortMode === null
            ? "desc"
            : suffixSortMode === "desc"
              ? "asc"
              : null;
        localStorage.setItem("vocab-suffix-sort", suffixSortMode || "off");
        updateSuffixSortBtn();
        renderSuffixControls(document.getElementById("suffixSearch").value);
      }
      document
        .getElementById("suffixSortBtn")
        .addEventListener("click", cycleSuffixSort);
      updateSuffixSortBtn();

      // Sidebar search
      document.getElementById("suffixSearch").addEventListener("input", (e) => {
        renderSuffixControls(e.target.value);
      });

      function toggleSuffix(s, type) {
        if (currentFilter.suffix === s) {
          currentFilter.suffix = null;
          currentFilter.suffixType = null;
        } else {
          currentFilter.suffix = s;
          currentFilter.suffixType = type;
        }
        renderSuffixControls(document.getElementById("suffixSearch").value);
        applyFilters();
        if (isMobile()) {
          document.getElementById("grid").scrollTop = 0;
        }
      }

      // 统计当前 vocab 中每个词缀（前缀 startsWith / 后缀 endsWith）能刷选出的词数
      function computeSuffixCounts() {
        if (!vocab || !vocab.length || suffixCountsVocab === vocab) return;
        const map = new Map();
        for (const item of suffixList) {
          if (!item.suffix || !item.type) continue;
          const s = item.suffix.toLowerCase();
          const type = item.type;
          let n = 0;
          for (const v of vocab) {
            const w = v.word.toLowerCase();
            if (type === "prefix" ? w.startsWith(s) : w.endsWith(s)) n++;
          }
          map.set(s + "|" + type, n);
        }
        suffixCounts = map;
        suffixCountsVocab = vocab;
      }

      /* ═══════════════════════════════════════
   IPA + EXAMPLES
═══════════════════════════════════════ */
      let staticExamples = {};
      let ecdictExamples = {};
      let localIPA = {}; // 本地音标（data/ipa.json，来自 ECDICT）
      let wordnetRel = {}; // WordNet 同/反义关系（data/wordnet_rel.json）
      let localWords = new Set(); // 本地 3W 词库词（小写）
      let vocabByWord = new Map(); // 小写词 → vocab 条目
      let hyphenMap = null; // 音节断点（data/hyphen.json，键为小写 → 断点位置数组）
      let hyphenPromise = null;

      // 加载例句数据 + 本地音标 + WordNet 关系 + 音节断点，完成后刷新已渲染卡片
      Promise.all([
        fetch("data/examples.json").then(r => r.ok ? r.json() : {}).catch(() => ({})),
        fetch("data/ecdict-examples.json").then(r => r.ok ? r.json() : {}).catch(() => ({})),
        fetch("data/ipa.json").then(r => r.ok ? r.json() : {}).catch(() => ({})),
        fetch("data/wordnet_rel.json").then(r => r.ok ? r.json() : {}).catch(() => ({})),
        loadHyphen(),
      ]).then(([ex, ec, ipa, wnRel]) => {
        staticExamples = ex;
        ecdictExamples = ec;
        localIPA = ipa || {};
        wordnetRel = wnRel || {};
        // 本地音标就绪后构建音节索引，刷新音节结构页签计数
        buildSyllableMeta();
        renderPhonicsBar();
        // 刷新已渲染卡片：例句 + 音标（本地音标就绪后合并显示）
        document.querySelectorAll(".card[data-word]").forEach(card => {
          const exEl = card.querySelector(".card-examples");
          const ipaEl = card.querySelector(".word-phonetic");
          const word = card.dataset.word;
          const cached = getIPACache()[word];
          const apiEx = (cached && typeof cached === "object" && cached.examples) ? cached.examples : [];
          const merged = mergeExamples(word, apiEx);
          renderExamples(exEl, word, merged, false);
          // 已显示过音标的卡片（非 "..." 占位）→ 用本地音标重新合并
          if (ipaEl && ipaEl.textContent !== "...") {
            const remote = (cached && typeof cached === "object") ? (cached.ipa || "") : "";
            renderPhonetic(word, ipaEl, remote);
          }
        });
      });

      function getIPACache() {
        try {
          return JSON.parse(localStorage.getItem("ipa-cache") || "{}");
        } catch {
          return {};
        }
      }
      function setIPACache(word, ipa, examples) {
        const cache = getIPACache();
        cache[word] = { ipa: ipa || "", examples: examples || [] };
        const keys = Object.keys(cache);
        if (keys.length > 5000)
          keys.slice(0, keys.length - 5000).forEach((k) => delete cache[k]);
        localStorage.setItem("ipa-cache", JSON.stringify(cache));
      }
      // 本地音标查询（data/ipa.json，键为小写）
      function getLocalIPA(word) {
        return localIPA[word.toLowerCase()] || "";
      }

      // 音节划分查询（data/hyphen.json，Moby Hyphenation List，键为小写 → 断点位置）
      function loadHyphen() {
        if (!hyphenPromise) {
          hyphenPromise = fetch("data/hyphen.json")
            .then(r => r.ok ? r.json() : {})
            .catch(() => ({}))
            .then(m => (hyphenMap = m || {}));
        }
        return hyphenPromise;
      }
      function syllabifiedWord(word) {
        if (!hyphenMap) return "";
        const w = String(word);
        const key = w.toLowerCase();
        const cuts = hyphenMap[key];
        if (!Array.isArray(cuts) || !cuts.length || w.length !== key.length) return "";
        let out = "", prev = 0;
        for (const i of cuts) {
          if (i <= prev || i >= w.length) continue;
          out += w.slice(prev, i) + "·";
          prev = i;
        }
        return out + w.slice(prev);
      }
      function syllableSlot(word) {
        return `<span class="detail-syllables" data-syl="${encodeURIComponent(word)}" hidden></span>`;
      }
      function fillSyllables(scope) {
        const el = scope.querySelector(".detail-syllables");
        if (!el) return;
        const apply = () => {
          if (!el.isConnected) return;
          const text = syllabifiedWord(decodeURIComponent(el.dataset.syl));
          if (!text) return;
          // 每个音节一个底色块：色值见 style.css 的 .syl-seg-1..5，5 色循环，相邻不撞色。
          // 色块边界已表达音节切分，故不再保留中间的 ·
          el.replaceChildren(
            ...text.split("·").map((seg, i) => {
              const s = document.createElement("span");
              s.className = "syl-seg syl-seg-" + ((i % 5) + 1);
              s.textContent = seg;
              return s;
            }),
          );
          el.hidden = false;
        };
        if (hyphenMap) apply();
        else loadHyphen().then(apply);
      }

      // 重建「本地 3W 词库」索引（随词库切换更新）；用于区分本地库 / WordNet 扩展词
      function rebuildLocalIndex() {
        localWords = new Set();
        vocabByWord = new Map();
        for (const v of (vocab || [])) {
          const k = (v.word || "").toLowerCase();
          if (!k) continue;
          localWords.add(k);
          if (!vocabByWord.has(k)) vocabByWord.set(k, v);
        }
      }

      // 音标渲染：本地（强调色）+ 远程（灰色）同行并列，用颜色区分，相同则只显示一个
      function renderPhonetic(word, element, remoteIPA) {
        const local = getLocalIPA(word);
        const remote = remoteIPA || "";
        element.innerHTML = "";
        const items = [];
        if (local) items.push({ cls: "ipa-local", ipa: local });
        if (remote && remote !== local) items.push({ cls: "ipa-remote", ipa: remote });
        if (!items.length) {
          element.style.opacity = "";
          refitAfterPhonetic(element);
          return;
        }
        items.forEach((it, i) => {
          if (i > 0) {
            const sep = document.createElement("span");
            sep.className = "ipa-sep";
            sep.textContent = "·";
            element.appendChild(sep);
          }
          const ip = document.createElement("span");
          ip.className = "ipa-text " + it.cls;
          ip.textContent = it.ipa;
          element.appendChild(ip);
        });
        element.style.opacity = "0.8";
        refitAfterPhonetic(element);
      }

      // 音标宽度会把词典链接排挤掉，渲染完音标后重算这一排的缩放
      function refitAfterPhonetic(element) {
        const scope = element.closest(".card") || element.closest(".detail-title-row");
        if (scope) requestAnimationFrame(() => fitDictLinks(scope));
      }

      let dictFitTimer = null;
      window.addEventListener("resize", () => {
        clearTimeout(dictFitTimer);
        dictFitTimer = setTimeout(fitDictLinks, 120);
      });

      async function fetchIPA(word, element, exampleEl) {
        let cache = getIPACache();
        let cached = cache[word];

        // 兼容旧格式（纯字符串）→ 删除旧条目，按新逻辑重新获取
        if (typeof cached === "string") {
          delete cache[word];
          localStorage.setItem("ipa-cache", JSON.stringify(cache));
          cached = null;
        }

        // 1) 本地音标立即显示（如远程已有缓存则直接合并）
        const remoteCached = (cached && typeof cached === "object") ? (cached.ipa || "") : "";
        renderPhonetic(word, element, remoteCached);

        // 2) 静态例句先展示
        const staticEx = staticExamples[word.toLowerCase()];
        if (staticEx) {
          renderExamples(exampleEl, word, normalizeStatic(staticEx).map(t => ({ text: t, source: "ai" })), false);
        } else if (!cached) {
          renderExamples(exampleEl, word, [], true); // loading
        }

        // 3) 已有完整缓存（对象格式）→ 渲染例句并补充 Tatoeba，结束
        if (cached && typeof cached === "object") {
          const merged = mergeExamples(word, cached.examples || []);
          renderExamples(exampleEl, word, merged, false);
          getTatoeba(word).then(tatoebaEx => {
            if (tatoebaEx.length) {
              tatoebaEx.forEach(t => {
                if (!merged.some(m => m.text.toLowerCase() === t.toLowerCase()))
                  merged.push({ text: t, source: "tatoeba" });
              });
              renderExamples(exampleEl, word, merged, false);
            }
          });
          return;
        }

        try {
          const res = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
            { signal: AbortSignal.timeout(6000) },
          );
          if (!res.ok) {
            // 确认查无此词（404 等）→ 缓存空值避免反复请求；本地音标继续顶住
            setIPACache(word, "", []);
            renderPhonetic(word, element, "");
            const fallback = staticEx ? normalizeStatic(staticEx).map(t => ({ text: t, source: "ai" })) : [];
            renderExamples(exampleEl, word, fallback, false);
            return;
          }
          const data = await res.json();
          const ipa =
            data[0]?.phonetics?.find((p) => p.text)?.text ||
            data[0]?.phonetic ||
            "";
          const apiExamples = [];
          data.forEach(entry => {
            entry.meanings?.forEach(m => {
              m.definitions?.forEach(d => {
                if (d.example && !apiExamples.includes(d.example)) {
                  apiExamples.push(d.example);
                }
              });
            });
          });
          setIPACache(word, ipa, apiExamples);
          renderPhonetic(word, element, ipa); // 本地 + 远程合并显示
          const merged = mergeExamples(word, apiExamples);
          renderExamples(exampleEl, word, merged, false);

          // 异步补充 Tatoeba2
          getTatoeba(word).then(tatoebaEx => {
            if (tatoebaEx.length) {
              tatoebaEx.forEach(t => {
                if (!merged.some(m => m.text.toLowerCase() === t.toLowerCase()))
                  merged.push({ text: t, source: "tatoeba" });
              });
              renderExamples(exampleEl, word, merged, false);
            }
          });
        } catch {
          // 网络失败/超时：不写缓存（下次还能重试），本地音标保持显示
          renderExamples(exampleEl, word, staticEx ? normalizeStatic(staticEx).map(t => ({ text: t, source: "ai" })) : [], false);
        }
      }

      function normalizeStatic(ex) {
        const arr = [];
        if (ex.spoken) arr.push(...(Array.isArray(ex.spoken) ? ex.spoken : [ex.spoken]));
        if (ex.written) arr.push(...(Array.isArray(ex.written) ? ex.written : [ex.written]));
        return arr;
      }

      // Tatoeba2 API（通过 CORS 代理）
      async function fetchTatoeba(word) {
        const baseUrl = `https://tatoeba.org/en/api_v0/search?query=${encodeURIComponent(word)}&from=eng&orphans=no&unapproved=no&sort=relevance&limit=10`;
        const proxies = [
          url => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
          url => `https://corsproxy.io/?${encodeURIComponent(url)}`,
          url => url, // 直连（如果服务端允许 CORS）
        ];
        for (const proxy of proxies) {
          try {
            const res = await fetch(proxy(baseUrl), { signal: AbortSignal.timeout(4000) });
            if (!res.ok) continue;
            const data = await res.json();
            return (data.results || [])
              .map(r => r.text)
              .filter(t => t.length > 15 && t.toLowerCase().includes(word.toLowerCase()))
              .slice(0, 3);
          } catch { continue; }
        }
        return [];
      }

      // ECDICT 缓存（避免重复请求 Tatoeba）
      const tatoebaCache = {};
      function getTatoeba(word) {
        const key = word.toLowerCase();
        if (key in tatoebaCache) return Promise.resolve(tatoebaCache[key]);
        return fetchTatoeba(word).then(r => { tatoebaCache[key] = r; return r; });
      }

      function mergeExamples(word, apiExamples) {
        const key = word.toLowerCase();
        const staticEx = staticExamples[key];
        const staticArr = staticEx ? normalizeStatic(staticEx) : [];
        const ecArr = ecdictExamples[key]?.ec || [];

        // 标记来源：{ text, source }
        const result = [];
        // 1. ECDICT
        ecArr.forEach(t => {
          if (!result.some(r => r.text.toLowerCase() === t.toLowerCase()))
            result.push({ text: t, source: "ecdict" });
        });
        // 2. AI 静态
        staticArr.forEach(t => {
          if (!result.some(r => r.text.toLowerCase() === t.toLowerCase())) {
            const isSpoken = staticEx?.spoken?.includes(t);
            result.push({ text: t, source: isSpoken ? "ai-spoken" : "ai-written" });
          }
        });
        // 3. Free Dictionary API
        apiExamples.forEach(t => {
          if (!result.some(r => r.text.toLowerCase() === t.toLowerCase()))
            result.push({ text: t, source: "dictapi" });
        });
        return result;
      }

      function renderExamples(el, word, examples, loading) {
        if (!el) return;
        el.innerHTML = "";
        const isList = document.getElementById("grid").classList.contains("list-view");

        if (loading && isList) {
          el.style.display = "";
          el.innerHTML = '<div class="example-skeleton"></div>';
          return;
        }

        if (!examples.length) {
          el.style.display = "none";
          return;
        }

        el.style.display = "";
        const escWord = esc(word);
        const wordRegex = new RegExp(`(${escWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");

        examples.forEach(({ text, source }) => {
          const div = document.createElement("div");
          div.className = "example-sentence";
          const highlighted = esc(text).replace(wordRegex, '<span class="example-hl">$1</span>');

          let icon = "•";
          let iconClass = "";
          if (source === "ai-spoken") { icon = "Spoken"; iconClass = "spoken"; }
          else if (source === "ai-written") { icon = "Written"; iconClass = "written"; }
          else if (source === "ecdict") { icon = "ECD"; iconClass = "ecdict"; }
          else if (source === "tatoeba") { icon = "Tat"; iconClass = "tatoeba"; }
          else if (source === "dictapi") { icon = "API"; iconClass = "dictapi"; }

          div.innerHTML =
            `<span class="example-icon ${iconClass}">${icon}</span>` +
            `<span>${highlighted}</span>`;
          el.appendChild(div);
        });
      }

      /* ═══════════════════════════════════════
   DETAIL PANEL (List View master-detail)
═══════════════════════════════════════ */
      const POS_ZH = {
        noun: "名词", verb: "动词", adj: "形容词", adv: "副词",
        pron: "代词", det: "限定词", prep: "介词", conj: "连词",
        interj: "感叹词", num: "数词", other: "其他",
      };

      function buildDetailExamples(word) {
        const key = word.toLowerCase();
        const out = [];
        const sp = staticExamples[key];
        if (sp) {
          (sp.spoken || []).forEach(t => out.push({ text: t, source: "ai-spoken" }));
          (sp.written || []).forEach(t => out.push({ text: t, source: "ai-written" }));
        }
        const ec = ecdictExamples[key];
        if (ec && Array.isArray(ec.ec)) {
          ec.ec.forEach(t => out.push({ text: t, source: "ecdict" }));
        }
        return out;
      }

      /* ══ 21世纪大英汉词典总开关 ══
         data/dict21/ 释义数据因版权不随仓库发布；本地开启后，线上缺少分片时探针会自动静默关闭，
         不再对后续查词产生 404。本地使用需保留 data/dict21/ 分片。*/
      const DICT21_ENABLED = true;

      /* ══ 21世纪大英汉词典：离线抽取产物 data/dict21/，按首字母分片懒加载 ══
         只在电脑/pad 端 list 详情 Definition 下方挂载；查不到就整块不出现，不留空壳入口 */
      const Dict21 = (() => {
        const norm = k => String(k).toLowerCase().replace(/\s+/g, " ").trim();
        const chunkOf = k => (/^[a-z]$/.test(k[0]) ? k[0] : "0");
        const cache = new Map();
        const pending = new Map();
        let available = true;   // 线上无 data/dict21/ 时首次探针失败即整体停用
        function chunk(c) {
          if (cache.has(c)) return Promise.resolve(cache.get(c));
          if (!pending.has(c)) pending.set(c, fetch(`data/dict21/${c}.json`)
            .then(r => (r.ok ? r.json() : {}))
            .then(j => { cache.set(c, j); pending.delete(c); return j; })
            .catch(() => { cache.set(c, {}); pending.delete(c); return {}; }));
          return pending.get(c);
        }
        let wfPromise = null;
        const wfMap = () => wfPromise || (wfPromise = fetch("data/dict21/_wf.json")
          .then(r => {
            if (!r.ok) { available = false; return {}; }
            return r.json();
          })
          .catch(() => { available = false; return {}; }));
        return {
          async get(word) {
            if (!available) return null;
            const k = norm(word);
            if (!k) return null;
            const d = await chunk(chunkOf(k));
            if (d[k]) return { parts: d[k], key: k, via: false };
            const lemma = (await wfMap())[k];   // 词典只收原形：用其自带"变形"字段反查
            if (!lemma || !available) return null;
            const d2 = await chunk(chunkOf(lemma));
            return d2[lemma] ? { parts: d2[lemma], key: lemma, via: true } : null;
          },
        };
      })();

      const DZ_SUP = "¹²³⁴⁵⁶⁷⁸⁹";
      function dict21HTML(word, parts, via) {
        const real = parts.filter(p => p.g.length);   // 只剩"见 X"的词条不显示
        if (!real.length) return "";
        const showHead = parts.length > 1 || via;
        let html = `<div class="detail-section-title">21世纪大英汉词典</div>`;
        for (const [pi, p] of real.entries()) {
          const sup = p.hom ? (DZ_SUP[Number(p.hom) - 1] || p.hom) : "";
          html += `<div class="dz-part">`;
          if (showHead) html += `<div class="dz-head">${esc(p.h || word)}` +
            (sup ? `<span class="dz-sup">${esc(sup)}</span>` : "") +
            (via && pi === 0 ? `<span class="dz-via">变形词·原形</span>` : "") + `</div>`;

          for (const g of p.g) {
            html += `<div class="dz-group">${g.p ? `<span class="dz-pos">${esc(g.p)}</span>` : ""}<div class="dz-senses">`;
            for (const s of g.s) {
              const hasEx = s.ex && s.ex.length;
              const t = hasEx ? s.t.replace(/[：:]\s*$/, "") : s.t;
              html += `<div class="dz-sense">${s.n ? `<span class="dz-num">${esc(s.n)}</span>` : ""}` +
                `<span class="dz-text">${esc(t)}</span>` +
                (hasEx ? s.ex.map(e => `<span class="dz-ex"><span class="dz-ex-en">${esc(e[0])}</span>` +
                  (e[1] ? `<span class="dz-ex-zh">${esc(e[1])}</span>` : "") + `</span>`).join("") : "") +
                `</div>`;
            }
            html += `</div></div>`;
          }
          if (p.phr && p.phr.length) {
            html += `<div class="dz-line"><span class="dz-label">短语</span><div class="dz-items">` +
              p.phr.map(x => `<div class="dz-phr"><span class="dz-phr-p">${esc(x.p)}</span>` +
                (x.g ? `<span class="dz-phr-g">${esc(x.g)}</span>` : "") + `</div>`).join("") + `</div></div>`;
          }
          for (const [label, arr] of [["同义词", p.syn], ["反义词", p.ant], ["变形", p.wf], ["参见", p.ref]]) {
            if (!arr || !arr.length) continue;
            html += `<div class="dz-line"><span class="dz-label">${label}</span><div class="dz-chips">` +
              arr.map(v => `<span class="dz-chip">${esc(v)}</span>`).join("") + `</div></div>`;
          }
          if (p.ph) html += `<div class="dz-phone">${esc(p.ph)}</div>`;
          html += `</div>`;
        }
        return `<div class="detail-section dict21">${html}</div>`;
      }

      let dzSeq = 0;
      function attachDict21(scope, word, isMobile) {
        if (!DICT21_ENABLED) return;
        const seq = ++dzSeq;   // 每次重渲染都作废上一张待回来的词典块
        if (isMobile) return;
        Dict21.get(word).then(res => {
          if (seq !== dzSeq || !res || !scope.isConnected) return;
          const html = dict21HTML(word, res.parts, res.via);
          if (!html) return;
          const box = document.createElement("div");
          box.innerHTML = html;
          const el = box.firstElementChild;
          const defSec = scope.querySelector(".detail-section");
          if (defSec && defSec.parentNode === scope) defSec.insertAdjacentElement("afterend", el);
          else scope.appendChild(el);
        });
      }

      function showDetailPanel(item) {
        const panel = document.getElementById("detailPanel");
        const content = document.getElementById("detailContent");
        const placeholder = panel && panel.querySelector(".detail-placeholder");
        if (!panel || !content) return;

        if (placeholder) placeholder.style.display = "none";
        content.style.display = "block";

        const w = encodeURIComponent(item.word);
        const phonetic = getLocalIPA(item.word) || "";
        const isMobile = window.innerWidth <= 1024;

        const posTags = (item.pos || [])
          .map(p => `<span class="detail-pos-tag">${POS_ZH[p] || p}</span>`)
          .join("");

        // 释义（CSV 中文释义）
        const defHTML = item.def
          ? `<div class="detail-section"><div class="detail-section-title">Definition</div><div class="detail-def">${esc(item.def)}</div></div>`
          : "";

        // 例句
        const examples = buildDetailExamples(item.word);
        const exampleHTML = examples.length
          ? `<div class="detail-section"><div class="detail-section-title">Examples</div>` +
            examples.map(({ text, source }) => {
              let icon = "•", cls = "";
              if (source === "ai-spoken") { icon = "Spoken"; cls = "spoken"; }
              else if (source === "ai-written") { icon = "Written"; cls = "written"; }
              else if (source === "ecdict") { icon = "ECD"; cls = "ecdict"; }
              const wordRegex = new RegExp(`(${esc(item.word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
              const hl = esc(text).replace(wordRegex, '<span class="example-hl">$1</span>');
              return `<div class="example-sentence"><span class="example-icon ${cls}">${icon}</span><span>${hl}</span></div>`;
            }).join("") + `</div>`
          : "";

        // 搜索词高亮
        const searchQ = currentFilter.search;
        let detailWordHTML = esc(item.word);
        if (searchQ) {
          const searchRegex = new RegExp(`(${searchQ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
          detailWordHTML = detailWordHTML.replace(searchRegex, '<span class="search-hl">$1</span>');
        }

        content.innerHTML = `
          <div class="detail-header">
            ${isMobile ? '<button class="detail-close-btn" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg></button>' : ""}
            <div class="detail-title-row">
              <div class="detail-word">${detailWordHTML}</div>
              ${posTags ? `<div class="detail-pos">${posTags}</div>` : ""}
              ${phonetic ? `<span class="detail-phonetic">${esc(phonetic)}</span>` : ""}
              ${syllableSlot(item.word)}
              <button class="detail-play-btn" type="button" title="Play pronunciation" aria-label="Play pronunciation">
                ${icon("speaker-wave", 16)}
              </button>
              <div class="detail-links">${dictLinksHTML(w)}</div>
            </div>
          </div>
          <div class="detail-body">
            ${defHTML}
            ${exampleHTML}
          </div>
        `;
        fillSyllables(content);

        content.querySelector(".detail-play-btn")?.addEventListener("click", () => playDetailWord(item.word));
        content.querySelector(".detail-close-btn")?.addEventListener("click", closeDetailPanel);
        requestAnimationFrame(() => fitDictLinks(content));
      }

      function closeDetailPanel() {
        const panel = document.getElementById("detailPanel");
        const content = document.getElementById("detailContent");
        const placeholder = panel && panel.querySelector(".detail-placeholder");
        if (placeholder) placeholder.style.display = "flex";
        if (content) { content.style.display = "none"; content.innerHTML = ""; }
        if (panel && window.innerWidth <= 1024) panel.style.display = "none";
        document.querySelectorAll(".card.selected").forEach(c => c.classList.remove("selected"));
      }

      function playDetailWord(word) {
        const cached = AudioCache.get(word);
        const audio = cached ? cached : new Audio(AudioCache._url(word));
        audio.play().catch(() => {});
      }

      // ── 手机端行内展开：手风琴式，一次只展开一行 ──
      function collapseRowDetails() {
        document.querySelectorAll("#grid .card.expanded").forEach(c => c.classList.remove("expanded"));
      }
      function toggleRowDetail(card, item) {
        const box = card.querySelector(".card-detail");
        if (!box) return;
        if (card.classList.contains("expanded")) {
          card.classList.remove("expanded");
          return;
        }
        collapseRowDetails();
        // 先展开再绑定：bindWnUI 需要按可见宽度做 ≥480px 门槛判定，隐藏时 clientWidth 为 0
        card.classList.add("expanded");
        if (!box.dataset.loaded) {
          box.innerHTML = Explorer.inlineHTML(item.word);
          fillSyllables(box);
          box.dataset.loaded = "1";
          box.querySelectorAll(".rel-word").forEach(b =>
            b.addEventListener("click", () => openOverlayExplorer(b.dataset.word)));
          Explorer.bindWn(box, (w) => openOverlayExplorer(w));
        }
      }
      // 行内详情里点关系词 → 打开全屏浮层探索器继续下钻
      function openOverlayExplorer(word) {
        const panel = document.getElementById("detailPanel");
        if (!panel) return;
        panel.style.display = "flex";
        Explorer.start(word);
      }

      /* ═══════════════════════════════════════
   WORDNET 关联探索器（仅 list 模式 · 右侧详情面板内）
   以任意词为起点，无限层级探索同/反义词；面包屑 + 悬浮栏防迷失。
═══════════════════════════════════════ */
      const REL_ORDER = ["v", "n", "adj", "adv"];
      const REL_POS_LABEL = { v: "v.", n: "n.", adj: "adj.", adv: "adv." };

      /* ═══════════════════════════════════════
         WN GRAPH · D3 WordNet 关系图（Graph tab）
         分区树：上位上方逐行 / 反义左列 / 同义右列 / 下位中心正下方横排(画布增宽) / 同位最底横排圆角虚线
         零重叠保证：分区摆放 + 碰撞推挤，画布高度随内容增长
      ═══════════════════════════════════════ */
      const WnGraph = (() => {
        const KINDS = ["syn", "ant", "hyper", "coord", "hypo"];
        const LABELS = { syn: "Synonym 近义词", ant: "Antonym 反义词", hyper: "Hypernym 上位词", coord: "Coordinate 同位词", hypo: "Hyponym 下位词" };
        const CAP = 6, CHAIN_VIS = 2, RH = 54, LP = 38, BASE_H = 320, GAP = 6;
        let uidSeq = 0, mctx = null;

        const hasGraph = (rel) => !!rel && KINDS.some(k => rel[k] && Object.keys(rel[k]).some(p => (rel[k][p] || []).length));
        const posListOf = (rel) => REL_ORDER.filter(p => KINDS.some(k => rel[k] && (rel[k][p] || []).length));
        const keyOfLabel = {};
        REL_ORDER.forEach(p => { keyOfLabel[REL_POS_LABEL[p]] = p; });

        function measure(text, size, weight, family) {
          if (!mctx) mctx = document.createElement("canvas").getContext("2d");
          mctx.font = weight + " " + size + "px " + family;
          return mctx.measureText(text).width;
        }

        /* 走线避让：轨道（横向段）只能落在词框之间的空隙里。
           不避让时上位链会穿框：父子被排在同一行 → 横线从两个词中间穿过；
           跨两行以上 → 折线中点恰好落在中间那一行的词框上。 */
        function hitH(bands, y, xLo, xHi, a, b) {
          return bands.some(n => y > n.y0 && y < n.y1 && n.x1 > xLo && n.x0 < xHi && n.id !== a && n.id !== b);
        }
        function hitV(bands, x, yLo, yHi, a, b) {
          return bands.some(n => x > n.x0 && x < n.x1 && yHi > n.y0 && yLo < n.y1 && n.id !== a && n.id !== b);
        }
        // 从 want 向两侧逐档外扩，返回第一条满足 ok() 的坐标（找不到给 null）
        function scanNearest(lo, hi, want, ok) {
          const a = Math.ceil(lo), b = Math.floor(hi);
          const w = Math.round(Math.min(Math.max(want, a), b));
          for (let d = 0; d <= Math.max(w - a, b - w); d++) {
            if (w - d >= a && ok(w - d)) return w - d;
            if (w + d <= b && w + d !== w - d && ok(w + d)) return w + d;
          }
          return null;
        }
        // 兜底：整张画布都挤不出空隙时，取“压框数”最少的一条（同分取离 want 近的）
        function scanCheapest(lo, hi, want, cost) {
          let best = null, bc = 1e9, bd = 1e9;
          for (let v = Math.ceil(lo); v <= Math.floor(hi); v++) {
            const c = cost(v), d = Math.abs(v - want);
            if (c < bc || (c === bc && d < bd)) { bc = c; bd = d; best = v; }
          }
          return best;
        }
        const railCost = (bands, y, xLo, xHi, sx, tx, sy, ty, skipS, skipT) =>
          bands.filter(n => y > n.y0 && y < n.y1 && n.x1 > xLo && n.x0 < xHi).length +
          bands.filter(n => n.id !== skipS && sx > n.x0 && sx < n.x1 &&
            Math.max(y, sy) > n.y0 && Math.min(y, sy) < n.y1).length +
          bands.filter(n => n.id !== skipT && tx > n.x0 && tx < n.x1 &&
            Math.max(y, ty) > n.y0 && Math.min(y, ty) < n.y1).length;
        // 轨道 y：横向段不能压在任何一个词框上（含两端自己的框），两端竖直短段（s.x→轨道、轨道→t.x）也不能穿框。
        // 窗口内没有空隙时（词性 All 之类密集布局）把搜索扩到整张画布，而不是退回压框的 want。
        function pickRail(bands, want, yLo, yHi, xLo, xHi, sx, tx, sy, ty, skipS, skipT, lim) {
          const clean = (y) => !hitH(bands, y, xLo, xHi, null, null) &&
            !hitV(bands, sx, Math.min(y, sy), Math.max(y, sy), skipS, null) &&
            !hitV(bands, tx, Math.min(y, ty), Math.max(y, ty), skipT, null);
          const best = scanNearest(yLo, yHi, want, clean);
          if (best !== null) return best;
          if (!lim) return want;
          const wide = scanNearest(lim.y0, lim.y1, want, y =>
            !hitH(bands, y, xLo, xHi, null, null) &&
            !hitV(bands, sx, Math.min(y, sy), Math.max(y, sy), skipS, null) &&
            !hitV(bands, tx, Math.min(y, ty), Math.max(y, ty), skipT, null));
          return wide === null ? scanCheapest(lim.y0, lim.y1, want,
            y => railCost(bands, y, xLo, xHi, sx, tx, sy, ty, skipS, skipT)) : wide;
        }
        const laneCost = (bands, x, yLo, yHi, skipS, skipT) =>
          bands.filter(n => n.id !== skipS && n.id !== skipT &&
            x > n.x0 && x < n.x1 && yHi > n.y0 && yLo < n.y1).length;
        // 竖向通道 x：找离 want 最近、整段纵向都不穿词框的 x（侧边栏 spine、下位/同位下落段共用）
        function pickLane(bands, want, xLo, xHi, yLo, yHi, skipS, skipT, lim) {
          const clean = (x) => !hitV(bands, x, yLo, yHi, skipS, skipT);
          const best = scanNearest(xLo, xHi, want, clean);
          if (best !== null) return best;
          if (!lim) return want;
          const wide = scanNearest(lim.x0, lim.x1, want, clean);
          return wide === null ? scanCheapest(lim.x0, lim.x1, want,
            x => laneCost(bands, x, yLo, yHi, skipS, skipT)) : wide;
        }
        // 同一行父子的水平缝是否被第三个词框占用（ elbowPath 走线用这一判定）
        function sideCorridorOpen(bands, s, t) {
          const dir = t.x > s.x ? 1 : -1;
          const p = s.x + dir * (s.w / 2 + 2), q = t.x - dir * (t.w / 2 + 3);
          return !hitH(bands, s.y, Math.min(p, q), Math.max(p, q), s.id, t.id);
        }
        /* 竖段让路：框的正上方/正下方被别的词框压住时，先横挪一步（挪线走 jogY），
           再沿一条不被压的竖线走完全程；优先离原点近的空隙，实在没有才回退原 x */
        function detourX(bands, x0, fromY, toY, jogY, skip, lim) {
          const ok = (x) => !hitV(bands, x, Math.min(fromY, toY), Math.max(fromY, toY), skip, null) &&
            !hitH(bands, jogY, Math.min(x0, x), Math.max(x0, x), skip, null);
          const near = scanNearest(x0 - 95, x0 + 95, x0, ok);
          if (near !== null) return near;
          const wide = lim && scanNearest(lim.x0, lim.x1, x0, ok);
          return wide === null || wide === undefined ? x0 : wide;
        }

        function render(container, opts) {
          if (!window.d3 || !hasGraph(opts.rel)) return false;
          const d3lib = window.d3;
          const { rel, word, isLocal, onDrill } = opts;
          const uid = ++uidSeq;
          const family = getComputedStyle(container).fontFamily || "system-ui, sans-serif";
          const plist = posListOf(rel);
          const pref = (opts.posPref || []).map(l => keyOfLabel[l]).find(p => plist.includes(p));
          const state = { pos: pref || plist[0], open: {}, chain: {} };

          function build(poss) {
            const nodes = new Map(), links = [];
            const add = (w, p) => {
              const k = String(w).toLowerCase();
              if (!nodes.has(k))
                nodes.set(k, { id: k, label: String(w).replace(/_/g, " "), posSet: new Set(), local: isLocal(w), zone: "side" });
              const nd = nodes.get(k);
              if (p) nd.posSet.add(REL_POS_LABEL[p]);
              return nd;
            };
            const center = add(word);
            center.center = true; center.x = 0; center.y = 0; center.zone = "fixed";

            /* ── 上位：链 → 向上行（row = 深度），共享祖先合并 ── */
            const chains = [], seenChain = new Set();
            poss.forEach(p => (rel.hyper && rel.hyper[p] || []).forEach((ch, ci) => {
              const sig = p + "|" + ch.join(">");
              if (seenChain.has(sig) || !ch.length) return;
              seenChain.add(sig);
              chains.push({ key: p + "#" + ci, words: ch, p });
            }));
            const depthOf = new Map();
            chains.forEach(c => {
              const vis = Math.min(c.words.length, state.chain[c.key] || CHAIN_VIS);
              let prev = center;
              for (let d = 0; d < vis; d++) {
                const nd = add(c.words[d], c.p);
                const dep = d + 1;
                nd.hyper = true;
                if (!depthOf.has(nd) || depthOf.get(nd) > dep) depthOf.set(nd, dep);
                if (nd !== prev) links.push({ kind: "hyper", s: prev, t: nd });
                prev = nd;
              }
              if (c.words.length > vis) {
                const bub = { bubble: true, id: "bub#" + c.key, chainKey: c.key, label: "+" + (c.words.length - vis), zone: "row", dep: vis + 1 };
                nodes.set("bub#" + c.key, bub);
                links.push({ kind: "hyper", s: prev, t: bub, ghost: true });
              }
            });

            /* ── 四类关系：syn 右列 / ant 左列 / hypo 中心正下方横排（单行从左到右，
               画布随内容加宽横向滚动，中段留出中央通道）/ coord 最底部独立横排（远离其他区）── */
            const seqs = {};
            ["syn", "ant", "hypo", "coord"].forEach(kind => {
              const items = [], seen = new Set();
              poss.forEach(p => (rel[kind] && rel[kind][p] || []).forEach(w => {
                const k = String(w).toLowerCase();
                if (!seen.has(k)) { seen.add(k); items.push({ w, p }); }
              }));
              if (!items.length) return;
              const openN = state.open[kind] ? items.length : Math.min(items.length, CAP);
              const seq = [];
              for (let i = 0; i < openN; i++) {
                const nd = add(items[i].w, items[i].p);
                seq.push(nd);
                links.push({ kind, s: center, t: nd });
              }
              if (openN < items.length) {
                const bub = { bubble: true, id: "bub#" + kind, kind, label: "+" + (items.length - openN), zone: kind };
                nodes.set("bub#" + kind, bub);
                seq.push(bub);
                links.push({ kind, s: center, t: bub, ghost: true });
              }
              seq.forEach(nd => { nd.wnKind = kind; });
              seqs[kind] = seq;
            });

            /* ── 尺寸（须在定位前）── */
            nodes.forEach(nd => {
              if (nd.bubble) { nd.w = Math.max(30, measure(nd.label, 11, "600", family) + 10); nd.h = 26; return; }
              const tag = poss.length > 1 && nd.posSet.size ? " " + [...nd.posSet].join("/") : "";
              nd.tag = tag;
              const tw = measure(nd.label + tag, nd.center ? 16 : 13, nd.center ? "700" : "600", family);
              nd.w = Math.round(tw + (nd.center ? 40 : 24));
              nd.h = nd.center ? 36 : 26;
            });

            /* ── 分区定位（结构性零重叠）：上位行在上 / ant 左列 / syn 右列 /
               hypo 单行横排（左→右，画布增宽，中央留 120px 通道供同位曲线穿过）/
               coord 更下方独立横排，圆角虚线走专属水平轨道 ── */
            const rowMap = {};
            nodes.forEach(nd => {
              if (nd.bubble && nd.chainKey) (rowMap[nd.dep] = rowMap[nd.dep] || []).push(nd);
              else if (nd.hyper) { const dep = depthOf.get(nd); (rowMap[dep] = rowMap[dep] || []).push(nd); }
            });
            let rowHalf = 0;
            Object.keys(rowMap).map(Number).sort((a, b) => a - b).forEach(dep => {
              const row = rowMap[dep];
              const total = row.reduce((s, nd) => s + nd.w, 0) + 18 * (row.length - 1);
              let x = -total / 2;
              row.forEach(nd => { nd.x = x + nd.w / 2; nd.y = -dep * RH; x += nd.w + 18; });
              rowHalf = Math.max(rowHalf, total / 2);
            });
            const colBase = rowHalf + 80;
            const sidePlace = (kind, sign) => {
              const seq = seqs[kind]; if (!seq) return -1e9;
              const y0 = -((seq.length - 1) * LP) / 2;
              seq.forEach((nd, i) => {
                nd.zone = kind; nd.y = y0 + i * LP;
                nd.x = sign > 0 ? colBase + nd.w / 2 : -colBase - nd.w / 2;
              });
              return y0 + (seq.length - 1) * LP + seq[seq.length - 1].h / 2;
            };
            const sideBottom = Math.max(sidePlace("syn", 1), sidePlace("ant", -1));
            /* 横排带：保持左→右词序；withGap 时跳过中央通道区（通道内不摆节点） */
            const CORR = 120, GAPX = 18;
            function rowBand(seq, y, withGap) {
              const sim = (x0) => {
                let cur = x0; const xs = [];
                for (const nd of seq) {
                  if (withGap && cur < CORR / 2 && cur + nd.w > -CORR / 2) cur = CORR / 2;
                  xs.push(cur); cur += nd.w + GAPX;
                }
                return { xs, total: cur - GAPX - x0 };
              };
              const start = -sim(0).total / 2;
              const { xs } = sim(start);
              seq.forEach((nd, i) => { nd.zone = "down"; nd.x = xs[i] + nd.w / 2; nd.y = y; });
            }
            const hypoY = Math.max(sideBottom, center.h / 2) + 76;
            let hypoBottom = -1e9;
            if (seqs.hypo) {
              rowBand(seqs.hypo, hypoY, true);
              hypoBottom = seqs.hypo.reduce((m, nd) => Math.max(m, nd.y + nd.h / 2), -1e9);
            }
            const coordY = Math.max(hypoBottom, sideBottom, center.h / 2) + 108;
            if (seqs.coord) rowBand(seqs.coord, coordY, false);
            const meta = {
              synSpine: colBase - 34, antSpine: -(colBase - 34),
              hypoRail: hypoY - 34, coordRail: coordY - 44
            };

            /* ── 碰撞推挤：非上位侧项沿自身轴（纵列=下移，左右列=外侧移）── */
            const placeable = [];
            nodes.forEach(nd => { if (!nd.center && nd.x !== undefined) placeable.push(nd); });
            const movable = (nd) => nd.zone === "down" || nd.zone === "syn" || nd.zone === "ant" || nd.zone === "hypo" || nd.zone === "coord";
            for (let iter = 0; iter < 16; iter++) {
              let dirty = false;
              for (let i = 0; i < placeable.length; i++) {
                for (let j = i + 1; j < placeable.length; j++) {
                  let a = placeable[i], b = placeable[j];
                  const ox = (a.w + b.w) / 2 + GAP - Math.abs(a.x - b.x);
                  const oy = (a.h + b.h) / 2 + GAP - Math.abs(a.y - b.y);
                  if (ox <= 0 || oy <= 0) continue;
                  if (a.hyper && b.hyper) continue;
                  if (!movable(a) && !movable(b)) continue;
                  let mv = movable(a) ? a : b;
                  const other = mv === a ? b : a;
                  dirty = true;
                  if (mv.zone === "down") mv.y = other.y + other.h / 2 + mv.h / 2 + 10;
                  else { const dir = mv.y >= other.y ? 1 : -1; mv.y = other.y + dir * (other.h / 2 + mv.h / 2 + 10); }
                }
              }
              if (!dirty) break;
            }

            /* ── 走线走廊：词框四周各外扩 4px 呼吸位，连线只在空隙里走 ──
               用函数取：拖拽后坐标变了，走廊要跟着当前坐标重算（nodes 是 Map） */
            meta.bandsOf = () => {
              const arr = [];
              nodes.forEach(nd => {
                if (nd.x === undefined) return;
                arr.push({ id: nd.id, x0: nd.x - nd.w / 2 - 4, x1: nd.x + nd.w / 2 + 4,
                  y0: nd.y - nd.h / 2 - 4, y1: nd.y + nd.h / 2 + 4 });
              });
              return arr;
            };

            /* ── 尺寸盒（bbox）── */
            let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
            nodes.forEach(nd => {
              if (nd.x === undefined) return;
              minX = Math.min(minX, nd.x - nd.w / 2); maxX = Math.max(maxX, nd.x + nd.w / 2);
              minY = Math.min(minY, nd.y - nd.h / 2); maxY = Math.max(maxY, nd.y + nd.h / 2);
            });
            /* 走线可用范围：画布比内容盒各侧多留 40/45px，绕行的轨道/通道不能越出这个盒子 */
            meta.route = { x0: minX - 38, x1: maxX + 38, y0: minY - 42, y1: maxY + 42 };
            return { nodes, links, center, bbox: { minX, minY, maxX, maxY }, meta };          }

          // 连接线路径：肘线统一加 8px 圆角（coord 轨道保留原有更宽的圆角）
          // 完全由节点当前坐标驱动 → 拖拽任意节点时连线实时跟随
          const RND = 8;
          function roundPath(pts) {
            let d = `M${pts[0][0]},${pts[0][1]}`;
            for (let i = 1; i < pts.length - 1; i++) {
              const [px, py] = pts[i - 1], [ax, ay] = pts[i], [bx, by] = pts[i + 1];
              const inL = Math.abs(ax - px) + Math.abs(ay - py);
              const outL = Math.abs(bx - ax) + Math.abs(by - ay);
              const r = Math.min(RND, inL / 2, outL / 2);
              if (r < 1) { d += `L${ax},${ay}`; continue; }
              d += `L${ax + (px - ax) * r / inL},${ay + (py - ay) * r / inL}`
                + `Q${ax},${ay} ${ax + (bx - ax) * r / outL},${ay + (by - ay) * r / outL}`;
            }
            const last = pts[pts.length - 1];
            return d + `L${last[0]},${last[1]}`;
          }

          function elbowPath(L, center, meta) {
            const cx = center.x, cy = center.y;
            const bands = meta.bandsOf ? meta.bandsOf() : [];
            const lim = meta.route;
            const t = L.t;
            if (L.kind === "hyper") {
              const s = L.s;
              const xLo = Math.min(s.x, t.x), xHi = Math.max(s.x, t.x);
              if (Math.abs(s.y - t.y) < 2) { // 父子同一行：走两框之间的水平缝，被占则从行的上方绕
                if (sideCorridorOpen(bands, s, t)) {
                  const dir = t.x > s.x ? 1 : -1;
                  return `M${s.x + dir * (s.w / 2 + 2)},${s.y}H${t.x - dir * (t.w / 2 + 3)}`;
                }
                const top = Math.min(s.y - s.h / 2, t.y - t.h / 2) - 2;
                const sy2 = s.y - s.h / 2 - 2, ty2 = t.y - t.h / 2 - 3;
                const rail = pickRail(bands, top - 14, top - 40, top - 5, xLo - 4, xHi + 4, s.x, t.x, sy2, ty2, s.id, t.id, lim);
                return roundPath([[s.x, sy2], [s.x, rail], [t.x, rail], [t.x, ty2]]);
              }
              const sy = s.y - s.h / 2 - 2, ty = t.y + t.h / 2 + 3;
              const lo = Math.min(sy, ty) + 1, hi = Math.max(sy, ty) - 1;
              if (Math.abs(s.x - t.x) < 2) { // 同列直上：中间夹着别的词时先侧移让路
                if (!hitV(bands, s.x, lo, hi, s.id, t.id)) return `M${s.x},${sy}V${ty}`;
                const jog = s.x + 30;
                const rail = pickRail(bands, (sy + ty) / 2, lo, hi, Math.min(s.x, jog), Math.max(s.x, jog), s.x, t.x, sy, ty, s.id, t.id, lim);
                return roundPath([[s.x, sy], [s.x, rail], [jog, rail], [jog, ty], [t.x, ty]]);
              }
              const wantY = (sy + ty) / 2;
              const midY = pickRail(bands, wantY, lo, hi, xLo, xHi, s.x, t.x, sy, ty, s.id, t.id, lim);
              if (!hitV(bands, s.x, midY, sy, s.id, t.id) && !hitV(bands, t.x, midY, ty, t.id, s.id)) {
                return roundPath([[s.x, sy], [s.x, midY], [t.x, midY], [t.x, ty]]);
              }
              // 竖段仍被第三个词框压住（父子之间夹着别的列）：两端各自横挪一步再走轨道
              const sJog = sy + Math.sign(wantY - sy) * 9, tJog = ty + Math.sign(wantY - ty) * 9;
              const sLane = detourX(bands, s.x, sy, wantY, sJog, s.id, lim);
              const tLane = detourX(bands, t.x, ty, wantY, tJog, t.id, lim);
              const rail = pickRail(bands, wantY, Math.min(sJog, tJog) + 1, Math.max(sJog, tJog) - 1,
                Math.min(sLane, tLane), Math.max(sLane, tLane), sLane, tLane, sJog, tJog, s.id, t.id, lim);
              return roundPath([[s.x, sy], [s.x, sJog], [sLane, sJog], [sLane, rail],
                [tLane, rail], [tLane, tJog], [t.x, tJog], [t.x, ty]]);
            }
            const sy = cy + center.h / 2 + 2;
            if (L.kind === "hypo") {
              const ty = t.y - t.h / 2 - 3;
              if (Math.abs(t.x - cx) < 6 && !hitV(bands, cx, sy, ty, center.id, t.id)) return `M${cx},${sy}V${ty}`;
              const rail = pickRail(bands, meta.hypoRail, Math.min(sy, ty) + 1, Math.max(sy, ty) - 1,
                Math.min(cx, t.x), Math.max(cx, t.x), cx, t.x, sy, ty, center.id, t.id, lim);
              return roundPath([[cx, sy], [cx, rail], [t.x, rail], [t.x, ty]]);
            }
            if (L.kind === "coord") {
              const ty = t.y - t.h / 2 - 3;
              if (Math.abs(t.x - cx) < 26 && !hitV(bands, cx, sy, ty, center.id, t.id)) return `M${cx},${sy}V${ty}`;
              const g = t.x > cx ? 1 : -1;
              const rail = pickRail(bands, meta.coordRail, sy + 19, Math.max(ty - 19, sy + 19),
                Math.min(cx, t.x), Math.max(cx, t.x), cx, t.x, sy, ty, center.id, t.id, lim);
              // 目标框正上方被别的词框挡住：竖线整体挪到最近的空隙，再从框上方横向进框
              if (Math.abs(t.x - cx) < 26 || hitV(bands, t.x, rail + 18, ty, center.id, t.id)) {
                const lane = pickLane(bands, cx, cx - 70, cx + 70, sy, ty, center.id, t.id, lim);
                return roundPath([[cx, sy], [lane, sy], [lane, ty - 20], [t.x, ty - 20], [t.x, ty]]);
              }
              return `M${cx},${sy}V${rail - 18}Q${cx},${rail} ${cx + g * 18},${rail}H${t.x - g * 18}Q${t.x},${rail} ${t.x},${rail + 18}V${ty}`;
            }
            const spineWanted = L.kind === "syn" ? meta.synSpine : meta.antSpine;
            const startX = L.kind === "syn" ? cx + center.w / 2 + 2 : cx - center.w / 2 - 2;
            const endX = L.kind === "syn" ? t.x - t.w / 2 - 3 : t.x + t.w / 2 + 3;
            // 竖向通道：从中心行一路拉到目标行，压到别的词框就换旁边最近的一条空隙；
            // 同一段还要保证中心→通道的横向进料不压框
            const laneWant = spineWanted;
            const laneOk = (x) => !hitV(bands, x, Math.min(cy, t.y), Math.max(cy, t.y), center.id, t.id) &&
              !hitH(bands, cy, Math.min(startX, x), Math.max(startX, x), center.id, t.id);
            let lane = scanNearest(laneWant - 60, laneWant + 60, laneWant, laneOk);
            if (lane === null && lim) lane = scanNearest(lim.x0, lim.x1, laneWant, laneOk);
            if (lane === null) lane = pickLane(bands, laneWant, laneWant - 60, laneWant + 60,
              Math.min(cy, t.y), Math.max(cy, t.y), center.id, t.id, lim);
            const loX = Math.min(lane, endX), hiX = Math.max(lane, endX);
            if (hitH(bands, t.y, loX, hiX, center.id, t.id)) { // 侧向进料被挡：改从该词的外侧边进入
              const dirY = t.y > cy ? 1 : -1; // 词在中心下方 → 绕到它的下边
              const side = t.y + dirY * (t.h / 2 + 3);
              const yLo = dirY > 0 ? side + 4 : side - 40;
              const yHi = dirY > 0 ? side + 40 : side - 4;
              const rail = pickRail(bands, side + dirY * 14, yLo, yHi, loX, hiX, lane, t.x, cy, side, center.id, t.id, lim);
              return roundPath([[startX, cy], [lane, cy], [lane, rail], [t.x, rail], [t.x, side]]);
            }
            return roundPath([[startX, cy], [lane, cy], [lane, t.y], [endX, t.y]]);
          }

          let scrEl = null, firstPaint = true;
          // 展开后画布变高 → 页面自动上移恰好等于新增高度，视野里的内容原地不动
          function growPage(px) {
            if (px <= 1) return;
            let a = container.parentElement;
            while (a) {
              const oy = getComputedStyle(a).overflowY;
              if ((oy === "auto" || oy === "scroll") && a.scrollHeight > a.clientHeight + 1) { a.scrollBy({ top: px, behavior: "smooth" }); return; }
              a = a.parentElement;
            }
            (document.scrollingElement || document.documentElement).scrollBy({ top: px, behavior: "smooth" });
          }

          function paint() {
            const prevSL = scrEl ? scrEl.scrollLeft : null;
            container.innerHTML = "";
            // 图卡片：不透明背景 + 系统色边框 + 裁剪，滚动时不与释义穿叠
            const card = document.createElement("div");
            card.className = "wn-graph";
            container.appendChild(card);
            const poss = state.pos === "all" ? plist : [state.pos];
            const { nodes, links, center, bbox, meta } = build(poss);
            const W0 = Math.max(320, (container.clientWidth || 480) - 14); // 扣除卡片内边距/边框
            const W = Math.max(W0, (bbox.maxX - bbox.minX) + 80); // 空间不够 → 画布随内容加宽
            const H = Math.max(BASE_H, (bbox.maxY - bbox.minY) + 90);

            if (plist.length > 1) {
              const bar = document.createElement("div");
              bar.className = "wn-posbar";
              plist.forEach(p => {
                const b = document.createElement("button");
                b.type = "button"; b.textContent = REL_POS_LABEL[p];
                b.className = state.pos === p ? "on" : "";
                b.addEventListener("click", () => { state.pos = p; paint(); });
                bar.appendChild(b);
              });
              const bAll = document.createElement("button");
              bAll.type = "button"; bAll.textContent = "All";
              bAll.className = state.pos === "all" ? "on" : "";
              bAll.addEventListener("click", () => { state.pos = "all"; paint(); });
              bar.appendChild(bAll);
              card.appendChild(bar);
            }

            const scr = d3lib.select(card).append("div").attr("class", "wn-scroll")
              .style("width", W0 + "px").style("height", H + "px");
            const svg = scr.append("svg")
              .attr("class", "wn-svg").attr("viewBox", `0 0 ${W} ${H}`)
              .style("width", W + "px").style("height", H + "px");
            const centerScroll = () => { scr.node().scrollLeft = Math.max(0, (W - W0) / 2); };
            scrEl = scr.node();
            if (firstPaint) { centerScroll(); firstPaint = false; }
            else scrEl.scrollLeft = prevSL; // 重绘（展开/换词性）保持横向视野
            const defs = svg.append("defs");
            const filt = defs.append("filter").attr("id", `wnGlow${uid}`)
              .attr("x", "-70%").attr("y", "-70%").attr("width", "240%").attr("height", "240%");
            filt.append("feDropShadow").attr("class", "wn-glow")
              .attr("dx", 0).attr("dy", 0)
              .attr("stdDeviation", 7).attr("flood-opacity", 0.4);
            const mkMarker = (name, cls) => {
              defs.append("marker").attr("id", name).attr("viewBox", "0 0 10 10")
                .attr("refX", 5).attr("refY", 5).attr("markerWidth", 7).attr("markerHeight", 7)
                .attr("orient", "auto-start-reverse")
                .append("circle").attr("cx", 5).attr("cy", 5).attr("r", 2.6).attr("class", cls);
            };
            mkMarker(`wnAH${uid}`, "wn-mk-hyper");
            mkMarker(`wnAG${uid}`, "wn-mk-hypo");

            const g = svg.append("g");
            const lg = g.append("g");
            const linkItems = [];
            links.forEach(L => {
              const pel = lg.append("path").attr("class", "wn-link wn-link-" + L.kind)
                .attr("d", elbowPath(L, center, meta))
                .attr("fill", "none")
                .attr("stroke-width", 1)
                .attr("stroke-dasharray", L.kind === "ant" ? "5 4" : L.kind === "coord" ? "6 5" : L.ghost ? "2 3" : null)
                .attr("opacity", L.ghost ? 0.55 : 0.85)
                .attr("data-s", L.s.id).attr("data-t", L.t.id)
                .attr("marker-end", !L.ghost && L.kind === "hyper" ? `url(#wnAH${uid})`
                  : !L.ghost && L.kind === "hypo" && L.s.center ? `url(#wnAG${uid})` : null);
              linkItems.push({ L, el: pel });
            });

            // 拖拽：任意节点（含中心词/气泡）可拖动，相关连线逐帧重算路径
            const dragBehavior = d3lib.drag()
              .on("drag", function (ev, nd) {
                nd.x = ev.x; nd.y = ev.y;
                d3lib.select(this).attr("transform", `translate(${nd.x},${nd.y})`);
                linkItems.forEach(it => {
                  if (it.L.s === nd || it.L.t === nd) it.el.attr("d", elbowPath(it.L, center, meta));
                });
              });

            let moved = false, downXY = null;
            const svgNode = svg.node();
            svgNode.addEventListener("pointerdown", e => { downXY = [e.clientX, e.clientY]; moved = false; });
            svgNode.addEventListener("pointermove", e => {
              if (downXY && Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) > 4) moved = true;
            });

            const ng = g.append("g");
            nodes.forEach(nd => {
              const kindCls = (nd.hyper || nd.chainKey) ? " wn-k-hyper" : nd.wnKind ? " wn-k-" + nd.wnKind : "";
              const el = ng.append("g").datum(nd)
                .attr("transform", `translate(${nd.x},${nd.y})`)
                .attr("class", (nd.bubble ? "wn-bub"
                  : "wn-node" + (nd.center ? " wn-center" : nd.local ? "" : " wn-ext")) + kindCls);
              el.call(dragBehavior);
              if (nd.bubble) {
                el.append("circle").attr("r", 14);
                el.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central")
                  .attr("font-size", 11).attr("font-weight", 600)
                  .text(nd.label);
                el.on("click", () => {
                  if (moved) return;
                  const before = container.offsetHeight;
                  if (nd.kind) state.open[nd.kind] = true;
                  else state.chain[nd.chainKey] = (state.chain[nd.chainKey] || CHAIN_VIS) + 2;
                  paint();
                  growPage(container.offsetHeight - before);
                });
                return;
              }
              el.append("rect").attr("x", -nd.w / 2).attr("y", -nd.h / 2)
                .attr("width", nd.w).attr("height", nd.h).attr("rx", nd.h / 2)
                .attr("class", nd.center ? "wn-core" : null)
                .attr("stroke-dasharray", !nd.center && !nd.local ? "4 3" : null);
              if (nd.center) el.append("rect").attr("class", "wn-halo")
                .attr("x", -nd.w / 2).attr("y", -nd.h / 2)
                .attr("width", nd.w).attr("height", nd.h).attr("rx", nd.h / 2)
                .attr("fill", "none").attr("filter", `url(#wnGlow${uid})`);
              const txt = el.append("text").attr("text-anchor", "middle")
                .attr("dominant-baseline", "central")
                .attr("font-size", nd.center ? 16 : 13).attr("font-weight", nd.center ? 700 : 600);
              txt.append("tspan").text(nd.label);
              if (nd.tag) txt.append("tspan").attr("class", "wn-tag")
                .attr("font-size", 10).attr("font-weight", 500).text(nd.tag);
              if (!nd.center) {
                el.on("click", () => { if (!moved) onDrill(nd.id); });
                el.on("mouseenter", () => {
                  svg.classed("wn-hovering", true);
                  lg.selectAll(".wn-link").classed("wn-lit", function () {
                    return this.getAttribute("data-s") === nd.id || this.getAttribute("data-t") === nd.id;
                  });
                }).on("mouseleave", () => {
                  svg.classed("wn-hovering", false);
                  lg.selectAll(".wn-link.wn-lit").classed("wn-lit", false);
                });
              }
            });

            // 自动适配可见区域 + 缩放/平移
            const bw = bbox.maxX - bbox.minX, bh = bbox.maxY - bbox.minY;
            const k = Math.min(1, (W - 24) / bw, (H - 24) / bh);
            const cxm = (bbox.minX + bbox.maxX) / 2, cym = (bbox.minY + bbox.maxY) / 2;
            const baseT = d3lib.zoomIdentity.translate(W / 2 - cxm * k, H / 2 - cym * k).scale(k);
            const zoom = d3lib.zoom().scaleExtent([0.35, 2.5])
              .on("zoom", ev => g.attr("transform", ev.transform));
            svg.call(zoom).call(zoom.transform, baseT);

            const rst = document.createElement("button");
            rst.type = "button"; rst.className = "wn-reset"; rst.textContent = "Reset view";
            rst.addEventListener("click", () => { svg.transition().duration(250).call(zoom.transform, baseT); centerScroll(); });

            const kindsPresent = KINDS.filter(kd => links.some(L => L.kind === kd && !L.ghost));
            const legend = document.createElement("div");
            legend.className = "wn-legend";
            legend.innerHTML = `<span class="wn-lg-row">` + kindsPresent.map(kd =>
              `<span class="wn-lg wn-lg-${kd}"><i></i>${LABELS[kd]}</span>`).join("") +
              `<span class="wn-lg wn-lg-ext"><i class="wn-dash"></i>WordNet extension</span>` +
              `</span>` +
              `<span class="wn-hint"><button type="button" class="wn-hint-btn" aria-expanded="false">ⓘ Approximate relations</button>` +
              `<span class="wn-tip" role="tooltip">These relations come from the WordNet database. They are approximate &mdash; judge each one in context.</span></span>`;
            const hintBtn = legend.querySelector(".wn-hint-btn");
            const tip = legend.querySelector(".wn-tip");
            const closeTip = () => { tip.classList.remove("on"); hintBtn.setAttribute("aria-expanded", "false"); };
            hintBtn.addEventListener("click", () => {
              const open = !tip.classList.contains("on");
              tip.classList.toggle("on", open);
              hintBtn.setAttribute("aria-expanded", open ? "true" : "false");
            });
            card.addEventListener("click", (e) => { if (!e.target.closest(".wn-hint")) closeTip(); });
            card.addEventListener("keydown", (e) => { if (e.key === "Escape") closeTip(); });
            card.appendChild(legend);
            card.appendChild(rst); // 绝对定位于卡片右上角
          }

          paint();
          return true;
        }

        return { render, hasGraph };
      })();

      const Explorer = (() => {
        let path = []; // 探索路径（词串），栈顶 = 当前主词

        const isLocal = (w) => localWords.has(String(w).toLowerCase());
        const relOf = (w) => wordnetRel[String(w).toLowerCase()] || null;

        // 为任意词构造详情条目：本地词取词库释义/音标，WordNet 扩展词取 mini gloss
        function buildItem(word) {
          const k = word.toLowerCase();
          const local = vocabByWord.get(k);
          if (local) return { word: local.word, def: local.def, pos: local.pos };
          const rel = relOf(word);
          const pos = [];
          if (rel) REL_ORDER.forEach(p => {
            if (rel.syn[p] || rel.ant[p] || (rel.hyper && rel.hyper[p]) || (rel.coord && rel.coord[p]) || (rel.hypo && rel.hypo[p]))
              pos.push(REL_POS_LABEL[p]);
          });
          const def = rel && rel.g ? rel.g : "";
          return { word, def, pos };
        }

        // 复用详情面板 Header + 释义 + 例句 结构（与 showDetailPanel 一致）
        function coreHTML(item, isMobile) {
          const w = encodeURIComponent(item.word);
          const phonetic = getLocalIPA(item.word) || "";
          const posTags = (item.pos || [])
            .map(p => `<span class="detail-pos-tag">${POS_ZH[p] || p}</span>`)
            .join("");
          const defHTML = item.def
            ? `<div class="detail-section"><div class="detail-section-title">Definition</div><div class="detail-def">${esc(item.def)}</div></div>`
            : "";
          const examples = buildDetailExamples(item.word);
          const exampleHTML = examples.length
            ? `<div class="detail-section"><div class="detail-section-title">Examples</div>` +
              examples.map(({ text, source }) => {
                let icon = "•", cls = "";
                if (source === "ai-spoken") { icon = "Spoken"; cls = "spoken"; }
                else if (source === "ai-written") { icon = "Written"; cls = "written"; }
                else if (source === "ecdict") { icon = "ECD"; cls = "ecdict"; }
                const wordRegex = new RegExp(`(${esc(item.word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
                const hl = esc(text).replace(wordRegex, '<span class="example-hl">$1</span>');
                return `<div class="example-sentence"><span class="example-icon ${cls}">${icon}</span><span>${hl}</span></div>`;
              }).join("") + `</div>`
            : "";
          const searchQ = currentFilter.search;
          let detailWordHTML = esc(item.word);
          if (searchQ) {
            const searchRegex = new RegExp(`(${searchQ.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, "gi");
            detailWordHTML = detailWordHTML.replace(searchRegex, '<span class="search-hl">$1</span>');
          }
          return `
          <div class="detail-header">
            ${isMobile ? '<button class="detail-close-btn" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg></button>' : ""}
            <div class="detail-title-row">
              <div class="detail-word">${detailWordHTML}</div>
              ${posTags ? `<div class="detail-pos">${posTags}</div>` : ""}
              ${phonetic ? `<span class="detail-phonetic">${esc(phonetic)}</span>` : ""}
              ${syllableSlot(item.word)}
              <button class="detail-play-btn" type="button" title="Play pronunciation" aria-label="Play pronunciation">
                ${icon("speaker-wave", 16)}
              </button>
              <div class="detail-links">${dictLinksHTML(w)}</div>
            </div>
          </div>
          <div class="detail-body">
            ${defHTML}
            ${exampleHTML}
          </div>`;
        }

        // 渲染一组关系（近义 / 反义），按 POS 分组；空组整体不输出
        function relBlock(title, kind, rel) {
          if (!rel || !rel[kind]) return "";
          let inner = "";
          for (const pos of REL_ORDER) {
            const arr = rel[kind][pos];
            if (!arr || !arr.length) continue;
            inner += `<div class="exp-sub"><span class="exp-pos">${REL_POS_LABEL[pos]}</span><div class="exp-list">`;
            arr.forEach(wd => {
              const isL = isLocal(wd);
              const marker = isL ? "" : `<span class="rel-tag">WordNet</span>`;
              inner += `<button class="rel-word ${isL ? "local" : "wordnet"}" data-word="${esc(wd)}"><span class="rel-word-text">${esc(wd)}</span>${marker}</button>`;
            });
            inner += `</div></div>`;
          }
          return inner ? `<div class="exp-group"><div class="exp-group-title">${title}</div>${inner}</div>` : "";
        }

        // 渲染上位词链（每条链为 w1 › w2 › w3 面包屑行，节点可点）
        function hyperBlock(rel) {
          if (!rel || !rel.hyper) return "";
          let inner = "";
          for (const pos of REL_ORDER) {
            const chains = rel.hyper[pos];
            if (!chains || !chains.length) continue;
            inner += `<div class="exp-sub"><span class="exp-pos">${REL_POS_LABEL[pos]}</span>`;
            chains.forEach(chain => {
              if (!chain.length) return;
              let row = `<div class="exp-chain">`;
              chain.forEach((wd, idx) => {
                const isL = isLocal(wd);
                const marker = isL ? "" : `<span class="rel-tag">WordNet</span>`;
                row += (idx ? `<span class="exp-chain-sep">›</span>` : "") +
                  `<button class="rel-word ${isL ? "local" : "wordnet"}" data-word="${esc(wd)}"><span class="rel-word-text">${esc(wd)}</span>${marker}</button>`;
              });
              row += `</div>`;
              inner += row;
            });
            inner += `</div>`;
          }
          return inner ? `<div class="exp-group"><div class="exp-group-title">Hypernym chain</div>${inner}</div>` : "";
        }

        // 关系区块（近/反义 + 上位词链/同位词/精选下位词），浮层与行内展开共用
        function relationsHTML(word) {
          const rel = relOf(word);
          const hasSyn = rel && rel.syn && Object.keys(rel.syn).length;
          const hasAnt = rel && rel.ant && Object.keys(rel.ant).length;
          // 无近义 / 反义关系时不显示任何提示
          const explore = hasSyn || hasAnt
            ? `<div class="exp-section">${relBlock("Synonyms", "syn", rel)}${relBlock("Antonyms", "ant", rel)}</div>`
            : "";

          // 词库层级：上位词链 / 同位词 / 精选下位词（空缺组不渲染、无提示）
          const hasHyper = rel && rel.hyper && Object.keys(rel.hyper).length;
          const hasCoord = rel && rel.coord && Object.keys(rel.coord).length;
          const hasHypo = rel && rel.hypo && Object.keys(rel.hypo).length;
          const hierarchy = hasHyper || hasCoord || hasHypo
            ? `<div class="exp-section">${hyperBlock(rel)}${relBlock("Coordinate terms", "coord", rel)}${relBlock("Selected hyponyms", "hypo", rel)}</div>`
            : "";
          return explore + hierarchy;
        }

        // 行内展开用：某词的完整详情 HTML（无面包屑、无关闭按钮）
        function inlineHTML(w) {
          return coreHTML(buildItem(w), false) + relationsSection(w);
        }

        // 关系区 + List/Graph 双 tab 外壳（窄容器/无 d3 时由 bindWnUI 退化为纯列表）
        function relationsSection(w) {
          const list = relationsHTML(w);
          if (!list) return "";
          return `<div class="wn-wrap" data-word="${esc(w)}">` +
            `<div class="wn-tabs"><button class="wn-tab" type="button" data-mode="list">List</button>` +
            `<button class="wn-tab" type="button" data-mode="graph">Graph</button></div>` +
            `<div class="wn-rel-body">${list}</div></div>`;
        }

        function bindWnUI(scope, onDrill) {
          scope.querySelectorAll(".wn-wrap").forEach(wrap => {
            // 关联区（tab/词性/折叠气泡/图节点/关系词）内的点击不得冒泡到卡片行，
            // 否则会触发 toggleRowDetail 收起；部分控件点击即重渲染、目标被 detach，
            // 卡片层 .card-detail 判定失效，故统一在此截断冒泡。
            wrap.addEventListener("click", (e) => e.stopPropagation());
            const w = wrap.dataset.word;
            const rel = relOf(w);
            const body = wrap.querySelector(".wn-rel-body");
            const tabs = wrap.querySelector(".wn-tabs");
            const ok = !!window.d3 && WnGraph.hasGraph(rel) && wrap.clientWidth >= 480;
            if (!ok) { tabs.remove(); return; }
            let mounted = false;
            const setMode = (mode) => {
              wrap.classList.toggle("wn-graph-mode", mode === "graph");
              tabs.querySelectorAll(".wn-tab").forEach(t => t.classList.toggle("on", t.dataset.mode === mode));
              if (mode === "graph") {
                if (!mounted) {
                  WnGraph.render(body, { word: w, rel, isLocal, onDrill, posPref: buildItem(w).pos });
                  mounted = true;
                }
              } else {
                body.innerHTML = relationsHTML(w);
                mounted = false; // 图形 DOM 已被列表替换，切回 Graph 时必须重渲染
                body.querySelectorAll(".rel-word").forEach(b =>
                  b.addEventListener("click", () => onDrill(b.dataset.word)));
              }
            };
            tabs.querySelectorAll(".wn-tab").forEach(t => t.addEventListener("click", () => {
              try { localStorage.setItem("wn-view-mode", t.dataset.mode); } catch (e) {}
              setMode(t.dataset.mode);
            }));
            let saved = "list";
            try { saved = localStorage.getItem("wn-view-mode") === "graph" ? "graph" : "list"; } catch (e) {}
            setMode(saved);
          });
        }

        function render() {
          const panel = document.getElementById("detailPanel");
          const content = document.getElementById("detailContent");
          if (!panel || !content) return;
          const ph = panel.querySelector(".detail-placeholder");
          if (ph) ph.style.display = "none";
          content.style.display = "block";

          const word = path[path.length - 1];
          const item = buildItem(word);
          const isMobile = window.innerWidth <= 1024;

          // 面包屑（顶部常驻单行可滚动）
          let crumbs = `<button class="exp-crumb exp-home" data-act="home">Home</button>`;
          path.forEach((ww, i) => {
            const cur = i === path.length - 1;
            crumbs += `<span class="exp-sep">›</span>` +
              (cur
                ? `<span class="exp-crumb current">${esc(ww)}</span>`
                : `<button class="exp-crumb" data-act="goto" data-i="${i}">${esc(ww)}</button>`);
          });

          const core = coreHTML(item, isMobile);
          const hpHTML = homophonesChipHTML(word);

          content.innerHTML = `<div class="exp-breadcrumb">${crumbs}</div>${core}${hpHTML}${relationsSection(word)}`;
          fillSyllables(content);

          // 事件绑定
          content.querySelector(".detail-play-btn")?.addEventListener("click", () => playDetailWord(word));
          content.querySelector(".detail-close-btn")?.addEventListener("click", closeDetailPanel);
          content.querySelector(".exp-crumb.exp-home")?.addEventListener("click", () => home());
          content.querySelectorAll('.exp-crumb[data-act="goto"]').forEach(b =>
            b.addEventListener("click", () => goto(parseInt(b.dataset.i, 10))));
          content.querySelectorAll(".rel-word").forEach(b =>
            b.addEventListener("click", () => drill(b.dataset.word)));
          content.querySelectorAll(".hp-chip[data-word]").forEach(b =>
            b.addEventListener("click", () => drill(b.dataset.word)));
          bindWnUI(content, w => drill(w));
          attachDict21(content.querySelector(".detail-body") || content, word, isMobile);
          // 词典块插在电脑端 list 详情 Definition 区块之后；手机端行内展开不加载
        }

        function start(w) { path = [w]; render(); }
        function drill(w) {
          if (String(w).toLowerCase() === String(path[path.length - 1]).toLowerCase()) return;
          path.push(w); render();
        }
        function goto(i) { path = path.slice(0, i + 1); render(); }
        function home() { path = []; closeDetailPanel(); }

        return { start, drill, goto, home, render, inlineHTML, bindWn: bindWnUI };
      })();
      // IntersectionObserver-based IPA — no hard cap, loads as cards enter viewport
      const ipaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const card = entry.target;
              const ipaEl = card.querySelector(".word-phonetic");
              const exEl = card.querySelector(".card-examples");
              if (ipaEl && ipaEl.textContent === "...")
                fetchIPA(card.dataset.word, ipaEl, exEl);
              ipaObserver.unobserve(card);
            }
          });
        },
        { threshold: 0.1 },
      );

      // Separate observer for load-more auto-trigger
      const loadMoreObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              loadMoreObserver.unobserve(entry.target);
              currentPage++;
              renderNextPage();
            }
          });
        },
        { threshold: 0.5 },
      );

      /* ═══════════════════════════════════════
   FILTER + PAGINATION
═══════════════════════════════════════ */
              function applyFilters() {
        if (spellingState && spellingState.active) exitSpellingMode(false);
        if (playerState && playerState.active) stopPlayer();
        filteredVocab = vocab;

        // 词型：Word=单个单词 / Phrase=双词短语 / All=两者（3+ 词短语已在加载时剔除）
        if (currentFilter.wordType === "word") {
          filteredVocab = filteredVocab.filter((v) => wordPartCount(v.word) === 1);
        } else if (currentFilter.wordType === "phrase") {
          filteredVocab = filteredVocab.filter((v) => wordPartCount(v.word) === 2);
        }
        // 长度：去掉空格后的字母数，滑块的 20 代表 20+
        if (currentFilter.lenMin != null || currentFilter.lenMax != null) {
          const lo = currentFilter.lenMin == null ? 2 : currentFilter.lenMin;
          const hi =
            currentFilter.lenMax == null || currentFilter.lenMax >= 20
              ? Infinity
              : currentFilter.lenMax;
          filteredVocab = filteredVocab.filter((v) => {
            const n = wordLetterLen(v.word);
            return n >= lo && n <= hi;
          });
        }

        if (currentFilter.pos !== "All")
          filteredVocab = filteredVocab.filter((v) =>
            v.pos.includes(currentFilter.pos),
          );
        if (currentFilter.suffix) {
          const s = currentFilter.suffix.toLowerCase();
          const type = currentFilter.suffixType || "suffix";
          filteredVocab = filteredVocab.filter((v) => {
            const w = v.word.toLowerCase();
            return type === "prefix" ? w.startsWith(s) : w.endsWith(s);
          });
        }
        if (currentFilter.letter) {
          const l = currentFilter.letter;
          filteredVocab = filteredVocab.filter(
            (v) => v.word[0]?.toUpperCase() === l,
          );
        }
        // Phonics: letter-combination filter (e.g. ee / ai / a_e; whole = all combos of a sub-category)
        if (currentFilter.phonics) {
          const re = currentFilter.phonics.whole
            ? phonicsGroupRegex(currentFilter.phonics.catId)
            : phonicsRegex(currentFilter.phonics.combo);
          filteredVocab = filteredVocab.filter((v) => re.test(v.word));
        }
        // Syllable structure: syllable count + per-position skeletons (based on local IPA; words without IPA are excluded)
        if (sylActive(currentFilter.syllable)) {
          const syl = currentFilter.syllable;
          filteredVocab = filteredVocab.filter((v) =>
            sylWordMatch(syl, v.word.toLowerCase()),
          );
        }
        // Alphabet Sounds: 26 字母发音规则（拼写 + 本地英式音标）
        if (currentFilter.alphabetSound) {
          const rule = currentFilter.alphabetSound.rule;
          filteredVocab = filteredVocab.filter((v) =>
            asWordMatch(rule, v.word.toLowerCase()),
          );
        }
        // Search filter: match word or definition
        if (currentFilter.search) {
          const q = currentFilter.search;
          filteredVocab = filteredVocab.filter((v) => {
            const word = v.word.toLowerCase();
            const def = (v.def || "").toLowerCase();
            return word.includes(q) || def.includes(q);
          });
        }
        // 生词本筛选（Review）：叠加在以上所有筛选之上
        if (reviewMode) {
          filteredVocab = filteredVocab.filter((v) => isReviewed(v.word));
        }
        // 语义分类筛选：cluster===null 不过滤；-1 = OOV「其他」；否则按簇号匹配
        if (currentFilter.cluster !== null && currentFilter.cluster !== undefined) {
          if (currentFilter.cluster === -1) {
            // wordMap 中 OOV 词的 cluster 已标为 -1；undefined 为兜底
            filteredVocab = filteredVocab.filter((v) => v.cluster === -1 || v.cluster === undefined);
          } else {
            filteredVocab = filteredVocab.filter((v) => v.cluster === currentFilter.cluster);
          }
        }

        // 排序
        if (soundsMode && soundsData && soundsData.byWord) {
          // 同音视图：先按组序（词数降序 / 音标 A-Z），组内按字母序
          filteredVocab = filteredVocab.filter((v) =>
            soundsData.byWord.has(v.word.toLowerCase()),
          );
          filteredVocab = [...filteredVocab].sort((a, b) => {
            const ga = soundsData.byWord.get(a.word.toLowerCase());
            const gb = soundsData.byWord.get(b.word.toLowerCase());
            const ra = soundsData.rank.get(ga.key);
            const rb = soundsData.rank.get(gb.key);
            return ra !== rb
              ? ra - rb
              : a.word.localeCompare(b.word, undefined, { sensitivity: "base" });
          });
        } else if (azSortOrder) {
          filteredVocab = [...filteredVocab].sort((a, b) => {
            const cmp = a.word.localeCompare(b.word, undefined, { sensitivity: 'base' });
            return azSortOrder === 'asc' ? cmp : -cmp;
          });
        }

        document.getElementById("match-count").textContent =
          filteredVocab.length;
        document.getElementById("total-count").textContent = vocab.length;
        document.getElementById("match-percent").textContent = vocab.length
          ? ((filteredVocab.length / vocab.length) * 100).toFixed(1) + "%"
          : "0%";

        currentPage = 0;
        document.getElementById("grid").innerHTML = "";
         // ✅ 新增：清空前断开旧 Observer，防止内存泄漏
        ipaObserver.disconnect();
        loadMoreObserver.disconnect();

        // 语义分类：选中某簇时，列表顶部显示「簇名 · N 词」标题条
        if (currentFilter.cluster !== null && currentFilter.cluster !== undefined) {
          let title = "其他";
          if (currentFilter.cluster !== -1 && clusterData) {
            const c = clusterData.clusters?.find((x) => x.id === currentFilter.cluster);
            if (c) title = c.name;
          }
          const head = document.createElement("div");
          head.className = "category-head";
          head.innerHTML = `<span class="category-head-name">${esc(title)}</span><span class="category-head-count">${filteredVocab.length} words</span>`;
          document.getElementById("grid").appendChild(head);
        }

        // Sounds 同音视图：顶部工具条（组数统计 + 排序切换）
        if (soundsMode && filteredVocab.length && soundsData) {
          const bar = document.createElement("div");
          bar.className = "sounds-toolbar";
          bar.innerHTML =
            `<span class="sounds-total">${soundsData.groups.length} homophone groups · ${filteredVocab.length} words</span>` +
            `<button class="sounds-sort${soundsSort === "size" ? " is-on" : ""}" type="button" data-sort="size">By group size</button>` +
            `<button class="sounds-sort${soundsSort === "ipa" ? " is-on" : ""}" type="button" data-sort="ipa">By IPA A-Z</button>`;
          bar.querySelectorAll(".sounds-sort").forEach((b) =>
            b.addEventListener("click", () => {
              if (soundsSort === b.dataset.sort) return;
              soundsSort = b.dataset.sort;
              localStorage.setItem("vocab-sounds-sort", soundsSort);
              rankSounds();
              applyFilters();
            }),
          );
          document.getElementById("grid").appendChild(bar);
        }

        if (!filteredVocab.length) {
          document.getElementById("grid").innerHTML =
            reviewMode && !reviewSet.size
              ? `<div class="empty-state"><div class="icon">${icon("bookmark", 40)}</div><p>Your review list is empty.<br>Click the circle in the top-right of a card to add words.</p></div>`
              : `<div class="empty-state"><div class="icon">${icon("magnifying-glass", 40)}</div><p>No words match this filter.<br>Try a different combination.</p></div>`;
          return;
        }
        renderNextPage();
      }

      function renderNextPage() {
        const grid = document.getElementById("grid");
        const oldTrigger = grid.querySelector(".load-more-wrapper");
        if (oldTrigger) oldTrigger.remove();

        const start = currentPage * PAGE_SIZE;
        const end = Math.min(start + PAGE_SIZE, filteredVocab.length);
        const slice = filteredVocab.slice(start, end);

        const frag = document.createDocumentFragment();
        const sfxReg = currentFilter.suffix
          ? new RegExp(
              currentFilter.suffixType === "prefix"
                ? "^" + currentFilter.suffix
                : currentFilter.suffix + "$",
              "i",
            )
          : null;

        slice.forEach((item) => {
          const card = createCard(item, sfxReg, currentFilter.phonics);
          frag.appendChild(card);
          ipaObserver.observe(card);
        });
        grid.appendChild(frag);
        if (soundsMode) insertSoundHeaders(grid);

        if (end < filteredVocab.length) {
          const wrapper = document.createElement("div");
          wrapper.className = "load-more-wrapper";
          wrapper.innerHTML = `<button class="load-more-btn">Load more (${end} / ${filteredVocab.length})</button>`;
          wrapper.querySelector("button").onclick = () => {
            currentPage++;
            renderNextPage();
          };
          grid.appendChild(wrapper);
          // Auto-load when sentinel enters viewport
          loadMoreObserver.observe(wrapper);
        }

        applyDisplayMode();
        requestAnimationFrame(() => fitDictLinks(grid));
      }

      /* ═══════════════════════════════════════
   CARD CREATION
═══════════════════════════════════════ */
      const esc = (s) =>
        s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

      function createCard(item, sfxReg, phonicsInfo) {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.word = item.word;
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "article");
        card.setAttribute("aria-label", item.word);

        let wordHTML = esc(item.word);
        // Phonics: highlight the matched letter combination (takes priority over suffix highlight)
        if (phonicsInfo) {
          const re = phonicsInfo.whole
            ? new RegExp(phonicsGroupRegex(phonicsInfo.catId).source, "gi")
            : phonicsRegex(phonicsInfo.combo);
          wordHTML = wordHTML.replace(
            re,
            (m) => `<span class="highlight combo-hl">${m}</span>`,
          );
        } else if (sfxReg) {
          wordHTML = wordHTML.replace(
            sfxReg,
            (m) => `<span class="highlight">${m}</span>`,
          );
        }
        // Search highlight for word
        const searchQ = currentFilter.search;
        if (searchQ) {
          const searchRegex = new RegExp(`(${searchQ.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
          wordHTML = wordHTML.replace(searchRegex, '<span class="search-hl">$1</span>');
        }
        const w = encodeURIComponent(item.word);

        // Phonics corner tag: combo · sound; whole-category filter shows the category name
        const comboTag = phonicsInfo
          ? phonicsInfo.whole
            ? `<span class="combo-tag" title="${esc(phonicsInfo.category)} · all combinations">${esc(phonicsInfo.category)}</span>`
            : `<span class="combo-tag" title="${esc(phonicsInfo.category)} · ${esc(phonicsInfo.sound)}">${esc(phonicsInfo.combo)}<i>${esc(phonicsInfo.sound)}</i></span>`
          : "";

        card.innerHTML = `
    <button class="card-review" type="button" title="Add to wordlist" aria-label="Add to wordlist" aria-pressed="false">${icon("check", 12)}</button>
    <div class="card-inner">
        <div class="word-header">
            <div class="word-text">${wordHTML}</div>
            ${comboTag}
        </div>
        <div class="word-phonetic" data-word="${esc(item.word)}">...</div>
        <button class="word-speak" type="button" title="Play pronunciation" aria-label="Play pronunciation">${icon("speaker-wave", 13)}</button>
        <div class="word-def">${esc(item.def)}</div>
        <div class="card-examples" style="display:none">
          <div class="example-skeleton"></div>
        </div>
        <div class="card-links">
            ${dictLinksHTML(w)}
            <button type="button" class="review-link" title="Add to wordlist" aria-pressed="false">${icon("check", 10)}<span class="review-label">Add</span></button>
        </div>
        <div class="card-detail"></div>
    </div>`;
        // ── 生词本切换：桌面 = 右上角圆圈；平板/手机(≤1024px) = 链接排末尾的圆形勾选按钮（窄屏只留图标，给三个词典名让出宽度）──
        const reviewCircle = card.querySelector(".card-review");
        const reviewPill = card.querySelector(".review-link");
        const paintReview = (on) => {
          card.classList.toggle("reviewed", on);
          const label = on ? "Remove from wordlist" : "Add to wordlist";
          [reviewCircle, reviewPill].forEach((el) => {
            if (!el) return;
            el.setAttribute("aria-pressed", on ? "true" : "false");
            el.title = label;
            el.setAttribute("aria-label", label);
          });
        };
        paintReview(isReviewed(item.word));

        const toggleReviewed = (e) => {
          e.stopPropagation();
          e.preventDefault();
          const on = !isReviewed(item.word);
          setReviewed(item.word, on);
          paintReview(on);
          updateClearFab();

          // Review 视图下取消收藏 → 就地移除该词的全部卡片，保持滚动位置不跳
          // （同一词在词库里可能有多条记录，需一次性全部清掉）
          if (reviewMode && !on) {
            const key = reviewKey(item.word);
            for (let i = filteredVocab.length - 1; i >= 0; i--) {
              if (reviewKey(filteredVocab[i].word) === key) filteredVocab.splice(i, 1);
            }
            const targets = [...document.querySelectorAll("#grid .card")].filter(
              (c) => reviewKey(c.dataset.word) === key,
            );
            targets.forEach((c) => c.classList.add("review-removing"));
            setTimeout(() => {
              targets.forEach((c) => c.remove());
              const moreBtn = document.querySelector(".load-more-wrapper button");
              if (moreBtn) {
                const rendered =
                  document.getElementById("grid").querySelectorAll(".card").length;
                moreBtn.textContent = `Load more (${rendered} / ${filteredVocab.length})`;
              }
              if (!filteredVocab.length) applyFilters();
            }, 180);
          }
        };
        [reviewCircle, reviewPill].forEach((el) =>
          el && el.addEventListener("click", toggleReviewed),
        );

        let cardAudio = null;
        function playWord() {
          // 播放器激活时不播放单独音频，避免冲突
          if (playerState && playerState.active) {
            card.classList.add("viewed");
            return;
          }
          // 停掉本卡片之前的音频
          if (cardAudio) { cardAudio.pause(); cardAudio = null; }
          // 停掉拼写模式的音频，避免重叠
          if (spellingState && spellingState.audio) {
            spellingState.audio.pause();
            spellingState.audio.onended = null;
            spellingState.audio.onerror = null;
            spellingState.audio = null;
          }
          card.classList.add("speaking", "viewed");

          const cached = AudioCache.get(item.word);
          const audio = cached ? cached : new Audio(AudioCache._url(item.word));
          cardAudio = audio;
          audio.play().catch(() => {});
          audio.onended = () => { card.classList.remove("speaking"); cardAudio = null; };
          audio.onerror = () => { card.classList.remove("speaking"); cardAudio = null; };
        }


               card.addEventListener("click", (e) => {
          if (e.target.closest("a")) return;
          if (e.target.closest(".word-speak")) { playWord(); return; }
          // 已展开时，详情区内部的点击（tab/折叠气泡/图节点/关系词）不触发收起
          if (card.classList.contains("expanded") && e.target.closest(".card-detail")) return;

          // ✅ 手机端行式模式：点行 → 行内展开/收起完整详情（播放、拼写模式下不拦截）
          if (window.innerWidth <= 1024 &&
              !(playerState && playerState.active) &&
              !document.body.classList.contains("spelling-mode")) {
            toggleRowDetail(card, item);
            return;
          }

          // ✅ 主从布局（list-view）：点击单词 → 右侧详情面板（WordNet 关联探索器）
          if (document.getElementById("grid").classList.contains("list-view")) {
            Explorer.start(item.word);
            document.querySelectorAll(".card.selected").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            playWord();
            return;
          }

          // ✅ 播放模式：点击任意卡片跳转到该位置播放
          if (playerState && playerState.active) {
            const idx = filteredVocab.findIndex(v => v.word === item.word);
            if (idx !== -1) {
              clearTimeout(playerState.timer);
              if (playerState.audio) {
                playerState.audio.pause();
                playerState.audio.onended = null;
                playerState.audio.onerror = null;
                playerState.audio = null;
              }
              document.querySelectorAll(".card.now-playing").forEach(c => c.classList.remove("now-playing"));
              document.querySelectorAll(".card.revealed").forEach(c => c.classList.remove("revealed"));

              playerState.currentIndex = idx;
              playerState.repeatIndex = 0;
              playerState.playing = true;
              updatePlayerProgress();
              playCurrentWord();
            }
            return;
          }

          // 拼写模式
          if (document.body.classList.contains("spelling-mode") && spellingState) {
            if (!spellingState.started && spellingState.currentIndex === -1) return;
            if (spellingState.finished) { playWord(); return; }
            if (spellingState.started) {
              const activeCard = document.querySelector(".card.spelling-active");
              if (card === activeCard && e.target.closest(".spelling-input-wrap")) return;
            }
          }

          playWord();
        });




                card.addEventListener("keydown", (e) => {
          if (document.body.classList.contains("spelling-mode") && spellingState && spellingState.started) {
            const activeCard = document.querySelector(".card.spelling-active");
            if (card === activeCard) return;
          }

          if (playerState && playerState.active) {
            e.preventDefault();
            if (e.key === " ") {
              if (playerState.playing) {
                playerState.playing = false;
                clearTimeout(playerState.timer);
                if (playerState.audio) playerState.audio.pause();
                document.getElementById("playerPlay").innerHTML = icon("play", 18);
              } else {
                playCurrentWord();
              }
            }
            return;
          }

          if (e.key === " " || e.key === "Enter") {

            e.preventDefault();
            playWord();
          }
        });


        return card;
      }

      /* ═══════════════════════════════════════
   UI EVENT HANDLERS
═══════════════════════════════════════ */
     function applyDisplayMode() {
  const grid = document.getElementById("grid");
  const sel = document.getElementById("displayModeSelect");
  const wrap = document.getElementById("displayModeWrap");
  if (!grid || !sel || !wrap) return;
  const titles = {
    en: "English only",
    zh: "Chinese only",
    both: "Both — English + Chinese"
  };
  sel.value = displayMode;
  wrap.classList.toggle("active", displayMode !== "en");
  wrap.title = sel.title = titles[displayMode];
  // 拼写模式自行接管卡片可见性，退出后再按 displayMode 恢复
  if (document.body.classList.contains("spelling-mode")) return;
  grid.classList.toggle("show-all-def", displayMode === "both" || displayMode === "zh");
  grid.classList.toggle("show-all-examples", displayMode === "both");
  grid.classList.toggle("show-zh-only", displayMode === "zh");
}

document.getElementById("displayModeSelect").addEventListener("change", (e) => {
  displayMode = e.target.value;
  localStorage.setItem("vocab-display-mode", displayMode);
  if (displayMode === "en" && isMobile()) collapseRowDetails();
  applyDisplayMode();
});
applyDisplayMode();

      document
        .getElementById("vocabSelect")
        .addEventListener("change", (e) => {
          localStorage.setItem("vocab-selected-book", e.target.value);
          if (e.target.value === "ALL_BOOKS") loadAllBooks();
          else loadVocab(e.target.value);
        });

      document.getElementById("viewToggleBtn").addEventListener("click", function () {
  const grid = document.getElementById("grid");
  const label = this.querySelector('.label');
  const iconEl = this.querySelector('.icon');
  const detailPanel = document.getElementById("detailPanel");

  const isList = grid.classList.toggle("list-view");
  iconEl.innerHTML = isList ? icon("squares-2x2") : icon("list-bullet");
  label.textContent = isList ? "Card" : "List";
  this.title = this.ariaLabel = isList ? "Card" : "List";
  localStorage.setItem("vocab-view", isList ? "list" : "card");

  // 显示/隐藏右侧详情面板
  if (detailPanel) {
    detailPanel.style.display = isList ? "flex" : "none";
    if (!isList) {
      const ph = detailPanel.querySelector(".detail-placeholder");
      const ct = document.getElementById("detailContent");
      if (ph) ph.style.display = "flex";
      if (ct) { ct.style.display = "none"; ct.innerHTML = ""; }
    }
  }
});

// ── Sounds 同音视图开关：进入时自动切主从（list）布局，退出恢复普通排序 ──
document.getElementById("soundsModeBtn").addEventListener("click", function () {
  if (!soundsData) return; // 数据未就绪时按钮不生效
  if (spellingState && spellingState.active) exitSpellingMode(false);
  if (playerState && playerState.active) stopPlayer();
  soundsMode = !soundsMode;
  this.classList.toggle("active", soundsMode);
  localStorage.setItem("vocab-sounds", soundsMode ? "on" : "off");
  if (soundsMode && !isMobile()) {
    const grid = document.getElementById("grid");
    if (!grid.classList.contains("list-view"))
      document.getElementById("viewToggleBtn").click();
  }
  applyFilters();
});

// ── 初始化恢复视图状态（默认左/右主从布局；pad 尺寸 ≤1024px 固定卡片视图）──
(function initView() {
  const saved = localStorage.getItem("vocab-view");
  const grid = document.getElementById("grid");
  const detailPanel = document.getElementById("detailPanel");
  const btn = document.getElementById("viewToggleBtn");
  const pad = window.matchMedia("(max-width: 1024px)");

  // 未显式选过卡片视图 → 默认主从（list）布局
  if (saved !== "card" && !pad.matches) {
    grid.classList.add("list-view");
    if (detailPanel) detailPanel.style.display = "flex";
    btn.querySelector('.icon').innerHTML = icon("squares-2x2");
    btn.querySelector('.label').textContent = "Card";
    btn.title = btn.ariaLabel = "Card";
  } else if (detailPanel) {
    detailPanel.style.display = "none";
  }

  function forceCardOnPad() {
    if (!pad.matches) return;
    grid.classList.remove("list-view");
    if (detailPanel) detailPanel.style.display = "none";
    btn.querySelector('.icon').innerHTML = icon("list-bullet");
    btn.querySelector('.label').textContent = "List";
    btn.title = btn.ariaLabel = "List";
  }
  forceCardOnPad();
  pad.addEventListener("change", forceCardOnPad);
})();


/* ═══════════════════════════════════════
   AUTO-PLAY PLAYER
═══════════════════════════════════════ */
let playerState = {
  active: false,
  playing: false,
  currentIndex: -1,
  repeatCount: 1,
  repeatIndex: 0,
  hideWords: false,
  timer: null,
  audio: null,
};

// ── 入口按钮（顶部工具栏） ──
document.getElementById("playModeBtn").addEventListener("click", () => {
  if (playerState.active) {
    stopPlayer();
  } else {
    startPlayer();
  }
});

function startPlayer() {
  if (filteredVocab.length === 0) return;
  if (spellingState && spellingState.active) exitSpellingMode(true);
  playerState.active = true;
lastScrollTop = 0; // ✅ 新增：重置滚动方向判断
  playerState.playing = false;
  playerState.currentIndex = 0;
  playerState.repeatIndex = 0;
  document.getElementById("playerBar").style.display = "flex";
  document.body.classList.add("player-active");
  document.getElementById("playModeBtn").classList.add("active");
  document.getElementById("playModeBtn").querySelector(".icon").innerHTML = icon("pause");
  updatePlayerProgress();
  playCurrentWord();
}

function stopPlayer() {
  playerState.active = false;
  playerState.playing = false;
   playerState.hideWords = false;                          // ✅ 新增
  document.getElementById("grid").classList.remove("hide-words"); // ✅ 新增
  document.getElementById("playerHide").classList.remove("active"); // ✅ 新增
  clearTimeout(playerState.timer);
  if (playerState.audio) {
    playerState.audio.pause();
    playerState.audio.onended = null;
    playerState.audio.onerror = null;
    playerState.audio = null;
  }
  AudioCache.clear(); // 清空预加载缓存
  document.querySelectorAll(".card.now-playing").forEach(c => c.classList.remove("now-playing"));
  document.querySelectorAll(".card.revealed").forEach(c => c.classList.remove("revealed"));
  document.querySelectorAll(".card.play-done").forEach(c => c.classList.remove("play-done"));
  document.getElementById("playerBar").style.display = "none";
  document.body.classList.remove("player-active");
            // 恢复被隐藏的导航栏
          document.getElementById("topBar").classList.remove("nav-hidden-top");
          document.getElementById("posBar").classList.remove("nav-hidden-top");
          document.getElementById("azBar").classList.remove("nav-hidden-top");
          document.getElementById("mobileBottomNav").classList.remove("nav-hidden-bottom");
          lastScrollTop = 0;

  document.getElementById("playModeBtn").classList.remove("active");
  document.getElementById("playModeBtn").querySelector(".icon").innerHTML = icon("play");
  document.getElementById("playerPlay").innerHTML = icon("play", 18);
}

function playCurrentWord() {
  if (!playerState.active) return;
  if (playerState.currentIndex >= filteredVocab.length) { stopPlayer(); return; }

  playerState.playing = true;
  document.getElementById("playerPlay").innerHTML = icon("pause", 18);

  // 清除旧高亮
  document.querySelectorAll(".card.now-playing").forEach(c => c.classList.remove("now-playing"));
  document.querySelectorAll(".card.revealed").forEach(c => c.classList.remove("revealed"));

  const word = filteredVocab[playerState.currentIndex].word;
  let targetCard = null;
  document.querySelectorAll(".card").forEach(c => {
    if (c.dataset.word === word) {
      c.classList.add("now-playing", "viewed");
      targetCard = c;
    }
  });

  // 隐藏模式下：正在读的词重新盖回（可能是回跳重播的已读词）
  if (playerState.hideWords && targetCard) {
    targetCard.classList.remove("play-done");
  }

  // 自动滚动到当前卡片
  if (targetCard) {
    targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // ✅ 修改：传入 onSkip 回调，跳过时给卡片一个视觉提示
  playWordAudio(word, () => {
    if (targetCard) {
      targetCard.classList.add("no-audio");
      setTimeout(() => targetCard.classList.remove("no-audio"), 2000);
    }
  });

  // 预加载后面 5 个词的音频
  AudioCache.preloadAhead(filteredVocab, playerState.currentIndex, 5);
}

function playWordAudio(word, onSkip) {
  if (!playerState.active) return;

  // 停掉上一段
  if (playerState.audio) {
    playerState.audio.pause();
    playerState.audio.onended = null;
    playerState.audio.onerror = null;
    playerState.audio.onloadedmetadata = null;
    playerState.audio = null;
  }

  // 防止 play().catch 和 onerror 双重触发
  let moved = false;
  function safeNext() {
    if (moved) return;
    moved = true;
    // 隐藏模式下：这个词播完/跳过 → 自动翻开
    if (playerState.hideWords) {
      document.querySelectorAll(".card").forEach(c => {
        if (c.dataset.word === word) c.classList.add("play-done");
      });
    }
    playerState.repeatIndex = 0;
    scheduleNext();
  }

  // 重试逻辑：失败后等 500ms 重试一次，还失败才跳过
  let retried = false;
  function retryOrSkip() {
    if (retried) {
      if (typeof onSkip === 'function') onSkip();
      safeNext();
      return;
    }
    retried = true;
    setTimeout(() => {
      if (!playerState.active) return;
      // 重新尝试：新建 Audio 再试一次
      const retryAudio = new Audio(AudioCache._url(word));
      retryAudio.playbackRate = parseFloat(document.getElementById("playerSpeed").value) || 1;
      retryAudio.onerror = () => {
        if (typeof onSkip === 'function') onSkip();
        safeNext();
      };
      retryAudio.onended = () => {
        if (moved) return;
        playerState.repeatIndex++;
        if (playerState.repeatIndex < playerState.repeatCount) {
          setTimeout(() => {
            if (playerState.active) playWordAudio(word, onSkip);
          }, 600);
        } else {
          safeNext();
        }
      };
      playerState.audio = retryAudio;
      retryAudio.play().catch(() => {
        if (typeof onSkip === 'function') onSkip();
        safeNext();
      });
    }, 500);
  }

  // 优先从缓存获取
  const cached = AudioCache.get(word);
  const audio = cached ? cached : new Audio(AudioCache._url(word));
  audio.playbackRate = parseFloat(document.getElementById("playerSpeed").value) || 1;
  playerState.audio = audio;

  // 检测空音频 / 无效音频
  audio.addEventListener("loadedmetadata", () => {
    if (!audio.duration || isNaN(audio.duration) || audio.duration < 0.1) {
      audio.pause();
      retryOrSkip();
    }
  }, { once: true });

  // 播放失败 → 重试
  audio.play().catch(() => retryOrSkip());

  audio.onended = () => {
    if (moved) return;
    playerState.repeatIndex++;
    if (playerState.repeatIndex < playerState.repeatCount) {
      setTimeout(() => {
        if (playerState.active) playWordAudio(word, onSkip);
      }, 600);
    } else {
      // 预加载后面 5 个词
      AudioCache.preloadAhead(filteredVocab, playerState.currentIndex, 5);
      safeNext();
    }
  };

  // 网络错误 → 重试
  audio.onerror = () => retryOrSkip();
}


function scheduleNext() {
  const sec = parseInt(document.getElementById("playerInterval").value) || 0;
  if (sec === 0) { goToNext(); return; }
  playerState.timer = setTimeout(goToNext, sec * 1000);
}

function goToNext() {
  if (!playerState.active) return;
  playerState.currentIndex++;
  updatePlayerProgress();
  if (playerState.currentIndex >= filteredVocab.length) {
    // ✅ 修改：全部播完，停止播放但不关闭播放器栏
    playerState.playing = false;
    clearTimeout(playerState.timer);
    if (playerState.audio) {
      playerState.audio.pause();
      playerState.audio.onended = null;
      playerState.audio.onerror = null;
      playerState.audio = null;
    }
    document.querySelectorAll(".card.now-playing").forEach(c => c.classList.remove("now-playing"));
    document.getElementById("playerPlay").innerHTML = icon("play", 18);
    return;
  }
  playCurrentWord();
}


function goToPrev() {
  if (!playerState.active || playerState.currentIndex <= 0) return;
  clearTimeout(playerState.timer);
  if (playerState.audio) {
    playerState.audio.pause();
    playerState.audio.onended = null;
    playerState.audio.onerror = null;
    playerState.audio = null;
  }
  playerState.currentIndex--;
  playerState.repeatIndex = 0;
  updatePlayerProgress();
  playCurrentWord();
}

function updatePlayerProgress() {
  document.getElementById("playerProgress").textContent =
    (playerState.currentIndex + 1) + "/" + filteredVocab.length;
}

// ── 播放器按钮事件 ──
document.getElementById("playerPlay").addEventListener("click", () => {
  if (!playerState.active) return;
  if (playerState.playing) {
    playerState.playing = false;
    clearTimeout(playerState.timer);
    if (playerState.audio) playerState.audio.pause();
    document.getElementById("playerPlay").innerHTML = icon("play", 18);
  } else {
    playCurrentWord();
  }
});

document.getElementById("playerPrev").addEventListener("click", goToPrev);

document.getElementById("playerNext").addEventListener("click", () => {
  if (!playerState.active) return;
  clearTimeout(playerState.timer);
  if (playerState.audio) {
    playerState.audio.pause();
    playerState.audio.onended = null;
    playerState.audio.onerror = null;
    playerState.audio = null;
  }
  playerState.repeatIndex = 0;
  goToNext();
});

document.getElementById("playerRepeat").addEventListener("change", (e) => {
  playerState.repeatCount = parseInt(e.target.value) || 1;
});

// ── 隐藏单词开关 ──
document.getElementById("playerHide").addEventListener("click", () => {
  playerState.hideWords = !playerState.hideWords;
  document.getElementById("grid").classList.toggle("hide-words", playerState.hideWords);
  document.getElementById("playerHide").classList.toggle("active", playerState.hideWords);
  // 中途开启时，把播放位置之前已读完的词全部翻开
  if (playerState.hideWords && playerState.active) {
    for (let i = 0; i < playerState.currentIndex && i < filteredVocab.length; i++) {
      const w = filteredVocab[i].word;
      document.querySelectorAll(".card").forEach(c => {
        if (c.dataset.word === w) c.classList.add("play-done");
      });
    }
  }
});

// ── 关闭播放器 ──
document.getElementById("playerClose").addEventListener("click", stopPlayer);

// ── 隐藏模式下：点击卡片临时翻牌 ──
document.getElementById("grid").addEventListener("click", (e) => {
  if (!playerState.hideWords) return;
  if (playerState.active && playerState.playing) return;
  if (e.target.closest("a")) return;
  const card = e.target.closest(".card");
  if (card) {
    card.classList.add("revealed");
    setTimeout(() => card.classList.remove("revealed"), 3000);
  }
});


/* ═══════════════════════════════════════
   SPELLING MODE
═══════════════════════════════════════ */
let spellingState = {
  active: false,
  started: false,
  finished: false,       // ✅ 新增：review 阶段标志
  currentIndex: -1,
  vocabList: [],
  results: [],
  audio: null,
  waitingForEnter: false,
  showWords: false,      // ✅ 新增：显示/隐藏单词
  maskMode: "all",       // 默写模式：all | consonant | vowel
  soundOn: true,         // 音效开关（仅界面音效，不影响单词发音）
  letterStates: [],      // 当前词每个字母位的状态
  fillPositions: [],     // 需要填写的字母位下标
  fillCursor: 0,         // 当前光标在 fillPositions 中的位置
  typos: new Set(),      // 当前词填错过的绝对位置
  typosByWord: {},       // word -> Set(错误位置)，留作错题本标记口子
  errorTimer: null,
};

// ── 音效 ──
const SPELL_SFX = {
  type: "sounds/keysound.wav",
  click: "sounds/click.wav",
  error: "sounds/beep.wav",
  correct: "sounds/correct.wav",
};
const SPELL_SOUND_KEY = "vocablab-spelling-sound";
function playSpellSfx(kind) {
  if (!spellingState.soundOn) return;
  const src = SPELL_SFX[kind];
  if (!src) return;
  try {
    const a = new Audio(src);
    a.volume = 0.6;
    a.play().catch(() => {});
  } catch (_) {}
}

// y 也算元音（含词首 y）
function isVowelLetter(ch) {
  return "aeiouy".includes(String(ch).toLowerCase());
}

// 构建当前词的字母位状态；maskMode: all 全填 / consonant 只填辅音(显示元音) / vowel 只填元音(显示辅音)
function buildLetterStates(word, maskMode) {
  return Array.from(word.toLowerCase(), (ch) => {
    if (!/[a-z]/.test(ch)) return { ch, role: "literal", status: "shown", typed: null };
    const vowel = isVowelLetter(ch);
    let fill = true;
    if (maskMode === "consonant" && vowel) fill = false;
    if (maskMode === "vowel" && !vowel) fill = false;
    return { ch, role: fill ? "fill" : "given", status: "empty", typed: null };
  });
}

// 渲染 N 个格子（given/literal 直接显示字母，fill 为可填横杠）
function renderSpellingSlots(card) {
  const wrap = card.querySelector(".spelling-input-wrap");
  if (!wrap) return;
  const states = spellingState.letterStates;
  const cursorAbs = spellingState.fillPositions[spellingState.fillCursor];

  let slotsHTML = '<div class="spell-slots">';
  states.forEach((s, i) => {
    if (s.role === "fill") {
      let cls = "spell-slot";
      let content = "";
      if (s.status === "correct") { cls += " correct"; content = s.ch; }
      else if (s.status === "error") { cls += " error"; content = s.typed || s.ch; }
      else { cls += " empty"; content = ""; }
      if (i === cursorAbs && s.status !== "correct") cls += " cursor";
      slotsHTML += `<span class="${cls}" data-i="${i}">${content}</span>`;
    } else {
      slotsHTML += `<span class="spell-slot given">${s.ch}</span>`;
    }
  });
  slotsHTML += "</div>";

  let cap = wrap.querySelector(".spelling-capture");
  if (!cap) {
    cap = document.createElement("input");
    cap.type = "text";
    cap.className = "spelling-capture";
    cap.autocomplete = "off";
    cap.autocapitalize = "off";
    cap.autocorrect = "off";
    cap.setAttribute("spellcheck", "false");
    cap.setAttribute("aria-label", "Type the missing letters");
    cap.addEventListener("input", handleSpellingInput);
    cap.addEventListener("keydown", handleSpellingKeydown);
    wrap.appendChild(cap);
  }
  const slotsEl = wrap.querySelector(".spell-slots");
  if (slotsEl) slotsEl.outerHTML = slotsHTML;
  else wrap.insertAdjacentHTML("afterbegin", slotsHTML);
  try { cap.focus({ preventScroll: true }); } catch (_) { cap.focus(); }
}

// ── Button Events ──
document.getElementById("spellingModeBtn").addEventListener("click", () => {
  if (spellingState.active) {
    requestExitSpellingMode(true);
  } else {
    enterSpellingMode();
  }
});
document.getElementById("spellSkip").addEventListener("click", skipSpelling);
document.getElementById("spellListen").addEventListener("click", relistenSpelling);
document.getElementById("spellExit").addEventListener("click", () => requestExitSpellingMode(true));

document.getElementById("statsRetry").addEventListener("click", retryWrongWords);
document.getElementById("statsClose").addEventListener("click", () => {
  document.getElementById("spellingStats").style.display = "none";
  document.getElementById("spellingBar").style.display = "flex";
  document.getElementById("spellSkip").style.display = "none";
  document.getElementById("spellListen").style.display = "none";
  document.getElementById("spellHints").style.display = "none";

  const speedOpt = document.getElementById("spellSpeed").closest(".player-opt");
  if (speedOpt) speedOpt.style.display = "none";
  document.getElementById("spellProgress").textContent = "Review";
  spellingState.started = false;
});

// ✅ 移到外面：拼写引导弹窗（只注册一次）
document.getElementById("spellingIntroDismiss").addEventListener("click", () => {
  document.getElementById("spellingIntro").style.display = "none";
  document.getElementById("spellProgress").textContent = "Click any word to start";
});

document.getElementById("spellingIntro").addEventListener("click", (e) => {
  if (e.target === document.getElementById("spellingIntro")) {
    document.getElementById("spellingIntro").style.display = "none";
  }
});

// ✅ 显示/隐藏中文释义（不显示英文单词，空格子始终保持下划线）
document.getElementById("spellShowWords").addEventListener("click", () => {
  playSpellSfx("click");
  spellingState.showWords = !spellingState.showWords;
  document.body.classList.toggle("spelling-show-words", spellingState.showWords);
  const btn = document.getElementById("spellShowWords");
  btn.innerHTML = spellingState.showWords ? icon("eye-slash") : icon("eye");
  btn.title = spellingState.showWords ? "Hide meanings" : "Show meanings";
  btn.classList.toggle("active", spellingState.showWords);
});

// ── 默写模式 dropdown（向上展开）──
const spellModeToggle = document.getElementById("spellModeToggle");
const spellModeMenu = document.getElementById("spellModeMenu");
const spellModeLabel = document.getElementById("spellModeLabel");
const SPELL_MODE_LABELS = { all: "All", consonant: "Consonants", vowel: "Vowels" };

function closeSpellModeMenu() {
  spellModeMenu.style.display = "none";
  spellModeToggle.setAttribute("aria-expanded", "false");
}
spellModeToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  const willOpen = spellModeMenu.style.display === "none";
  spellModeMenu.style.display = willOpen ? "block" : "none";
  spellModeToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
});
spellModeMenu.querySelectorAll(".spell-mode-option").forEach((opt) => {
  opt.addEventListener("click", (e) => {
    e.stopPropagation();
    spellingState.maskMode = opt.dataset.mode;
    spellModeLabel.textContent = SPELL_MODE_LABELS[spellingState.maskMode];
    spellModeMenu.querySelectorAll(".spell-mode-option").forEach((o) => {
      const on = o === opt;
      o.classList.toggle("active", on);
      o.setAttribute("aria-checked", on ? "true" : "false");
    });
    closeSpellModeMenu();
    playSpellSfx("click");
    // 若正在拼某个词，立即按新模式重建该词格子
    const idx = spellingState.currentIndex;
    if (spellingState.active && spellingState.started && idx >= 0) {
      const card = document.querySelector(`.card[data-spell-index="${idx}"]`);
      if (card) {
        const w = spellingState.vocabList[idx].word;
        spellingState.letterStates = buildLetterStates(w, spellingState.maskMode);
        spellingState.fillPositions = spellingState.letterStates
          .map((s, i) => (s.role === "fill" ? i : -1))
          .filter((i) => i >= 0);
        spellingState.fillCursor = 0;
        spellingState.typos = new Set();
        if (spellingState.errorTimer) { clearTimeout(spellingState.errorTimer); spellingState.errorTimer = null; }
        const oldWrap = card.querySelector(".spelling-input-wrap");
        if (oldWrap) oldWrap.remove();
        const wrap = document.createElement("div");
        wrap.className = "spelling-input-wrap";
        card.querySelector(".card-inner").insertBefore(wrap, card.querySelector(".card-inner").firstChild);
        renderSpellingSlots(card);
      }
    }
  });
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("#spellModeWrap")) closeSpellModeMenu();
});

// ── 静音开关 ──
function applySoundState() {
  const btn = document.getElementById("spellSoundBtn");
  btn.classList.toggle("muted", !spellingState.soundOn);
  btn.querySelector(".snd-on").style.display = spellingState.soundOn ? "" : "none";
  btn.querySelector(".snd-off").style.display = spellingState.soundOn ? "none" : "";
  btn.title = spellingState.soundOn ? "Mute sounds" : "Unmute sounds";
}
spellingState.soundOn = localStorage.getItem(SPELL_SOUND_KEY) !== "0";
applySoundState();
document.getElementById("spellSoundBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  spellingState.soundOn = !spellingState.soundOn;
  localStorage.setItem(SPELL_SOUND_KEY, spellingState.soundOn ? "1" : "0");
  applySoundState();
  if (spellingState.soundOn) playSpellSfx("click");
});


// Spelling bar click → refocus input (except selects)
document.getElementById("spellingBar").addEventListener("mouseup", (e) => {
  if (e.target.closest("select")) return;
  setTimeout(() => {
    const ac = document.querySelector(".card.spelling-active");
    if (ac) { const inp = ac.querySelector(".spelling-capture") || ac.querySelector(".spelling-input"); if (inp) inp.focus(); }
  }, 10);
});

// ── Grid Click for Spelling ──
document.getElementById("grid").addEventListener("click", (e) => {
  if (!spellingState.active) return;
  if (spellingState.finished) return; // ✅ 新增：review 阶段不拦截，让卡片自己发音
  if (e.target.closest("a")) return;
  const card = e.target.closest(".card");
  if (!card) return;

  if (!spellingState.started) {
    const idx = parseInt(card.dataset.spellIndex);
    if (isNaN(idx)) return;
    startSpellingFrom(idx);
  } else {
    const ac = document.querySelector(".card.spelling-active");
    if (ac) { const inp = ac.querySelector(".spelling-capture") || ac.querySelector(".spelling-input"); if (inp) inp.focus(); }
  }
});

// ── Enter ──
function enterSpellingMode(wordList) {
  const list = wordList || filteredVocab;
  if (list.length === 0) return;
  if (playerState && playerState.active) stopPlayer();

  spellingState.active = true;
  spellingState.started = false;
  spellingState.finished = false;          // ✅ 新增
  spellingState.showWords = false;         // ✅ 新增
  spellingState.currentIndex = -1;
  spellingState.vocabList = [...list];
  spellingState.results = new Array(list.length).fill(null);
  spellingState.waitingForEnter = false;
  spellingState.typosByWord = {};          // 每次进入拼写模式重置错误位图
  if (spellingState.errorTimer) { clearTimeout(spellingState.errorTimer); spellingState.errorTimer = null; }
  closeSpellModeMenu();

  const grid = document.getElementById("grid");
  grid.classList.remove("show-all-def", "hide-all-def", "hide-words", "show-zh-only", "show-all-examples");
  grid.innerHTML = "";
  spellingState.renderedCount = 0;
  renderSpellBatch(PAGE_SIZE);

  // ✅ 拼写栏显示
  document.getElementById("spellingBar").style.display = "flex";

  // ✅ 未开始拼写：隐藏 Skip / Listen / Speed，只留提示和退出
  document.getElementById("spellSkip").style.display = "none";
  document.getElementById("spellListen").style.display = "none";
  document.getElementById("spellShowWords").style.display = "none";  // ✅ 新增：未开始时隐藏


  const speedOpt = document.getElementById("spellSpeed").closest(".player-opt");
  if (speedOpt) speedOpt.style.display = "none";
document.getElementById("spellHints").style.display = "none";      // ✅ 新增：未开始时隐藏
  // ✅ 提示文字（不是进度数字）
    document.getElementById("spellProgress").textContent = "0 / " + list.length;


  document.getElementById("spellingStats").style.display = "none";
  document.body.classList.add("spelling-mode");
  document.body.classList.remove("spelling-started", "spelling-show-words"); // ✅ 确保干净
  // 注意：不加 spelling-started，所以单词全部可见
  document.getElementById("spellingModeBtn").classList.add("active");
  document.getElementById("spellingModeBtn").querySelector(".icon").innerHTML = icon("pause");
   // ✅ 新增：显示引导弹窗
  document.getElementById("spellingIntro").style.display = "flex";
}


// ── Exit ──
function exitSpellingMode(rerender) {
  spellLoadMoreObserver.disconnect();
  if (spellingState.audio) {
    spellingState.audio.pause();
    spellingState.audio.onended = null;
    spellingState.audio.onerror = null;
    spellingState.audio = null;
  }
  spellingState.active = false;
  spellingState.started = false;

  document.getElementById("spellingBar").style.display = "none";
    document.getElementById("spellSkip").style.display = "none";
  document.getElementById("spellListen").style.display = "none";
  const speedOpt = document.getElementById("spellSpeed").closest(".player-opt");
  if (speedOpt) speedOpt.style.display = "none";


  document.getElementById("spellingStats").style.display = "none";
  document.body.classList.remove("spelling-started"); // ✅ 新增
   document.body.classList.remove("spelling-show-words"); // ✅ 新增
  spellingState.finished = false;                        // ✅ 新增
  spellingState.showWords = false;                       // ✅ 新增
  document.getElementById("spellShowWords").innerHTML = icon("eye"); // ✅ 重置图标
  document.getElementById("spellShowWords").classList.remove("active");
  document.getElementById("spellingIntro").style.display = "none"; // ✅ 关闭弹窗
  document.body.classList.remove("spelling-mode");
  applyDisplayMode();
  document.getElementById("spellingModeBtn").classList.remove("active");
  document.getElementById("spellingModeBtn").querySelector(".icon").innerHTML = icon("pencil-square");

  if (rerender) {
    currentPage = 0;
    document.getElementById("grid").innerHTML = "";
    renderNextPage();
  }
}

// ── Exit guard：中途退出时，把拼错的词一键加入生词本 ──
let pendingSpellExit = null; // 弹窗打开期间暂存的 rerender 标记

function requestExitSpellingMode(rerender) {
  const wrongWords =
    spellingState.active && spellingState.started && !spellingState.finished
      ? spellingState.vocabList.filter(
          (_, i) => spellingState.results[i] === "wrong",
        )
      : [];
  if (!wrongWords.length) {
    exitSpellingMode(rerender);
    return;
  }
  pendingSpellExit = rerender;
  openSpellExitDialog(wrongWords);
}

function openSpellExitDialog(words) {
  const listEl = document.getElementById("spellExitList");
  listEl.innerHTML = "";
  words.forEach((v) => {
    const inReview = isReviewed(v.word);
    const label = document.createElement("label");
    label.className = "spell-exit-item" + (inReview ? " locked" : "");
    label.innerHTML =
      `<input type="checkbox" class="se-check" data-key="${esc(reviewKey(v.word))}"${inReview ? " checked disabled" : " checked"}>` +
      `<span class="se-word">${esc(v.word)}</span>` +
      `<span class="se-def">${esc(v.def || "")}</span>` +
      (inReview ? `<span class="se-tag">Already in wordlist</span>` : "");
    listEl.appendChild(label);
  });
  document.getElementById("spellExitCount").textContent = words.length;
  document.getElementById("spellExitReview").style.display = "flex";
}

function finishSpellExit() {
  document.getElementById("spellExitReview").style.display = "none";
  const rerender = pendingSpellExit;
  pendingSpellExit = null;
  exitSpellingMode(rerender);
}

document.getElementById("spellExitAdd").addEventListener("click", () => {
  document
    .querySelectorAll("#spellExitList .se-check:not(:disabled):checked")
    .forEach((c) => setReviewed(c.dataset.key, true));
  finishSpellExit();
});

document.getElementById("spellExitDiscard").addEventListener("click", finishSpellExit);

document.getElementById("spellExitReview").addEventListener("click", (e) => {
  // 点击遮罩 = 取消退出，留在拼写模式
  if (e.target === document.getElementById("spellExitReview")) {
    document.getElementById("spellExitReview").style.display = "none";
    pendingSpellExit = null;
  }
});

// ── Batched rendering：一次只画 PAGE_SIZE 张卡，避免大词书一次性渲染卡死 ──
const spellLoadMoreObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      spellLoadMoreObserver.unobserve(entry.target);
      if (spellingState.active) renderSpellBatch(spellingState.renderedCount + PAGE_SIZE);
    });
  },
  { threshold: 0.5 },
);

function renderSpellBatch(target) {
  const total = spellingState.vocabList.length;
  const to = Math.min(target, total);
  if (to <= spellingState.renderedCount) return;

  const grid = document.getElementById("grid");
  const oldTrigger = grid.querySelector(".load-more-wrapper");
  if (oldTrigger) oldTrigger.remove();

  const frag = document.createDocumentFragment();
  for (let i = spellingState.renderedCount; i < to; i++) {
    const card = createCard(spellingState.vocabList[i], null);
    card.dataset.spellIndex = i;
    const seq = document.createElement("div");
    seq.className = "card-seq";
    seq.textContent = i + 1;
    card.appendChild(seq);
    frag.appendChild(card);
    ipaObserver.observe(card);
  }
  spellingState.renderedCount = to;
  grid.appendChild(frag);

  if (to < total) {
    const wrapper = document.createElement("div");
    wrapper.className = "load-more-wrapper";
    wrapper.innerHTML = `<button class="load-more-btn">Load more (${to} / ${total})</button>`;
    wrapper.querySelector("button").onclick = () =>
      renderSpellBatch(spellingState.renderedCount + PAGE_SIZE);
    grid.appendChild(wrapper);
    spellLoadMoreObserver.observe(wrapper);
  }
}

// ── Start from Card ──
function startSpellingFrom(index) {
  spellingState.started = true;
  spellingState.currentIndex = index;

  // ✅ 触发 CSS 隐藏所有单词
  document.body.classList.add("spelling-started");

  // ✅ 显示操作按钮
  document.getElementById("spellSkip").style.display = "";
  document.getElementById("spellListen").style.display = "";
  document.getElementById("spellShowWords").style.display = "";  // ✅ 显示 show/hide
  const speedOpt = document.getElementById("spellSpeed").closest(".player-opt");
  if (speedOpt) speedOpt.style.display = "";
  document.getElementById("spellHints").style.display = "";      // ✅ 显示快捷键提示

  activateSpellingCard(index);
}



// ── Activate Card ──
function activateSpellingCard(index) {
  if (index >= spellingState.vocabList.length) { finishSpelling(); return; }

  spellingState.currentIndex = index;
  spellingState.waitingForEnter = false;

  const word = spellingState.vocabList[index].word;
  let card = document.querySelector(`.card[data-spell-index="${index}"]`);
  if (!card) {
    renderSpellBatch(index + 1); // 目标卡还没画出来：补渲染到该位置
    card = document.querySelector(`.card[data-spell-index="${index}"]`);
  }
  if (!card) { spellingState.results[index] = "skipped"; advanceSpelling(); return; }
  if (spellingState.renderedCount - index < PAGE_SIZE / 2) {
    renderSpellBatch(spellingState.renderedCount + PAGE_SIZE); // 前瞻预取下一批
  }

  // Deactivate previous
  document.querySelectorAll(".card.spelling-active").forEach(c => {
    c.classList.remove("spelling-active");
    const w = c.querySelector(".spelling-input-wrap");
    if (w) w.remove();
  });

  card.classList.add("spelling-active");

  // ✅ 逐字母格子：构建字母位状态 + 可填位置（CSS 自动隐藏 word-text/word-def）
  spellingState.letterStates = buildLetterStates(word, spellingState.maskMode);
  spellingState.fillPositions = spellingState.letterStates
    .map((s, i) => (s.role === "fill" ? i : -1))
    .filter((i) => i >= 0);
  spellingState.fillCursor = 0;
  spellingState.typos = new Set();
  if (spellingState.errorTimer) { clearTimeout(spellingState.errorTimer); spellingState.errorTimer = null; }

  const wrap = document.createElement("div");
  wrap.className = "spelling-input-wrap";
  const inner = card.querySelector(".card-inner");
  inner.insertBefore(wrap, inner.firstChild);
  renderSpellingSlots(card);

  card.scrollIntoView({ behavior: "smooth", block: "center" });
  playSpellingAudio(word);
  updateSpellProgress();
}


// ── Keydown ──
function handleSpellingKeydown(e) {
  e.stopPropagation();
  if (e.key === " ") { e.preventDefault(); relistenSpelling(); return; }
  if (e.key === "Enter") {
    e.preventDefault();
    // 只有整词已全部填对时，Enter 才推进（其余情况靠逐字母判定自动推进）
    if (spellingState.fillCursor >= spellingState.fillPositions.length) finishSpellingWord();
    return;
  }
  if (e.key === "Backspace") {
    // 退格：把光标前一位已填对的字母退回空格，允许修正
    const input = e.target;
    if (input.value) return;
    let cur = spellingState.fillCursor;
    if (cur > 0) {
      const abs = spellingState.fillPositions[cur - 1];
      const st = spellingState.letterStates[abs];
      if (st && st.status === "correct") {
        st.status = "empty"; st.typed = null;
        spellingState.fillCursor = cur - 1;
        const idx = spellingState.currentIndex;
        const card = document.querySelector(`.card[data-spell-index="${idx}"]`);
        if (card) renderSpellingSlots(card);
      }
    }
  }
}

// ── Input：逐字母即时判定 ──
function handleSpellingInput(e) {
  const input = e.target;
  const idx = spellingState.currentIndex;
  if (idx < 0 || idx >= spellingState.vocabList.length) return;

  // 从捕获框取最后一个输入字母，随后立即清空（我们只用它当键盘捕获器）
  const raw = (input.value || "").toLowerCase();
  input.value = "";
  const typed = raw.replace(/[^a-z]/g, "").slice(-1);
  if (!typed) return;

  const cur = spellingState.fillCursor;
  if (cur >= spellingState.fillPositions.length) return;
  const abs = spellingState.fillPositions[cur];
  const st = spellingState.letterStates[abs];
  if (!st) return;

  // 正在等待错误字母消失 + 重播期间，忽略新的输入
  if (st.status === "error") return;

  playSpellSfx("type");

  if (typed === st.ch) {
    st.status = "correct";
    st.typed = typed;
    spellingState.fillCursor = cur + 1;
    const card = document.querySelector(`.card[data-spell-index="${idx}"]`);
    if (!card) return;
    renderSpellingSlots(card);
    if (spellingState.fillCursor >= spellingState.fillPositions.length) {
      finishSpellingWord();
    }
  } else {
    // 错误：响 beep + 标红 + 记录错误位，短暂后清空该格并重播单词
    st.status = "error";
    st.typed = typed;
    spellingState.typos.add(abs);
    (spellingState.typosByWord[spellingState.vocabList[idx].word.toLowerCase()] ||= new Set()).add(abs);
    playSpellSfx("error");
    const card = document.querySelector(`.card[data-spell-index="${idx}"]`);
    if (card) renderSpellingSlots(card);
    const caughtIdx = idx;
    if (spellingState.errorTimer) clearTimeout(spellingState.errorTimer);
    spellingState.errorTimer = setTimeout(() => {
      spellingState.errorTimer = null;
      if (spellingState.currentIndex !== caughtIdx) return;
      st.status = "empty";
      st.typed = null;
      const c = document.querySelector(`.card[data-spell-index="${caughtIdx}"]`);
      if (c) renderSpellingSlots(c);
      relistenSpelling(); // 重播一遍单词，格子仍为空等待重填
    }, 480);
  }
}

// 整词全部填对后的收尾
function finishSpellingWord() {
  const idx = spellingState.currentIndex;
  if (idx < 0) return;
  const card = document.querySelector(`.card[data-spell-index="${idx}"]`);
  if (!card) return;
  // 中途错过也算错（进错题本 + 计入错误率），但体验上必须填对才走到这里
  const hadTypo = spellingState.typos.size > 0;
  spellingState.results[idx] = hadTypo ? "wrong" : "correct";
  playSpellSfx("correct");
  card.classList.remove("spelling-active");
  card.classList.add("spelling-answered", hadTypo ? "spelling-wrong" : "spelling-correct");
  const cap = card.querySelector(".spelling-capture");
  if (cap) cap.blur();
  showWordAndDef(card);
  setTimeout(() => advanceSpelling(), 480);
}

// 兼容旧调用（如 Kafka/快捷键残留）：整词未填完时不强行提交
function submitSpelling() {
  if (spellingState.fillCursor >= spellingState.fillPositions.length) finishSpellingWord();
}

function showWordAndDef(card) {
  card.classList.add("spelling-answered");
}


// ── Letter Comparison ──
function showLetterComparison(card, userAns, correct) {
  const wrap = document.createElement("div");
  wrap.className = "spelling-compare";

  let uHTML = "";
  const max = Math.max(userAns.length, correct.length);
  for (let i = 0; i < max; i++) {
    const uc = userAns[i] || "";
    const cc = correct[i] || "";
    if (!uc) uHTML += `<span class="spell-char missing">${cc}</span>`;
    else if (uc === cc) uHTML += `<span class="spell-char correct">${uc}</span>`;
    else uHTML += `<span class="spell-char wrong">${uc}</span>`;
  }

  let aHTML = "";
  for (let i = 0; i < correct.length; i++) {
    aHTML += `<span class="spell-char">${correct[i]}</span>`;
  }

  wrap.innerHTML =
    `<div class="compare-row compare-user">${uHTML}</div>` +
    `<div class="compare-row compare-answer">${aHTML}</div>`;

  const inner = card.querySelector(".card-inner");
  const header = card.querySelector(".word-header");
  inner.insertBefore(wrap, header);
}

// ── Advance ──
function advanceSpelling() {
  spellingState.waitingForEnter = false;
  const next = spellingState.currentIndex + 1;
  if (next >= spellingState.vocabList.length) { finishSpelling(); }
  else { activateSpellingCard(next); }
}

// ── Skip ──
function skipSpelling() {
  const idx = spellingState.currentIndex;
  if (idx < 0 || idx >= spellingState.vocabList.length) return;
  if (spellingState.errorTimer) { clearTimeout(spellingState.errorTimer); spellingState.errorTimer = null; }
  spellingState.results[idx] = "skipped";
  const card = document.querySelector(`.card[data-spell-index="${idx}"]`);
  if (card) {
    card.classList.remove("spelling-active");
    const w = card.querySelector(".spelling-input-wrap");
    if (w) w.remove();
    card.classList.add("spelling-skipped");
    showLetterComparison(card, "", spellingState.vocabList[idx].word.toLowerCase());
    showWordAndDef(card);
  }
  advanceSpelling();
}

// ── Re-listen ──
function relistenSpelling() {
  const idx = spellingState.currentIndex;
  if (idx < 0 || idx >= spellingState.vocabList.length) return;
  playSpellingAudio(spellingState.vocabList[idx].word);
}

// ── Play Audio ──
function playSpellingAudio(word) {
  if (spellingState.audio) {
    spellingState.audio.pause();
    spellingState.audio.onended = null;
    spellingState.audio.onerror = null;
  }
  const cached = AudioCache.get(word);
  const audio = cached ? cached : new Audio(AudioCache._url(word));
  audio.playbackRate = parseFloat(document.getElementById("spellSpeed").value) || 1;
  spellingState.audio = audio;
  audio.play().catch(() => {});
}

// ── Finish ──
function finishSpelling() {
  spellingState.started = false;
  spellingState.finished = true;                    // ✅ 新增：进入 review 阶段
  document.body.classList.remove("spelling-started"); // ✅ 新增：结束后所有卡片显示结果
  document.getElementById("spellHints").style.display = "none"; // ✅ 新增：隐藏快捷键
   document.getElementById("spellShowWords").style.display = "none"; // ✅ 新增：Review 阶段隐藏
  if (spellingState.audio) { spellingState.audio.pause(); spellingState.audio = null; }

  const c = spellingState.results.filter(r => r === "correct").length;
  const w = spellingState.results.filter(r => r === "wrong").length;
  const s = spellingState.results.filter(r => r === "skipped").length;
  const t = spellingState.vocabList.length;
  const rate = t > 0 ? ((c / t) * 100).toFixed(1) : "0";

  document.getElementById("statsCorrect").textContent = c;
  document.getElementById("statsWrong").textContent = w;
  document.getElementById("statsSkipped").textContent = s;
  document.getElementById("statsRate").textContent = rate + "%";
    // ✅ 新增：全部正确时隐藏 Retry 按钮
  document.getElementById("statsRetry").style.display =
    (w === 0 && s === 0) ? "none" : "";

  document.getElementById("spellingBar").style.display = "none";
  document.getElementById("spellingStats").style.display = "flex";
}

// ── Retry Wrong ──
function retryWrongWords() {
  const wrong = spellingState.vocabList.filter((_, i) =>
    spellingState.results[i] === "wrong" || spellingState.results[i] === "skipped"
  );
  if (wrong.length === 0) return;
  if (spellingState.audio) { spellingState.audio.pause(); spellingState.audio = null; }

  spellingState.active = true;
  spellingState.started = false;
  spellingState.currentIndex = -1;
  spellingState.vocabList = wrong;
  spellingState.results = new Array(wrong.length).fill(null);
  spellingState.waitingForEnter = false;
  spellingState.finished = false;                    // ✅ 新增
  spellingState.showWords = false;                   // ✅ 新增
  document.body.classList.remove("spelling-show-words"); // ✅ 新增
   document.getElementById("spellShowWords").innerHTML = icon("eye");       // ✅ 新增
  document.getElementById("spellShowWords").classList.remove("active"); // ✅ 新增
    document.body.classList.remove("spelling-started"); // ✅ 新增：重试时单词重新可见

  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  spellingState.renderedCount = 0;
  renderSpellBatch(PAGE_SIZE);

  document.getElementById("spellingBar").style.display = "flex";
    document.getElementById("spellSkip").style.display = "";           // ✅ 新增：恢复显示
  document.getElementById("spellListen").style.display = "";         // ✅ 新增：恢复显示
  const speedOpt = document.getElementById("spellSpeed").closest(".player-opt");
  if (speedOpt) speedOpt.style.display = "";     
  document.getElementById("spellingStats").style.display = "none";
  updateSpellProgress();
}

// ── Progress ──
function updateSpellProgress() {
  const cur = spellingState.currentIndex + 1;
  const total = spellingState.vocabList.length;
  document.getElementById("spellProgress").textContent = cur + "/" + total;
}

// ── Document-level: Enter/Space when input is removed (wrong answer) ──
document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  if (playerState && playerState.active) {
    if (e.key === " ") {
      e.preventDefault();
      if (playerState.playing) {
        playerState.playing = false;
        clearTimeout(playerState.timer);
        if (playerState.audio) playerState.audio.pause();
        document.getElementById("playerPlay").innerHTML = icon("play", 18);
      } else {
        playCurrentWord();
      }
    }
    if (e.key === "ArrowLeft") { e.preventDefault(); goToPrev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); document.getElementById("playerNext").click(); }
    return;
  }

  if (!spellingState.active || !spellingState.started) return;
  if (e.key === "Enter" && spellingState.waitingForEnter) {
    e.preventDefault();
    advanceSpelling();
  }
  if (e.key === " " && spellingState.waitingForEnter) {
    e.preventDefault();
    relistenSpelling();
  }
});






      /* ═══════════════════════════════════════
   SCROLL — hide/show top bars on mobile
═══════════════════════════════════════ */
      const grid = document.getElementById("grid");
      grid.addEventListener(
        "scroll",
        () => {
          if (!isMobile()) return;
          // 播放器运行时不隐藏导航栏
                    if ((playerState && playerState.active) || (spellingState && spellingState.active)) return;

          const st = grid.scrollTop;
          const down = st > lastScrollTop && st > 60;
          document
            .getElementById("topBar")
            .classList.toggle("nav-hidden-top", down);
          document
            .getElementById("posBar")
            .classList.toggle("nav-hidden-top", down);
          document
            .getElementById("azBar")
            .classList.toggle("nav-hidden-top", down);
          document
            .getElementById("mobileBottomNav")
            .classList.toggle("nav-hidden-bottom", down);
          lastScrollTop = Math.max(0, st);
        },
        { passive: true },
      );


      function showError(msg) {
        document.getElementById("grid").innerHTML =
          `<div class="empty-state"><div class="icon">${icon("exclamation-triangle", 40)}</div><p>${msg}</p></div>`;
      }

      /* ══════════════════════════════════════════════
         CUSTOM TOOLTIP — 接管全站原生 title 提示
         单个浮层挂 body + 事件委托：不动那 70+ 处 title，
         且绕开侧栏/标签栏的 overflow 裁剪。
      ══════════════════════════════════════════════ */
      const Tip = (() => {
        const SHOW_DELAY = 400;
        const GAP = 8;
        const EDGE = 8;
        let el = null;
        let target = null;
        let saved = null;
        let timer = null;

        function node() {
          if (!el) {
            el = document.createElement("div");
            el.className = "app-tip";
            el.setAttribute("role", "tooltip");
            document.body.appendChild(el);
          }
          return el;
        }

        function place(rect) {
          const n = el;
          const w = n.offsetWidth;
          const h = n.offsetHeight;
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          let top = rect.top - h - GAP;
          let side = "top";
          if (top < EDGE) {
            top = rect.bottom + GAP;
            side = "bottom";
          }
          if (top + h > vh - EDGE) top = Math.max(EDGE, vh - EDGE - h);
          let left = rect.left + rect.width / 2 - w / 2;
          left = Math.min(Math.max(left, EDGE), Math.max(EDGE, vw - EDGE - w));
          n.style.top = Math.round(top) + "px";
          n.style.left = Math.round(left) + "px";
          n.dataset.place = side;
        }

        function show(t) {
          const text = t.title;
          if (!text) return;
          target = t;
          saved = text;
          t.title = ""; // 抑制原生提示，避免同时出现两个
          const n = node();
          n.textContent = text;
          n.classList.add("show");
          place(t.getBoundingClientRect());
        }

        function hide() {
          if (timer) {
            clearTimeout(timer);
            timer = null;
          }
          if (target && saved !== null) target.title = saved; // 交还给读屏与原生行为
          target = null;
          saved = null;
          if (el) el.classList.remove("show");
        }

        function titled(e) {
          const src = e.target;
          return src && src.closest ? src.closest("[title]") : null;
        }

        document.addEventListener(
          "pointerover",
          (e) => {
            if (e.pointerType === "touch") return;
            const t = titled(e);
            if (!t || t === target || !t.title) return;
            hide();
            timer = setTimeout(() => {
              timer = null;
              if (t.isConnected) show(t);
            }, SHOW_DELAY);
          },
          true,
        );

        document.addEventListener(
          "pointerout",
          (e) => {
            const t = titled(e);
            if (!t || t !== target) return;
            if (e.relatedTarget && t.contains(e.relatedTarget)) return; // 移入子元素不打断
            hide();
          },
          true,
        );

        // 键盘用户：聚焦即显，不等延迟
        document.addEventListener("focusin", (e) => {
          const t = titled(e);
          if (!t || !t.title) return;
          hide();
          show(t);
        });
        document.addEventListener("focusout", hide);

        ["pointerdown", "wheel", "dragstart"].forEach((ev) =>
          document.addEventListener(ev, hide, { passive: true, capture: true }),
        );
        window.addEventListener("blur", hide);
        window.addEventListener("resize", hide);
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") hide();
        });

        return { hide };
      })();
 