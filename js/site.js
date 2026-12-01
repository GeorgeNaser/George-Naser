/* ============================================================================
   George Naser — Bilingual Portfolio & Modular 3D Showcase System (EN / DE)
   Add new instruments, videos, or gallery photos to the catalogs below.
   ============================================================================ */

const COPY = {
  en: {
    navAbout: "About",
    navFields: "Fields",
    navDownloads: "Downloads",
    navVideos: "Videos",
    navGallery: "Gallery",
    navConnect: "Connect",
    photoCaption: "Music · Sound · Technology",
    heroEyebrow: "Musician · Audio Engineer · Audio Developer",
    heroTitleA: "Music...",
    heroTitleB: "Sound...",
    heroTitleC: "Technology...",
    heroLead:
      "A creative practice shaped by musical expression, audio engineering and the development of tools and instruments for sound.",
    tagMusic: "Music",
    tagEngineering: "Audio Engineering",
    tagDevelopment: "Audio Development",
    discover: "Discover more",
    statement:
      "A musician’s ear. An engineer’s mind. A curiosity for what sound can become.",
    aboutEyebrow: "About",
    aboutTitle: "A musician’s ear.<br><em>An engineer’s mind.</em>",
    aboutCopy:
      "I am George Naser — a musician with a passion for audio engineering, music production and the technology that opens new creative possibilities. My work moves between musical expression, sound production and the development of audio tools and virtual instruments.",
    qualificationTitle: "Audio Engineering & Music Production",
    qualificationSub: "Diploma · HOFA College",
    aboutFootnote:
      "This is my personal space for music, sound and the projects I create.",
    fieldsEyebrow: "Fields",
    fieldsTitle: "Three fields.<br><em>One creative direction.</em>",
    fieldsIntro:
      "Different disciplines, connected by one focus: creating, understanding and shaping sound.",
    musicTitle: "Music",
    musicCopy:
      "Performance, musical expression, composition, arrangement and production.",
    musicCaption: "Performance · Production",
    fieldJumpGallery: "Gallery →",
    engineeringTitle: "Audio Engineering",
    engineeringCopy:
      "Recording, editing, mixing and mastering — with attention to detail, balance and sonic character.",
    engineeringCaption: "Recording · Mixing · Mastering",
    fieldJumpConnect: "Collaborate →",
    developmentTitle: "Audio Development",
    developmentCopy:
      "Audio plugins, equalizers, virtual instruments and sample-based tools for musical creativity.",
    developmentCaption: "Plugins · Instruments · Tools",
    fieldJumpDownloads: "Downloads →",

    downloadsEyebrow: "Instruments & Downloads",
    downloadsTitle: "Crafted instruments.<br><em>Ready to play.</em>",
    downloadsIntro:
      "From music to technology — experience custom virtual instruments in 3D, watch the official video demonstration, and download directly via GitHub Releases.",
    emblemBarLabel: "Interactive 3D Interface",
    emblemBarCaption:
      "Move across the 3D cover or select it to inspect the full instrument interface.",
    orbitOn: "3D Orbit: On",
    orbitOff: "3D Orbit: Off",
    inspectCover: "Inspect UI",
    watchVideo: "Watch Video",
    videoShowcaseTag: "Official Video Showcase",
    specFormat: "Format",
    specSystems: "Compatibility",
    specSize: "Package Size",
    specLicense: "License",
    directDownloadZip: "Direct Download ZIP",
    releasePage: "GitHub Release v1.0.0 ↗",
    repoPage: "GitHub Repository ↗",
    installSummary: "Installation Guide & License Notes",

    videoEyebrow: "Watch & Explore",
    videoTitle: "From music <em>to technology.</em>",
    videoChannelMeta: "Music · Audio Engineering · Developer",
    youtubeChannel: "YouTube Channel",
    videoIntro:
      "Explore virtual instrument previews, oriental music theory and notation tutorials in wide cinema cards.",
    filterAllVideos: "All Videos",
    filterInstruments: "Virtual Instruments",
    filterNotation: "Music & Notation",
    catNotation: "Music & Notation",
    catDevelopment: "Virtual Instruments",
    watchYoutube: "YouTube ↗",

    projectsEyebrow: "Projects",
    projectsTitle: "Ideas shaped<br><em>into sound</em>",
    projectsIntro:
      "A growing collection of musical, technical and creative work — shared as each project is ready.",
    projectKicker2: "Kontakt Instrument",
    projectSoulCopy:
      "A custom instrument concept created for expressive musical exploration and nuanced acoustic phrasing inside Kontakt.",
    seeSoul: "Discover SOUL",
    projectLabKicker: "Next in Development",
    projectLabTitle: "Sound Lab & Audio Tools",
    projectLabCopy:
      "Ongoing research in acoustic sampling, custom equalizers and expressive virtual tools — new instruments will join the Downloads hub upon release.",
    projectLabCta: "Stay in touch",

    galleryEyebrow: "Visual Archive",
    galleryTitle: "Moments on stage<br><em>and in sound.</em>",
    galleryIntro:
      "A curated gallery of live concerts, portraits and acoustic instruments — organized into collections ready to grow with future audio engineering and studio work.",
    galAll: "All Photos",
    galStage: "Stage & Live",
    galPortraits: "Portraits & Sessions",

    connectEyebrow: "Connect",
    connectTitle: "Get<br><em>connected</em>",
    connectCopy:
      "For conversations, collaborations or simply to connect around music, audio and creative technology.",
    emailNote:
      "Select the email address to write to me, or connect on Instagram, GitHub and YouTube.",
    footerText: "Music · Audio Engineering · Audio Development"
  },
  de: {
    navAbout: "Über mich",
    navFields: "Bereiche",
    navDownloads: "Downloads",
    navVideos: "Videos",
    navGallery: "Galerie",
    navConnect: "Kontakt",
    photoCaption: "Musik · Klang · Technologie",
    heroEyebrow: "Musiker · Audio Engineer · Audio Developer",
    heroTitleA: "Musik...",
    heroTitleB: "Klang...",
    heroTitleC: "Technologie...",
    heroLead:
      "Eine kreative Arbeit geprägt von musikalischem Ausdruck, Audiotechnik und der Entwicklung von Werkzeugen und Instrumenten für den Klang.",
    tagMusic: "Musik",
    tagEngineering: "Audio Engineering",
    tagDevelopment: "Audioentwicklung",
    discover: "Mehr entdecken",
    statement:
      "Das Ohr eines Musikers. Der Geist eines Engineers. Neugier darauf, was Klang werden kann.",
    aboutEyebrow: "Über mich",
    aboutTitle: "Das Ohr eines Musikers.<br><em>Der Geist eines Engineers.</em>",
    aboutCopy:
      "Ich bin George Naser – Musiker mit großer Leidenschaft für Audiotechnik, Musikproduktion und Technologien, die neue kreative Möglichkeiten eröffnen. Meine Arbeit verbindet musikalischen Ausdruck, Klangproduktion sowie die Entwicklung von Audio-Tools und virtuellen Instrumenten.",
    qualificationTitle: "Audio Engineering & Music Production",
    qualificationSub: "Diplom · HOFA College",
    aboutFootnote:
      "Dies ist mein persönlicher Ort für Musik, Klang und meine kreativen Projekte.",
    fieldsEyebrow: "Bereiche",
    fieldsTitle: "Drei Bereiche.<br><em>Eine kreative Richtung.</em>",
    fieldsIntro:
      "Unterschiedliche Disziplinen, verbunden durch einen Fokus: Klang gestalten, verstehen und formen.",
    musicTitle: "Musik",
    musicCopy:
      "Performance, musikalischer Ausdruck, Komposition, Arrangement und Produktion.",
    musicCaption: "Performance · Produktion",
    fieldJumpGallery: "Galerie →",
    engineeringTitle: "Audio Engineering",
    engineeringCopy:
      "Aufnahme, Editing, Mixing und Mastering – mit Liebe zum Detail, Balance und Klangcharakter.",
    engineeringCaption: "Aufnahme · Mixing · Mastering",
    fieldJumpConnect: "Kontakt →",
    developmentTitle: "Audioentwicklung",
    developmentCopy:
      "Audio-Plugins, Equalizer, virtuelle Instrumente und Sample-basierte Werkzeuge für musikalische Kreativität.",
    developmentCaption: "Plugins · Instrumente · Tools",
    fieldJumpDownloads: "Downloads →",

    downloadsEyebrow: "Instrumente & Downloads",
    downloadsTitle: "Eigene Instrumente.<br><em>Direkt spielbereit.</em>",
    downloadsIntro:
      "Von Musik bis Technologie — erlebe eigene virtuelle Instrumente in 3D, sieh dir das offizielle Video an und lade direkt über GitHub Releases herunter.",
    emblemBarLabel: "Interaktives 3D-Interface",
    emblemBarCaption:
      "Bewege die Maus über das 3D-Cover oder klicke darauf für die Vollansicht.",
    orbitOn: "3D-Rotation: An",
    orbitOff: "3D-Rotation: Aus",
    inspectCover: "UI ansehen",
    watchVideo: "Video ansehen",
    videoShowcaseTag: "Offizielles Release-Video",
    specFormat: "Format",
    specSystems: "Kompatibilität",
    specSize: "Dateigröße",
    specLicense: "Lizenz",
    directDownloadZip: "Direkt-Download ZIP",
    releasePage: "GitHub Release v1.0.0 ↗",
    repoPage: "GitHub Repository ↗",
    installSummary: "Installationsanleitung & Lizenzhinweise",

    videoEyebrow: "Ansehen & Entdecken",
    videoTitle: "Von Musik <em>bis Technologie.</em>",
    videoChannelMeta: "Musik · Audio Engineering · Developer",
    youtubeChannel: "YouTube-Kanal",
    videoIntro:
      "Entdecke Einblicke in virtuelle Instrumente, orientalische Musiktheorie und Notationssoftware in großzügigen Kino-Karten.",
    filterAllVideos: "Alle Videos",
    filterInstruments: "Virtuelle Instrumente",
    filterNotation: "Musik & Notation",
    catNotation: "Musik & Notation",
    catDevelopment: "Virtuelle Instrumente",
    watchYoutube: "YouTube ↗",

    projectsEyebrow: "Projekte",
    projectsTitle: "Ideen werden<br><em>zu Klang</em>",
    projectsIntro:
      "Eine wachsende Sammlung musikalischer, technischer und kreativer Arbeiten – vorgestellt, sobald die Projekte bereit sind.",
    projectKicker2: "Kontakt-Instrument",
    projectSoulCopy:
      "Ein eigenes Instrumentenkonzept für ausdrucksstarke musikalische Erkundungen und nuanciertes Spiel in Kontakt.",
    seeSoul: "SOUL entdecken",
    projectLabKicker: "In Entwicklung",
    projectLabTitle: "Sound Lab & Audio-Tools",
    projectLabCopy:
      "Laufende Arbeit an akustischem Sampling, eigenen Equalizern und kreativen Werkzeugen — neue Instrumente erscheinen direkt im Downloads-Bereich.",
    projectLabCta: "In Kontakt bleiben",

    galleryEyebrow: "Bildarchiv",
    galleryTitle: "Momente auf der Bühne<br><em>und im Klang.</em>",
    galleryIntro:
      "Eine kuratierte Galerie aus Konzerten, Porträts und Sessions — strukturiert in Bereiche, bereit für zukünftige Audio-Engineering- und Studio-Serien.",
    galAll: "Alle Fotos",
    galStage: "Bühne & Live",
    galPortraits: "Porträts & Sessions",

    connectEyebrow: "Kontakt",
    connectTitle: "In<br><em>Verbindung bleiben</em>",
    connectCopy:
      "Für Gespräche, Kooperationen oder den Austausch über Musik, Audio und kreative Technologie.",
    emailNote:
      "Wähle die E-Mail-Adresse, um mir zu schreiben, oder besuche Instagram, GitHub und YouTube.",
    footerText: "Musik · Audio Engineering · Audioentwicklung"
  }
};

