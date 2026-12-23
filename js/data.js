/* =====================================================================
   LEARN & FUN — site content
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to personalise the site.
   - owner:      your name, intro text and contact details
   - categories: the project groups shown as filters
   - projects:   one entry per project (copy an entry to add a new one).
                 Projects show in the order listed here.
                 Optional fields: date ("2026-05"), level, challenge, learned,
                 links.code / links.demo (show buttons), image,
                 gallery: [{ src, caption }] for real screenshots,
                 play: "snake" or "flappy" puts a playable game on the page,
                 references: [{ src, credit }] for credited inspiration images by others,
                 cover: { photo: true, caption } when the main image is a real photo or screenshot,
                 or cover: { concept: true, caption } for a concept design; concepts: [{ src, caption }] adds more.
   - tracks:     learning roadmaps on the Learning page
   - journal:    "now building" notes on the Learning page (date optional)
   - journey:    areas of work on the About page
   Every value is plain text; the site escapes it before display.
   Images: put a file in /images and set  image: "images/my-photo.jpg".
   Without an image, each project gets a drawn illustration automatically.
   ===================================================================== */

window.SITE = {
  owner: {
    name: "Abdullah",
    initials: "A",
    photo: "",
    role: "Developer, maker and learner",
    intro:
      "LEARN & FUN is where I show what I build: Windows desktop apps in Python and C#, Arduino and ESP32 robots, sensor experiments, websites, stock-market research and study projects.",
    about: [
      "I learn by building. My biggest projects are desktop apps: DeskForge and NEXUS DESKTOP, a Windows 11-inspired customization app with taskbar tweaks, wallpapers and live PSX stock widgets, written in C# and WPF.",
      "Away from the desktop I build robots: an Arduino Uno RC car with Bluetooth control and an ESP32 ultrasonic radar. I also design websites, research Pakistan Stock Exchange dividend stocks in Excel, and plan lessons such as a 10-day robotics course."
    ],
    email: "abdullahispassionate@gmail.com",
    github: "github.com/theimrotaldemon",
    githubUrl: "https://github.com/theimrotaldemon",
    // Optional: fill these in to show them on the Contact page
    linkedin: "", linkedinUrl: "",
    youtube: "", youtubeUrl: "",
    location: "",
    available: "Open to collaborations and new ideas"
  },

  // Visitor stats with GoatCounter (free). Sign up at https://www.goatcounter.com/signup
  // using the code below, then see visits at https://CODE.goatcounter.com. Set to "" to turn off.
  analytics: { goatcounter: "theimrotaldemon" },

  categories: [
    { id: "desktop",   name: "Desktop apps",           blurb: "Windows software in Python, CustomTkinter, C# and WPF." },
    { id: "games",     name: "Games",                  blurb: "Classic arcade games rebuilt in Python." },
    { id: "robotics",  name: "Robotics & electronics", blurb: "ESP32 robots, radar and sensor experiments." },
    { id: "web",       name: "Websites",               blurb: "Showcase sites, galleries and design concepts." },
    { id: "finance",   name: "Financial research",     blurb: "Pakistan Stock Exchange dividend and company research in Excel." },
    { id: "education", name: "Educational work",       blurb: "Syllabus analysis, exam practice, courses and presentations." }
  ],

  projects: [
    /* ---------- Desktop apps ---------- */
    {
      slug: "deskforge",
      title: "DeskForge",
      category: "desktop",
      status: "Main project",
      featured: true,
      summary: "A custom desktop shell for Windows with its own dock, start menu and instant search, built together with Claude.",
      overview:
        "DeskForge replaces the everyday Windows launch experience with a cleaner, modern one. A floating dock holds pinned apps and a search box, a start menu shows pinned apps, the clock and every installed app in A to Z order, and one search box finds apps, settings, files and web results with a preview panel beside them.",
      features: [
        "Floating dock with pinned apps and search",
        "Start menu with pinned apps, clock and date",
        "All-apps list grouped A to Z",
        "Search across apps, settings, files and the web",
        "Preview panel with a one-click Open",
        "Settings, lock, sleep, sign-out, restart and power buttons"
      ],
      tech: ["Windows", "Desktop UI"],
      links: { code: "", demo: "" },
      image: "images/deskforge-start-menu.jpg",
      cover: { photo: true, caption: "Start menu" },
      gallery: [
        { src: "images/deskforge-dock.jpg", caption: "The dock" },
        { src: "images/deskforge-search.jpg", caption: "Search with preview" }
      ]
    },
    {
      slug: "nexus-desktop",
      title: "NEXUS DESKTOP",
      category: "desktop",
      status: "In progress",
      featured: true,
      summary: "A Windows 10 and 11 customization app with a professional Windows 11-inspired interface, live PSX stock widgets and animated wallpapers.",
      overview:
        "NEXUS DESKTOP is my major desktop project. It brings taskbar customization, static and animated wallpapers and Pakistan Stock Exchange widgets together under one dashboard with its own settings system. It is written in C# with WPF, with .NET compatibility planned so it runs well on both Windows 10 and 11.",
      features: [
        "Windows 10 and 11 desktop customization",
        "Professional Windows 11-inspired interface",
        "Taskbar customization",
        "PSX stock market widgets",
        "Static and animated wallpapers",
        "Dashboard and settings system"
      ],
      tech: ["C#", "WPF", ".NET", "Windows"],
      references: [{ src: "images/ref/nexus-desktop.jpg", credit: "PowerToys, Windhawk, Rainmeter: 2026 Customization Stack" }],
      links: { code: "", demo: "" },
      image: "images/concept/nexus-desktop.jpg",
      cover: { concept: true, caption: "Concept design" }
    },
    {
      slug: "student-management-system",
      title: "Student Management System",
      category: "desktop",
      status: "In progress",
      featured: true,
      summary: "Manages student records, usernames, marks and grades. Started as a Python console app and is moving to a CustomTkinter interface.",
      overview:
        "The system stores each student's ID, name, course and age, generates a username, and handles marks entry and grade management. Every input is validated. It began as a Python console program and is being converted to a CustomTkinter desktop app. I also made a presentation about the project.",
      features: [
        "Student IDs, names, courses and ages",
        "Automatic username generation",
        "Marks entry and grade management",
        "Input validation",
        "Console version, now moving to CustomTkinter"
      ],
      tech: ["Python", "CustomTkinter"],
      references: [{ src: "images/ref/student-management-system.jpg", credit: "School Admin Dashboard by Dasha Kobylynska on Dribbble" }],
      links: { code: "", demo: "" },
      image: "images/concept/student-main-window.jpg",
      cover: { concept: true, caption: "Concept design" },
      concepts: [{ src: "images/concept/student-marks-screen.jpg", caption: "Concept design: marks screen" }]
    },
    {
      slug: "expense-tracker",
      title: "Expense Tracker",
      category: "desktop",
      status: "Built",
      featured: false,
      summary: "A CustomTkinter app that logs expenses, finds the highest and lowest and tracks money saved.",
      overview:
        "Each expense gets a description and an amount and is saved to a JSON file, so nothing is lost between sessions. The app picks out the highest and lowest expenses, tracks saved money and keeps extra actions tidy in a three-dot menu.",
      features: [
        "Expense descriptions and amounts",
        "Highest and lowest expenses",
        "Saved-money tracking",
        "JSON data storage",
        "Three-dot menu"
      ],
      tech: ["Python", "CustomTkinter", "JSON"],
      references: [{ src: "images/ref/expense-tracker.jpg", credit: "Neon, Next-Gen Finance Platform" }],
      links: { code: "", demo: "" },
      image: "images/concept/expense-tracker.jpg",
      cover: { concept: true, caption: "Concept design" }
    },
    {
      slug: "agent-agency",
      title: "Agent Agency",
      category: "desktop",
      status: "In progress",
      featured: false,
      summary: "A cyber-themed login and registration app with age validation.",
      overview:
        "Agent Agency is a CustomTkinter sign-in and sign-up app with a cyber look. New users are checked for a valid age, and an SQLite database is being planned to store accounts.",
      features: [
        "Cyber-themed login and registration screens",
        "Age validation",
        "SQLite database planned for accounts",
        "CustomTkinter interface"
      ],
      tech: ["Python", "CustomTkinter", "SQLite"],
      references: [{ src: "images/ref/agent-agency.jpg", credit: "Login/Signup Screens by Vivek Kaklotar on Dribbble" }],
      links: { code: "", demo: "" },
      image: "images/concept/agent-agency.jpg",
      cover: { concept: true, caption: "Concept design" }
    },
    {
      slug: "jarvis-assistant",
      title: "JARVIS AI Assistant",
      category: "desktop",
      status: "Concept",
      featured: false,
      summary: "A personal AI assistant concept with a desktop interface and automation ideas.",
      overview:
        "JARVIS is my concept for a personal assistant on the desktop: a dedicated interface for asking questions and running everyday automations.",
      features: [
        "Personal AI assistant concept",
        "Desktop interface",
        "Assistant functions and automation ideas"
      ],
      tech: ["Python", "Automation"],
      references: [{ src: "images/ref/jarvis-assistant.jpg", credit: "AI Personal Assistant by KeepClaw" }],
      links: { code: "", demo: "" },
      image: "images/jarvis-assistant.jpg"
    },
    {
      slug: "url-mini-browser",
      title: "URL Mini Browser",
      category: "desktop",
      status: "Built",
      featured: false,
      summary: "A small Python desktop browser with URL navigation and a browser-style interface.",
      overview:
        "A lightweight browser written in Python. Type a URL, go, and move around pages in a familiar browser-style window.",
      features: [
        "URL navigation",
        "Browser-style interface",
        "Python desktop application"
      ],
      tech: ["Python"],
      references: [{ src: "images/ref/url-mini-browser.jpg", credit: "BetterWeb Browser" }],
      links: { code: "", demo: "" },
      image: "images/url-mini-browser.jpg"
    },

    /* ---------- Games ---------- */
    {
      slug: "python-flappy-bird",
      title: "Python Flappy Bird",
      category: "games",
      status: "Built",
      featured: false,
      summary: "My Python version of the tap-to-fly arcade game: keep the bird in the air and slip through the gaps between pipes.",
      overview:
        "A Python remake of the classic one-button game. The bird falls under gravity, each tap gives it a lift, and every pair of pipes you pass adds a point.",
      features: [
        "One-button flying with gravity",
        "Endless pipes with gaps to fly through",
        "Score counter"
      ],
      tech: ["Python"],
      links: { code: "", demo: "" },
      image: "images/python-flappy-bird.jpg",
      play: "flappy"
    },
    {
      slug: "python-snake",
      title: "Python Snake",
      category: "games",
      status: "Built",
      featured: false,
      summary: "The classic Snake game in Python: eat the apples, grow longer and don't run into yourself.",
      overview:
        "A Python version of Snake. Steer with the arrow keys, eat apples to grow and score, and the game ends when the snake hits a wall or its own tail.",
      features: [
        "Arrow-key controls",
        "Snake grows with every apple",
        "Score counter and game over"
      ],
      tech: ["Python"],
      links: { code: "", demo: "" },
      image: "images/python-snake.jpg",
      play: "snake"
    },

    /* ---------- Robotics & electronics ---------- */
    {
      slug: "esp32-rc-car",
      title: "Arduino RC Car",
      category: "robotics",
      status: "Built",
      featured: true,
      summary: "A four-wheel robot car built on an Arduino Uno, with a Bluetooth module for wireless control, a horn, lights and obstacle detection.",
      overview:
        "An Arduino Uno drives four TT motors through an L298N motor driver, powered by a three-cell battery pack. A Bluetooth module on the chassis receives the driving commands: forward, backward, left, right and stop, with adjustable speed, a horn and lights. Obstacle detection helps it avoid crashes. A stronger BTS7960 driver is being considered as an upgrade.",
      features: [
        "Wireless control through a Bluetooth module",
        "Forward, backward, left, right and stop",
        "Adjustable speed",
        "Horn, lights and obstacle detection",
        "Four TT motors on an L298N driver",
        "Three-cell battery pack on a clear acrylic chassis"
      ],
      tech: ["Arduino Uno", "Arduino C++", "L298N", "TT motors", "Bluetooth"],
      references: [{ src: "images/ref/esp32-rc-car.jpg", credit: "ESP32 Camera Robot Car Kit by TSCINBUNY" }],
      links: { code: "", demo: "" },
      image: "images/esp32-rc-car-photo.jpg",
      cover: { photo: true, caption: "The real car, built on an Arduino Uno" }
    },
    {
      slug: "ultrasonic-radar",
      title: "Ultrasonic Radar",
      category: "robotics",
      status: "Prototype",
      featured: false,
      summary: "An ESP32 radar that measures distance with an ultrasonic sensor and flags anything closer than 30 cm.",
      overview:
        "An ultrasonic sensor measures distance and the ESP32 raises an alert when something comes within 30 cm. The next step is to mount the sensor on a servo so it sweeps like a real radar.",
      features: [
        "Ultrasonic distance detection",
        "30 cm detection threshold",
        "Servo scanning concept"
      ],
      tech: ["ESP32", "Ultrasonic sensor", "Servo"],
      references: [{ src: "images/ref/ultrasonic-radar.jpg", credit: "Arduino Radar Using Android Mobile App, Hackster.io" }, { src: "images/ref/ultrasonic-radar-2.jpg", credit: "Arduino Radar by Creative NKS" }],
      links: { code: "", demo: "" },
      image: "images/ultrasonic-radar.jpg"
    },
    {
      slug: "sensor-experiments",
      title: "Sensor Experiments",
      category: "robotics",
      status: "Built",
      featured: false,
      summary: "Hands-on experiments with IR, ultrasonic, LEDs, a buzzer and a potentiometer-controlled servo.",
      overview:
        "A series of small circuits to learn how sensors and outputs work together: detecting obstacles with IR, measuring distance with ultrasonic, steering a servo with a potentiometer and building simple sensor-based automation.",
      features: [
        "IR obstacle detection",
        "LEDs and buzzer alerts",
        "Potentiometer-controlled servo",
        "Ultrasonic distance measurement",
        "Sensor-based automation"
      ],
      tech: ["ESP32", "IR sensor", "Ultrasonic sensor", "Servo", "Buzzer"],
      references: [{ src: "images/ref/sensor-experiments.jpg", credit: "ESP32 Obstacle Detection with IR and Ultrasonic Sensors, Cirkit Designer" }],
      links: { code: "", demo: "" },
      image: "images/sensor-experiments.jpg"
    },

    /* ---------- Websites ---------- */
    {
      slug: "nissan-gt-r-website",
      title: "Nissan GT-R Website",
      category: "web",
      status: "Built",
      featured: true,
      summary: "A dark blue neon automotive site with smoke and energy effects.",
      overview:
        "A showcase website for the Nissan GT-R with a dark blue, neon look. Smoke and energy effects give the pages a sense of speed.",
      features: [
        "Dark blue neon design",
        "Smoke and energy effects",
        "Automotive showcase layout"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      links: { code: "", demo: "" },
      image: "images/concept/nissan-gt-r-website.jpg",
      cover: { concept: true, caption: "Concept design" }
    },
    {
      slug: "autoscout-style-website",
      title: "AutoScout-style Website",
      category: "web",
      status: "Built",
      featured: false,
      summary: "A vehicle browsing website that works fully offline.",
      overview:
        "A car marketplace-style site for browsing vehicles, built to run offline without a server.",
      features: [
        "Vehicle browsing",
        "Works offline",
        "Marketplace-style layout"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      links: { code: "", demo: "" },
      image: "images/concept/autoscout-style-website.jpg",
      cover: { concept: true, caption: "Concept design" }
    },
    {
      slug: "aircraft-gallery",
      title: "Aircraft Gallery",
      category: "web",
      status: "Built",
      featured: false,
      summary: "A showcase and gallery of aircraft.",
      overview:
        "A gallery website that presents aircraft in a clean showcase layout.",
      features: [
        "Aircraft showcase",
        "Image gallery"
      ],
      tech: ["HTML", "CSS"],
      links: { code: "", demo: "" },
      image: "images/concept/aircraft-gallery.jpg",
      cover: { concept: true, caption: "Concept design" }
    },
    {
      slug: "signal-news",
      title: "Signal News",
      category: "web",
      status: "Concept",
      featured: false,
      summary: "A news platform design concept based on Figma.",
      overview:
        "Signal News is a design concept for a news platform, worked out from a Figma design.",
      features: [
        "News platform layout",
        "Based on a Figma design"
      ],
      tech: ["Figma", "HTML", "CSS"],
      links: { code: "", demo: "" },
      image: "images/signal-news.jpg"
    },
    {
      slug: "learn-and-fun-portfolio",
      title: "LEARN & FUN Portfolio",
      category: "web",
      status: "Built",
      featured: false,
      summary: "This website: a portfolio of my apps, robotics, ESP32 experiments, websites and study work.",
      overview:
        "Built with plain HTML, CSS and JavaScript and no build step. Every project has its own page, search and filters work instantly, and all content lives in one data file.",
      features: [
        "Search across titles, tools and descriptions",
        "Filters by category, status and technology",
        "A page for every project",
        "Light and dark themes"
      ],
      tech: ["HTML", "CSS", "JavaScript", "SVG"],
      links: { code: "", demo: "" },
      image: "images/learn-and-fun-portfolio.jpg"
    },

    /* ---------- Financial research ---------- */
    {
      slug: "psx-dividend-research",
      title: "PSX Dividend Research Dashboard",
      category: "finance",
      status: "Research",
      featured: true,
      summary: "Research into dividend stocks on the Pakistan Stock Exchange, comparing how consistently companies paid from 2022 to 2026.",
      overview:
        "A study of Pakistan Stock Exchange companies that pay dividends, including Allied Bank and other Pakistani companies. The comparison looks at dividend consistency across 2022 to 2026 and is built in Excel.",
      features: [
        "Dividend-stock research on the PSX",
        "Dividend consistency comparison, 2022 to 2026",
        "Allied Bank and other Pakistani companies",
        "Excel-based comparisons"
      ],
      tech: ["Excel", "PSX", "Research"],
      links: { code: "", demo: "" },
      image: "images/psx-dividend-research.jpg"
    },
    {
      slug: "psx-broker-comparison",
      title: "PSX Broker Comparison",
      category: "finance",
      status: "Research",
      featured: false,
      summary: "A side-by-side comparison of PSX brokers, including ARM/ARN and AKD.",
      overview:
        "A comparison of brokers for investing on the Pakistan Stock Exchange, including ARM/ARN and AKD, set out in Excel.",
      features: [
        "PSX broker comparison",
        "Includes ARM/ARN and AKD",
        "Excel comparison sheets"
      ],
      tech: ["Excel", "PSX", "Research"],
      links: { code: "", demo: "" },
      image: "images/psx-broker-comparison.jpg"
    },
    {
      slug: "fauji-foods-analysis",
      title: "Fauji Foods Company Analysis",
      category: "finance",
      status: "Research",
      featured: false,
      summary: "A company analysis of Fauji Foods, a PSX-listed company.",
      overview:
        "A focused look at Fauji Foods as a Pakistan Stock Exchange company, recorded in Excel alongside my other research.",
      features: [
        "Company analysis",
        "Excel-based research"
      ],
      tech: ["Excel", "PSX", "Research"],
      links: { code: "", demo: "" },
      image: "images/fauji-foods-analysis.jpg"
    },

    /* ---------- Educational work ---------- */
    {
      slug: "o-level-maths-syllabus-mapping",
      title: "O Level Maths Syllabus Mapping",
      category: "education",
      status: "Built",
      featured: false,
      summary: "Matches the O Level Mathematics syllabus to the chapters of Cambridge Mathematics Books 1 to 4 in Excel.",
      overview:
        "A comparison of the O Level Mathematics syllabus with a chapter-by-chapter analysis of Cambridge Mathematics Books 1 to 4. Excel chapter indexes show which chapter covers each syllabus topic.",
      features: [
        "O Level Mathematics syllabus comparison",
        "Cambridge Mathematics Books 1 to 4 chapter analysis",
        "Excel chapter indexes",
        "Syllabus matching"
      ],
      tech: ["Excel", "Mathematics"],
      links: { code: "", demo: "" },
      image: "images/o-level-maths-syllabus-mapping.jpg"
    },
    {
      slug: "maths-exam-preparation",
      title: "Maths Practice and Exam Prep",
      category: "education",
      status: "In progress",
      featured: false,
      summary: "Mathematics practice and examination preparation.",
      overview:
        "Practice work and exam preparation for mathematics, organised around the syllabus mapping.",
      features: [
        "Mathematics practice",
        "Examination preparation"
      ],
      tech: ["Mathematics"],
      links: { code: "", demo: "" },
      image: "images/maths-exam-preparation.jpg"
    },
    {
      slug: "10-day-robotics-course",
      title: "10-Day Robotics Course",
      category: "education",
      status: "Built",
      featured: false,
      summary: "A planned 10-day robotics course with its own presentation.",
      overview:
        "A robotics course planned day by day across ten days, with a presentation to introduce and teach it.",
      features: [
        "10-day course plan",
        "Robotics course presentation"
      ],
      tech: ["Robotics", "Presentation", "Teaching"],
      links: { code: "", demo: "" },
      image: "images/10-day-robotics-course.jpg"
    },
    {
      slug: "weather-forecasting-presentation",
      title: "Weather Forecasting Presentation",
      category: "education",
      status: "Built",
      featured: false,
      summary: "A presentation on how weather forecasting works.",
      overview:
        "An academic presentation explaining weather forecasting.",
      features: [
        "Weather forecasting presentation"
      ],
      tech: ["Presentation"],
      links: { code: "", demo: "" },
      image: "images/weather-forecasting-presentation.jpg"
    }
  ],

  tracks: [
    {
      name: "Python desktop apps",
      note: "From console programs to full interfaces",
      steps: [
        { t: "Console programs", done: true },
        { t: "CustomTkinter interfaces", done: true },
        { t: "Input validation", done: true },
        { t: "JSON data storage", done: true },
        { t: "SQLite databases", done: false }
      ]
    },
    {
      name: "C# and Windows",
      note: "The stack behind NEXUS DESKTOP",
      steps: [
        { t: "C# and WPF interfaces", done: true },
        { t: "Taskbar and wallpaper customization", done: true },
        { t: "Live stock widgets", done: true },
        { t: ".NET compatibility for Windows 10 and 11", done: false }
      ]
    },
    {
      name: "ESP32 and robotics",
      note: "Motors, sensors and wireless control",
      steps: [
        { t: "Sensors, LEDs and buzzers", done: true },
        { t: "Motor drivers and TT motors", done: true },
        { t: "Bluetooth control", done: true },
        { t: "Servo radar scanning", done: false },
        { t: "BTS7960 high-power driver", done: false }
      ]
    },
    {
      name: "Web design",
      note: "From design concepts to working sites",
      steps: [
        { t: "Showcase sites with effects", done: true },
        { t: "Offline browsing sites", done: true },
        { t: "Designs from Figma", done: true },
        { t: "Portfolio with search and filters", done: true }
      ]
    }
  ],

  journal: [
    { date: "", title: "NEXUS DESKTOP", text: "Planning .NET compatibility so it runs smoothly on Windows 10 and 11." },
    { date: "", title: "Student Management System", text: "Moving the console version to a CustomTkinter interface." },
    { date: "", title: "Agent Agency", text: "Planning the SQLite database for user accounts." },
    { date: "", title: "Arduino RC Car", text: "Considering a BTS7960 driver for more motor power." },
    { date: "", title: "Ultrasonic Radar", text: "Adding a servo so the sensor can sweep." }
  ],

  journey: [
    { year: "Desktop", title: "Apps for Windows", text: "Python and CustomTkinter tools, and C# with WPF for NEXUS DESKTOP." },
    { year: "Robotics", title: "Arduino and ESP32 builds", text: "An Arduino RC car, an ESP32 ultrasonic radar and sensor experiments." },
    { year: "Web", title: "Websites", text: "Showcase sites, an offline car browser and design concepts." },
    { year: "Research", title: "Stocks and study", text: "PSX dividend research in Excel and O Level maths planning." }
  ]
};
