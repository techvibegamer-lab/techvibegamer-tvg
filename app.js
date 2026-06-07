/* ==========================================================================
   TECHVIBE GAMER - INTERACTIVE APP ENGINE
   ========================================================================== */

// ==========================================
// SEED DATA
// ==========================================

const SEED_DOWNLOADS = [
  {
    id: 'dl-1',
    title: 'Iris Shaders Ultra',
    version: '1.20.1 - 1.21.x',
    category: 'Shaders',
    shortDesc: 'A modern shaders mod for Minecraft compatible with OptiFine shader packs but with 3x higher framerates.',
    longDesc: 'Iris is a modern open-source Minecraft shaders mod for Fabric and Quilt, designed to be fast, customizable, and compatible with existing shaderpacks. It utilizes cutting-edge optimization techniques to render stunning visual effects with a fraction of the performance overhead of legacy alternatives.',
    features: ['Up to 140% FPS increase compared to legacy engines', 'Perfect shadow maps and volumetric lighting', 'Seamless Fabric & Quilt loader integration', 'Instantly toggle shaders with a single keybind (K)'],
    steps: [
      'Download and install the Fabric Installer for your Minecraft version.',
      'Download the Iris Shaders .jar file from our secure panel.',
      'Place the downloaded .jar file in your Minecraft "mods" folder.',
      'Launch Minecraft using the Fabric Profile and enjoy ultra graphics!'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?auto=format&fit=crop&q=80&w=600',
    size: '4.8 MB',
    author: 'IrisTeam',
    updatedDate: '2026-05-15',
    verified: true,
    securityChecked: true,
    comments: [
      { id: 101, user: 'OptiFan', text: 'Stunning FPS boost! Replaced Optifine completely on my Ryzen rig.', rating: 5, date: '2026-06-03' },
      { id: 102, user: 'CreeperHunter', text: 'Works like a charm in 1.21. Highly recommended with Complementary Shaders.', rating: 5, date: '2026-06-05' }
    ]
  },
  {
    id: 'dl-2',
    title: 'Faithful 32x HD Texture Pack',
    version: '1.21.0',
    category: 'Resource Packs',
    shortDesc: 'The classic double-resolution Minecraft resource pack that stays strictly true to original Minecraft textures.',
    longDesc: 'Faithful is one of the most famous and longest-running resource packs in Minecraft history. It doubles the default resolution of blocks, items, and entities from 16x16 to 32x32, creating a crisp, cleaner look while strictly preserving the game\'s nostalgic aesthetic and art direction.',
    features: ['Crisp 32x32 texture resolutions', 'Every default vanilla block meticulously upscaled', 'Minimal performance impact - ideal for lower-end PCs', 'Fully updated for current version blocks, including Trial Chambers'],
    steps: [
      'Download the Faithful 32x resource pack .zip file.',
      'Open Minecraft and go to Options > Resource Packs.',
      'Click "Open Pack Folder" and drag the downloaded .zip file into it.',
      'Hover over Faithful in the list, click the arrow pointing right, and press Done!'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600',
    size: '18.2 MB',
    author: 'Vattic & Community',
    updatedDate: '2026-05-28',
    verified: true,
    securityChecked: true,
    comments: [
      { id: 201, user: 'BuilderBob', text: 'Perfect. Keeps the original feel but takes away the pixel noise.', rating: 5, date: '2026-05-29' }
    ]
  },
  {
    id: 'dl-3',
    title: 'RLCraft Modern Hardcore Edition',
    version: '1.12.2 - 1.20.4',
    category: 'Mods',
    shortDesc: 'The legendary modpack focused on pure survival, immersive fantasy, extreme difficulty, and exploration.',
    longDesc: 'RLCraft stands for Real Life Craft. It is currently one of the most challenging survival modpacks available. Featuring over 120 custom integrated mods, RLCraft transforms Minecraft into an unforgiving RPG world of dragons, thirst trackers, temperature physics, deadly dungeons, and completely rebalanced weapon/armor systems.',
    features: ['Thirst and heat/cold body temperature mechanics', 'Dynamic skill tree systems and unlocking perks', 'Dozens of custom generated structures and multi-level boss dungeons', 'Dangerous mythical creatures including Dragons, Sirens, and Sea Monsters'],
    steps: [
      'Install CurseForge or Prism Launcher (highly recommended).',
      'Search for "RLCraft" in the Modpack Browse tab.',
      'Click install and let the application automatically allocate RAM (at least 6GB recommended).',
      'Hit play and prepare to die... many, many times!'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    size: '235 MB',
    author: 'Shivaxi',
    updatedDate: '2026-06-01',
    verified: true,
    securityChecked: true,
    comments: [
      { id: 301, user: 'NoobGamer', text: 'I died 50 times in 10 minutes. 10/10 best modpack ever.', rating: 5, date: '2026-06-02' }
    ]
  },
  {
    id: 'dl-4',
    title: 'Sildurs Vibrant Shaders v1.50',
    version: '1.16.5 - 1.21.x',
    category: 'Shaders',
    shortDesc: 'Stunning volumetric lighting, wind effects, water reflections and customized color profiles.',
    longDesc: 'Sildurs Vibrant Shaders is a complete overhaul of Minecraft\'s graphics system. It adds high quality shadows, dynamic colored lighting, realistic water reflections, realistic sky colors, and lush, swaying grass and leaves, while remaining highly configurable to fit any computer tier from Lite to Extreme.',
    features: ['Volumetric fog, god-rays, and customized skyboxes', 'Ultra-realistic water shader with refractions, depth, and waves', 'Motion blur, depth of field (DoF), and lens flare options', 'Comprehensive settings panel to toggle individual performance heavy features'],
    steps: [
      'Install OptiFine or Iris Shaders mod first.',
      'Download Sildurs Vibrant Shaders pack (.zip).',
      'Open Minecraft, navigate to Video Settings > Shaders.',
      'Click "Shader Folders", paste the .zip there, select Sildurs, and click apply.'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
    size: '1.2 MB',
    author: 'Sildur',
    updatedDate: '2026-04-20',
    verified: true,
    securityChecked: true,
    comments: []
  },
  {
    id: 'dl-5',
    title: 'SkyBlock Infinite Worlds Map',
    version: '1.21.0',
    category: 'Maps',
    shortDesc: 'A revolutionary SkyBlock experience featuring custom islands, custom advancement paths, and infinite void mechanics.',
    longDesc: 'SkyBlock Infinite Worlds takes the classic floating island survival game and adapts it for the latest Minecraft mechanics. It includes automated trading posts, localized sky events, custom item synthesis, and built-in quests that guide you from a single tree to a massive fully-automated sky base.',
    features: ['Over 15 distinct themed islands to discover and bridge to', 'Custom quest book with over 100 challenges', 'Automated sky-generator blocks for customized ore and resource harvesting', 'Optimized for singleplayer and multiplayer co-op sessions'],
    steps: [
      'Download the Skyblock Infinite Worlds Map zip file.',
      'Press Win+R, type "%appdata%/.minecraft/saves" and press enter.',
      'Extract the downloaded folder directly into your "saves" directory.',
      'Open Minecraft, select Singleplayer, and launch your new world!'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600',
    size: '12.4 MB',
    author: 'TechvibeBuilds',
    updatedDate: '2026-05-10',
    verified: true,
    securityChecked: true,
    comments: []
  }
];

const SEED_LAUNCHERS = [
  {
    id: 'launch-1',
    name: 'Prism Launcher',
    type: 'Open Source / Premium',
    description: 'A powerful, custom launcher for Minecraft that allows you to manage multiple instances, download modpacks, and customize mods directly.',
    features: ['Independently manage multiple isolated game profiles', 'Direct search and install for CurseForge, Modrinth, and FTB modpacks', 'Extremely lightweight, zero telemetry, fast loading times', 'Advanced Java arguments tuning & global variables'],
    officialUrl: 'https://prismlauncher.org',
    thumbnail: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'launch-2',
    name: 'CurseForge Desktop App',
    type: 'Official Community Launcher',
    description: 'The standard and most massive hub for installing and updating modpacks, resource packs, and custom maps with active developer support.',
    features: ['One-click installer for thousands of popular modpacks', 'Direct support and monetization avenues for creator communities', 'Integrated addon management and auto-updating', 'Built-in overlay system for guides and recipes'],
    officialUrl: 'https://download.curseforge.com',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'launch-3',
    name: 'Feather Client',
    type: 'Optimization & PvP Client',
    description: 'A premium-focused custom launcher packed with pre-installed PvP, optimization, and utility mods, complete with custom voice-chat networks.',
    features: ['Preloaded with essential mods: HUD, keystrokes, mini-maps, armor status', 'Built-in offline and custom server voice-chat mechanics', 'Extremely fluid modern design with high FPS enhancement presets', 'Seamless server sharing features for close friends'],
    officialUrl: 'https://feathermc.com',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400'
  }
];

const SEED_GUIDES = [
  {
    id: 'guide-1',
    title: 'How to Install Minecraft Shaders: Step-by-Step Tutorial (1.21+)',
    author: 'Techvibe Admin',
    date: 'June 5, 2026',
    category: 'Tutorials',
    readTime: '6 min read',
    summary: 'A comprehensive, modern guide on enhancing your Minecraft visuals using Iris Shaders or OptiFine for the latest 1.21 Tricky Trials update.',
    content: `Minecraft is an incredibly charming game, but its default blocky, flat lighting can look outdated. Shaders completely transform the game with volumetric clouds, realistic water reflections, wind-swept leaves, and breathtaking sunsets. Today, we're showing you how to install them with absolute ease.

### Step 1: Choosing Your Shader Loader
You have two primary options:
1. **Iris Shaders (Recommended):** Modern, highly optimized, offering significantly higher frame rates and built-in Fabric compatibility.
2. **OptiFine:** The classic graphics optimizer with a wide feature set, but slower rendering speeds on newer versions.

In this guide, we strongly recommend Iris due to its superior performance on modern hardware.

### Step 2: Downloading the Loader and Mods
Head over to our **Downloads section** and grab:
- The **Iris Shaders Installer** (or Fabric Loader + Iris Mod).
- A shaderpack of your choice (e.g., Sildurs Vibrant or Complementary).

### Step 3: Running the Installer
1. Double-click the Iris Installer ".jar" file.
2. Select your desired Minecraft version (e.g., 1.21).
3. Select "Iris installation" (which installs both Fabric and Iris).
4. Click "Install".

### Step 4: Putting Shaders in Place
Once installed, open your Minecraft launcher and launch the newly created "Iris & Fabric" profile. Click on "Options -> Video Settings -> Shaders..." and click the "Open Shaders Folder" button. Drag and drop your downloaded shader ".zip" files directly inside. Highlight the shader in the menu, hit apply, and jump into your world to see the mindblowing difference!`,
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'guide-2',
    title: 'Optimizing Minecraft FPS: The Ultimate 2026 Low-End PC Guide',
    author: 'ModderX',
    date: 'May 28, 2026',
    category: 'Optimization',
    readTime: '8 min read',
    summary: 'Are you getting stuttering, low FPS, or memory leaks? Learn the best performance mods and hidden settings to maximize your frame rate.',
    content: `If you are running Minecraft on a laptop or an older system, you've likely suffered from stuttering frame rates. Thankfully, open-source performance modders have completely re-engineered Minecraft's engine to run smoothly even on basic hardware.

### The Holy Trinity of Optimization Mods (Fabric)
Using the Fabric loader, you can stack several mods together for jaw-dropping performance gains:
- **Sodium:** Replaces Minecraft's chunk rendering pipeline entirely. Can triple your FPS.
- **Lithium:** Optimizes physical interactions, chunk loading, and entity AI without changing gameplay mechanics.
- **FerriteCore:** Greatly reduces RAM usage, ideal if you have 8GB or less of system memory.

### Ideal In-Game Settings for Maximum FPS
If mods aren't an option, or you want to squeeze out every drop of power:
1. **Simulation Distance:** Set this to 5 or 6 chunks. This drastically reduces CPU load.
2. **Render Distance:** Keep this under 10 chunks.
3. **Graphics:** Set to "Fast" to disable transparent leaves and high-intensity ambient occlusion.
4. **Max Framerate:** Set this to match your monitor's refresh rate (e.g., 60Hz or 144Hz) to reduce GPU stress and stuttering.`,
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'guide-3',
    title: 'Minecraft 1.21 "Tricky Trials" Update: Everything You Need to Know',
    author: 'Techvibe News',
    date: 'May 14, 2026',
    category: 'Updates',
    readTime: '5 min read',
    summary: 'Explore the newly released Trial Chambers, the deadly Breeze mob, the revolutionary Mace weapon, and how to conquer the ominous trials.',
    content: `The Tricky Trials update is officially live! Mojang has focused heavily on combat encounters, procedural challenges, and unique automated crafting blocks. Here is the ultimate breakdown of what is waiting for you in your survival worlds.

### 1. The Trial Chambers
These are massive, procedurally generated subterranean structures built primarily from copper and tuff blocks. They are packed with traps, hidden chests, and Trial Spawners that adjust their difficulty based on how many players enter the chamber.

### 2. The Breeze & The Bogged
- **The Breeze:** This wind-charged mob leaps rapidly around cells, shooting wind projectiles that deal kinetic damage, blast you backward, and trigger redstone blocks!
- **The Bogged:** A new skeleton variant covered in moss and mushrooms that shoots poison-tipped arrows. Bring milk buckets!

### 3. The Mace: The Ultimate Weapon
By acquiring a **Heavy Core** from Trial Spawner rewards and crafting it with a **Breeze Rod**, you obtain the Mace. This weapon scales its damage exponentially based on your falling distance. Land a strike from high altitude, and you can one-shot Wardens!`,
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600'
  }
];

// ==========================================
// APP STATE MANAGER
// ==========================================

class App {
  constructor() {
    this.downloads = this.loadData('techvibe_downloads', SEED_DOWNLOADS);
    this.guides = this.loadData('techvibe_guides', SEED_GUIDES);
    this.launchers = SEED_LAUNCHERS;

    this.activeCategory = 'All';
    this.searchQuery = '';
    this.currentView = 'home';
    this.activeDownloadId = null;
    this.activeGuideId = null;

    // Secure Download states
    this.isDownloading = false;
    this.downloadProgress = 0;
    this.downloadTimeLeft = 5;
    this.downloadReady = false;
    this.downloadTimer = null;

    // System security logs feed
    this.adminActiveTab = 'analytics';
    this.systemLogs = [
      { time: '21:01:22', text: 'Local secure sandbox environment established.', type: 'info' },
      { time: '21:02:15', text: 'Device LocalStorage sync connection online.', type: 'success' },
      { time: '21:03:04', text: 'Integrity scan passed: 0 vulnerabilities found.', type: 'success' }
    ];

    // Temp Upload state
    this.tempDownloadBase64 = '';
    this.tempGuideBase64 = '';

    this.init();
  }

  loadData(key, fallback) {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return fallback;
      }
    }
    return fallback;
  }

  saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  init() {
    // SPA Routing / Nav event bindings
    window.addEventListener('hashchange', () => this.handleRouting());
    
    // Bind navigation buttons and custom clicks
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetView = link.getAttribute('data-view');
        if (targetView) {
          // Drawer close if open
          document.getElementById('mobile-menu-drawer').classList.add('hidden');
        }
      });
    });

    // Mobile Hamburger Toggle
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      const drawer = document.getElementById('mobile-menu-drawer');
      drawer.classList.toggle('hidden');
    });

    // Bind Search Input
    const searchInput = document.getElementById('downloads-search');
    searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this.renderDownloadsList();
    });

    // Form: Contact Support Ticketing
    document.getElementById('contact-form').addEventListener('submit', (e) => this.handleContactSubmit(e));

    // Admin Panel tabs bindings
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        this.switchAdminTab(tab);
      });
    });

    // Admin Base64 file loaders
    document.getElementById('dl-form-file').addEventListener('change', (e) => this.handleImageLoad(e, 'download'));
    document.getElementById('guide-form-file').addEventListener('change', (e) => this.handleImageLoad(e, 'guide'));

    // Admin Forms Submit
    document.getElementById('admin-add-download-form').addEventListener('submit', (e) => this.handleCreateDownload(e));
    document.getElementById('admin-add-guide-form').addEventListener('submit', (e) => this.handleCreateGuide(e));

    // Admin Log Clear
    document.getElementById('admin-clear-logs').addEventListener('click', () => {
      this.systemLogs = [{ time: this.getCurrentTimeStr(), text: 'Log buffer cleared by system operator.', type: 'info' }];
      this.renderAdminLogs();
    });

    // Policies popups
    document.getElementById('footer-privacy-btn').addEventListener('click', (e) => {
      e.preventDefault();
      alert("Privacy Policy:\nTechvibe Gamer respects user data, tracks zero browser cookies outside of general settings, and secures download logs anonymously.");
    });
    document.getElementById('footer-disclaimer-btn').addEventListener('click', (e) => {
      e.preventDefault();
      alert("Mod Disclaimer:\nTechvibe Gamer is an independent enthusiast hub. We have absolutely no affiliation with Mojang AB, Microsoft Corporation, or any official launcher frameworks.");
    });

    // Start logs ticker background simulator
    this.startLogsTicker();

    // Trigger first routing
    this.handleRouting();
    lucide.createIcons();
  }

  handleRouting() {
    const hash = window.location.hash || '#home';
    const view = hash.split('/')[0].replace('#', '');
    
    this.currentView = view;
    
    // Check dynamic detail sub-routes (e.g. #downloads/dl-1)
    const subRoute = hash.split('/');
    if (view === 'downloads' && subRoute.length > 1) {
      this.activeDownloadId = subRoute[1];
      this.currentView = 'download-detail';
    } else if (view === 'guides' && subRoute.length > 1) {
      this.activeGuideId = subRoute[1];
      this.currentView = 'guide-detail';
    }

    // Toggle active classes on sections
    document.querySelectorAll('.view-section').forEach(sect => {
      sect.classList.add('hidden');
    });

    const targetSectionId = `view-${this.currentView}`;
    const targetSection = document.getElementById(targetSectionId);
    if (targetSection) {
      targetSection.classList.remove('hidden');
    }

    // Update Nav active style
    this.updateActiveNavLinks();

    // Render contents specific to active view
    this.renderViewContent();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateActiveNavLinks() {
    const activeView = (this.currentView === 'download-detail') ? 'downloads' : 
                       (this.currentView === 'guide-detail') ? 'guides' : this.currentView;

    // Desktop
    document.querySelectorAll('#desktop-nav .nav-link').forEach(link => {
      const linkView = link.getAttribute('data-view');
      if (linkView === activeView) {
        link.className = "nav-link px-4 py-2 rounded-md text-sm font-semibold tracking-wide text-neon-green bg-neon-green/10 border-b-2 border-neon-green transition-all duration-200";
      } else {
        link.className = "nav-link px-4 py-2 rounded-md text-sm font-semibold tracking-wide text-gray-300 hover:text-neon-green hover:bg-gray-800/40 transition-all duration-200";
      }
    });

    // Mobile
    document.querySelectorAll('#mobile-menu-drawer .mobile-nav-link').forEach(link => {
      const linkView = link.getAttribute('data-view');
      if (linkView === activeView) {
        link.className = "mobile-nav-link block px-4 py-3 rounded-lg text-base font-bold text-neon-green bg-neon-green/10 border-l-4 border-neon-green transition-all";
      } else {
        link.className = "mobile-nav-link block px-4 py-3 rounded-lg text-base font-bold text-gray-300 hover:bg-gray-800 transition-all";
      }
    });
  }

  renderViewContent() {
    switch (this.currentView) {
      case 'home':
        this.renderHomeFeatured();
        break;
      case 'downloads':
        this.renderDownloadsCategories();
        this.renderDownloadsList();
        break;
      case 'download-detail':
        this.renderDownloadDetail();
        break;
      case 'launchers':
        this.renderLaunchersList();
        break;
      case 'guides':
        this.renderGuidesList();
        break;
      case 'guide-detail':
        this.renderGuideDetail();
        break;
      case 'admin':
        this.renderAdminView();
        break;
    }
    lucide.createIcons();
  }

  // ==========================================
  // HOME PAGE RENDERING
  // ==========================================
  
  renderHomeFeatured() {
    // Render featured downloads (first 3)
    const containerDls = document.getElementById('home-featured-downloads');
    containerDls.innerHTML = this.downloads.slice(0, 3).map(item => this.createDownloadCardHtml(item)).join('');

    // Render featured guides (first 3)
    const containerGuides = document.getElementById('home-featured-guides');
    containerGuides.innerHTML = this.guides.slice(0, 3).map(item => this.createGuideCardHtml(item)).join('');

    // Render launchers (all 3)
    const containerLaunchers = document.getElementById('home-featured-launchers');
    containerLaunchers.innerHTML = this.launchers.map(item => this.createLauncherCardHtml(item)).join('');
  }

  createDownloadCardHtml(item) {
    return `
      <div class="group bg-[#11141e] rounded-2xl border border-gray-800 hover:border-neon-green/30 transition-all duration-300 overflow-hidden flex flex-col justify-between card-zoom-container">
        <div class="relative h-48 overflow-hidden bg-gray-950">
          <img src="${item.thumbnail}" alt="${item.title}" class="w-full h-full object-cover card-zoom-img" onerror="this.src='https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600'">
          <div class="absolute inset-0 bg-gradient-to-t from-[#11141e] to-transparent"></div>
          <span class="absolute top-4 left-4 bg-neon-green/90 text-black text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md">
            ${item.category}
          </span>
          <span class="absolute bottom-4 right-4 bg-gray-950/80 text-gray-300 text-xs font-semibold px-2 py-0.5 rounded">
            v${item.version}
          </span>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs text-gray-500 font-bold tracking-wide">Developer: ${item.author}</span>
              <span class="text-neon-green font-bold text-xs uppercase tracking-widest flex items-center space-x-1">
                <span class="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></span>
                <span>Secure Release</span>
              </span>
            </div>
            <h3 class="text-xl font-bold text-white group-hover:text-neon-green transition-colors mb-2">
              ${item.title}
            </h3>
            <p class="text-gray-400 text-sm line-clamp-3">
              ${item.shortDesc}
            </p>
          </div>

          <div class="mt-6 pt-4 border-t border-gray-800/60 flex items-center justify-between">
            <div class="flex items-center space-x-1.5 text-xs text-gray-500 font-semibold">
              <i data-lucide="shield-check" class="w-4 h-4 text-neon-green"></i>
              <span>Verified Sandbox</span>
            </div>
            <a href="#downloads/${item.id}" class="px-4 py-2 rounded-lg bg-gray-800 text-neon-green font-bold text-xs hover:bg-neon-green hover:text-black transition-all">
              Get Details
            </a>
          </div>
        </div>
      </div>
    `;
  }

  createGuideCardHtml(guide) {
    return `
      <article class="group bg-[#11141e] rounded-2xl overflow-hidden border border-gray-800 hover:border-mc-cyan/30 transition-all duration-300 flex flex-col justify-between">
        <div class="relative h-48 overflow-hidden bg-gray-950">
          <img src="${guide.thumbnail}" alt="${guide.title}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'">
          <div class="absolute inset-0 bg-gradient-to-t from-[#11141e] to-transparent"></div>
          <span class="absolute top-4 left-4 bg-mc-cyan text-black text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md">
            ${guide.category}
          </span>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center space-x-2 text-xs text-gray-500 font-semibold mb-3">
              <span>By ${guide.author}</span>
              <span>•</span>
              <span>${guide.date}</span>
            </div>
            <h3 class="text-lg font-bold text-white group-hover:text-mc-cyan transition-colors mb-2 line-clamp-2">
              ${guide.title}
            </h3>
            <p class="text-gray-400 text-sm line-clamp-3">
              ${guide.summary}
            </p>
          </div>

          <div class="mt-6 pt-4 border-t border-gray-800/60 flex items-center justify-between">
            <span class="text-xs text-gray-500 font-bold">${guide.readTime}</span>
            <a href="#guides/${guide.id}" class="text-mc-cyan font-extrabold text-xs hover:underline flex items-center space-x-1">
              <span>Read Full Article</span>
              <span class="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  createLauncherCardHtml(item) {
    return `
      <div class="bg-[#121622] rounded-2xl border border-gray-800/80 p-6 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
        <div>
          <div class="w-12 h-12 rounded-xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center text-neon-green mb-4">
            <i data-lucide="cpu" class="w-6 h-6"></i>
          </div>
          <span class="text-xs bg-gray-800 text-neon-green font-bold px-2 py-0.5 rounded-full">
            ${item.type}
          </span>
          <h3 class="text-xl font-bold text-white mt-3 mb-2">${item.name}</h3>
          <p class="text-gray-400 text-sm mb-4 line-clamp-3">${item.description}</p>
          
          <ul class="space-y-1.5 text-xs text-gray-500 font-semibold mb-6">
            ${item.features.slice(0, 3).map(f => `
              <li class="flex items-center space-x-2">
                <span class="text-neon-green">✔</span>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <a href="${item.officialUrl}" target="_blank" rel="noopener noreferrer" class="w-full text-center py-2.5 rounded-lg bg-gray-800 text-white hover:bg-neon-green hover:text-black font-bold text-sm transition-all flex items-center justify-center space-x-2">
          <span>Visit Official Site</span>
          <i data-lucide="external-link" class="w-4 h-4"></i>
        </a>
      </div>
    `;
  }

  // ==========================================
  // DOWNLOADS PAGE & DIRECTORY
  // ==========================================

  renderDownloadsCategories() {
    const container = document.getElementById('downloads-categories');
    const categories = ['All', 'Mods', 'Resource Packs', 'Shaders', 'Maps', 'Clients'];
    
    container.innerHTML = categories.map(cat => `
      <button class="px-5 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all ${
        this.activeCategory === cat
          ? 'bg-neon-green text-black shadow-lg shadow-neon-green/20'
          : 'bg-gray-900 text-gray-300 border border-gray-800 hover:border-gray-700'
      }" onclick="app.filterCategory('${cat}')">
        ${cat}
      </button>
    `).join('');
  }

  filterCategory(cat) {
    this.activeCategory = cat;
    this.renderDownloadsCategories();
    this.renderDownloadsList();
  }

  renderDownloadsList() {
    const container = document.getElementById('downloads-list');
    
    // Filter logic
    const filtered = this.downloads.filter(item => {
      const matchSearch = item.title.toLowerCase().includes(this.searchQuery.toLowerCase()) || 
                          item.shortDesc.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchCat = this.activeCategory === 'All' || item.category === this.activeCategory;
      return matchSearch && matchCat;
    });

    if (filtered.length > 0) {
      container.innerHTML = filtered.map(item => this.createDownloadCardHtml(item)).join('');
    } else {
      container.innerHTML = `
        <div class="col-span-full text-center py-20 bg-gray-950/40 rounded-3xl border border-gray-900">
          <i data-lucide="alert-triangle" class="w-16 h-16 text-gray-700 mx-auto mb-4"></i>
          <p class="text-xl font-bold text-gray-400">No downloads match your filter criteria.</p>
          <button onclick="app.resetDownloadsFilter()" class="mt-4 px-4 py-2 bg-neon-green text-black font-bold rounded-lg text-xs">
            Reset Filters
          </button>
        </div>
      `;
    }
    lucide.createIcons();
  }

  resetDownloadsFilter() {
    this.searchQuery = '';
    this.activeCategory = 'All';
    document.getElementById('downloads-search').value = '';
    this.renderDownloadsCategories();
    this.renderDownloadsList();
  }

  // ==========================================
  // DOWNLOAD DETAIL VIEW
  // ==========================================

  renderDownloadDetail() {
    const container = document.getElementById('download-detail-container');
    const item = this.downloads.find(d => d.id === this.activeDownloadId);

    if (!item) {
      container.innerHTML = `
        <div class="col-span-full text-center py-10">
          <p class="text-xl font-bold">Requested resource was not registered.</p>
          <a href="#downloads" class="mt-4 inline-block text-neon-green underline">Back to Directory</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <!-- Left Column: Details, Steps, Features, Comments -->
      <div class="lg:col-span-8 space-y-8">
        
        <!-- Main Description -->
        <div class="bg-[#11141e] rounded-3xl border border-gray-800 p-6 sm:p-8">
          <div class="relative aspect-video rounded-2xl overflow-hidden bg-gray-950 mb-6 border border-gray-800">
            <img src="${item.thumbnail}" alt="${item.title}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600'">
          </div>
          <h1 class="text-3xl font-black text-white uppercase tracking-wider mb-4">${item.title}</h1>
          <p class="text-gray-300 leading-relaxed text-base">${item.longDesc}</p>
        </div>

        <!-- Features Checklist -->
        <div class="bg-[#11141e] rounded-3xl border border-gray-800 p-6 sm:p-8">
          <h3 class="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center space-x-2">
            <span class="text-neon-green">■</span>
            <span>Highlighted Features</span>
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${item.features.map(f => `
              <div class="flex items-start space-x-3 text-gray-300">
                <i data-lucide="check-square" class="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5"></i>
                <span class="text-sm">${f}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Installation Protocol -->
        <div class="bg-[#11141e] rounded-3xl border border-gray-800 p-6 sm:p-8">
          <h3 class="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center space-x-2">
            <span class="text-neon-green">■</span>
            <span>Installation Protocol</span>
          </h3>
          <div class="space-y-4">
            ${item.steps.map((step, idx) => `
              <div class="flex items-start space-x-4 bg-gray-950/40 p-4 rounded-xl border border-gray-900">
                <div class="w-8 h-8 rounded-lg bg-neon-green/10 text-neon-green font-extrabold flex items-center justify-center flex-shrink-0">
                  ${idx + 1}
                </div>
                <p class="text-gray-300 text-sm leading-relaxed pt-1">${step}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Reviews/Feedback Board -->
        <div class="bg-[#11141e] rounded-3xl border border-gray-800 p-6 sm:p-8">
          <h3 class="text-xl font-bold text-white uppercase tracking-wide mb-6">
            Community Feedback (${item.comments ? item.comments.length : 0})
          </h3>

          <!-- Form to submit comment -->
          <form id="comment-form" class="space-y-4 mb-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Nickname</label>
                <input type="text" id="comm-name" required placeholder="e.g. DiamondCreeper" class="w-full bg-gray-950 border border-gray-800 focus:border-neon-green rounded-xl px-4 py-3 text-white text-sm focus:outline-none">
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Experience Rating</label>
                <select id="comm-rating" class="w-full bg-gray-950 border border-gray-800 focus:border-neon-green rounded-xl px-4 py-3 text-white text-sm focus:outline-none">
                  <option value="5">★★★★★ (Excellent)</option>
                  <option value="4">★★★★☆ (Highly Compatible)</option>
                  <option value="3">★★★☆☆ (Standard)</option>
                  <option value="2">★★☆☆☆ (Minor Issues)</option>
                  <option value="1">★☆☆☆☆ (Failed to Launch)</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Feedback & Review</label>
              <textarea id="comm-text" required rows="3" placeholder="Share your setup details, FPS results, or bugs discovered..." class="w-full bg-gray-950 border border-gray-800 focus:border-neon-green rounded-xl px-4 py-3 text-white text-sm focus:outline-none"></textarea>
            </div>
            <button type="submit" class="px-6 py-3 rounded-lg bg-neon-green text-black font-extrabold text-sm tracking-wide hover:bg-emerald-400 transition-all">
              Publish Feedback
            </button>
          </form>

          <!-- Feedback Feed -->
          <div class="space-y-4" id="comments-feed">
            ${item.comments && item.comments.length > 0 
              ? item.comments.map(comm => `
                <div class="bg-gray-950/40 p-5 rounded-2xl border border-gray-900/60">
                  <div class="flex justify-between items-start mb-2">
                    <div>
                      <span class="font-bold text-white block text-sm">${comm.user}</span>
                      <span class="text-xs text-gray-500">${comm.date}</span>
                    </div>
                    <span class="text-yellow-400 text-xs font-bold">
                      ${'★'.repeat(comm.rating)}${'☆'.repeat(5 - comm.rating)}
                    </span>
                  </div>
                  <p class="text-gray-300 text-sm leading-relaxed">${comm.text}</p>
                </div>
              `).join('')
              : `
                <div class="text-center text-gray-500 py-8 border border-dashed border-gray-800 rounded-2xl bg-gray-950/20">
                  <p class="text-sm font-semibold">No community reviews loaded for this instance.</p>
                  <p class="text-xs text-gray-600 mt-1">Submit your performance notes above to start the device log.</p>
                </div>
              `
            }
          </div>
        </div>
      </div>

      <!-- Right Column: Secure Download Action Box -->
      <div class="lg:col-span-4 space-y-6">
        
        <!-- SECURE DOCK -->
        <div class="bg-gradient-to-br from-gray-900 to-gray-950 rounded-3xl border border-neon-green/20 p-6 text-center shadow-2xl relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-neon-green to-mc-cyan"></div>

          <h3 class="text-lg font-black text-white uppercase tracking-wider mb-2">Secure Link Gateway</h3>
          <p class="text-xs text-gray-400 mb-6">Files checked against key loggers, ransomware, and client-integrity flaws.</p>

          <div class="space-y-3 mb-6 text-left bg-[#131722] p-4 rounded-xl border border-gray-800">
            <div class="flex justify-between text-xs">
              <span class="text-gray-500 font-bold">File Name:</span>
              <span class="text-gray-300 font-mono truncate max-w-[150px]">${item.title.replace(/\s+/g, '_')}.zip</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-500 font-bold">Archive Size:</span>
              <span class="text-gray-300 font-semibold">${item.size}</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-500 font-bold">Encryption Check:</span>
              <span class="text-neon-green font-mono text-[10px] font-bold">SHA-256 SECURED</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-500 font-bold">Release Build:</span>
              <span class="text-gray-300 font-semibold">v${item.version}</span>
            </div>
          </div>

          <!-- Dynamic Download Action Area -->
          <div id="secure-download-action-area">
            <button onclick="app.startSecureDownload()" class="w-full py-4 rounded-xl glow-btn-green font-extrabold text-base uppercase tracking-wider flex items-center justify-center space-x-2">
              <i data-lucide="shield" class="w-5 h-5"></i>
              <span>Get Secure Link</span>
            </button>
          </div>
        </div>

        <!-- Repository Specs -->
        <div class="bg-[#11141e] rounded-3xl border border-gray-800 p-6 space-y-4">
          <h3 class="text-sm font-black text-gray-400 uppercase tracking-widest">Repository Specs</h3>
          
          <div class="space-y-2.5 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-500">Publisher:</span>
              <span class="text-white font-semibold">${item.author}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Latest Build Update:</span>
              <span class="text-white font-semibold">${item.updatedDate}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Compatible Core:</span>
              <span class="text-white font-semibold">Fabric / Forge / Iris</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Security Check:</span>
              <span class="text-neon-green font-bold flex items-center space-x-1">
                <i data-lucide="shield-check" class="w-4 h-4"></i>
                <span>100% Passed</span>
              </span>
            </div>
          </div>
        </div>

        <!-- Security lock description -->
        <div class="bg-gray-950/60 border border-gray-900 rounded-3xl p-6 text-center space-y-3">
          <div class="w-10 h-10 rounded-full bg-neon-green/10 text-neon-green mx-auto flex items-center justify-center shield-pulse">
            <i data-lucide="shield-alert" class="w-5 h-5"></i>
          </div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Techvibe Safety Lock</h4>
          <p class="text-[11px] text-gray-500 leading-relaxed">
            All linked uploads are parsed by an automated multi-stage sandbox analysis array. This guarantees that files stay free of malicious injections, background keyloggers, and client-spoof components.
          </p>
        </div>

      </div>
    `;

    // Bind comments submit
    document.getElementById('comment-form').addEventListener('submit', (e) => this.handleCommentSubmit(e));
    lucide.createIcons();
  }

  // Countdown Simulator Logic
  startSecureDownload() {
    if (this.isDownloading) return;
    
    this.isDownloading = true;
    this.downloadProgress = 0;
    this.downloadTimeLeft = 5;
    this.downloadReady = false;

    this.updateSecureDownloadUI();

    this.downloadTimer = setInterval(() => {
      this.downloadTimeLeft--;
      this.downloadProgress += 20;

      if (this.downloadTimeLeft <= 0) {
        clearInterval(this.downloadTimer);
        this.isDownloading = false;
        this.downloadReady = true;
        this.downloadProgress = 100;
        
        // Log telemetry
        this.logSystemAction(`Secure scan completed for ${this.activeDownloadId}. File hash verified. Mirror path released.`, 'success');
      }

      this.updateSecureDownloadUI();
    }, 1000);
  }

  updateSecureDownloadUI() {
    const container = document.getElementById('secure-download-action-area');
    if (!container) return;

    if (this.isDownloading) {
      container.innerHTML = `
        <div class="space-y-3 text-left">
          <div class="flex justify-between text-xs text-neon-green font-bold uppercase tracking-wider">
            <span>Scanning Client Mirror...</span>
            <span>${this.downloadTimeLeft}s left</span>
          </div>
          <div class="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-neon-green to-mc-cyan transition-all duration-1000" style="width: ${this.downloadProgress}%"></div>
          </div>
          <p class="text-[10px] text-gray-500 italic text-center">Connecting with cloud CDN mirrors... Please hold.</p>
        </div>
      `;
    } else if (this.downloadReady) {
      container.innerHTML = `
        <div class="space-y-4">
          <div class="p-3 bg-neon-green/10 border border-neon-green/20 rounded-xl text-neon-green text-xs font-bold flex items-center justify-center space-x-2">
            <i data-lucide="shield-check" class="w-4 h-4"></i>
            <span>✔ Secure Scan Complete: Pack Certified</span>
          </div>
          <button onclick="app.triggerDirectDownload()" class="w-full py-4 rounded-xl bg-gradient-to-r from-mc-cyan to-neon-green text-black font-black text-base uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-mc-cyan/20 flex items-center justify-center space-x-2">
            <i data-lucide="zap" class="w-5 h-5"></i>
            <span>Direct Download Now</span>
          </button>
          <button onclick="app.resetSecureDownload()" class="text-xs text-gray-500 hover:text-white underline mt-2">
            Reset Gateway
          </button>
        </div>
      `;
      lucide.createIcons();
    }
  }

  triggerDirectDownload() {
    alert("Your secure download has initiated successfully! This client references verification pathways for safety.");
  }

  resetSecureDownload() {
    this.downloadReady = false;
    this.isDownloading = false;
    this.downloadProgress = 0;
    this.downloadTimeLeft = 5;
    if (this.downloadTimer) clearInterval(this.downloadTimer);
    
    this.renderDownloadDetail();
  }

  handleCommentSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('comm-name').value.trim();
    const rating = Number(document.getElementById('comm-rating').value);
    const text = document.getElementById('comm-text').value.trim();

    if (!name || !text) return;

    const itemIdx = this.downloads.findIndex(d => d.id === this.activeDownloadId);
    if (itemIdx === -1) return;

    const newComment = {
      id: Date.now(),
      user: name,
      text: text,
      rating: rating,
      date: new Date().toISOString().split('T')[0]
    };

    if (!this.downloads[itemIdx].comments) {
      this.downloads[itemIdx].comments = [];
    }
    
    this.downloads[itemIdx].comments.unshift(newComment);
    this.saveData('techvibe_downloads', this.downloads);

    // Reset Form
    document.getElementById('comm-name').value = '';
    document.getElementById('comm-text').value = '';

    // Re-render
    this.renderDownloadDetail();
    this.logSystemAction(`New comment posted on ${this.activeDownloadId} by user: ${name}`, 'info');
  }

  // ==========================================
  // LAUNCHERS PAGE RENDERING
  // ==========================================

  renderLaunchersList() {
    const container = document.getElementById('launchers-list');
    container.innerHTML = this.launchers.map(item => `
      <div class="bg-[#11141e] rounded-3xl border border-gray-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8">
        <!-- Thumbnail -->
        <div class="lg:col-span-4 relative aspect-video lg:aspect-auto rounded-2xl overflow-hidden bg-gray-950 border border-gray-900">
          <img src="${item.thumbnail}" alt="${item.name}" class="w-full h-full object-cover">
        </div>

        <!-- Info Body -->
        <div class="lg:col-span-8 flex flex-col justify-between space-y-6">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="text-xs font-bold px-2.5 py-1 rounded bg-neon-green/10 text-neon-green border border-neon-green/20 uppercase tracking-widest">
                ${item.type}
              </span>
              <span class="text-xs font-bold px-2.5 py-1 rounded bg-mc-cyan/10 text-mc-cyan border border-mc-cyan/20 uppercase tracking-widest">
                Security Cleared
              </span>
            </div>
            <h3 class="text-2xl font-black text-white uppercase tracking-wide">${item.name}</h3>
            <p class="text-gray-300 text-sm leading-relaxed mt-2">${item.description}</p>
          </div>

          <!-- Features lists -->
          <div>
            <h4 class="text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-2">Primary Integration Capabilities</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${item.features.map(feat => `
                <div class="flex items-center space-x-2 text-sm text-gray-400">
                  <span class="text-neon-green font-bold">✔</span>
                  <span>${feat}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-gray-900 flex flex-wrap gap-4">
            <a href="${item.officialUrl}" target="_blank" rel="noopener noreferrer" class="px-6 py-3 rounded-xl bg-neon-green text-black font-extrabold text-xs tracking-wider uppercase hover:bg-emerald-400 transition-all flex items-center space-x-2">
              <span>Visit Official Portal</span>
              <i data-lucide="external-link" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================
  // GUIDES PAGE & ARTICLES
  // ==========================================

  renderGuidesList() {
    const container = document.getElementById('guides-list');
    container.innerHTML = this.guides.map(item => this.createGuideCardHtml(item)).join('');
  }

  renderGuideDetail() {
    const container = document.getElementById('guide-detail-container');
    const guide = this.guides.find(g => g.id === this.activeGuideId);

    if (!guide) {
      container.innerHTML = `
        <div class="text-center py-10">
          <p class="text-xl font-bold">Requested article was not found.</p>
          <a href="#guides" class="mt-4 inline-block text-mc-cyan underline">Back to Directory</a>
        </div>
      `;
      return;
    }

    // Dynamic paragraph compiler
    const paragraphsHtml = guide.content.split('\n\n').map(p => {
      if (p.startsWith('###')) {
        return `<h3 class="text-xl font-bold text-white pt-4 text-mc-cyan uppercase tracking-wide">${p.replace('###', '').trim()}</h3>`;
      }
      if (p.startsWith('##')) {
        return `<h2 class="text-2xl font-black text-white pt-6 text-neon-green uppercase tracking-wider">${p.replace('##', '').trim()}</h2>`;
      }
      if (p.startsWith('-')) {
        return `
          <ul class="list-disc pl-6 space-y-2 text-gray-300">
            ${p.split('\n').map(li => `<li>${li.replace('-', '').trim()}</li>`).join('')}
          </ul>
        `;
      }
      return `<p class="leading-relaxed text-gray-300">${p}</p>`;
    }).join('');

    container.innerHTML = `
      <div class="space-y-3">
        <span class="bg-mc-cyan/20 text-mc-cyan border border-mc-cyan/30 text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-md">
          ${guide.category}
        </span>
        <h1 class="text-3xl sm:text-5xl font-black text-white leading-tight uppercase">${guide.title}</h1>
        <div class="flex items-center space-x-3 text-sm text-gray-400">
          <span class="text-white font-semibold">Author: ${guide.author}</span>
          <span>•</span>
          <span>${guide.date}</span>
          <span>•</span>
          <span>${guide.readTime}</span>
        </div>
      </div>

      <div class="relative aspect-video rounded-3xl overflow-hidden bg-gray-950 border border-gray-800">
        <img src="${guide.thumbnail}" alt="${guide.title}" class="w-full h-full object-cover">
      </div>

      <p class="text-lg text-neon-green font-medium leading-relaxed italic border-l-2 border-neon-green pl-4 py-1">
        "${guide.summary}"
      </p>

      <div class="text-gray-300 space-y-6 leading-relaxed text-base pt-4 border-t border-gray-900">
        ${paragraphsHtml}
      </div>

      <!-- Support footer box -->
      <div class="mt-16 bg-gray-950 p-8 rounded-3xl border border-gray-800 text-center">
        <h3 class="text-lg font-bold text-white mb-2">Need more personalized guidance?</h3>
        <p class="text-gray-400 text-sm mb-4">Our moderators and creators are active daily on our support ticketing panel.</p>
        <a href="#contact" class="px-5 py-2.5 rounded-lg bg-mc-cyan text-black font-extrabold text-xs tracking-wider inline-block">
          Launch Support Request
        </a>
      </div>
    `;
  }

  // ==========================================
  // CONTACT & SUPPORT SUBMIT
  // ==========================================

  handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;

    if (!name || !email || !subject || !message) return;

    // Show success overlay
    const overlay = document.getElementById('contact-success-overlay');
    overlay.classList.remove('hidden');

    this.logSystemAction(`Support ticket logged successfully. Subject: "${subject}" by ${name} (${email})`, 'success');

    // Reset forms
    setTimeout(() => {
      overlay.classList.add('hidden');
      document.getElementById('contact-form').reset();
    }, 4000);
  }

  // ==========================================
  // ADMIN PANEL LOGIC
  // ==========================================

  switchAdminTab(tab) {
    this.adminActiveTab = tab;
    
    // Toggle active button style
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
      const btnTab = btn.getAttribute('data-tab');
      if (btnTab === this.adminActiveTab) {
        btn.className = "admin-tab-btn px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all bg-neon-green text-black shadow-lg shadow-neon-green/20";
      } else {
        btn.className = "admin-tab-btn px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all bg-gray-900 text-gray-400 border border-gray-800 hover:text-white";
      }
    });

    // Toggle active contents
    document.querySelectorAll('.admin-tab-content').forEach(cont => {
      cont.classList.add('hidden');
    });
    
    const activeContent = document.getElementById(`admin-tab-${this.adminActiveTab}`);
    if (activeContent) {
      activeContent.classList.remove('hidden');
    }

    this.renderAdminView();
  }

  renderAdminView() {
    // Render Stats counts
    document.getElementById('admin-stats-downloads').innerText = `${this.downloads.length} Assets`;
    document.getElementById('admin-stats-guides').innerText = `${this.guides.length} Articles`;

    if (this.adminActiveTab === 'downloads') {
      this.renderAdminDownloadsTable();
    } else if (this.adminActiveTab === 'guides') {
      this.renderAdminGuidesList();
    } else if (this.adminActiveTab === 'logs') {
      this.renderAdminLogs();
    }
  }

  renderAdminDownloadsTable() {
    const tbody = document.getElementById('admin-downloads-table');
    tbody.innerHTML = this.downloads.map(item => `
      <tr class="hover:bg-gray-950/20">
        <td class="py-4 pr-4 flex items-center space-x-3">
          <img src="${item.thumbnail}" alt="" class="w-10 h-10 rounded object-cover" onerror="this.src='https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600'">
          <span class="font-bold text-white">${item.title}</span>
        </td>
        <td class="py-4 px-4 text-neon-green font-mono text-xs">${item.category}</td>
        <td class="py-4 px-4 font-semibold">${item.version}</td>
        <td class="py-4 px-4 font-semibold text-neon-green flex items-center space-x-1 mt-3">
          <i data-lucide="shield-check" class="w-4 h-4"></i>
          <span>Secure Audit</span>
        </td>
        <td class="py-4 pl-4 text-right">
          <button onclick="app.handleDeleteDownload('${item.id}')" class="px-3 py-1.5 rounded bg-red-500/10 text-red-500 border border-red-500/20 text-xs font-bold hover:bg-red-500 hover:text-black transition-all">
            Delete
          </button>
        </td>
      </tr>
    `).join('');
    lucide.createIcons();
  }

  handleDeleteDownload(id) {
    const item = this.downloads.find(d => d.id === id);
    if (!item) return;

    if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
      this.downloads = this.downloads.filter(d => d.id !== id);
      this.saveData('techvibe_downloads', this.downloads);
      this.renderAdminDownloadsTable();
      this.logSystemAction(`Removed download instance ID: ${id} ("${item.title}")`, 'warning');
      alert("Asset deleted successfully.");
    }
  }

  renderAdminGuidesList() {
    const container = document.getElementById('admin-guides-list');
    container.innerHTML = this.guides.map(guide => `
      <div class="p-4 bg-gray-950/60 rounded-2xl border border-gray-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div class="flex items-center space-x-4">
          <img src="${guide.thumbnail}" alt="" class="w-16 h-12 rounded object-cover" onerror="this.src='https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'">
          <div>
            <span class="text-xs text-mc-cyan font-bold uppercase tracking-wider block">${guide.category}</span>
            <span class="font-bold text-white block text-sm sm:text-base">${guide.title}</span>
            <span class="text-xs text-gray-500">By ${guide.author} • ${guide.date}</span>
          </div>
        </div>
        <button onclick="app.handleDeleteGuide('${guide.id}')" class="px-4 py-2 rounded bg-red-500/10 text-red-500 border border-red-500/20 text-xs font-bold hover:bg-red-500 hover:text-black transition-all">
          Archive
        </button>
      </div>
    `).join('');
  }

  handleDeleteGuide(id) {
    const guide = this.guides.find(g => g.id === id);
    if (!guide) return;

    if (confirm(`Are you sure you want to permanently delete article "${guide.title}"?`)) {
      this.guides = this.guides.filter(g => g.id !== id);
      this.saveData('techvibe_guides', this.guides);
      this.renderAdminGuidesList();
      this.logSystemAction(`Archived article ID: ${id} ("${guide.title}")`, 'warning');
      alert("Article archived successfully.");
    }
  }

  renderAdminLogs() {
    const consoleLogs = document.getElementById('admin-logs-console');
    if (!consoleLogs) return;

    consoleLogs.innerHTML = this.systemLogs.map(log => `
      <div class="flex items-start space-x-3 leading-relaxed">
        <span class="text-gray-600 font-bold">[${log.time}]</span>
        <span class="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
          log.type === 'success' ? 'bg-neon-green/10 text-neon-green' :
          log.type === 'warning' ? 'bg-red-500/10 text-red-400' :
          'bg-cyan-500/10 text-mc-cyan'
        }">
          ${log.type}
        </span>
        <span class="text-gray-300 flex-1">${log.text}</span>
      </div>
    `).join('');

    // Scroll to bottom
    consoleLogs.scrollTop = consoleLogs.scrollHeight;
  }

  logSystemAction(text, type = 'info') {
    const time = this.getCurrentTimeStr();
    this.systemLogs.unshift({ time, text, type });
    if (this.systemLogs.length > 20) {
      this.systemLogs.pop();
    }
    this.renderAdminLogs();
  }

  getCurrentTimeStr() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  }

  // Base64 file converter
  handleImageLoad(e, type) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === 'download') {
        this.tempDownloadBase64 = reader.result;
        const preview = document.getElementById('dl-form-preview-img');
        const container = document.getElementById('dl-form-preview-container');
        preview.src = reader.result;
        container.classList.remove('hidden');
      } else if (type === 'guide') {
        this.tempGuideBase64 = reader.result;
        const preview = document.getElementById('guide-form-preview-img');
        const container = document.getElementById('guide-form-preview-container');
        preview.src = reader.result;
        container.classList.remove('hidden');
      }
    };
    reader.readAsDataURL(file);
  }

  // Submit Handler: Add Download
  handleCreateDownload(e) {
    e.preventDefault();
    const title = document.getElementById('dl-form-title').value.trim();
    const version = document.getElementById('dl-form-version').value.trim();
    const category = document.getElementById('dl-form-category').value;
    const size = document.getElementById('dl-form-size').value.trim() || '15 MB';
    const author = document.getElementById('dl-form-author').value.trim() || 'Techvibe Creator';
    const shortDesc = document.getElementById('dl-form-shortDesc').value.trim();
    const longDesc = document.getElementById('dl-form-longDesc').value.trim() || shortDesc;
    const rawFeatures = document.getElementById('dl-form-features').value;
    const rawSteps = document.getElementById('dl-form-steps').value;

    const features = rawFeatures ? rawFeatures.split('\n').filter(f => f.trim()) : ['Highly optimized assets', 'Multi-version compatibility'];
    const steps = rawSteps ? rawSteps.split('\n').filter(s => s.trim()) : ['Download the zip archive', 'Place in corresponding Minecraft folder', 'Restart client'];

    const newDl = {
      id: `dl-${Date.now()}`,
      title,
      version,
      category,
      shortDesc,
      longDesc,
      features,
      steps,
      thumbnail: this.tempDownloadBase64 || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
      size,
      author,
      updatedDate: new Date().toISOString().split('T')[0],
      verified: true,
      securityChecked: true,
      comments: []
    };

    this.downloads.unshift(newDl);
    this.saveData('techvibe_downloads', this.downloads);

    // Reset
    document.getElementById('admin-add-download-form').reset();
    document.getElementById('dl-form-preview-container').classList.add('hidden');
    this.tempDownloadBase64 = '';

    this.renderAdminDownloadsTable();
    this.logSystemAction(`Published download asset: "${title}"`, 'success');
    alert(`Success: "${title}" has been successfully added to downloads!`);
  }

  // Submit Handler: Add Guide
  handleCreateGuide(e) {
    e.preventDefault();
    const title = document.getElementById('guide-form-title').value.trim();
    const category = document.getElementById('guide-form-category').value;
    const readTime = document.getElementById('guide-form-readtime').value.trim() || '5 min read';
    const summary = document.getElementById('guide-form-summary').value.trim();
    const content = document.getElementById('guide-form-content').value.trim();

    const newGuide = {
      id: `guide-${Date.now()}`,
      title,
      author: 'Techvibe Elite',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      category,
      readTime,
      summary,
      content,
      thumbnail: this.tempGuideBase64 || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'
    };

    this.guides.unshift(newGuide);
    this.saveData('techvibe_guides', this.guides);

    // Reset
    document.getElementById('admin-add-guide-form').reset();
    document.getElementById('guide-form-preview-container').classList.add('hidden');
    this.tempGuideBase64 = '';

    this.renderAdminGuidesList();
    this.logSystemAction(`Published guide article: "${title}"`, 'success');
    alert("New article has been successfully published!");
  }

  startLogsTicker() {
    setInterval(() => {
      const actions = [
        { text: 'Sanitization check: Local cache schemas verified cleanly.', type: 'success' },
        { text: 'Active integrity diagnostic: Database cluster local node reporting stable.', type: 'info' },
        { text: 'Heuristics scanner executed successfully on incoming download queries.', type: 'success' },
        { text: 'Client request verified for resource loading.', type: 'info' },
        { text: 'LocalStorage sync completed with client device buffer.', type: 'success' }
      ];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      this.logSystemAction(randomAction.text, randomAction.type);
    }, 20000);
  }
}

// Instantiate App
const app = new App();
window.app = app;