/* ============================================================================
   MODULAR DOWNLOADS CATALOG
   ============================================================================ */
const INSTRUMENTS_CATALOG = [
  {
    id: "oud-lab",
    version: "v1.0.0",
    releaseLabel: "Official Release",
    title: "OUD LAB",
    coverImage: "Assets/Images/OUD_LAB.png",
    coverAlt: "OUD LAB Virtual Instrument User Interface for Decent Sampler",
    videoId: "Yp6yDDVnxNw",
    videoTitle: "OUD LAB — Official Virtual Oud Instrument",
    videoDescription: {
      en: "Watch the full walkthrough and live musical demonstration of OUD LAB v1.0.0 — hearing its articulations, microtonal scales, delay, reverb and natural acoustic expression.",
      de: "Sieh dir die vollständige Vorstellung und Live-Demo von OUD LAB v1.0.0 an — mit Artikulationen, mikrotonalen Skalen, Delay, Reverb und natürlichem Klangcharakter."
    },
    directZipUrl:
      "https://github.com/GeorgeNaser/OUD-LAB/releases/download/v1.0.0/OUD.LAB-Decent.Sampler.zip",
    releaseUrl: "https://github.com/GeorgeNaser/OUD-LAB/releases/tag/v1.0.0",
    repoUrl: "https://github.com/GeorgeNaser/OUD-LAB",
    zipSize: "152 MB",
    format: "Decent Sampler (Free)",
    compatibility: "macOS · Windows · Linux",
    licenseShort: {
      en: "Free Personal & Commercial",
      de: "Kostenlos Privat & Kommerziell"
    },
    description: {
      en: "A sample-based virtual Oud instrument crafted by George Naser for Decent Sampler. Recorded with expressive nuance across multiple strokes, articulations and acoustic resonance.",
      de: "Ein Sample-basiertes virtuelles Oud-Instrument von George Naser für Decent Sampler. Aufgenommen mit feinen Nuancen über verschiedene Spieltechniken und Artikulationen."
    },
    features: {
      en: [
        "Professionally recorded acoustic Oud samples",
        "Sustain & Staccato variations",
        "Downstroke & Upstroke articulations",
        "Expressive Tremolo articulation",
        "Built-in Delay, Reverb, Vibrato & Scales",
        "Custom-designed instrument interface"
      ],
      de: [
        "Professionell aufgenommene Oud-Samples",
        "Sustain- & Staccato-Variationen",
        "Downstroke- & Upstroke-Artikulationen",
        "Ausdrucksstarke Tremolo-Artikulation",
        "Integriertes Delay, Reverb, Vibrato & Skalen",
        "Eigendesignte Instrumentenoberfläche"
      ]
    },
    installSteps: {
      en: [
        "Download the OUD LAB ZIP archive directly via GitHub Releases.",
        "Extract the ZIP archive to your preferred sample libraries folder.",
        "Keep the Samples folder and instrument files together in the same directory.",
        "Open Decent Sampler (free plugin for macOS, Windows and Linux).",
        "Load <code>OudLab.dspreset</code> and start playing."
      ],
      de: [
        "Lade das OUD LAB ZIP-Archiv direkt über GitHub Releases herunter.",
        "Entpacke das ZIP-Archiv in deinen Sample-Library-Ordner.",
        "Belasse den Samples-Ordner und die Instrumentendateien zusammen im selben Verzeichnis.",
        "Öffne Decent Sampler (kostenlos für macOS, Windows und Linux).",
        "Lade <code>OudLab.dspreset</code> und beginne zu spielen."
      ]
    },
    licenseNote: {
      en: "Free for personal and commercial music production. Redistribution, resale, or modification of the original samples and instrument content is not permitted without written permission.",
      de: "Kostenlos für private und kommerzielle Musikproduktionen. Weiterverbreitung, Weiterverkauf oder Modifikation der Original-Samples ohne schriftliche Genehmigung ist nicht gestattet."
    }
  }
];

