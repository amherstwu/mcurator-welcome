/**
 * ACTIVE FILE — used by UI.html
 * Do not import old landing / museum versions at the same time.
 *
 * Welcome hero: procedural canvas (vault / gallery bokeh, no green “tech mesh”).
 * Throttled parallax; respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e0) {
    void 0;
  }
  var editorStaticPreview = false;
  try {
    if (window.MCuratorEditorMode && typeof window.MCuratorEditorMode.shouldEnableEditorStaticPreview === 'function') {
      editorStaticPreview = window.MCuratorEditorMode.shouldEnableEditorStaticPreview();
    } else {
      var _p = new URLSearchParams(String((window.location && window.location.search) || ''));
      editorStaticPreview = _p.get('editorPreview') === '1' || _p.get('staticPreview') === '1';
    }
  } catch (eEditorFlag) {
    editorStaticPreview = false;
  }

  function mcT(key) {
    if (typeof window.mcT === 'function') return window.mcT(key);
    if (typeof window.MCt === 'function') return String(window.MCt(key) || '');
    return key;
  }

  function wmCopy(key) {
    var pack = (window.MCWelcomeMuseumCopy && window.MCWelcomeMuseumCopy[key]) || null;
    if (pack && typeof window.mcPick === 'function') return window.mcPick(pack);
    if (pack) {
      var lang = welcomeUiLang();
      if (lang === 'zh-TW' || lang === 'zh') return pack.zh || pack.en || key;
      if (lang === 'ja-JP' || lang === 'ja') return pack.ja || pack.en || key;
      if (lang === 'de-DE' || lang === 'de') return pack.de || pack.en || key;
      return pack.en || pack.zh || key;
    }
    return mcT(key);
  }

  function welcomeUiLang() {
    try {
      if (typeof window.mcGetLang === 'function') {
        var gl = window.mcGetLang();
        if (gl === 'en' || gl === 'zh-TW' || gl === 'ja-JP' || gl === 'de-DE') return gl;
      }
      if (typeof state !== 'undefined' && state && state.lang) {
        if (state.lang === 'en' || state.lang === 'zh-TW' || state.lang === 'ja-JP' || state.lang === 'de-DE') return state.lang;
      }
      if (window.MC_LOCALE === 'en' || window.MC_LOCALE === 'ja-JP' || window.MC_LOCALE === 'de-DE') return window.MC_LOCALE;
      var s = localStorage.getItem('MC_USER_LANG');
      if (s === 'en' || s === 'zh-TW' || s === 'ja-JP' || s === 'de-DE') return s;
    } catch (eLang) {
      void 0;
    }
    return 'zh-TW';
  }

  function isWelcomeCjkLocale_() {
    return isWelcomeZh() || isWelcomeJa();
  }

  function isWelcomeDe() {
    return welcomeUiLang() === 'de-DE';
  }

  function isWelcomeJa() {
    return welcomeUiLang() === 'ja-JP';
  }

  function isWelcomeZh() {
    return welcomeUiLang() === 'zh-TW';
  }

  function isWelcomeEn() {
    return welcomeUiLang() === 'en';
  }

  function isEditorPreviewActive_() {
    try {
      if (editorStaticPreview) return true;
      var p = new URLSearchParams(String((window.location && window.location.search) || ''));
      return p.get('editorPreview') === '1';
    } catch (ePrev) {
      return false;
    }
  }

  /** Visual editor iframe / standalone shell — editor coverflow items must win over collection-wall localStorage. */
  function isVisualEditorCoverflowActive_() {
    try {
      if (typeof window === 'undefined') return false;
      if (window.__MC_EDITOR_PREVIEW_INSPECT__) return true;
      if (window.__MC_EDITOR_PREVIEW_RUNTIME__) return true;
      if (isEditorPreviewActive_()) return true;
      var p = new URLSearchParams(String((window.location && window.location.search) || ''));
      if (p.get('editor') === '1') return true;
      if (localStorage.getItem('mcurator.visualEditor.config')) return true;
    } catch (eEdCf) {
      void 0;
    }
    return false;
  }

  /** Apply saved editor / CMS text only in editor preview or when UI is zh-TW (never on public EN). */
  function shouldApplyCmsTextOverrides_() {
    if (isEditorPreviewActive_()) return true;
    return isWelcomeZh();
  }

  function refreshNonTextWidgetsAfterEditorConfig_() {
    if (typeof window.mcReloadSpecimenCoverflow === 'function') {
      try {
        window.mcReloadSpecimenCoverflow();
      } catch (eCf) {
        void 0;
      }
    }
    if (window.MCCollectionWall && typeof window.MCCollectionWall.refreshI18n === 'function') {
      try {
        window.MCCollectionWall.refreshI18n();
      } catch (eCw) {
        void 0;
      }
    }
  }

  function cfFilterLabel_(key) {
    var labels = {
      all: mcT('cw_filter_all'),
      insect: mcT('cw_filter_insect'),
      entomology: mcT('cw_filter_insect'),
      beetle: mcT('cw_filter_beetle'),
      shell: mcT('cw_filter_shell'),
      seed: mcT('cw_filter_seed'),
      fish: mcT('cw_filter_fish'),
      plant: mcT('cw_filter_plant'),
      botany: mcT('cw_filter_plant'),
      fossil: mcT('cw_filter_paleontology'),
      paleontology: mcT('cw_filter_paleontology'),
      dinopedia: mcT('cw_filter_dinopedia'),
      verified: mcT('cw_filter_verified'),
    };
    return labels[key] || key;
  }

  function cfDisplayStatus_(item) {
    item = item || {};
    var sk = item.statusKey;
    if (!sk && item.status === '已核') sk = 'verified';
    if (!sk && item.status === '審中') sk = 'pending';
    if (sk === 'verified') return mcT('cw_status_verified');
    if (sk === 'pending') return mcT('cw_status_pending');
    if (item.status === '未核' || item.status === '待審') return mcT('cw_status_unverified');
    if (item.status && !/[\u4e00-\u9fff]/.test(String(item.status))) return item.status;
    return mcT('cw_status_verified');
  }

  function cfDisplayVisibility_(vis) {
    var zhMap = {
      公開: 'cw_visibility_public',
      草稿: 'cw_visibility_draft',
      隱藏: 'cw_visibility_hidden',
      館內主要: 'cw_visibility_internal',
      館內: 'cw_visibility_internal',
      教育展示: 'cw_visibility_public',
      館藏級示範: 'cw_visibility_public',
      研究資料共享: 'cw_visibility_public',
      研究館藏公開: 'cw_visibility_public',
      博物館數位館藏: 'cw_visibility_public',
      學術復原示範: 'cw_visibility_public',
      常規種: 'cw_visibility_public',
      稀有: 'cw_visibility_public',
      產地常見: 'cw_visibility_public',
      保護區內: 'cw_visibility_public',
      潮間帶: 'cw_visibility_public',
      館藏複製: 'cw_visibility_internal',
    };
    if (vis === 'public' || vis === 'draft' || vis === 'hidden' || vis === 'internal') {
      return mcT('cw_visibility_' + vis);
    }
    if (zhMap[vis]) return mcT(zhMap[vis]);
    if (!isWelcomeEn() && vis && /[\u4e00-\u9fff]/.test(String(vis))) {
      return mcT('cw_visibility_public') || (isWelcomeJa() ? '公開' : isWelcomeDe() ? 'Öffentlich' : 'Public');
    }
    return vis || '—';
  }

  function cfDisplayLocality_(text) {
    if (!text || text === '—') return text || '—';
    if (isWelcomeCjkLocale_()) return text;
    try {
      if (window.McWelcomeHeroDemo && typeof window.McWelcomeHeroDemo.translateLocality === 'function') {
        return window.McWelcomeHeroDemo.translateLocality(text);
      }
    } catch (eLoc) {
      void 0;
    }
    return text;
  }

  function cfDisplayCommon_(text) {
    if (!text) return '';
    if (isWelcomeCjkLocale_()) return text;
    var s = String(text);
    var slash = s.indexOf(' / ');
    if (slash >= 0) return s.slice(slash + 3).trim();
    if (/[\u4e00-\u9fff]/.test(s)) return '';
    return s;
  }

  function cfDisplayCollector_(text) {
    if (!text || text === '—') return text || '—';
    if (isWelcomeCjkLocale_()) return text;
    if (/[\u4e00-\u9fff]/.test(String(text))) return 'MCurator Demo';
    return text;
  }

  function cfDisplayExport_(text) {
    if (!text) return mcT('cw_card_export_ready');
    if (isWelcomeCjkLocale_()) return text;
    if (String(text).indexOf('標籤就緒') >= 0) return mcT('cw_card_export_ready');
    return String(text)
      .replace(/標籤就緒/g, 'labels ready')
      .replace(/待審完成後匯出/g, 'export after review');
  }

  function cfDisplayReviewHint_(text) {
    if (!text || text === '（審查路徑可檢視）') return mcT('cw_card_review_hint');
    if (isWelcomeCjkLocale_()) return text;
    if (/[\u4e00-\u9fff]/.test(String(text))) return mcT('cw_card_review_hint');
    return text;
  }

  var CARD_FEATURES_ZH = {
    image: {
      title: '影像紀錄',
      value: 'Plusiotis chrysargirea 標本主圖',
      description: '標本照片、比例尺與細節圖可以集中管理，避免影像與資料分離。',
      points: ['主圖、細節圖與比例尺集中保存', '適合博物館展示與研究引用', '可連結標籤與 QR Code'],
      workflow: 'image',
    },
    id: {
      title: '館號 / SAT ID',
      value: 'MC-PLU-202104 / SAT-MC-PLU-202104',
      description: '館號對應實體標本，SAT ID 對應數位資料，讓同一筆標本能被搜尋、引用與追蹤。',
      points: ['建立唯一識別碼', '連結實體標本與數位資料', '方便收藏、研究與展示引用'],
      workflow: 'id',
    },
    taxonomy: {
      title: '學名與分類',
      value: 'Plusiotis chrysargirea / Jewel scarab',
      description: '記錄學名、俗名與分類階層，降低資料命名混亂，方便研究與教學使用。',
      points: ['學名：Plusiotis chrysargirea', '俗名：Jewel scarab', '分類可補上科、屬、種等階層'],
      workflow: 'taxonomy',
    },
    locality: {
      title: '產地與採集紀錄',
      value: 'Bajo Chirripo Talamanca, Costa Rica · 2021.04',
      association:
        '關聯：左側「產地．日期．採集者」→ 流程第 2 步「產地記錄」。點流程列可回到對應欄位。',
      description: '保留採集地、採集時間與採集者資訊，建立標本來源脈絡。',
      points: [
        '產地：Bajo Chirripo Talamanca, Costa Rica',
        '採集時間：2021.04',
        '採集者目前未填，可後續補齊',
      ],
      workflow: 'locality',
    },
    review: {
      title: '審查與能見度',
      value: '能見度：稀有 / 審查：待補',
      description: '控制標本資料是否公開、館內可見或需審查後才能展示。',
      points: ['能見度標記為稀有', '審查欄位可標示待審、已核或需補件', '避免未完成資料被誤用'],
      workflow: 'review',
    },
    export: {
      title: '匯出與標籤',
      value: 'QR / CSV / JSON',
      description: '資料完成後可輸出 QR、CSV、JSON 與標籤資料，用於展示、盤點與資料交換。',
      points: ['QR 可連結線上標本頁', 'CSV / JSON 可做資料交換', '標籤可用於實體館藏與展場'],
      workflow: 'export',
    },
  };

  var CARD_FEATURES_EN = {
    image: {
      title: 'Image record',
      value: 'Plusiotis chrysargirea primary image',
      description: 'Keep specimen photos, scale bars, and detail shots with the record—no orphaned files.',
      points: ['Primary, detail, and scale images in one place', 'Ready for museum display and citation', 'Links to labels and QR codes'],
      workflow: 'image',
    },
    id: {
      title: 'Accession / SAT ID',
      value: 'MC-PLU-202104 / SAT-MC-PLU-202104',
      description: 'Accession ties to the physical specimen; SAT ID ties to the digital record for search, citation, and tracking.',
      points: ['Stable unique identifiers', 'Links physical voucher to digital record', 'Supports collections, research, and exhibits'],
      workflow: 'id',
    },
    taxonomy: {
      title: 'Scientific name & taxonomy',
      value: 'Plusiotis chrysargirea / Jewel scarab',
      description: 'Scientific name, common name, and ranks—ready for museums, researchers, and teaching.',
      points: ['Scientific name: Plusiotis chrysargirea', 'Common name: Jewel scarab', 'Add family, genus, species ranks as needed'],
      workflow: 'taxonomy',
    },
    locality: {
      title: 'Locality & collection',
      value: 'Bajo Chirripo Talamanca, Costa Rica · 2021.04',
      association:
        'Linked: left “Locality · Date · Collector” → workflow step 2 “Locality”. Click a step to jump back to the field.',
      description: 'Preserve locality, collection date, and collector to anchor provenance.',
      points: [
        'Locality: Bajo Chirripo Talamanca, Costa Rica',
        'Collected: 2021.04',
        'Collector not filled yet—can be completed later',
      ],
      workflow: 'locality',
    },
    review: {
      title: 'Review & visibility',
      value: 'Visibility: Rare / Review: pending',
      description: 'Control whether a record is public, in-house only, or needs review before display.',
      points: ['Visibility marked as rare', 'Review can show pending, approved, or needs work', 'Prevents draft data from being misused'],
      workflow: 'review',
    },
    export: {
      title: 'Export & labels',
      value: 'QR / CSV / JSON',
      description: 'When complete, export QR, CSV, JSON, and label data for display, inventory, and exchange.',
      points: ['QR links to the online specimen page', 'CSV / JSON for data exchange', 'Labels for physical collections and exhibits'],
      workflow: 'export',
    },
  };

  var CARD_FEATURES_DE = {
    image: {
      title: 'Bilddatensatz',
      value: 'Plusiotis chrysargirea Hauptbild',
      description: 'Präparatfotos, Maßstäbe und Detailaufnahmen am Datensatz — keine verwaisten Dateien.',
      points: ['Haupt-, Detail- und Maßstabsbilder an einem Ort', 'Bereit für Museumspräsentation und Zitation', 'Verknüpfung mit Etiketten und QR-Codes'],
      workflow: 'image',
    },
    id: {
      title: 'Inventarnummer / SAT-ID',
      value: 'MC-PLU-202104 / SAT-MC-PLU-202104',
      description: 'Inventarnummer verknüpft das physische Präparat; SAT-ID den digitalen Datensatz für Suche, Zitation und Nachverfolgung.',
      points: ['Stabile eindeutige Kennungen', 'Verknüpft physischen Beleg mit digitalem Datensatz', 'Unterstützt Sammlungen, Forschung und Ausstellungen'],
      workflow: 'id',
    },
    taxonomy: {
      title: 'Wissenschaftlicher Name & Taxonomie',
      value: 'Plusiotis chrysargirea / Jewel scarab',
      description: 'Wissenschaftlicher Name, Trivialname und Ränge — für Museen, Forschung und Lehre.',
      points: ['Wissenschaftlicher Name: Plusiotis chrysargirea', 'Trivialname: Jewel scarab', 'Familie, Gattung, Art nach Bedarf ergänzen'],
      workflow: 'taxonomy',
    },
    locality: {
      title: 'Fundort & Sammlung',
      value: 'Bajo Chirripo Talamanca, Costa Rica · 2021.04',
      association:
        'Verknüpft: links „Fundort · Datum · Sammler“ → Workflow-Schritt 2 „Fundort“. Klicken Sie auf einen Schritt, um zum Feld zurückzuspringen.',
      description: 'Fundort, Sammeldatum und Sammler bewahren die Herkunft.',
      points: [
        'Fundort: Bajo Chirripo Talamanca, Costa Rica',
        'Gesammelt: 2021.04',
        'Sammler noch nicht ausgefüllt — kann später ergänzt werden',
      ],
      workflow: 'locality',
    },
    review: {
      title: 'Prüfung & Sichtbarkeit',
      value: 'Sichtbarkeit: Selten / Prüfung: ausstehend',
      description: 'Steuern Sie, ob ein Datensatz öffentlich, nur intern oder vor Anzeige geprüft werden muss.',
      points: ['Sichtbarkeit als selten markiert', 'Prüfung kann ausstehend, genehmigt oder nacharbeiten zeigen', 'Verhindert Missbrauch von Entwurfsdaten'],
      workflow: 'review',
    },
    export: {
      title: 'Export & Etiketten',
      value: 'QR / CSV / JSON',
      description: 'Nach Vervollständigung QR, CSV, JSON und Etikettendaten für Präsentation, Inventur und Austausch exportieren.',
      points: ['QR verlinkt zur Online-Präparatseite', 'CSV / JSON für Datenaustausch', 'Etiketten für physische Sammlungen und Ausstellungen'],
      workflow: 'export',
    },
  };

  var CARD_FEATURES_JA = {
    image: {
      title: '画像記録',
      value: 'Plusiotis chrysargirea 主標本画像',
      description: '標本写真・スケール・詳細画像を記録と一体管理し、ファイルの分離を防ぎます。',
      points: ['主画像・詳細・スケールを一か所に保存', '博物館展示と引用に対応', 'ラベルと QR コードにリンク'],
      workflow: 'image',
    },
    id: {
      title: '館号 / SAT ID',
      value: 'MC-PLU-202104 / SAT-MC-PLU-202104',
      description: '館号は実物標本、SAT ID はデジタル記録に対応し、検索・引用・追跡を可能にします。',
      points: ['一意の識別子を付与', '実物とデジタル記録を連結', '収蔵・研究・展示の引用に対応'],
      workflow: 'id',
    },
    taxonomy: {
      title: '学名と分類',
      value: 'Plusiotis chrysargirea / Jewel scarab',
      description: '学名・一般名・分類階級を記録し、博物館・研究・教育での利用を支えます。',
      points: ['学名：Plusiotis chrysargirea', '一般名：Jewel scarab', '科・属・種などの階級を追加可能'],
      workflow: 'taxonomy',
    },
    locality: {
      title: '産地と採集記録',
      value: 'Bajo Chirripo Talamanca, Costa Rica · 2021.04',
      association:
        '関連：左「産地・日付・採集者」→ ワークフロー第 2 ステップ「産地記録」。ステップをクリックで該当欄へ。',
      description: '採集地・採集日・採集者を残し、標本の来歴を明確にします。',
      points: [
        '産地：Bajo Chirripo Talamanca, Costa Rica',
        '採集：2021.04',
        '採集者は未入力—後から追記可能',
      ],
      workflow: 'locality',
    },
    review: {
      title: '審査と公開範囲',
      value: '公開範囲：希少 / 審査：保留',
      description: '公開・館内限定・審査後公開など、記録の表示可否を制御します。',
      points: ['公開範囲を希少に設定', '審査状態を保留・承認・要修正で表示', '未完成データの誤用を防止'],
      workflow: 'review',
    },
    export: {
      title: 'エクスポートとラベル',
      value: 'QR / CSV / JSON',
      description: '完成後は QR・CSV・JSON・ラベルデータを出力し、展示・棚卸・データ交換に利用できます。',
      points: ['QR でオンライン標本ページへリンク', 'CSV / JSON でデータ交換', '実物収蔵と展場向けラベル'],
      workflow: 'export',
    },
  };

  function getCardFeatures() {
    var lang = welcomeUiLang();
    if (lang === 'zh-TW') return CARD_FEATURES_ZH;
    if (lang === 'ja-JP') return CARD_FEATURES_JA;
    if (lang === 'de-DE') return CARD_FEATURES_DE;
    return CARD_FEATURES_EN;
  }

  function clearMuralPhoto() {
    var el = document.getElementById('lpHeroLandingMuralImg');
    if (!el) return;
    el.style.backgroundImage = 'none';
    el.style.opacity = '0';
  }

  function resizeCanvas(canvas) {
    var parent = canvas.parentElement;
    if (!parent) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = parent.clientWidth;
    var h = parent.clientHeight;
    if (w < 2 || h < 2) return null;
    var needW = Math.floor(w * dpr);
    var needH = Math.floor(h * dpr);
    /* Setting canvas.width/height clears the bitmap every time — only resize when values change. */
    if (canvas.width !== needW || canvas.height !== needH) {
      canvas.width = needW;
      canvas.height = needH;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
    }
    return { w: w, h: h, dpr: dpr };
  }

  function drawFrame(ctx, state, t) {
    var w = state.w;
    var h = state.h;
    var dpr = state.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w * dpr, h * dpr);
    ctx.scale(dpr, dpr);

    var tau = t * 0.00012;
    var R = Math.max(w, h);

    var base = ctx.createRadialGradient(w * 0.48, h * 0.36, R * 0.08, w * 0.5, h * 0.52, R * 0.92);
    base.addColorStop(0, 'rgba(42, 56, 78, 0.72)');
    base.addColorStop(0.38, 'rgba(14, 20, 32, 0.55)');
    base.addColorStop(1, 'rgba(3, 5, 10, 0.98)');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    var edge = 0.42 + 0.06 * Math.sin(tau * 0.55);
    var vig = ctx.createRadialGradient(w * 0.5, h * 0.48, R * 0.18, w * 0.5, h * 0.52, R * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0, 0, 0, ' + edge.toFixed(3) + ')');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    var orbs = [
      { x: 0.16, y: 0.2, s: 0.2, a: 'rgba(130, 155, 205,', ph: 0 },
      { x: 0.84, y: 0.26, s: 0.16, a: 'rgba(95, 135, 185,', ph: 1.1 },
      { x: 0.74, y: 0.74, s: 0.24, a: 'rgba(75, 115, 155,', ph: 2.0 },
      { x: 0.26, y: 0.7, s: 0.14, a: 'rgba(165, 145, 115,', ph: 0.65 },
      { x: 0.52, y: 0.12, s: 0.12, a: 'rgba(110, 165, 175,', ph: 1.7 }
    ];
    var oi;
    for (oi = 0; oi < orbs.length; oi++) {
      var o = orbs[oi];
      var ox = w * (o.x + 0.028 * Math.sin(tau * 0.7 + o.ph));
      var oy = h * (o.y + 0.02 * Math.cos(tau * 0.55 + o.ph * 0.8));
      var rad = R * o.s * (0.92 + 0.08 * Math.sin(tau * 0.9 + oi));
      var og = ctx.createRadialGradient(ox, oy, 0, ox, oy, rad);
      og.addColorStop(0, o.a + '0.16)');
      og.addColorStop(0.5, o.a + '0.05)');
      og.addColorStop(1, o.a + '0)');
      ctx.fillStyle = og;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.fillStyle = 'rgba(235, 238, 248, 0.14)';
    for (var p = 0; p < 26; p++) {
      var px = ((p * 641 + tau * 28) % 1) * w;
      var py = ((p * 397 + tau * 21) % 1) * h;
      var sz = 0.22 + (p % 4) * 0.12;
      ctx.globalAlpha = 0.22 + 0.2 * Math.sin(tau * 1.1 + p * 0.35);
      ctx.beginPath();
      ctx.arc(px, py, sz, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    var ly = h * (0.38 + 0.07 * Math.sin(tau * 0.35));
    var leak = ctx.createLinearGradient(0, ly - 40, w, ly + 40);
    leak.addColorStop(0, 'rgba(255, 248, 230, 0)');
    leak.addColorStop(0.5, 'rgba(255, 250, 235, 0.035)');
    leak.addColorStop(1, 'rgba(255, 248, 230, 0)');
    ctx.fillStyle = leak;
    ctx.fillRect(0, 0, w, h);
  }

  function initCanvas() {
    var canvas = document.getElementById('lpHeroMuseumCanvas');
    if (!canvas || reduceMotion || editorStaticPreview) return;
    var fullscreenHeavy = false;
    try {
      fullscreenHeavy = !!(window.matchMedia && window.matchMedia('(min-width: 1400px)').matches);
    } catch (eFs) {
      fullscreenHeavy = false;
    }
    if (fullscreenHeavy) {
      try {
        canvas.style.display = 'none';
      } catch (eHide) {
        void 0;
      }
      return;
    }
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var state = { w: 0, h: 0, dpr: 1 };
    var t0 = performance.now();
    var mx = 0;
    var my = 0;
    var parallaxX = 0;
    var parallaxY = 0;
    var moveRaf = 0;
    var moveLX = 0;
    var moveLY = 0;

    function onMove(e) {
      moveLX = e.clientX;
      moveLY = e.clientY;
      if (moveRaf) return;
      moveRaf = window.requestAnimationFrame(function () {
        moveRaf = 0;
        var nx = (moveLX / window.innerWidth - 0.5) * 2;
        var ny = (moveLY / window.innerHeight - 0.5) * 2;
        mx = nx;
        my = ny;
      });
    }
    if (!reduceMotion) {
      window.addEventListener('mousemove', onMove, { passive: true });
    }

    var raf = 0;
    var paused = false;
    function loop(now) {
      if (!paused) {
        raf = requestAnimationFrame(loop);
      }
      var dim = resizeCanvas(canvas);
      if (dim) {
        state.w = dim.w;
        state.h = dim.h;
        state.dpr = dim.dpr;
      }
      if (!state.w) return;
      parallaxX += (mx * 8 - parallaxX) * 0.04;
      parallaxY += (my * 6 - parallaxY) * 0.04;
      var t = now - t0;
      var ctx2 = canvas.getContext('2d');
      if (!ctx2) return;
      ctx2.save();
      ctx2.translate(parallaxX, parallaxY);
      drawFrame(ctx2, state, t);
      ctx2.restore();
    }
    raf = requestAnimationFrame(loop);
    try {
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') {
          paused = true;
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
        } else if (paused) {
          paused = false;
          raf = requestAnimationFrame(loop);
        }
      });
    } catch (eVis) {
      void 0;
    }
    var resizeCanvasTimer = null;
    window.addEventListener(
      'resize',
      function () {
        if (resizeCanvasTimer) window.clearTimeout(resizeCanvasTimer);
        resizeCanvasTimer = window.setTimeout(function () {
          resizeCanvasTimer = null;
          resizeCanvas(canvas);
        }, 150);
      },
      { passive: true }
    );
  }

  function openFieldStripOnTap() {
    if (window.matchMedia('(min-width: 900px)').matches) return;
    var cards = document.querySelectorAll('.lp-ft3-card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener('click', function () {
        for (var j = 0; j < cards.length; j++) {
          cards[j].classList.remove('lp-ft3-card--fieldOpen');
        }
        this.classList.toggle('lp-ft3-card--fieldOpen');
      });
    }
  }

  function run() {
    if (window.__MCURATOR_HERO_CANVAS_INIT__) return;
    window.__MCURATOR_HERO_CANVAS_INIT__ = true;
    if (editorStaticPreview) return;
    clearMuralPhoto();
    setTimeout(clearMuralPhoto, 100);
    setTimeout(clearMuralPhoto, 800);
    setTimeout(clearMuralPhoto, 2000);
    initCanvas();
    openFieldStripOnTap();
  }

  try {
    window.McWelcomeMuseumShared = {
      mcT: mcT,
      welcomeUiLang: welcomeUiLang,
      isWelcomeZh: isWelcomeZh,
      isWelcomeJa: isWelcomeJa,
      isWelcomeEn: isWelcomeEn,
      shouldApplyCmsTextOverrides_: shouldApplyCmsTextOverrides_,
      getCardFeatures: getCardFeatures,
      cfFilterLabel_: cfFilterLabel_,
      cfDisplayStatus_: cfDisplayStatus_,
      cfDisplayVisibility_: cfDisplayVisibility_,
      cfDisplayLocality_: cfDisplayLocality_,
      cfDisplayCommon_: cfDisplayCommon_,
      cfDisplayCollector_: cfDisplayCollector_,
      cfDisplayExport_: cfDisplayExport_,
      cfDisplayReviewHint_: cfDisplayReviewHint_,
    };
  } catch (eSharedExport) {
    void 0;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
/**
 * MCurator welcome landing — museum v3 interactions (3D hero passport, deck, fragments, workflow, gallery).
 * CSS-first; no heavy deps. Respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  function reduceMotion() {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
      return false;
    }
  }

  function mcT(key) {
    if (typeof window.mcT === 'function') return window.mcT(key);
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.mcT === 'function') return sh.mcT(key);
    if (typeof window.MCt === 'function') return String(window.MCt(key) || '');
    return key;
  }

  function isWelcomeZh() {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.isWelcomeZh === 'function') return sh.isWelcomeZh();
    try {
      if (typeof window.mcIsZhTW === 'function') return window.mcIsZhTW();
      if (typeof window.mcGetLang === 'function') return window.mcGetLang() === 'zh-TW';
      if (typeof state !== 'undefined' && state && state.lang) return state.lang === 'zh-TW';
      if (window.MC_LOCALE === 'zh-TW') return true;
      var s = localStorage.getItem('MC_USER_LANG');
      if (s === 'en' || s === 'ja-JP' || s === 'de-DE') return false;
      if (s === 'zh-TW') return true;
    } catch (eLang) {
      void 0;
    }
    return true;
  }

  function isEditorPreviewActive_() {
    try {
      if (window.MCuratorEditorMode && typeof window.MCuratorEditorMode.shouldEnableEditorStaticPreview === 'function') {
        if (window.MCuratorEditorMode.shouldEnableEditorStaticPreview()) return true;
      }
      var p = new URLSearchParams(String((window.location && window.location.search) || ''));
      return p.get('editorPreview') === '1' || p.get('staticPreview') === '1';
    } catch (ePrev) {
      return false;
    }
  }

  function shouldApplyCmsTextOverrides_() {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.shouldApplyCmsTextOverrides_ === 'function') {
      try {
        if (sh.shouldApplyCmsTextOverrides_()) return true;
      } catch (eSh) {
        void 0;
      }
    }
    return isEditorPreviewActive_() || isWelcomeZh();
  }

  function refreshNonTextWidgetsAfterEditorConfig_() {
    if (typeof window.mcReloadSpecimenCoverflow === 'function') {
      try {
        window.mcReloadSpecimenCoverflow();
      } catch (eCf) {
        void 0;
      }
    }
    if (window.MCCollectionWall && typeof window.MCCollectionWall.refreshI18n === 'function') {
      try {
        window.MCCollectionWall.refreshI18n();
      } catch (eCw) {
        void 0;
      }
    }
  }

  function cfFilterLabel_(key) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfFilterLabel_ === 'function') return sh.cfFilterLabel_(key);
    return key;
  }

  function cfDisplayStatus_(item) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfDisplayStatus_ === 'function') return sh.cfDisplayStatus_(item);
    return (item && item.status) || '—';
  }

  function cfDisplayVisibility_(vis) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfDisplayVisibility_ === 'function') return sh.cfDisplayVisibility_(vis);
    return vis || '—';
  }

  function cfDisplayLocality_(text) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfDisplayLocality_ === 'function') return sh.cfDisplayLocality_(text);
    return text || '—';
  }

  function cfDisplayCommon_(text) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfDisplayCommon_ === 'function') return sh.cfDisplayCommon_(text);
    return text || '';
  }

  function cfDisplayCollector_(text) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfDisplayCollector_ === 'function') return sh.cfDisplayCollector_(text);
    return text || '—';
  }

  function cfDisplayExport_(text) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfDisplayExport_ === 'function') return sh.cfDisplayExport_(text);
    return text || '';
  }

  function cfDisplayReviewHint_(text) {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.cfDisplayReviewHint_ === 'function') return sh.cfDisplayReviewHint_(text);
    return text || '';
  }

  function getCardFeatures() {
    var sh = window.McWelcomeMuseumShared;
    if (sh && typeof sh.getCardFeatures === 'function') return sh.getCardFeatures();
    return {};
  }

  /**
   * Default specimen coverflow (landing). Overridden by CMS publish / draft, localStorage, or window.MC_EDITOR_CONFIG.specimenCoverflow.
   */
  var DEFAULT_SPECIMEN_COVERFLOW_CONFIG = {
    title: '像標本櫃一樣瀏覽數位典藏',
    subtitle: 'Tap cards to view images, catalog numbers, and SAT specimen metadata.',
    showFilters: true,
    backgroundMode: 'dark',
    defaultDisplayMode: 'grid',
    filters: ['all', 'insect', 'plant', 'paleontology', 'dinopedia'],
    items: [],
  };

  var MC_SPECIMEN_COVERFLOW_ITEMS = DEFAULT_SPECIMEN_COVERFLOW_CONFIG.items;

  try {
    window.MC_SPECIMEN_COVERFLOW_ITEMS = MC_SPECIMEN_COVERFLOW_ITEMS;
  } catch (eMcCf) {
    void 0;
  }

  function normalizeWorkflowCoverflowImage_(image) {
    if (!image) return '';
    return String(image).replace(/^\.\.\/+/, '').replace(/^\//, '');
  }

  function scientificNameFromImagePath_(path) {
    try {
      if (window.MCWorkflowPassport && typeof window.MCWorkflowPassport.scientificNameFromImagePath === 'function') {
        return window.MCWorkflowPassport.scientificNameFromImagePath(path);
      }
    } catch (eSci) {
      void 0;
    }
    var base = String(path || '').split('/').pop().replace(/\.[^.]+$/, '');
    var parts = base.split(/[-_]+/).filter(Boolean);
    if (parts.length < 2) return base;
    return parts
      .map(function (part, index) {
        part = part.toLowerCase();
        return index === 0 ? part.charAt(0).toUpperCase() + part.slice(1) : part;
      })
      .join(' ');
  }

  function renderMcPassportCoverflowCard_(item) {
    if (typeof window.MCWorkflowPassport !== 'undefined' && typeof window.MCWorkflowPassport.renderCoverflowCard === 'function') {
      return window.MCWorkflowPassport.renderCoverflowCard(item);
    }
    return renderSpecimenRecordCard(item, 'specimen-record-card--coverflow', false, item._cfConfigIndex);
  }

  function workflowMcToMuseumNo_(mc) {
    var s = String(mc || '')
      .replace(/\s+/g, '')
      .replace(/^MC-?/i, 'MC-');
    if (!/^MC-/i.test(s)) s = 'MC-' + s;
    return s;
  }

  function workflowMcToSatId_(spec, idx) {
    if (spec && spec.satId) return String(spec.satId);
    var n = (idx | 0) + 1;
    return 'SAT-MC-' + String(100000 + n).slice(-6);
  }

  function workflowCategoryMeta_(spec) {
    spec = spec || {};
    var cat = String(spec.category || 'entomology');
    var taxBlob = String(spec.taxonomy || spec.taxon || '');
    if (cat === 'botany') {
      return { category: 'plant', tags: ['plant', 'botany', 'verified'], rarity: 'common' };
    }
    if (cat === 'paleontology') {
      return { category: 'paleontology', tags: ['paleontology', 'fossil', 'verified'], rarity: 'rare' };
    }
    if (cat === 'dinopedia') {
      return { category: 'dinopedia', tags: ['dinopedia', 'dinosaur', 'verified'], rarity: 'epic' };
    }
    var beetle = /coleoptera/i.test(taxBlob) || /buprestidae|lucanidae|scarabaeidae|elateridae/i.test(taxBlob);
    return {
      category: 'insect',
      tags: beetle ? ['insect', 'entomology', 'beetle', 'verified'] : ['insect', 'entomology', 'verified'],
      rarity: beetle ? 'legendary' : 'rare',
    };
  }

  function workflowSpecimenToCoverflowItem_(spec, idx) {
    spec = spec || {};
    var catMap = workflowCategoryMeta_(spec);
    var pct = 62 + ((idx * 7) % 33);
    var imagePath = spec.image || '';
    var sci = spec.scientificName || scientificNameFromImagePath_(imagePath) || '—';
    return {
      id: workflowMcToSatId_(spec, idx),
      mc: spec.mc || '',
      museumNo: workflowMcToMuseumNo_(spec.mc),
      title: sci,
      scientificName: sci,
      category: catMap.category,
      specimenCategory: spec.category || catMap.category,
      tags: catMap.tags,
      rarity: catMap.rarity,
      origin: spec.locality || '—',
      locality: spec.locality || '—',
      status: '已核',
      statusKey: 'verified',
      collector: spec.collector || '—',
      date: spec.date || '—',
      exportReady: 'QR · CSV · JSON',
      photoFit: 'contain',
      image: normalizeWorkflowCoverflowImage_(imagePath),
      common: spec.commonName || '',
      type: spec.taxon || 'SPECIMEN',
      taxon: spec.taxon || '',
      taxonomy: spec.taxonomy || '',
      visibility: 'public',
      progress: pct,
      sourceSpecimenId: spec.id || '',
      sortOrder: idx,
    };
  }

  function buildCoverflowItemsFromWorkflow_() {
    try {
      var list = typeof window !== 'undefined' ? window.mcuratorSpecimenCandidates : null;
      if (!Array.isArray(list) || !list.length) return [];
      var out = [];
      var i;
      for (i = 0; i < list.length; i++) {
        out.push(normalizeCoverflowItem_(workflowSpecimenToCoverflowItem_(list[i], i)));
      }
      return out;
    } catch (eWf) {
      return [];
    }
  }

  function cloneCfg_(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (eCl) {
      return obj;
    }
  }

  function trySettingsSpecimenCoverflow_() {
    try {
      var st = typeof window !== 'undefined' ? window.state : null;
      if (!st || !st.settings) return null;
      var order = ['contentStudioPublishedJson', 'contentStudioDraftJson'];
      for (var oi = 0; oi < order.length; oi++) {
        var raw = st.settings[order[oi]];
        if (!raw || !String(raw).trim()) continue;
        var parsed = JSON.parse(String(raw));
        if (parsed && parsed.specimenCoverflow) return parsed.specimenCoverflow;
        if (parsed && parsed.editorModel && parsed.editorModel.specimenCoverflow) return parsed.editorModel.specimenCoverflow;
      }
    } catch (eSt) {
      void 0;
    }
    return null;
  }

  function mergeCoverflowCfg_(base, over) {
    if (!over) return base;
    var out = cloneCfg_(base);
    var k;
    for (k in over) {
      if (!Object.prototype.hasOwnProperty.call(over, k)) continue;
      if (k === 'items' && Array.isArray(over.items)) {
        if (over.items.length) {
          out.items = over.items.map(function (x) {
            return normalizeCoverflowItem_(x);
          });
        }
      } else {
        out[k] = over[k];
      }
    }
    return out;
  }

  function resolveDisciplineCategory_(r) {
    r = r || {};
    var raw = String(r.specimenCategory || r.workflowCategory || r.category || '')
      .toLowerCase()
      .trim();
    var id = String(r.sourceSpecimenId || r.id || '').toLowerCase();
    var img = String(r.image || r.coverImage || r.thumbnailUrl || '').toLowerCase();
    var tags = (r.tags || []).map(function (t) {
      return String(t || '').toLowerCase();
    });
    var map = {
      entomology: 'insect',
      insect: 'insect',
      beetle: 'insect',
      lepidoptera: 'insect',
      botany: 'plant',
      plant: 'plant',
      seed: 'plant',
      paleontology: 'paleontology',
      fossil: 'paleontology',
      dinopedia: 'dinopedia',
      dinosaur: 'dinopedia',
    };
    if (raw === 'verified' || raw === 'featured' || raw === 'all' || raw === 'pending') raw = '';
    if (map[raw]) return map[raw];
    if (tags.indexOf('dinopedia') >= 0 || tags.indexOf('dinosaur') >= 0) return 'dinopedia';
    if (tags.indexOf('paleontology') >= 0 || tags.indexOf('fossil') >= 0) return 'paleontology';
    if (tags.indexOf('botany') >= 0 || tags.indexOf('plant') >= 0 || tags.indexOf('seed') >= 0) return 'plant';
    if (
      tags.indexOf('entomology') >= 0 ||
      tags.indexOf('insect') >= 0 ||
      tags.indexOf('beetle') >= 0 ||
      tags.indexOf('lepidoptera') >= 0
    ) {
      return 'insect';
    }
    if (/^dino-|^dinopedia-/.test(id) || /\/dino\/|dinopedia|dinosaur|tyrannosaurus|nyctosaurus|shringasaurus|anningasaura/.test(id + img)) {
      return 'dinopedia';
    }
    if (/^paleo-/.test(id) || /\/paleo\/|paleontology|ammonite|trilobit|fossil|placoderm|lobopod/.test(id + img)) {
      return 'paleontology';
    }
    if (/^botany-|\/plant\/|hero-passport\/.*(ginkgo|quercus|nelumbo|adiantum|drosera|mimosa|nepenthes|pinus|platycerium|koelreuteria|nephrolepis)/.test(id + img)) {
      return 'plant';
    }
    if (/\/insect\/|hero-passport\//.test(img)) return 'insect';
    try {
      var list = typeof window !== 'undefined' ? window.mcuratorSpecimenCandidates : null;
      if (Array.isArray(list) && list.length) {
        var si;
        for (si = 0; si < list.length; si++) {
          var spec = list[si];
          if (!spec) continue;
          if (
            (r.sourceSpecimenId && spec.id === r.sourceSpecimenId) ||
            (spec.slug && (spec.slug === id || spec.id === id)) ||
            (r.mc && spec.mc && String(spec.mc).replace(/\s+/g, '') === String(r.mc).replace(/\s+/g, ''))
          ) {
            return resolveDisciplineCategory_({
              category: spec.category,
              specimenCategory: spec.category,
              tags: workflowCategoryMeta_(spec).tags,
            });
          }
        }
      }
    } catch (eLookup) {
      void 0;
    }
    return 'insect';
  }

  function disciplineCounts_(items) {
    var counts = { insect: 0, plant: 0, paleontology: 0, dinopedia: 0 };
    var i;
    for (i = 0; i < (items || []).length; i++) {
      var d = resolveDisciplineCategory_(items[i]);
      if (counts[d] != null) counts[d]++;
    }
    return counts;
  }

  function coverflowItemsNeedWorkflow_(items) {
    if (!items || !items.length) return true;
    if (items.length < 40) return true;
    var c = disciplineCounts_(items);
    return !(c.insect > 0 && c.plant > 0 && c.paleontology > 0 && c.dinopedia > 0);
  }

  function enrichCoverflowItemsFromWorkflow_(items) {
    var wf = buildCoverflowItemsFromWorkflow_();
    if (!wf.length) return items || [];
    items = items || [];
    if (coverflowItemsNeedWorkflow_(items)) return wf.map(function (x) {
      return normalizeCoverflowItem_(x);
    });
    var bySpecId = {};
    var byMc = {};
    var wi;
    for (wi = 0; wi < wf.length; wi++) {
      var w = wf[wi];
      if (w.sourceSpecimenId) bySpecId[w.sourceSpecimenId] = w;
      if (w.mc) byMc[String(w.mc).replace(/\s+/g, '')] = w;
    }
    return items.map(function (it) {
      var ref =
        bySpecId[it.sourceSpecimenId || ''] ||
        byMc[String(it.mc || '').replace(/\s+/g, '')] ||
        null;
      if (!ref) return it;
      var merged = Object.assign({}, ref, it);
      merged.category = ref.category;
      merged.specimenCategory = ref.specimenCategory;
      merged.tags = ref.tags;
      merged.taxonomy = ref.taxonomy || it.taxonomy;
      merged.taxon = ref.taxon || it.taxon;
      return normalizeCoverflowItem_(merged);
    });
  }

  function normalizeCoverflowItem_(r) {
    r = r || {};
    var sci = r.scientificName || r.title || '—';
    if (!isWelcomeEn()) {
      if (r.scientificName && !/[\u4e00-\u9fff]/.test(String(r.scientificName))) {
        sci = r.scientificName;
      } else if (r.titleEn) {
        sci = r.titleEn;
      } else if (/[\u4e00-\u9fff]/.test(String(sci))) {
        sci =
          r.displayTitle && !/[\u4e00-\u9fff]/.test(String(r.displayTitle))
            ? r.displayTitle
            : r.id || '—';
      }
    }
    var num = r.number || r.museumNo || r.mc || '—';
    if (sci === '—' && (r.image || r.coverImage)) {
      sci = scientificNameFromImagePath_(r.image || r.coverImage);
    }
    var tags = Array.isArray(r.tags) ? r.tags.slice() : [];
    var sk = r.statusKey;
    if (!sk && r.status === '已核') sk = 'verified';
    if (!sk && r.status === '審中') sk = 'pending';
    var locRaw = r.locality || r.origin || '—';
    var locDisp = cfDisplayLocality_(locRaw);
    var originRaw = r.origin || r.locality || '—';
    var originDisp = originRaw === locRaw ? locDisp : cfDisplayLocality_(originRaw);
    var discipline = resolveDisciplineCategory_(r);
    var specimenCat = String(r.specimenCategory || r.workflowCategory || '').trim();
    if (!specimenCat || specimenCat === 'verified' || specimenCat === 'featured') {
      specimenCat =
        discipline === 'plant'
          ? 'botany'
          : discipline === 'paleontology'
            ? 'paleontology'
            : discipline === 'dinopedia'
              ? 'dinopedia'
              : 'entomology';
    }
    if (tags.indexOf(discipline) < 0) tags.push(discipline);
    if (discipline === 'insect' && tags.indexOf('entomology') < 0) tags.push('entomology');
    if (discipline === 'plant' && tags.indexOf('botany') < 0) tags.push('botany');
    return {
      id: r.id || r.satId || 'SAT-MC-000000',
      mc: r.mc || '',
      number: num,
      museumNo: r.catalogNumber != null && r.catalogNumber !== '' ? String(r.catalogNumber) : num,
      assetNo: r.assetNo || '',
      title: sci,
      scientificName: sci,
      displayTitle: r.displayTitle || '',
      common: r.common || r.titleZh || '',
      type: r.type || r.taxon || r.taxonomyGroup || (r.category ? String(r.category).toUpperCase() : 'SPECIMEN'),
      taxon: r.taxon || r.type || '',
      taxonomy: r.taxonomy || '',
      category: discipline,
      specimenCategory: specimenCat,
      tags: tags,
      rarity: r.rarity || 'common',
      status: r.status || '已核',
      statusKey: sk || '',
      origin: originDisp,
      locality: locDisp,
      date: r.date || '—',
      collector: r.collector != null && r.collector !== '' ? r.collector : '—',
      holder: r.holder || '',
      visibility: r.visibility || r.license || (isWelcomeZh() ? '館內主要' : (isWelcomeJa() ? '館内主要' : isWelcomeDe() ? 'intern (Hauptbestand)' : 'public')),
      cardVisibility: r.cardVisibility || r.wallVisibility || '',
      featured: !!r.featured,
      pinned: !!r.pinned,
      sortOrder: r.sortOrder != null && r.sortOrder === r.sortOrder ? Number(r.sortOrder) : null,
      sourceSpecimenId: r.sourceSpecimenId || '',
      description: r.description || '',
      ctaUrl: r.ctaUrl || '',
      progress: r.progress != null && r.progress === r.progress ? Number(r.progress) : null,
      image: r.coverImage || r.image || '',
      fit: r.fit || r.photoFit || 'cover',
      photoFit: r.photoFit || r.fit || 'cover',
      registry: r.registry || '',
      exportText: cfDisplayExport_(r.exportText || r.exportReady || 'QR · CSV · JSON · 標籤就緒'),
      exportReady: cfDisplayExport_(r.exportReady || r.exportText || 'QR · CSV · JSON · 標籤就緒'),
      reviewHint: cfDisplayReviewHint_(r.reviewHint || '（審查路徑可檢視）'),
      license: r.license || '',
      coverImage: r.coverImage || '',
      thumbnailUrl: r.thumbnailUrl || '',
    };
  }

  function filterSpecimenItems_(list, filter) {
    if (filter === 'all') return list.slice();
    return list.filter(function (item) {
      if (!item) return false;
      var discipline = resolveDisciplineCategory_(item);
      if (discipline === filter) return true;
      if (item.category === filter) return true;
      if (filter === 'insect' && (item.category === 'beetle' || item.category === 'entomology')) return true;
      if (filter === 'plant' && (item.category === 'seed' || item.category === 'botany')) return true;
      if (filter === 'paleontology' && (item.category === 'fossil' || item.category === 'paleontology')) {
        var tg = item.tags || [];
        return tg.indexOf('dinopedia') < 0 && tg.indexOf('dinosaur') < 0;
      }
      if (filter === 'dinopedia' && (item.category === 'dinopedia' || item.category === 'fossil')) {
        var tg2 = item.tags || [];
        return item.category === 'dinopedia' || tg2.indexOf('dinopedia') >= 0 || tg2.indexOf('dinosaur') >= 0;
      }
      var tags = item.tags || [];
      var ti;
      for (ti = 0; ti < tags.length; ti++) {
        if (tags[ti] === filter) return true;
      }
      if (filter === 'insect' && tags.indexOf('insect') >= 0) return true;
      if (filter === 'plant' && tags.indexOf('plant') >= 0) return true;
      if (filter === 'paleontology' && tags.indexOf('paleontology') >= 0) return true;
      if (filter === 'dinopedia' && (tags.indexOf('dinopedia') >= 0 || tags.indexOf('dinosaur') >= 0)) return true;
      return false;
    });
  }

  function getSpecimenCoverflowConfig() {
    var d = cloneCfg_(DEFAULT_SPECIMEN_COVERFLOW_CONFIG);
    var pub = trySettingsSpecimenCoverflow_();
    if (pub) d = mergeCoverflowCfg_(d, pub);
    try {
      var ls = typeof localStorage !== 'undefined' ? localStorage.getItem('mcurator.ui.specimenCoverflow') : null;
      if (ls) d = mergeCoverflowCfg_(d, JSON.parse(ls));
    } catch (eLs) {
      try {
        console.warn('[MCurator] specimen coverflow localStorage', eLs);
      } catch (eC) {
        void 0;
      }
    }
    try {
      if (typeof window !== 'undefined' && window.MC_EDITOR_CONFIG && window.MC_EDITOR_CONFIG.coverflow) {
        d = mergeCoverflowCfg_(d, window.MC_EDITOR_CONFIG.coverflow);
      }
      if (typeof window !== 'undefined' && window.MC_EDITOR_CONFIG && window.MC_EDITOR_CONFIG.specimenCoverflow) {
        d = mergeCoverflowCfg_(d, window.MC_EDITOR_CONFIG.specimenCoverflow);
      }
    } catch (eEd) {
      void 0;
    }
    try {
      var cwSet = typeof localStorage !== 'undefined' ? localStorage.getItem('mcurator.collectionWall.settings') : null;
      if (cwSet) {
        var oCw = JSON.parse(cwSet);
        if (oCw && typeof oCw === 'object') {
          var ck;
          for (ck in oCw) {
            if (!Object.prototype.hasOwnProperty.call(oCw, ck) || ck === 'items') continue;
            d[ck] = oCw[ck];
          }
        }
      }
      var cwItems = typeof localStorage !== 'undefined' ? localStorage.getItem('mcurator.collectionWall.items') : null;
      if (cwItems && !isVisualEditorCoverflowActive_()) {
        var arrCw = JSON.parse(cwItems);
        if (Array.isArray(arrCw) && arrCw.length) d.items = arrCw;
      }
    } catch (eCwLs) {
      void 0;
    }
    try {
      if (
        isVisualEditorCoverflowActive_() &&
        typeof window !== 'undefined' &&
        window.MC_EDITOR_CONFIG &&
        window.MC_EDITOR_CONFIG.coverflow
      ) {
        d = mergeCoverflowCfg_(d, window.MC_EDITOR_CONFIG.coverflow);
      }
    } catch (eEdFinal) {
      void 0;
    }
    d.items = enrichCoverflowItemsFromWorkflow_((d.items || []).map(function (x) {
      return normalizeCoverflowItem_(x);
    }));
    if (!d.items.length) {
      var wfItems = buildCoverflowItemsFromWorkflow_();
      if (wfItems.length) d.items = wfItems;
    }
    var disciplineFilters = ['all', 'insect', 'plant', 'paleontology', 'dinopedia'];
    if (d.items.length && (!d.filters || !d.filters.length || d.filters.indexOf('fish') >= 0 || d.filters.indexOf('shell') >= 0)) {
      d.filters = disciplineFilters.slice();
    }
    if (d.filters && d.filters.length && d.filters.indexOf('all') < 0) {
      d.filters = ['all'].concat(d.filters.filter(function (fk) {
        return fk && fk !== 'all';
      }));
    }
    var def = DEFAULT_SPECIMEN_COVERFLOW_CONFIG;
    if (!d.title || d.title === def.title) d.title = mcT('cw_default_title');
    if (!d.subtitle || d.subtitle === def.subtitle) d.subtitle = mcT('cw_default_subtitle');
    if (!isWelcomeEn()) {
      if (d.title && /[\u4e00-\u9fff]/.test(String(d.title))) d.title = mcT('cw_default_title');
      if (d.subtitle && /[\u4e00-\u9fff]/.test(String(d.subtitle))) d.subtitle = mcT('cw_default_subtitle');
    }
    try {
      window.MC_SPECIMEN_COVERFLOW_ITEMS = d.items;
    } catch (ePubItems) {
      void 0;
    }
    return d;
  }

  function cfCompletionPct_(item) {
    if (item.progress != null && item.progress === item.progress) {
      var pn = Number(item.progress);
      if (pn === pn && pn >= 0 && pn <= 100) return Math.round(pn);
    }
    if (item.completion != null && item.completion !== '') {
      var n = parseInt(String(item.completion).replace(/%/g, ''), 10);
      if (n === n && n >= 0 && n <= 100) return n;
    }
    var byR = { legendary: 90, epic: 84, rare: 76, common: 68, museum: 88 };
    return byR[item.rarity] != null ? byR[item.rarity] : 72;
  }

  function cfResolveImg_(rel) {
    rel = String(rel || '').replace(/^\.\.\/+/, '');
    var path = '../' + rel.replace(/^\/+/, '');
    if (typeof window.mcResolveLocalRelToPage_ === 'function') {
      try {
        var u = window.mcResolveLocalRelToPage_(rel.replace(/^\.\.\//, ''));
        if (u) return u;
      } catch (eR) {
        void 0;
      }
    }
    return path;
  }

  function cfRegistryFallback_(item) {
    if (item.registry) return item.registry;
    var no = String(item.museumNo || item.number || item.id || '').replace(/^MC-/, '');
    var cat = String(item.category || 'rec').toUpperCase().slice(0, 5);
    return 'NHM・MC・' + cat + (no ? '・' + no : '') + '・β';
  }

  /**
   * Standard SpecimenRecordCard DOM (front only when includeFlip is false).
   * @param {object} item normalized item
   * @param {string} extraClass e.g. specimen-record-card--coverflow
   * @param {boolean} includeFlip reserved — coverflow uses false
   */
  function fitSpecimenScientificNameEl(el) {
    if (!el) return;
    el.style.fontSize = '';
    var parent = el.parentElement;
    if (!parent || parent.clientWidth < 1) return;
    var maxSize = parseFloat(window.getComputedStyle(el).fontSize) || 28;
    var floor = Math.max(11, maxSize * 0.36);
    el.style.whiteSpace = 'nowrap';
    el.style.overflow = 'hidden';
    el.style.textOverflow = 'ellipsis';
    el.style.display = 'block';
    el.style.maxWidth = '100%';
    var limit = parent.clientWidth;
    var size = maxSize;
    while (size > floor && el.scrollWidth > limit + 1) {
      size -= 0.5;
      el.style.fontSize = size + 'px';
    }
  }

  function scheduleFitSpecimenScientificName(el) {
    if (!el) return;
    var run = function () {
      fitSpecimenScientificNameEl(el);
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
    else run();
  }

  function renderSpecimenRecordCard(item, extraClass, includeFlip, cfIndex) {
    item = normalizeCoverflowItem_(item);
    cfIndex = cfIndex != null && cfIndex === cfIndex ? cfIndex : item._cfConfigIndex;
    var cfIdxStr = cfIndex != null && cfIndex !== '' ? String(cfIndex) : '';
    var isCoverflow = extraClass && String(extraClass).indexOf('coverflow') >= 0;
    var card = document.createElement('article');
    card.className = 'specimen-record-card rarity-' + (item.rarity || 'common');
    if (extraClass) card.className += ' ' + extraClass;
    card.setAttribute('data-interactive-card', '');
    card.setAttribute('data-sat-tilt-max', '14');

    var inner = document.createElement('div');
    inner.className = 'specimen-record-card__inner';

    var faceF = document.createElement('section');
    faceF.className = 'specimen-record-card__face specimen-record-card__front';

    var top = document.createElement('header');
    top.className = 'specimen-record-card__top';
    var ver = document.createElement('span');
    ver.className = 'specimen-record-card__verified specimen-record-card__kicker';
    ver.textContent = cfDisplayStatus_(item);
    var st = document.createElement('span');
    st.className = 'specimen-record-card__status';
    st.textContent = cfFilterLabel_(item.category || 'other');
    if (isCoverflow) {
      top.classList.add('specimen-record-card__top--coverflow');
      var topStart = document.createElement('div');
      topStart.className = 'specimen-record-card__topStart';
      topStart.appendChild(ver);
      var idsMid = document.createElement('div');
      idsMid.className = 'specimen-record-card__topIds';
      var strong = document.createElement('strong');
      strong.className = 'specimen-record-card__number';
      strong.textContent = item.museumNo || item.number || '—';
      idsMid.appendChild(strong);
      if (item.id) {
        var satSp = document.createElement('span');
        satSp.className = 'specimen-record-card__sat';
        satSp.textContent = item.id;
        idsMid.appendChild(satSp);
      }
      top.appendChild(topStart);
      top.appendChild(idsMid);
      top.appendChild(st);
    } else {
      var topL = document.createElement('div');
      var strong = document.createElement('strong');
      strong.className = 'specimen-record-card__number';
      strong.textContent = item.museumNo || item.number || '—';
      topL.appendChild(ver);
      topL.appendChild(strong);
      var satWrap = document.createElement('div');
      satWrap.className = 'specimen-record-card__satLine';
      satWrap.setAttribute('aria-label', 'SAT');
      var satSp = document.createElement('span');
      satSp.textContent = item.id || '';
      satWrap.appendChild(satSp);
      topL.appendChild(satWrap);
      top.appendChild(topL);
      top.appendChild(st);
    }

    var fig = document.createElement('figure');
    fig.className = 'specimen-record-card__photo';
    var fit = item.fit || item.photoFit || 'cover';
    fig.setAttribute('data-fit', fit);
    var ph = document.createElement('div');
    ph.className = 'mc-specimen-ph mc-specimen-ph--insect';
    ph.setAttribute('aria-hidden', 'true');
    ph.innerHTML =
      '<span class="mc-specimen-ph__icon" aria-hidden="true">🪲</span><span class="mc-specimen-ph__label">' +
      String(wmCopy('specimenPhLabel')).replace(/</g, '&lt;') +
      '</span><span class="mc-specimen-ph__note">' +
      String(wmCopy('specimenPhLoading')).replace(/</g, '&lt;') +
      '</span>';
    var img = document.createElement('img');
    img.className = 'mc-hero3d__img specimen-image-frame__img';
    img.setAttribute('alt', item.scientificName || '');
    img.setAttribute('loading', 'lazy');
    img.setAttribute('decoding', 'async');
    if (item.image) {
      img.setAttribute('src', cfResolveImg_(item.image));
      img.setAttribute(
        'onload',
        "try{this.classList.add('mc-welcome-img--loaded');var p=this.closest('.specimen-record-card__photo');if(p){var h=p.querySelector('.mc-specimen-ph');if(h)h.style.display='none';}}catch(e){}"
      );
    } else {
      img.hidden = true;
      var phLab = ph.querySelector('.mc-specimen-ph__label');
      if (phLab) phLab.textContent = cfFilterLabel_(item.category || 'other');
      var phNote = ph.querySelector('.mc-specimen-ph__note');
      if (phNote) phNote.textContent = item.scientificName || '';
    }
    fig.appendChild(ph);
    fig.appendChild(img);

    var ident = document.createElement('div');
    ident.className = 'specimen-record-card__identity';
    var typ = document.createElement('span');
    typ.className = 'specimen-record-card__type';
    typ.textContent = item.type || 'SPECIMEN';
    var h3 = document.createElement('h3');
    h3.className = 'specimen-record-card__sci-fit';
    h3.textContent = item.scientificName || '—';
    if (cfIdxStr) {
      h3.setAttribute('data-mc-cf-field', 'scientificName');
      h3.setAttribute('data-mc-cf-index', cfIdxStr);
    }
    var pSub = document.createElement('p');
    var commonLine = cfDisplayCommon_(item.common);
    if (isCoverflow) {
      var subPartsCf = [];
      if (commonLine) subPartsCf.push(commonLine);
      if (item.type) subPartsCf.push(String(item.type).toUpperCase());
      pSub.textContent = subPartsCf.length ? subPartsCf.join(' · ') : '—';
    } else {
      var subParts = [];
      if (commonLine) subParts.push(commonLine);
      var originLine = item.origin && item.common !== item.origin ? item.origin : '';
      if (isWelcomeEn() && originLine && /[\u4e00-\u9fff]/.test(originLine)) {
        originLine = item.locality || '';
      }
      if (originLine) subParts.push(cfDisplayLocality_(originLine));
      pSub.textContent = subParts.length ? subParts.join(' · ') : cfDisplayLocality_(item.locality || item.origin || '—');
    }
    if (cfIdxStr) {
      pSub.setAttribute('data-mc-cf-field', 'common');
      pSub.setAttribute('data-mc-cf-index', cfIdxStr);
    }
    if (!isCoverflow) ident.appendChild(typ);
    ident.appendChild(h3);
    ident.appendChild(pSub);

    function metaRow(dtText, ddText, fieldKey) {
      var w = document.createElement('div');
      var dt = document.createElement('dt');
      dt.textContent = dtText;
      var dd = document.createElement('dd');
      dd.textContent = ddText;
      if (fieldKey && cfIdxStr) {
        dd.setAttribute('data-mc-cf-field', fieldKey);
        dd.setAttribute('data-mc-cf-index', cfIdxStr);
      }
      w.appendChild(dt);
      w.appendChild(dd);
      return w;
    }
    var dlMeta = document.createElement('dl');
    dlMeta.className = 'specimen-record-card__meta';
    dlMeta.appendChild(
      metaRow(mcT('cw_meta_locality'), cfDisplayLocality_(item.locality || item.origin || '—'), 'locality')
    );
    dlMeta.appendChild(metaRow(mcT('cw_meta_date'), item.date || '—', 'date'));
    dlMeta.appendChild(metaRow(mcT('cw_card_step_collector'), cfDisplayCollector_(item.collector || '—'), 'collector'));
    dlMeta.appendChild(metaRow(mcT('cw_meta_visibility'), cfDisplayVisibility_(item.visibility), 'visibility'));

    var steps = document.createElement('nav');
    steps.className = 'specimen-record-card__steps';
    steps.setAttribute('aria-label', mcT('cw_record_steps') || (isWelcomeJa() ? '記録ステップ' : isWelcomeZh() ? '紀錄步驟' : isWelcomeDe() ? 'Datensatz-Schritte' : 'Record steps'));
    var stepLabels = [
      mcT('cw_card_step_label'),
      mcT('cw_card_step_image'),
      mcT('cw_card_step_taxon'),
      mcT('cw_card_step_locality'),
      mcT('cw_card_step_collector'),
      mcT('cw_card_step_visibility'),
      mcT('cw_card_step_review'),
      mcT('cw_card_step_export'),
    ];
    for (var si = 0; si < stepLabels.length; si++) {
      var sp = document.createElement('span');
      sp.textContent = stepLabels[si];
      steps.appendChild(sp);
    }

    var pct = cfCompletionPct_(item);
    var prog = document.createElement('div');
    prog.className = 'specimen-record-card__progress';
    if (isCoverflow) {
      var progHead = document.createElement('div');
      progHead.className = 'specimen-record-card__progressHead';
      var sp1 = document.createElement('span');
      sp1.textContent = mcT('cw_completion');
      var sp2 = document.createElement('strong');
      sp2.textContent = pct + '%';
      progHead.appendChild(sp1);
      progHead.appendChild(sp2);
      var progI = document.createElement('i');
      progI.style.setProperty('--value', pct + '%');
      prog.appendChild(progHead);
      prog.appendChild(progI);
    } else {
      var spanWrap = document.createElement('span');
      spanWrap.className = 'mc-hero3d__for mc-hero3d__for--pro is-visible';
      spanWrap.setAttribute('data-hero-blob', 'comp');
      var sp1b = document.createElement('span');
      sp1b.textContent = mcT('cw_completion');
      var sp2b = document.createElement('span');
      sp2b.textContent = pct + '%';
      var em = document.createElement('em');
      em.textContent = cfDisplayReviewHint_(item.reviewHint);
      spanWrap.appendChild(sp1b);
      spanWrap.appendChild(sp2b);
      spanWrap.appendChild(em);
      var progIb = document.createElement('i');
      progIb.style.setProperty('--value', pct + '%');
      prog.appendChild(spanWrap);
      prog.appendChild(progIb);
    }

    var foot = document.createElement('footer');
    foot.className = 'specimen-record-card__export';
    foot.textContent = isCoverflow ? mcT('cw_view_details') : cfDisplayExport_(item.exportText || item.exportReady);

    var reg = document.createElement('div');
    reg.className = 'specimen-record-card__registry';
    reg.textContent = cfRegistryFallback_(item);

    faceF.appendChild(top);
    faceF.appendChild(fig);
    faceF.appendChild(ident);
    faceF.appendChild(dlMeta);
    if (!isCoverflow) {
      faceF.appendChild(steps);
      faceF.appendChild(prog);
      faceF.appendChild(foot);
      faceF.appendChild(reg);
    } else {
      var cfFoot = document.createElement('div');
      cfFoot.className = 'specimen-record-card__coverflowFoot';
      cfFoot.appendChild(prog);
      cfFoot.appendChild(foot);
      faceF.appendChild(cfFoot);
    }

    inner.appendChild(faceF);
    if (includeFlip) {
      /* Reserved: back face not used in coverflow */
    }
    card.appendChild(inner);
    scheduleFitSpecimenScientificName(h3);
    return card;
  }

  function renderCoverflowHeader_(root, cfg) {
    var ey = root.querySelector('#mcSpecimenCoverflowEyebrow');
    var h = root.querySelector('#mcSpecimenCoverflowH');
    if (ey) {
      ey.textContent = mcT('cw_eyebrow');
      ey.hidden = true;
    }
    if (h) {
      h.textContent = shouldApplyCmsTextOverrides_()
        ? cfg.title || mcT('cw_default_title')
        : mcT('cw_default_title');
    }
  }

  function renderCoverflowFilters_(root, cfg) {
    var nav = root.querySelector('.specimen-coverflow-filters');
    if (!nav) return;
    var keys = cfg.filters && cfg.filters.length ? cfg.filters.slice() : DEFAULT_SPECIMEN_COVERFLOW_CONFIG.filters;
    if (keys.indexOf('all') < 0) {
      keys = ['all'].concat(keys.filter(function (fk) {
        return fk && fk !== 'all';
      }));
    }
    var labels = {
      all: mcT('cw_filter_all'),
      insect: mcT('cw_filter_insect'),
      entomology: mcT('cw_filter_insect'),
      beetle: mcT('cw_filter_beetle'),
      shell: mcT('cw_filter_shell'),
      seed: mcT('cw_filter_seed'),
      fish: mcT('cw_filter_fish'),
      plant: mcT('cw_filter_plant'),
      botany: mcT('cw_filter_plant'),
      fossil: mcT('cw_filter_paleontology'),
      paleontology: mcT('cw_filter_paleontology'),
      dinopedia: mcT('cw_filter_dinopedia'),
      verified: mcT('cw_filter_verified'),
    };
    var html = '';
    var activeFilter =
      root.getAttribute('data-coverflow-active-filter') ||
      (keys.indexOf('all') >= 0 ? 'all' : keys[0] || 'all');
    for (var fi = 0; fi < keys.length; fi++) {
      var fk = keys[fi];
      html +=
        '<button type="button" class="' +
        (fk === activeFilter ? 'is-active' : '') +
        '" data-filter="' +
        String(fk).replace(/"/g, '&quot;') +
        '">' +
        (labels[fk] || fk) +
        '</button>';
    }
    nav.innerHTML = html;
    nav.style.display = cfg.showFilters === false ? 'none' : '';
  }

  try {
    window.getSpecimenCoverflowConfig = getSpecimenCoverflowConfig;
    window.renderSpecimenRecordCard = renderSpecimenRecordCard;
    window.renderMcPassportCoverflowCard = renderMcPassportCoverflowCard_;
    window.initSpecimenRecordCards = initSpecimenRecordCards;
    window.mcFitSpecimenScientificName = fitSpecimenScientificNameEl;
    window.mcReloadSpecimenCoverflow = function () {
      var r = document.getElementById('mcSpecimenCoverflow');
      if (!r) return;
      r.removeAttribute('data-specimen-coverflow-ready');
      try {
        if (window.MCCollectionWall && typeof window.MCCollectionWall.initSpecimenCoverflow === 'function') {
          window.MCCollectionWall.initSpecimenCoverflow();
          return;
        }
      } catch (eCwReload) {
        void 0;
      }
      initMcSpecimenCoverflow();
    };
    window.mcGetDefaultSpecimenCoverflowConfig = function () {
      return cloneCfg_(DEFAULT_SPECIMEN_COVERFLOW_CONFIG);
    };
    window.buildCoverflowItemsFromWorkflow = buildCoverflowItemsFromWorkflow_;
    window.mcResolveDisciplineCategory = resolveDisciplineCategory_;
  } catch (eEx) {
    void 0;
  }

  /** 欄位文案：供 `initSpecimenFunctionSystem` 同步卡片 / 左欄流程 / 右側面板。 */

  /** 任務地圖六卡：滑鼠高光 + 輕微 3D 傾斜（監聽在 #welcomeContentFeatures，CMS 換卡後仍有效）。 */
  function initWorkflowQuestBoard(root) {
    root = root || document;
    var board = document.getElementById('welcomeContentFeatures');
    if (!board || board.getAttribute('data-quest-mv') === '1') return;
    board.setAttribute('data-quest-mv', '1');
    if (reduceMotion()) return;
    var maxTilt = 6;
    board.addEventListener(
      'pointermove',
      function (ev) {
        var card = ev.target && ev.target.closest && ev.target.closest('.quest-card');
        if (!card || !board.contains(card)) return;
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = ((ev.clientX - rect.left) / rect.width) * 100;
        var y = ((ev.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
        var rx = ((y - 50) / 50) * maxTilt;
        var ry = ((50 - x) / 50) * maxTilt;
        if (rx > maxTilt) rx = maxTilt;
        if (rx < -maxTilt) rx = -maxTilt;
        if (ry > maxTilt) ry = maxTilt;
        if (ry < -maxTilt) ry = -maxTilt;
        card.style.setProperty('--tilt-x', rx + 'deg');
        card.style.setProperty('--tilt-y', ry + 'deg');
      },
      { passive: true }
    );
    board.addEventListener(
      'pointerleave',
      function () {
        var cards = board.querySelectorAll('.quest-card');
        for (var ci = 0; ci < cards.length; ci++) {
          cards[ci].style.removeProperty('--tilt-x');
          cards[ci].style.removeProperty('--tilt-y');
        }
      },
      { passive: true }
    );
  }

  /** 任務地圖：引導式導覽（僅 .workflow-quest-section）。 */
  function initWorkflowQuestOnboarding(root) {
    root = root || document;
    var section = root.querySelector('.workflow-quest-section');
    if (!section || section.getAttribute('data-onboarding-ready') === '1') return;
    var board = section.querySelector('#welcomeContentFeatures') || section.querySelector('.workflow-quest-board');
    if (!board) return;
    var cards = board.querySelectorAll('.quest-card');
    if (!cards.length) return;
    section.setAttribute('data-onboarding-ready', '1');

    var cardsArr = Array.prototype.slice.call(cards);
    var countEl = section.querySelector('[data-quest-step-count]');
    var titleEl = section.querySelector('[data-quest-current-title]');
    var detailEl = section.querySelector('[data-quest-detail]');
    var progressI = section.querySelector('[data-quest-progress]');
    var playBtn = section.querySelector('[data-quest-play]');
    var nextBtn = section.querySelector('[data-quest-next]');

    var active = 0;
    var timer = null;
    var completed = {};

    var INS_KEYS = [
      'lp_wf_ob_1',
      'lp_wf_ob_2',
      'lp_wf_ob_3',
      'lp_wf_ob_4',
      'lp_wf_ob_5',
      'lp_wf_ob_6',
    ];
    var TITLE_KEYS = [
      'lp_wf_on_title_1',
      'lp_wf_on_title_2',
      'lp_wf_on_title_3',
      'lp_wf_on_title_4',
      'lp_wf_on_title_5',
      'lp_wf_on_title_6',
    ];

    function ensureCardShell_(card, idx) {
      if (!card.querySelector('.quest-card__sweep')) {
        var sw = document.createElement('span');
        sw.className = 'quest-card__sweep';
        sw.setAttribute('aria-hidden', 'true');
        card.insertBefore(sw, card.firstChild);
      }
      if (!card.querySelector('.quest-card__check')) {
        var chk = document.createElement('span');
        chk.className = 'quest-card__check';
        chk.setAttribute('aria-hidden', 'true');
        chk.textContent = '\u2713';
        card.appendChild(chk);
      }
      if (!card.querySelector('.quest-card__instruction')) {
        var ins = document.createElement('div');
        ins.className = 'quest-card__instruction';
        ins.setAttribute('data-i18n', INS_KEYS[idx] || INS_KEYS[0]);
        ins.textContent = getWelcomeT(INS_KEYS[idx] || INS_KEYS[0]);
        var meta = card.querySelector('.quest-card__meta');
        if (meta) {
          card.insertBefore(ins, meta);
        } else {
          card.appendChild(ins);
        }
      }
      if (!card.querySelector('.quest-card__live')) {
        var lv = document.createElement('span');
        lv.className = 'quest-card__live';
        lv.setAttribute('data-i18n', 'lp_wf_live');
        lv.setAttribute('hidden', 'hidden');
        lv.textContent = getWelcomeT('lp_wf_live');
        var top = card.querySelector('.quest-card__top');
        if (top && top.nextSibling) {
          card.insertBefore(lv, top.nextSibling);
        } else {
          card.insertBefore(lv, card.firstChild);
        }
      }
      var st = card.querySelector('.quest-card__status');
      if (st && !st.getAttribute('data-default-status')) {
        st.setAttribute('data-default-status', String(st.textContent || '').trim());
      }
    }

    for (var prep = 0; prep < cardsArr.length; prep++) {
      ensureCardShell_(cardsArr[prep], prep);
    }

    function syncBarCopy_() {
      var ik = INS_KEYS[active] || INS_KEYS[0];
      var tk = TITLE_KEYS[active] || TITLE_KEYS[0];
      var fmt = getWelcomeT('lp_wf_step_fmt') || 'Step {0} / {1}';
      if (countEl) {
        countEl.textContent = fmt.replace('{0}', String(active + 1)).replace('{1}', String(cardsArr.length));
      }
      if (titleEl) {
        titleEl.textContent = getWelcomeT(tk) || '';
      }
      if (detailEl) {
        detailEl.setAttribute('data-i18n', ik);
        detailEl.textContent = getWelcomeT(ik) || '';
      }
      if (progressI) {
        var pct = ((active + 1) / cardsArr.length) * 100;
        progressI.style.setProperty('--value', pct + '%');
      }
    }

    function setActive(index) {
      active = index;
      if (active < 0) active = 0;
      if (active >= cardsArr.length) active = cardsArr.length - 1;

      for (var i = 0; i < cardsArr.length; i++) {
        var card = cardsArr[i];
        var isAct = i === active;
        var isDone = !!completed[i];
        var isNext = i === active + 1 && !completed[i];

        card.classList.toggle('is-active', isAct);
        card.classList.toggle('is-dimmed', !isAct);
        card.classList.toggle('is-completed', isDone);
        card.classList.toggle('is-next', isNext);
        card.classList.remove('quest-card--active');

        var live = card.querySelector('.quest-card__live');
        if (live) {
          if (isAct) {
            live.removeAttribute('hidden');
          } else {
            live.setAttribute('hidden', 'hidden');
          }
        }

        var stEl = card.querySelector('.quest-card__status');
        if (stEl) {
          var def = stEl.getAttribute('data-default-status') || '';
          var statusKey = stEl.getAttribute('data-i18n-status');
          if (statusKey && !isDone && !isNext && !isAct) {
            def = getWelcomeT(statusKey) || def;
          }
          if (isDone && !isAct) {
            stEl.textContent = getWelcomeT('lp_wf_st_completed') || (isWelcomeJa() ? '完了' : isWelcomeZh() ? '已完成' : isWelcomeDe() ? 'Abgeschlossen' : 'Completed');
          } else if (isNext && !isAct) {
            stEl.textContent = getWelcomeT('lp_wf_st_next') || (isWelcomeJa() ? '次へ' : isWelcomeZh() ? '下一步' : isWelcomeDe() ? 'Weiter' : 'Next');
          } else if (isAct) {
            stEl.textContent = getWelcomeT('lp_wf_st_guide') || '';
          } else {
            stEl.textContent = def;
          }
        }

        var pbar = card.querySelector('.quest-card__progress');
        if (pbar) {
          if (isAct) {
            pbar.style.opacity = '1';
          } else if (isDone) {
            pbar.style.opacity = '0.9';
          } else {
            pbar.style.opacity = '0.55';
          }
        }
      }

      syncBarCopy_();
    }

    function stopTour_() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      section.setAttribute('data-quest-playing', '0');
    }

    function playGuide() {
      stopTour_();
      completed = {};
      if (playBtn) {
        playBtn.textContent = getWelcomeT('lp_wf_play') || playBtn.textContent;
      }
      section.setAttribute('data-quest-playing', '1');
      setActive(0);

      var phase = 0;
      timer = setInterval(function () {
        completed[phase] = true;
        phase += 1;
        if (phase >= cardsArr.length) {
          stopTour_();
          for (var fi = 0; fi < cardsArr.length; fi++) {
            completed[fi] = true;
          }
          setActive(cardsArr.length - 1);
          if (playBtn) {
            playBtn.textContent = getWelcomeT('lp_wf_replay') || playBtn.textContent;
          }
          return;
        }
        setActive(phase);
      }, 2000);
    }

    function advanceManual_() {
      stopTour_();
      if (active < cardsArr.length - 1) {
        completed[active] = true;
        setActive(active + 1);
      } else {
        completed[active] = true;
        for (var ai = 0; ai < cardsArr.length; ai++) {
          completed[ai] = true;
        }
        setActive(cardsArr.length - 1);
        if (playBtn) {
          playBtn.textContent = getWelcomeT('lp_wf_replay') || playBtn.textContent;
        }
      }
    }

    for (var ci = 0; ci < cardsArr.length; ci++) {
      (function (index) {
        cardsArr[index].addEventListener(
          'click',
          function (ev) {
            if (ev.target && ev.target.closest && ev.target.closest('.quest-card__cta')) {
              return;
            }
            ev.preventDefault();
            stopTour_();
            for (var j = 0; j < cardsArr.length; j++) {
              if (j < index) {
                completed[j] = true;
              } else {
                delete completed[j];
              }
            }
            setActive(index);
            if (playBtn) {
              playBtn.textContent = getWelcomeT('lp_wf_play') || playBtn.textContent;
            }
          }
        );
      })(ci);
    }

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        playGuide();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        advanceManual_();
      });
    }

    setActive(0);

    window.__mcQuestRefreshI18n = function () {
      for (var ri = 0; ri < cardsArr.length; ri++) {
        var insEl = cardsArr[ri].querySelector('.quest-card__instruction');
        if (insEl) {
          var ik = INS_KEYS[ri] || INS_KEYS[0];
          insEl.setAttribute('data-i18n', ik);
          insEl.textContent = getWelcomeT(ik) || '';
        }
        var liveEl = cardsArr[ri].querySelector('.quest-card__live');
        if (liveEl) liveEl.textContent = getWelcomeT('lp_wf_live') || '';
        var stEl = cardsArr[ri].querySelector('.quest-card__status');
        if (stEl) {
          var sk = stEl.getAttribute('data-i18n-status');
          if (sk) stEl.setAttribute('data-default-status', getWelcomeT(sk) || stEl.getAttribute('data-default-status') || '');
        }
      }
      if (playBtn && !timer) {
        playBtn.textContent = getWelcomeT('lp_wf_play') || playBtn.textContent;
      }
      if (nextBtn) {
        nextBtn.textContent = getWelcomeT('lp_wf_next') || nextBtn.textContent;
      }
      setActive(active);
    };
  }

  var specimenFunctionState = { key: 'image', setFeature: null };

  /** 三欄一體：左流程、中卡片、右解釋（`.specimen-function-system`）。 */
  function initSpecimenFunctionSystem(root) {
    root = root || document;
    var sys = root.querySelector('.specimen-function-system');
    var lab = root.querySelector('.specimen-card-function-lab');
    if (!sys || sys.getAttribute('data-ready') === '1') return;
    if (!lab) return;
    sys.setAttribute('data-ready', '1');

    var card = sys.querySelector('.specimen-record-card');
    var panel = sys.querySelector('[data-feature-panel]');
    var title = sys.querySelector('[data-feature-title]');
    var assoc = sys.querySelector('[data-feature-association]');
    var desc = sys.querySelector('[data-feature-description]');
    var valueEl = sys.querySelector('[data-feature-value]');
    var points = sys.querySelector('[data-feature-points]');
    if (!panel || !title || !desc || !valueEl || !points) return;

    var fields = sys.querySelectorAll('[data-feature-key]');
    var steps = sys.querySelectorAll('.workflow-nav li[data-workflow-step]');

    function setFeature(key, opt) {
      opt = opt || {};
      key = String(key || '').trim();
      specimenFunctionState.key = key;
      var features = getCardFeatures();
      var data = features[key];
      if (!data) return;

      Array.prototype.forEach.call(fields, function (el) {
        el.classList.toggle('is-feature-active', el.getAttribute('data-feature-key') === key);
      });

      Array.prototype.forEach.call(steps, function (el) {
        var stepKey = (
          el.getAttribute('data-feature-trigger') ||
          el.getAttribute('data-workflow-step') ||
          ''
        ).trim();
        el.classList.toggle('is-workflow-active', stepKey === key || stepKey === data.workflow);
      });

      try {
        lab.setAttribute('data-active-feature', key);
        lab.setAttribute('data-active-workflow', data.workflow);
      } catch (eAttr) {
        void 0;
      }

      title.textContent = data.title;
      if (assoc) {
        if (data.association) {
          assoc.textContent = data.association;
          assoc.removeAttribute('hidden');
        } else {
          assoc.textContent = '';
          assoc.setAttribute('hidden', 'hidden');
        }
      }
      desc.textContent = data.description;
      valueEl.textContent = data.value;
      while (points.firstChild) {
        points.removeChild(points.firstChild);
      }
      for (var pi = 0; pi < data.points.length; pi++) {
        var li = document.createElement('li');
        li.textContent = data.points[pi];
        points.appendChild(li);
      }

      panel.classList.remove('is-updating');
      try {
        void panel.offsetWidth;
      } catch (eOf) {
        void 0;
      }
      panel.classList.add('is-updating');

      if (card && !reduceMotion()) {
        card.classList.remove('is-card-pulsing');
        try {
          void card.offsetWidth;
        } catch (eCard) {
          void 0;
        }
        card.classList.add('is-card-pulsing');
      }

      var activeWf = sys.querySelector('.workflow-nav li.is-workflow-active');
      if (opt.fromUser === true && activeWf && activeWf.scrollIntoView) {
        try {
          activeWf.scrollIntoView({
            block: 'nearest',
            inline: 'nearest',
            behavior: shouldFreezeEditorPreview_() ? 'auto' : 'smooth',
          });
        } catch (eScroll) {
          void 0;
        }
      }
    }

    Array.prototype.forEach.call(fields, function (el) {
      el.addEventListener('click', function (event) {
        event.stopPropagation();
        setFeature(el.getAttribute('data-feature-key'), { fromUser: !!(event && event.isTrusted) });
      });
      el.addEventListener('mouseenter', function (event) {
        setFeature(el.getAttribute('data-feature-key'), { fromUser: !!(event && event.isTrusted) });
      });
    });

    Array.prototype.forEach.call(steps, function (el) {
      el.addEventListener('click', function (event) {
        var k = (
          el.getAttribute('data-feature-trigger') ||
          el.getAttribute('data-workflow-step') ||
          ''
        ).trim();
        setFeature(k, { fromUser: !!(event && event.isTrusted) });
      });
      el.addEventListener('mouseenter', function (event) {
        var k = (
          el.getAttribute('data-feature-trigger') ||
          el.getAttribute('data-workflow-step') ||
          ''
        ).trim();
        setFeature(k, { fromUser: !!(event && event.isTrusted) });
      });
    });

    specimenFunctionState.setFeature = setFeature;
    setFeature('image');
  }

  function refreshWelcomeMuseumI18n() {
    if (typeof window.__mcQuestRefreshI18n === 'function') {
      try {
        window.__mcQuestRefreshI18n();
      } catch (eQuest) {
        void 0;
      }
    }
    var statusEl = document.querySelector('.specimen-record-card__status[data-feature-key="review"]');
    if (statusEl) {
      statusEl.textContent =
        mcT('sat_v_unverified') ||
        (isWelcomeZh() ? '待審' : isWelcomeJa() ? '未審査' : isWelcomeDe() ? 'Nicht verifiziert' : 'Unverified');
    }
    var visDd = document.querySelector('.specimen-record-card__meta [data-feature-key="review"] dd');
    if (visDd) {
      visDd.textContent = mcT('lp_card_fn_rarity') || (isWelcomeZh() ? '稀有' : isWelcomeJa() ? '希少' : isWelcomeDe() ? 'Selten' : 'Rare');
    }
    var exportFoot = document.querySelector('.specimen-record-card__export[data-feature-key="export"]');
    if (exportFoot) exportFoot.textContent = mcT('lp_card_fn_export_pending') || exportFoot.textContent;
    var backReview = document.querySelector('.specimen-record-card__back dd[data-i18n="sat_v_unverified"]');
    if (backReview) backReview.textContent = mcT('sat_v_unverified') || backReview.textContent;
    if (typeof specimenFunctionState.setFeature === 'function') {
      specimenFunctionState.setFeature(specimenFunctionState.key || 'image');
    }
    if (window.McWelcomeHeroDemo && typeof window.McWelcomeHeroDemo.refreshI18n === 'function') {
      window.McWelcomeHeroDemo.refreshI18n();
    }
    if (typeof window.mcReloadSpecimenCoverflow === 'function') {
      try {
        window.mcReloadSpecimenCoverflow();
      } catch (eCfReload) {
        void 0;
      }
    }
  }

  window.refreshWelcomeMuseumI18n = refreshWelcomeMuseumI18n;
  window.addEventListener('mc:localechange', refreshWelcomeMuseumI18n);
  window.addEventListener('mc:locale', refreshWelcomeMuseumI18n);

  function heroTipKeyFor(hs) {
    var m = {
      taxon: 'lp_hero3d_tip_taxon',
      origin: 'lp_hero3d_tip_origin',
      image: 'lp_hero3d_tip_image',
      export: 'lp_hero3d_tip_export',
      verify: 'lp_hero3d_tip_verify',
      biodiv: 'lp_hero3d_tip_biodiv',
    };
    return m[hs] || 'lp_hero3d_tip_taxon';
  }

  function getWelcomeT(key) {
    try {
      if (typeof window.MCt === 'function') return String(window.MCt(key) || '');
    } catch (e) {}
    return '';
  }

  function showHeroTooltip(x, y, key) {
    var tip = document.getElementById('mcHeroTooltip');
    if (!tip) return;
    var el = tip.querySelector('[data-hero-tip]');
    if (el) el.textContent = getWelcomeT(key);
    tip.removeAttribute('hidden');
    tip.style.setProperty('left', Math.max(8, x) + 'px');
    tip.style.setProperty('top', Math.max(8, y) + 'px');
    tip.classList.add('is-on');
  }

  function hideHeroTooltip() {
    var tip = document.getElementById('mcHeroTooltip');
    if (!tip) return;
    tip.setAttribute('hidden', 'hidden');
    tip.classList.remove('is-on');
  }

  function setHeroMode(mode) {
    var wrap = document.getElementById('lpCinematicHero');
    var root = document.getElementById('mcHero3d');
    if (wrap) wrap.setAttribute('data-hero-mode', mode);
    if (root) root.setAttribute('data-hero-mode', mode);
    document.querySelectorAll('.lp-hero__uspchip').forEach(function (b) {
      var is = b.getAttribute('data-hero-mode') === mode;
      b.classList.toggle('is-active', is);
      b.setAttribute('aria-checked', is ? 'true' : 'false');
    });
    document.querySelectorAll('.lp-hero__modeDek').forEach(function (p) {
      var m = p.getAttribute('data-hero-mcopy');
      if (m === mode) p.removeAttribute('hidden');
      else p.setAttribute('hidden', 'hidden');
    });
    try {
      var bar = document.getElementById('mcHeroSpecimenProgressBar');
      if (bar) {
        var v = mode === 'hobby' ? '64%' : mode === 'bio' ? '78%' : '86%';
        bar.style.setProperty('--value', v);
      }
    } catch (eBar) {
      void 0;
    }
  }

  function initHeroUspChips() {
    var group = document.getElementById('lpHeroUspChips');
    if (!group) return;
    group.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('.lp-hero__uspchip');
      if (!b) return;
      var mode = b.getAttribute('data-hero-mode') || 'pro';
      setHeroMode(mode);
    });
  }

  function initHeroBackTabs() {
    /* SAT card back is a single scrollable sheet (no tab UI). */
  }

  function initHeroHotspots() {
    var root = document.getElementById('mcHero3d');
    if (!root) return;
    var hs = root.querySelectorAll('[data-hero-hs]');
    if (!hs.length) return;
    hs.forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        e.preventDefault();
        var k = b.getAttribute('data-hero-hs') || 'taxon';
        var r = b.getBoundingClientRect();
        showHeroTooltip(r.left + r.width / 2, r.bottom + 8, heroTipKeyFor(k));
        var tab = { taxon: 'meta', origin: 'prov', export: 'export', image: 'meta', verify: 'meta', biodiv: 'bio' }[k] || 'meta';
        var p = root.querySelector('[data-hero-bpanel="' + tab + '"]');
        if (p) {
          p.classList.add('mcp-hero-back-flash');
          window.setTimeout(function () {
            p.classList.remove('mcp-hero-back-flash');
          }, 700);
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('#mcHeroTooltip, [data-hero-hs]')) return;
      hideHeroTooltip();
    });
  }

  function initHeroMaturity() {
    var block = document.getElementById('mcHeroMaturity');
    if (!block) return;
    try {
      if (window.getComputedStyle(block).display === 'none') return;
    } catch (eDisp) {
      void 0;
    }
    var list = document.getElementById('mcHeroMaturityList');
    if (!list) return;
    var steps = list.querySelectorAll('[data-hero-mstep]');
    if (!steps.length) return;
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      steps.forEach(function (s) { s.classList.add('is-lit'); });
      return;
    }
    var io = new IntersectionObserver(
      function (ents) {
        ents.forEach(function (en) {
          if (!en.isIntersecting) return;
          var n = 0;
          var tick = function () {
            if (n >= steps.length) return;
            /** @type {Element} */ (steps[n]).classList.add('is-lit');
            n += 1;
            window.setTimeout(tick, 160);
          };
          tick();
          io.unobserve(block);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(block);
  }

  /* —— Hero: 3D 傾斜改純 CSS（#mcHero3d:hover .mc-hero3d__scene），只保留 flip / 熱點邏輯 —— */
  function initHero3d() {
    var root = document.getElementById('mcHero3d');
    if (!root) return;
    if (reduceMotion()) {
      root.classList.add('mc-hero3d--reduce');
    }
    try {
      var persp = root.querySelector('.mc-hero3d__persp');
      if (persp) {
        ['--rx', '--ry', '--ty', '--sc'].forEach(function (k) {
          try {
            persp.style.removeProperty(k);
          } catch (e) {}
        });
        try {
          persp.style.removeProperty('transform');
        } catch (e) {}
      }
    } catch (e) {}
    try {
      root.classList.remove('mc-hero3d--interacting', 'mc-hero3d--tilt-active');
    } catch (e) {}
    /* Flip + tilt: unified `initSpecimenRecordCards` on `.specimen-record-card[data-interactive-card]`. */
    initHeroUspChips();
    initHeroBackTabs();
    initHeroHotspots();
    initHeroMaturity();
    /* 與 #lpCinematicHero / chips 的 data-hero-mode 同步，避免首屏 FOUT 疊多組文案或卡片欄位 */
    try {
      var w = document.getElementById('lpCinematicHero');
      setHeroMode((w && w.getAttribute('data-hero-mode')) || 'pro');
    } catch (e) {}
    /* 舊：pack-intro 曾讓整張卡 opacity:0；現由 CSS 顯性設為可見、不做無限 float 變形 */
  }

  /* —— 3D deck: re-center a featured card, prev/next, drag, keyboard —— */
  function initPassportDeck() {
    var row = document.getElementById('lpFt3Track');
    if (!row) return;
    var cwrap = row.parentElement;
    if (cwrap) cwrap.classList.add('mc-deck3d');
    var sec = document.getElementById('lp-fragment-theater');
    if (sec) sec.classList.add('has-deck3d');
    var cards = row.querySelectorAll('.lp-ft3-card');
    if (cards.length < 2) return;
    var idx = 1;
    var startX = 0;
    var dragging = false;
    var prevB = document.getElementById('mcDeckPrev');
    var nextB = document.getElementById('mcDeckNext');
    var drawB = document.getElementById('mcDeckDraw');
    var idxLine = document.getElementById('lpFt3Idx');

    function applyClasses() {
      for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove('lp-ft3-card--center', 'is-mc3-near', 'is-mc3-dim');
        if (i === idx) {
          cards[i].classList.add('lp-ft3-card--center');
        } else {
          cards[i].classList.add('is-mc3-dim');
        }
        if (Math.abs(i - idx) === 1) cards[i].classList.add('is-mc3-near');
      }
      if (idx === 0) {
        if (prevB) prevB.disabled = true;
        if (nextB) nextB.disabled = false;
      } else if (idx === cards.length - 1) {
        if (prevB) prevB.disabled = false;
        if (nextB) nextB.disabled = true;
      } else {
        if (prevB) prevB.disabled = false;
        if (nextB) nextB.disabled = false;
      }
      if (idxLine) {
        var a = idx + 1;
        var b = cards.length;
        var z1 = a < 10 ? '0' + a : String(a);
        var z2 = b < 10 ? '0' + b : String(b);
        idxLine.textContent = z1 + ' / ' + z2;
      }
    }

    function go(delta, wrap) {
      var n = idx + delta;
      if (wrap) {
        if (n < 0) n = cards.length - 1;
        if (n >= cards.length) n = 0;
      } else {
        if (n < 0 || n >= cards.length) return;
      }
      idx = n;
      applyClasses();
    }

    applyClasses();

    if (prevB) prevB.addEventListener('click', function () { go(-1, false); });
    if (nextB) nextB.addEventListener('click', function () { go(1, false); });
    if (drawB) {
      drawB.addEventListener('click', function () {
        go(1, true);
        try {
          row.classList.add('mc-deck3d--draw-pulse');
          window.setTimeout(function () {
            row.classList.remove('mc-deck3d--draw-pulse');
          }, 520);
        } catch (e) {}
      });
    }

    row.addEventListener('pointerdown', function (e) {
      if (e.target && /** @type {Element} */ (e.target).closest('button, a, input, textarea, select, [data-lp-frag]')) {
        return;
      }
      dragging = true;
      startX = e.clientX;
    });
    window.addEventListener('pointerup', function () { dragging = false; });
    row.addEventListener(
      'pointermove',
      function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 56) {
          if (dx < 0) go(1, false);
          else go(-1, false);
          startX = e.clientX;
          dragging = false;
        }
      },
      { passive: true }
    );
    if (row.tabIndex < 0) row.tabIndex = 0;
    row.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1, false);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1, false);
      }
    });
  }

  /* —— Fragment chips → field highlight on passport center card —— */
  function initFragmentHighlights() {
    var frags = document.querySelectorAll('#lp-fragment-theater [data-lp-frag]');
    if (!frags.length) return;
    function clearHl() {
      frags.forEach(function (b) { b.classList.remove('is-mc3-fragOn'); });
      document.querySelectorAll('.lp-ft3-f.mcp-hl').forEach(function (el) { el.classList.remove('mcp-hl'); });
    }
    frags.forEach(function (btn) {
      var k = /** @type {string} */ (btn.getAttribute('data-lp-frag') || '');
      btn.addEventListener('click', function () {
        var active = !btn.classList.contains('is-mc3-fragOn');
        clearHl();
        if (active) {
          btn.classList.add('is-mc3-fragOn');
          if (k) {
            var el =
              document.querySelector('.lp-ft3-card--center .lp-ft3-f--' + k) ||
              document.querySelector('.lp-ft3-f--' + k);
            if (el) el.classList.add('mcp-hl');
          }
        }
        var mapPin = document.querySelector('.lp-origin-panel__mapPin');
        if (mapPin) {
          mapPin.classList.toggle('is-pulse', k === 'geo' && active);
        }
      });
    });
  }

  /* —— #lp-usp: scroll spy for sticky —— */
  function initJourneyUsp() {
    var usp = document.getElementById('lp-usp');
    if (!usp || !('IntersectionObserver' in window)) return;
    usp.classList.add('mc3-usp--scroll');
    var acc = usp.querySelectorAll('[data-lp-acc]');
    if (!acc.length) return;
    var io = new IntersectionObserver(
      function (ents) {
        ents.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.setAttribute('data-mc3-inview', '1');
        });
      },
      { rootMargin: '-20% 0px -20% 0px', threshold: 0.15 }
    );
    acc.forEach(function (a) { io.observe(a); });
  }

  /* —— Workflow: step activation on scroll, token, click to expand —— */
  function initWorkflowPipe() {
    var sec = document.getElementById('welcomeWorkflowSection');
    if (!sec) return;
    var list = sec.querySelector('.mc-wf-timeline');
    if (!list) return;
    var steps = list.querySelectorAll('.mc-wf-step');
    if (!steps.length) return;
    var token = document.querySelector('.mc-wf-pipe__token');
    for (var i = 0; i < steps.length; i++) {
      (function (s) {
        s.addEventListener('click', function () {
          for (var j = 0; j < steps.length; j++) {
            steps[j].classList.remove('mc-wf--open', 'mc-wf--active');
          }
          s.classList.add('mc-wf--open', 'mc-wf--active');
        });
      })(/** @type {Element} */ (steps[i]));
    }
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      for (var n = 0; n < steps.length; n++) {
        /** @type {Element} */ (steps[n]).classList.add('mc-wf--active');
      }
      return;
    }
    if (token) {
      token.style.left = 'calc(3% - 5px)';
    }
    /** @type {Element} */ (steps[0]).classList.add('mc-wf--active');
    var last = 0;
    var io = new IntersectionObserver(
      function (ents) {
        ents.forEach(function (en) {
          if (!en.isIntersecting) return;
          for (var i = 0; i < steps.length; i++) {
            if (steps[i] === en.target) {
              for (var j = 0; j < steps.length; j++) {
                steps[j].classList.remove('mc-wf--active');
              }
              en.target.classList.add('mc-wf--active');
              if (token) {
                last = i;
                var frac = steps.length > 1 ? i / (steps.length - 1) : 0;
                token.style.left = 'calc(3% + 94% * ' + frac + ' - 5px)';
              }
            }
          }
        });
      },
      { root: null, rootMargin: '0% 0px -40% 0px', threshold: 0.15 }
    );
    for (var a = 0; a < steps.length; a++) {
      io.observe(/** @type {Element} */ (steps[a]));
    }
  }

  function initFcardReveal() {
    /* Placeholder: reveal layer content comes from .mc-fcard__reveal in HTML */
  }

  function isLandingMode() {
    try {
      return !document.documentElement.classList.contains('mc-entered');
    } catch (eLm) {
      return true;
    }
  }

  function isBackendMode() {
    try {
      return document.documentElement.classList.contains('mc-entered');
    } catch (eBm) {
      return false;
    }
  }

  /** Unified tilt + click flip for all `.specimen-record-card[data-interactive-card]`. Coverflow: tilt only. */
  function initSpecimenRecordCards(root) {
    root = root || document;
    var cards = root.querySelectorAll ? root.querySelectorAll('.specimen-record-card[data-interactive-card]') : [];
    var idx;
    for (idx = 0; idx < cards.length; idx++) {
      (function (card) {
        if (!card || card.getAttribute('data-specimen-card-ready') === '1') return;
        card.setAttribute('data-specimen-card-ready', '1');
        var noFlip = !!(card.closest && card.closest('[data-coverflow-no-flip="true"]'));
        var raf = 0;
        var maxTilt = 14;
        try {
          var parsed = parseFloat(String(card.getAttribute('data-sat-tilt-max') || ''), 10);
          if (parsed === parsed && parsed > 0 && parsed <= 16) maxTilt = parsed;
        } catch (eMx) {
          void 0;
        }
        if (!reduceMotion()) {
          card.addEventListener(
            'pointermove',
            function (ev) {
              if (!ev.isPrimary) return;
              if (raf) cancelAnimationFrame(raf);
              raf = requestAnimationFrame(function () {
                var rect = card.getBoundingClientRect();
                if (rect.width < 1 || rect.height < 1) return;
                var x = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
                var y = Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height));
                var rx = Math.max(-14, Math.min(14, (0.5 - y) * maxTilt * 2));
                var ry = Math.max(-14, Math.min(14, (x - 0.5) * maxTilt * 2));
                card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
                card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
                card.style.setProperty('--mx', (x * 100).toFixed(1));
                card.style.setProperty('--my', (y * 100).toFixed(1));
                card.style.setProperty('--card-glow-x', (x * 100).toFixed(1));
                card.style.setProperty('--card-glow-y', (y * 100).toFixed(1));
              });
            },
            { passive: true }
          );
        }
        function resetTilt() {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
          card.style.setProperty('--mx', '50');
          card.style.setProperty('--my', '50');
          card.style.setProperty('--card-glow-x', '50');
          card.style.setProperty('--card-glow-y', '50');
        }
        card.addEventListener('pointerleave', resetTilt, { passive: true });
        card.addEventListener('pointercancel', resetTilt, { passive: true });
        card.addEventListener('click', function (event) {
          if (noFlip) return;
          if (card.getAttribute('data-mc-hero-suppress-flip') === '1') return;
          if (event.target && event.target.closest && event.target.closest('[data-feature-key]')) return;
          if (event.target && event.target.closest && event.target.closest('a, button, input, textarea, select, label, [data-hero-hs]'))
            return;
          if (reduceMotion()) {
            card.classList.toggle('is-flipped');
            return;
          }
          var host = card.closest('.hero-card-wrap.hero-card-area');
          if (host) host.classList.add('is-flip-anim');
          card.classList.add('is-flip-anim');
          window.setTimeout(function () {
            if (host) host.classList.remove('is-flip-anim');
            card.classList.remove('is-flip-anim');
          }, 900);
          card.classList.toggle('is-flipped');
          try {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
          } catch (eT) {
            void 0;
          }
        });
        card.addEventListener('keydown', function (e) {
          if (noFlip) return;
          if (e.key !== ' ' && e.key !== 'Enter') return;
          if (!card.contains(e.target)) return;
          if (e.target && e.target.closest && e.target.closest('[data-feature-key]')) return;
          if (e.target && e.target.closest && e.target.closest('button, a, input, textarea, select')) return;
          e.preventDefault();
          card.click();
        });
      })(/** @type {HTMLElement} */ (cards[idx]));
    }
  }

  /** Collection wall — grid-only; delegated to mc-collection-wall.js */
  function initMcSpecimenCoverflow() {
    if (!isLandingMode()) return;
    try {
      if (typeof window !== 'undefined' && window.MCCollectionWall && typeof window.MCCollectionWall.initSpecimenCoverflow === 'function') {
        window.MCCollectionWall.initSpecimenCoverflow();
      }
    } catch (eCw) {
      void 0;
    }
  }

  function initDevLanding() {
    try {
      if (/[?&]dev=1(?!\d)/.test(String(location && location.search))) {
        document.documentElement.classList.add('mc-landing-dev');
        var p = document.getElementById('developerOnlyPanel');
        if (p) p.classList.add('mc-landing-dev-only');
        return;
      }
    } catch (e) {}
    var p = document.getElementById('developerOnlyPanel');
    if (p) p.classList.add('mc-landing-dev-only');
  }

  function initHeroTrioCards() {
    var root = document.getElementById('lpHeroUspTrio');
    if (!root) return;
    var reduced = false;
    try {
      reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (eR) {
      void 0;
    }
    root.querySelectorAll('.lp-hero-tcard').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (
          e.target &&
          e.target.closest &&
          (e.target.closest('a, [data-lp-scroll], [data-route]') || e.target.closest('button, table, input, textarea, select'))
        ) {
          return;
        }
        e.preventDefault();
        card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', card.classList.contains('is-flipped') ? 'true' : 'false');
      });
      if (card.tabIndex < 0) card.tabIndex = 0;
      card.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        if (e.target && e.target.closest && e.target.closest('button, a')) return;
        if (e.key === ' ') e.preventDefault();
        card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', card.classList.contains('is-flipped') ? 'true' : 'false');
      });
      var backBtn = card.querySelector('[data-usecase-flip-back]');
      if (backBtn) {
        backBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          card.classList.remove('is-flipped');
          card.setAttribute('aria-pressed', 'false');
        });
      }
    });
    var trioRoot = document.getElementById('lpHeroUspTrio');
    if (trioRoot && trioRoot.getAttribute('data-mc-trio-scroll-guard') !== '1') {
      trioRoot.setAttribute('data-mc-trio-scroll-guard', '1');
      trioRoot.addEventListener(
        'click',
        function (ev) {
          var btn = ev.target && ev.target.closest ? ev.target.closest('[data-lp-scroll]') : null;
          if (!btn || !trioRoot.contains(btn)) return;
          var sel = btn.getAttribute('data-lp-scroll');
          if (!sel) return;
          if (document.querySelector(sel)) return;
          ev.preventDefault();
          ev.stopImmediatePropagation();
          try {
            console.warn('[MC LP Hero Trio] Scroll anchor missing:', sel);
          } catch (eMiss) {}
          var fb = document.querySelector('#lp-fragment-theater') || trioRoot;
          try {
            fb.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (eScroll) {}
        },
        true
      );
    }
    /* 不加上 lp-land-fan：其 entering 動畫會讓三張卡「閃一下／像重畫」 */
  }

  function initLandingTrioIntro_() {
    /* Optional: ?triointro=1 才自動翻面示範，避免首屏卡片「跳一下／消失感」 */
    if (!/triointro=1/.test(String((typeof location !== 'undefined' && location.search) || ''))) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    var c1;
    window.setTimeout(function () {
      c1 = document.querySelector('.usecase-card--1');
      if (c1) c1.classList.add('is-flipped');
    }, 2000);
    window.setTimeout(function () {
      c1 = document.querySelector('.usecase-card--1');
      if (c1) c1.classList.remove('is-flipped');
    }, 3300);
  }

  function isEditorPreviewMode_() {
    try {
      var p = new URLSearchParams(String((window.location && window.location.search) || ''));
      return p.get('editorPreview') === '1';
    } catch (e) {
      return false;
    }
  }

  function shouldFreezeEditorPreview_() {
    try {
      if (window.MCuratorEditorMode && typeof window.MCuratorEditorMode.shouldEnableEditorStaticPreview === 'function') {
        return window.MCuratorEditorMode.shouldEnableEditorStaticPreview();
      }
    } catch (eMode) {
      void 0;
    }
    return isEditorPreviewMode_();
  }

  function ensureEditorHeroCardVisible_() {
    try {
      var hero = document.getElementById('mcWelcomeHero');
      if (hero && hero.getAttribute('data-mc-earth-three-live') !== '1') {
        hero.setAttribute('data-mc-editor-hero-visible', '1');
      }
      var entrance = document.querySelector('#mcHero3d .mc-hero-card-entrance');
      if (entrance) {
        entrance.style.opacity = '1';
        entrance.style.transform = 'translate3d(0, 0, 0) scale(1)';
      }
    } catch (eVis) {
      void 0;
    }
  }

  function onReady() {
    var isEditorStatic = shouldFreezeEditorPreview_();
    var editorEntry = false;
    try {
      var p0 = new URLSearchParams(String((window.location && window.location.search) || ''));
      editorEntry = p0.get('editor') === '1' && p0.get('editorPreview') !== '1';
    } catch (eEd) {
      editorEntry = false;
    }
    // Keep first landing paint pinned to Hero top; never auto-jump sections on boot.
    (function enforceInitialLandingTop_() {
      if (window.__MC_INIT_TOP_LOCKED__) return;
      window.__MC_INIT_TOP_LOCKED__ = true;
      var params = new URLSearchParams(String((window.location && window.location.search) || ''));
      if (params.get('editor') === '1') return;
      try {
        if (window.history && 'scrollRestoration' in window.history) {
          window.history.scrollRestoration = 'manual';
        }
      } catch (eSr) {
        void 0;
      }
      var pinTop = function () {
        try {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        } catch (eTop) {
          window.scrollTo(0, 0);
        }
        try {
          var sh = document.getElementById('welcomeShell');
          if (sh && sh.scrollTo) {
            sh.scrollTo({ top: 0, left: 0, behavior: 'auto' });
          }
        } catch (eSh) {
          void 0;
        }
      };
      pinTop();
      window.addEventListener(
        'load',
        function () {
          requestAnimationFrame(pinTop);
        },
        { once: true }
      );
    })();

    /* 標本卡功能區：與 isLandingMode 無關；示範卡翻面/傾斜僅綁在此區，避免後台整頁掃描 */
    var labSec = document.querySelector('.specimen-card-function-lab');
    if (labSec) {
      try {
        initSpecimenRecordCards(labSec);
      } catch (eLabCards) {
        console.warn('[MCurator] initSpecimenRecordCards(lab) skipped', eLabCards);
      }
    }
    try {
      initSpecimenFunctionSystem(document);
    } catch (eFnSys) {
      console.warn('[MCurator] initSpecimenFunctionSystem skipped', eFnSys);
    }
    try {
      initWorkflowQuestBoard(document);
    } catch (eQuest) {
      console.warn('[MCurator] initWorkflowQuestBoard skipped', eQuest);
    }
    try {
      initWorkflowQuestOnboarding(document);
    } catch (eQuestOn) {
      console.warn('[MCurator] initWorkflowQuestOnboarding skipped', eQuestOn);
    }
    /* Editor iframe: still wire tilt/flip; static preview skips heavy hero init below. */
    if (isEditorPreviewMode_() || isEditorStatic) {
      initSpecimenRecordCards(document);
      ensureEditorHeroCardVisible_();
    }
    if (isEditorStatic) return;

    if (!isLandingMode()) return;
    if (window.__MCURATOR_HOMEPAGE_INIT__) return;
    window.__MCURATOR_HOMEPAGE_INIT__ = true;
    initDevLanding();
    initHero3d();
    initPassportDeck();
    initFragmentHighlights();
    initJourneyUsp();
    initWorkflowPipe();
    initSpecimenRecordCards(document);
    initHeroTrioCards();
    initLandingTrioIntro_();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