/* ============================================================================
   MODULAR VIDEOS CATALOG — ALL 7 YOUTUBE VIDEOS DISPLAYED IN #videos
   ============================================================================ */
const VIDEOS_CATALOG = [
  {
    id: "Yp6yDDVnxNw",
    category: "development",
    title: "OUD LAB — Official Virtual Oud Instrument",
    description: {
      en: "Official walkthrough and musical demonstration of OUD LAB v1.0.0 for Decent Sampler — showcasing articulations, tone shaping and live playability.",
      de: "Offizielle Vorstellung und musikalische Demo von OUD LAB v1.0.0 für Decent Sampler — mit Artikulationen, Klangformung und Spielgefühl."
    }
  },
  {
    id: "82JLxwQ9PPc",
    category: "development",
    title: "Introducing SOUL — My Custom Instrument for Kontakt",
    description: {
      en: "An introduction to a custom virtual instrument developed for Kontakt with expressive phrasing.",
      de: "Eine Vorstellung eines eigens für Kontakt entwickelten virtuellen Instruments."
    }
  },
  {
    id: "Tm3valzhS4o",
    category: "development",
    title: "Oud Lab — Development & Sampling Insights",
    description: {
      en: "A behind-the-scenes look into the sampling process and design of the Oud Lab project.",
      de: "Ein Blick hinter die Kulissen des Sampling-Prozesses und Designs von Oud Lab."
    }
  },
  {
    id: "rZHk0r6HKi8",
    category: "music",
    title: "Oriental Scales with Sibelius",
    description: {
      en: "Exploring oriental scales and quarter-tone notation using Sibelius.",
      de: "Orientalische Tonleitern mit der Notationssoftware Sibelius."
    }
  },
  {
    id: "ILwxU1z6X1I",
    category: "music",
    title: "Oriental Scales with Finale",
    description: {
      en: "A practical look at writing oriental scales in Finale notation software.",
      de: "Ein praktischer Einblick in orientalische Tonleitern mit Finale."
    }
  },
  {
    id: "MHMLAtHx6h4",
    category: "music",
    title: "Oriental Scales with MuseScore",
    description: {
      en: "Discovering oriental scales and microtonal playback in MuseScore.",
      de: "Orientalische Tonleitern in MuseScore entdecken."
    }
  },
  {
    id: "h12jV1Litac",
    category: "music",
    title: "Oriental Scales with Dorico",
    description: {
      en: "Working with oriental scales in Steinberg Dorico notation software.",
      de: "Orientalische Tonleitern mit der Notationssoftware Dorico."
    }
  }
];

/* ============================================================================
   MODULAR GALLERY CATALOG — LIVE PHOTOGRAPHY ONLY (8 CURATED PHOTOS)
   ============================================================================ */
const GALLERY_ITEMS = [
  {
    src: "Assets/Images/GN_Stage.jpg",
    category: "stage",
    layout: "wide",
    title: {
      en: "Live Oud Performance — Monochrome Stage",
      de: "Live-Oud-Performance — Bühne in Schwarzweiß"
    }
  },
  {
    src: "Assets/Images/GN_Stage6.png",
    category: "stage",
    layout: "wide",
    title: {
      en: "Solo Recital — Exhibition Hall",
      de: "Solokonzert — Ausstellungshalle"
    }
  },
  {
    src: "Assets/Images/GN_Garden.jpg",
    category: "portraits",
    layout: "normal",
    title: {
      en: "Outdoor Portrait with Oud",
      de: "Porträt im Freien mit Oud"
    }
  },
  {
    src: "Assets/Images/GN_Stage2.png",
    category: "stage",
    layout: "normal",
    title: {
      en: "Evening Concert Spotlight",
      de: "Abendkonzert im Rampenlicht"
    }
  },
  {
    src: "Assets/Images/GN_Stage3.JPG",
    category: "stage",
    layout: "normal",
    title: {
      en: "Acoustic Sanctuary Performance",
      de: "Akustik-Konzert im Kirchenraum"
    }
  },
  {
    src: "Assets/Images/GN_3.JPG",
    category: "portraits",
    layout: "normal",
    title: {
      en: "Golden Hour — Field Walk with Oud",
      de: "Goldene Stunde — Unterwegs mit der Oud"
    }
  },
  {
    src: "Assets/Images/GN_Stage7.png",
    category: "stage",
    layout: "normal",
    title: {
      en: "Live Expression — Guernica Stage Series",
      de: "Live-Ausdruck — Bühnenserie"
    }
  },
  {
    src: "Assets/Images/GN_4.JPG",
    category: "portraits",
    layout: "normal",
    title: {
      en: "Sound & Craft — Creative Session",
      de: "Klang & Handwerk — Kreative Session"
    }
  }
];

/* ============================================================================
   STATE
   ============================================================================ */
let activeLang = "en";
let activeVideoFilter = "all";
let activeGalleryFilter = "all";
let activeModalVideoIndex = 0;
let activeLightboxItems = [];
let activeLightboxIndex = 0;
const orbitState = { "oud-lab": true };

const t = (key) => (COPY[activeLang] && COPY[activeLang][key]) || COPY.en[key] || "";

/* ============================================================================
   RENDER: 3-TIER FLAGSHIP INSTRUMENT SHOWCASE
   Tier 1: Interactive 3D UI + Specs | Tier 2: Shared Download Bridge | Tier 3: Large Video Showcase
   ============================================================================ */
function renderInstruments() {
  const container = document.getElementById("instrumentCatalog");
  if (!container) return;

  container.innerHTML = INSTRUMENTS_CATALOG.map((item) => {
    const isOrbit = orbitState[item.id] !== false;
    const featuresHtml = item.features[activeLang]
      .map((f) => `<li>${f}</li>`)
      .join("");
    const stepsHtml = item.installSteps[activeLang]
      .map((s) => `<li>${s}</li>`)
      .join("");

    return `
      <article class="instrument-showcase" data-instrument-id="${item.id}">
        <!-- TIER 1: Interactive 3D Interface & Specifications -->
        <div class="showcase-tier-top">
          <div class="showcase-emblem-bar">
            <div class="mini-3d-stage" data-stage-id="${item.id}">
              <div class="showcase-3d-card ${isOrbit ? "is-orbiting" : ""}" data-cover-3d="${item.id}" role="button" tabindex="0" aria-label="${t("inspectCover")} — ${item.title}">
                <div class="showcase-3d-depth" aria-hidden="true"></div>
                <div class="showcase-3d-face">
                  <img src="${item.coverImage}" alt="${item.coverAlt}" referrerpolicy="no-referrer">
                  <div class="showcase-3d-sheen" aria-hidden="true"></div>
                </div>
              </div>
            </div>

            <div class="emblem-bar-meta">
              <span class="emblem-bar-label">${t("emblemBarLabel")}</span>
              <p class="emblem-bar-caption">${t("emblemBarCaption")}</p>
              <div class="stage-controls-group">
                <button type="button" class="stage-ctrl-btn ${isOrbit ? "is-active" : ""}" data-toggle-orbit="${item.id}">
                  <span>${isOrbit ? t("orbitOn") : t("orbitOff")}</span>
                </button>
                <button type="button" class="stage-ctrl-btn" data-zoom-cover="${item.id}">
                  <span>${t("inspectCover")}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </div>

          <div class="showcase-info-col">
            <div class="instrument-meta-line">
              <span>${item.version}</span>
              <span class="meta-sep" aria-hidden="true">·</span>
              <span>${item.releaseLabel}</span>
              <span class="meta-sep" aria-hidden="true">·</span>
              <span>${item.format}</span>
            </div>

            <h3>${item.title}</h3>
            <p class="instrument-desc">${item.description[activeLang]}</p>

            <dl class="instrument-specs">
              <div class="spec-row">
                <dt>${t("specFormat")}</dt>
                <dd>${item.format}</dd>
              </div>
              <div class="spec-row">
                <dt>${t("specSystems")}</dt>
                <dd>${item.compatibility}</dd>
              </div>
              <div class="spec-row">
                <dt>${t("specSize")}</dt>
                <dd>${item.zipSize} · ZIP</dd>
              </div>
              <div class="spec-row">
                <dt>${t("specLicense")}</dt>
                <dd>${item.licenseShort[activeLang]}</dd>
              </div>
            </dl>

            <ul class="feature-checklist">${featuresHtml}</ul>
          </div>
        </div>

        <!-- TIER 2: Hairline-Separated Shared Download & Watch Bridge -->
        <div class="showcase-action-bridge">
          <div class="bridge-links-col">
            <div class="download-secondary-links">
              <a href="${item.releaseUrl}" target="_blank" rel="noopener">${t("releasePage")}</a>
              <a href="${item.repoUrl}" target="_blank" rel="noopener">${t("repoPage")}</a>
            </div>
          </div>

          <div class="download-actions-primary">
            <a class="btn-download-zip" href="${item.directZipUrl}" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true">
                <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 19h16"/>
              </svg>
              <span>${t("directDownloadZip")} · ${item.zipSize}</span>
            </a>
            <button type="button" class="btn-secondary-outline" data-open-video="${item.videoId}">
              <span>▶</span>
              <span>${t("watchVideo")}</span>
            </button>
          </div>
        </div>

        <!-- TIER 3: Large Cinematic Official Video Showcase -->
        <div class="showcase-tier-video">
          <button type="button" class="flagship-video-stage" data-open-video="${item.videoId}" data-tilt-3d data-tilt-max="6" aria-label="${t("watchVideo")} — ${item.videoTitle}">
            <img src="https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg" alt="${item.videoTitle} video thumbnail" referrerpolicy="no-referrer">
            <span class="video-stage-scrim" aria-hidden="true"></span>
            <span class="play-button" aria-hidden="true">▶</span>
            <span class="video-duration-label">${t("watchVideo").toUpperCase()}</span>
          </button>

          <div class="flagship-video-copy">
            <span class="spotlight-kicker">${t("videoShowcaseTag")}</span>
            <h4>${item.videoTitle}</h4>
            <p>${item.videoDescription[activeLang]}</p>

            <details class="install-accordion">
              <summary>${t("installSummary")}</summary>
              <ol class="install-steps">${stepsHtml}</ol>
              <p class="install-license">${item.licenseNote[activeLang]}</p>
            </details>
          </div>
        </div>
      </article>
    `;
  }).join("");

  bind3DCoverControls();
  initSubtle3DTilt(container);
}

function bind3DCoverControls() {
  document.querySelectorAll("[data-toggle-orbit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggleOrbit;
      orbitState[id] = !orbitState[id];
      const card = document.querySelector(`[data-cover-3d="${id}"]`);
      if (card) {
        card.classList.toggle("is-orbiting", orbitState[id]);
        if (!orbitState[id]) {
          card.style.transform = "rotateY(0deg) rotateX(0deg)";
        }
      }
      btn.classList.toggle("is-active", orbitState[id]);
      btn.querySelector("span").textContent = orbitState[id]
        ? t("orbitOn")
        : t("orbitOff");
    });
  });

  document.querySelectorAll("[data-zoom-cover]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = INSTRUMENTS_CATALOG.find((i) => i.id === btn.dataset.zoomCover);
      if (item) {
        openLightbox(
          [
            {
              src: item.coverImage,
              categoryLabel: `${item.title} · ${item.version}`,
              caption: item.coverAlt
            }
          ],
          0
        );
      }
    });
  });

  document.querySelectorAll("[data-cover-3d]").forEach((card) => {
    const id = card.dataset.cover3d;
    const stage = card.closest(".mini-3d-stage");
    const sheen = card.querySelector(".showcase-3d-sheen");

    const openCoverZoom = () => {
      const item = INSTRUMENTS_CATALOG.find((i) => i.id === id);
      if (item) {
        openLightbox(
          [
            {
              src: item.coverImage,
              categoryLabel: `${item.title} · ${item.version}`,
              caption: item.coverAlt
            }
          ],
          0
        );
      }
    };

    card.addEventListener("click", openCoverZoom);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCoverZoom();
      }
    });

    if (stage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let rafId = null;
      stage.addEventListener("pointermove", (e) => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          const rect = stage.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          const rotateY = (x - 0.5) * 34;
          const rotateX = (0.5 - y) * 24;
          card.style.transform = `rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) translateZ(10px)`;
          if (sheen) {
            sheen.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
            sheen.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
          }
          rafId = null;
        });
      });

      stage.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    }
  });
}

/* ============================================================================
   RENDER: ALL 7 YOUTUBE VIDEOS (LEAD HORIZONTAL + BALANCED 2-COLUMN 3D CARDS)
   ============================================================================ */
function renderVideos() {
  const filterBarEl = document.getElementById("videoFilterBar");
  const gridEl = document.getElementById("videoGrid");
  if (!filterBarEl || !gridEl) return;

  const devCount = VIDEOS_CATALOG.filter((v) => v.category === "development").length;
  const musicCount = VIDEOS_CATALOG.filter((v) => v.category === "music").length;

  const tabs = [
    { key: "all", label: t("filterAllVideos"), count: VIDEOS_CATALOG.length },
    { key: "development", label: t("filterInstruments"), count: devCount },
    { key: "music", label: t("filterNotation"), count: musicCount }
  ];

  filterBarEl.innerHTML = tabs
    .map(
      (tab) => `
      <button type="button" role="tab" aria-selected="${activeVideoFilter === tab.key}" class="filter-tab ${activeVideoFilter === tab.key ? "is-active" : ""}" data-video-filter="${tab.key}">
        <span>${tab.label}</span>
        <span class="filter-count">${tab.count}</span>
      </button>
    `
    )
    .join("");

  filterBarEl.querySelectorAll("[data-video-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeVideoFilter = btn.dataset.videoFilter;
      renderVideos();
    });
  });

  const visibleVideos =
    activeVideoFilter === "all"
      ? VIDEOS_CATALOG
      : VIDEOS_CATALOG.filter((v) => v.category === activeVideoFilter);

  gridEl.innerHTML = visibleVideos
    .map((video) => {
      const catLabel =
        video.category === "development" ? t("catDevelopment") : t("catNotation");
      return `
        <article class="video-card-wide" data-video="${video.id}" data-category="${video.category}" data-tilt-3d data-tilt-max="7">
          <button class="video-thumb" type="button" data-open-video="${video.id}" aria-label="${t("watchVideo")} — ${video.title}">
            <img src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg" alt="${video.title} thumbnail" loading="lazy" referrerpolicy="no-referrer">
            <span class="video-thumb-scrim" aria-hidden="true"></span>
            <span class="play-button" aria-hidden="true">▶</span>
            <span class="video-duration-label">${t("watchVideo").toUpperCase()}</span>
          </button>
          <div class="video-info">
            <span class="video-category">${catLabel}</span>
            <h4>${video.title}</h4>
            <p>${video.description[activeLang]}</p>
            <div class="video-card-footer">
              <button type="button" class="video-play-text" data-open-video="${video.id}">
                <span>▶</span>
                <span>${t("watchVideo")}</span>
              </button>
              <a href="https://youtu.be/${video.id}" target="_blank" rel="noopener">${t("watchYoutube")}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  initSubtle3DTilt(gridEl);
}

/* ============================================================================
   RENDER: CATEGORIZED PHOTO GALLERY + LIGHTBOX
   ============================================================================ */
function getGalleryCategoryLabel(cat) {
  if (cat === "stage") return t("galStage");
  if (cat === "portraits") return t("galPortraits");
  return t("galAll");
}

function renderGallery() {
  const filterBarEl = document.getElementById("galleryFilterBar");
  const gridEl = document.getElementById("galleryGrid");
  if (!filterBarEl || !gridEl) return;

  const counts = {
    all: GALLERY_ITEMS.length,
    stage: GALLERY_ITEMS.filter((g) => g.category === "stage").length,
    portraits: GALLERY_ITEMS.filter((g) => g.category === "portraits").length
  };

  const tabs = [
    { key: "all", label: t("galAll"), count: counts.all },
    { key: "stage", label: t("galStage"), count: counts.stage },
    { key: "portraits", label: t("galPortraits"), count: counts.portraits }
  ];

  filterBarEl.innerHTML = tabs
    .map(
      (tab) => `
      <button type="button" role="tab" aria-selected="${activeGalleryFilter === tab.key}" class="filter-tab ${activeGalleryFilter === tab.key ? "is-active" : ""}" data-gallery-filter="${tab.key}">
        <span>${tab.label}</span>
        <span class="filter-count">${tab.count}</span>
      </button>
    `
    )
    .join("");

  filterBarEl.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGalleryFilter = btn.dataset.galleryFilter;
      renderGallery();
    });
  });

  const filtered =
    activeGalleryFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeGalleryFilter);

  gridEl.innerHTML = filtered
    .map((item, idx) => {
      const classes = ["gallery-item"];
      if (activeGalleryFilter === "all" && item.layout === "wide") {
        classes.push("is-wide");
      }
      const catLabel = getGalleryCategoryLabel(item.category);
      const caption = item.title[activeLang];
      return `
        <button type="button" class="${classes.join(" ")}" data-gallery-idx="${idx}" data-tilt-3d data-tilt-max="7" aria-label="View ${caption}">
          <img src="${item.src}" alt="${caption}" loading="lazy" referrerpolicy="no-referrer">
          <span class="gallery-scrim">
            <span class="gallery-item-cat">${catLabel}</span>
            <span class="gallery-item-title">${caption}</span>
          </span>
        </button>
      `;
    })
    .join("");

  gridEl.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.galleryIdx);
      const itemsForModal = filtered.map((item) => ({
        src: item.src,
        categoryLabel: getGalleryCategoryLabel(item.category),
        caption: item.title[activeLang]
      }));
      openLightbox(itemsForModal, idx);
    });
  });

  initSubtle3DTilt(gridEl);
}

/* ============================================================================
   CINEMA VIDEO MODAL (WITH PREV / NEXT PLAYLIST)
   ============================================================================ */
const videoModal = document.getElementById("videoModal");
const modalPlayer = document.getElementById("modalPlayer");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalYtLink = document.getElementById("modalYtLink");

function openVideoById(videoId) {
  const index = VIDEOS_CATALOG.findIndex((v) => v.id === videoId);
  activeModalVideoIndex = index >= 0 ? index : 0;
  loadModalVideo(activeModalVideoIndex);
  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function loadModalVideo(index) {
  const video = VIDEOS_CATALOG[index];
  if (!video) return;
  modalCategory.textContent =
    video.category === "development" ? t("catDevelopment") : t("catNotation");
  modalTitle.textContent = video.title;
  modalYtLink.href = `https://youtu.be/${video.id}`;
  modalPlayer.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0" title="${video.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
}

function closeVideo() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  modalPlayer.innerHTML = "";
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeVideo);
videoModal.querySelector("[data-close-modal]").addEventListener("click", closeVideo);
document.getElementById("modalPrev").addEventListener("click", () => {
  activeModalVideoIndex =
    (activeModalVideoIndex - 1 + VIDEOS_CATALOG.length) % VIDEOS_CATALOG.length;
  loadModalVideo(activeModalVideoIndex);
});
document.getElementById("modalNext").addEventListener("click", () => {
  activeModalVideoIndex = (activeModalVideoIndex + 1) % VIDEOS_CATALOG.length;
  loadModalVideo(activeModalVideoIndex);
});

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open-video]");
  if (trigger) {
    e.preventDefault();
    openVideoById(trigger.dataset.openVideo);
  }
});

/* ============================================================================
   GALLERY & COVER LIGHTBOX MODAL
   ============================================================================ */
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxPrevBtn = document.getElementById("lightboxPrev");
const lightboxNextBtn = document.getElementById("lightboxNext");

function openLightbox(items, index) {
  activeLightboxItems = items;
  activeLightboxIndex = index;
  updateLightboxView();
  lightboxModal.classList.add("open");
  lightboxModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function updateLightboxView() {
  const current = activeLightboxItems[activeLightboxIndex];
  if (!current) return;
  lightboxImage.src = current.src;
  lightboxImage.alt = current.caption;
  lightboxCaption.textContent = current.caption;
  lightboxCategory.textContent = current.categoryLabel;
  const pad = (n) => String(n).padStart(2, "0");
  lightboxCounter.textContent = `${pad(activeLightboxIndex + 1)} / ${pad(activeLightboxItems.length)}`;
  const multi = activeLightboxItems.length > 1;
  lightboxPrevBtn.style.visibility = multi ? "visible" : "hidden";
  lightboxNextBtn.style.visibility = multi ? "visible" : "hidden";
}

function closeLightbox() {
  lightboxModal.classList.remove("open");
  lightboxModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightboxModal.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);
lightboxPrevBtn.addEventListener("click", () => {
  if (activeLightboxItems.length < 2) return;
  activeLightboxIndex =
    (activeLightboxIndex - 1 + activeLightboxItems.length) % activeLightboxItems.length;
  updateLightboxView();
});
lightboxNextBtn.addEventListener("click", () => {
  if (activeLightboxItems.length < 2) return;
  activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxItems.length;
  updateLightboxView();
});

document.addEventListener("keydown", (e) => {
  if (videoModal.classList.contains("open")) {
    if (e.key === "Escape") closeVideo();
    if (e.key === "ArrowLeft") document.getElementById("modalPrev").click();
    if (e.key === "ArrowRight") document.getElementById("modalNext").click();
    return;
  }
  if (lightboxModal.classList.contains("open")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lightboxPrevBtn.click();
    if (e.key === "ArrowRight") lightboxNextBtn.click();
  }
});

/* ============================================================================
   LIGHTWEIGHT 3D POINTER TILT ENGINE
   ============================================================================ */
function initSubtle3DTilt(root = document) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  root.querySelectorAll("[data-tilt-3d]").forEach((el) => {
    if (el.dataset.tiltBound === "1") return;
    el.dataset.tiltBound = "1";
    const maxTilt = Number(el.dataset.tiltMax) || 7;
    let rafId = null;

    el.addEventListener("pointermove", (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * maxTilt;
        const ry = (x - 0.5) * maxTilt;
        el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        rafId = null;
      });
    });

    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

/* ============================================================================
   BILINGUAL LANGUAGE SWITCHER, MOBILE NAV & SCROLL SPY
   ============================================================================ */
const languageButton = document.getElementById("languageToggle");
const nav = document.getElementById("mainNav");
const menuButton = document.getElementById("menuToggle");

function setLanguage(lang) {
  activeLang = lang === "de" ? "de" : "en";
  document.documentElement.lang = activeLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (COPY[activeLang][key]) {
      el.innerHTML = COPY[activeLang][key];
    }
  });

  languageButton.textContent = activeLang === "en" ? "DE" : "EN";
  languageButton.setAttribute(
    "aria-label",
    activeLang === "en" ? "Switch to German" : "Switch to English"
  );

  renderInstruments();
  renderVideos();
  renderGallery();

  try {
    localStorage.setItem("gn-language", activeLang);
  } catch (_e) {
    // Ignore storage errors in private contexts
  }
}

languageButton.addEventListener("click", () => {
  setLanguage(activeLang === "en" ? "de" : "en");
});

menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Active section highlight in navigation
const navLinks = Array.from(nav.querySelectorAll("a[href^='#']"));
const observedSections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length > 0) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  observedSections.forEach((section) => spy.observe(section));
}

// Initialize Year, Language & 3D Tilt
document.getElementById("year").textContent = new Date().getFullYear();

let savedLang = "en";
try {
  if (localStorage.getItem("gn-language") === "de") {
    savedLang = "de";
  }
} catch (_e) {
  savedLang = "en";
}

setLanguage(savedLang);
initSubtle3DTilt(document);
