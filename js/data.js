// =========================================================
// 1. GROUNDED DATA (100% from Safwan_J_Muhammed.pdf)
// =========================================================
const BRAND_ICONS = {
  "Flutter": { color: "#027DFD", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.3 2L4 12.3l3.1 3.1L20.5 2h-6.2zm0 9.6l-5.5 5.5 3.1 3.1L20.5 11.6h-6.2z"/><path d="M11.9 20.2l3.1 3.1h5.5l-5.8-5.8-2.8 2.7z" fill-opacity="0.65"/></svg>' },
  "Dart": { color: "#0175C2", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.5 5.5L13 3l8 8v7.5L18.5 21H11L3 13V5.5h2.5z" fill-opacity="0.22"/><path d="M6 6h9.5l5.5 5.5V19l-8-8-7-5z"/></svg>' },
  "Riverpod": { color: "#2D8CFF", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16c2.5-3 5-3 7.5 0s5 3 8.5 0"/><path d="M4 10c2.5-3 5-3 7.5 0s5 3 8.5 0"/></svg>' },
  "Firebase": { color: "#F59E0B", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 17.5L8.2 4.2c.2-.8 1.3-.9 1.7-.2L13 9.8l2.8-2.6c.6-.5 1.5-.2 1.7.6L19 17.5 12 21.5 5 17.5z"/></svg>' },
  "Android": { color: "#22C55E", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 16a6 6 0 0 1 12 0H6z"/><path d="M8.5 9.2L6.6 6.2M15.5 9.2l1.9-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' },
  "iOS": { color: "#6366F1", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="3"/><line x1="10" y1="17.5" x2="14" y2="17.5"/></svg>' },
  "Fastlane": { color: "#EC4899", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4.5 13.5h6L9.5 22 19.5 10.5h-6L13 2z"/></svg>' },
  "GitHub Actions": { color: "#2563EB", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"/></svg>' },
  "Git": { color: "#F05032", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M6 8.2v2.3a3.5 3.5 0 0 0 3.5 3.5H12m6-5.8v2.3a3.5 3.5 0 0 1-3.5 3.5H12v1.8"/></svg>' },
  "GitHub": { color: "#7C3AED", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>' },
  "Hive": { color: "#14B8A6", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 19.5 7.5 19.5 16.5 12 21 4.5 16.5 4.5 7.5 12 3"/></svg>' },
  "SQLite": { color: "#0284C7", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/><path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3"/></svg>' },
  "BLoC": { color: "#00B4D8", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><path d="M11 7.5h4.5V13"/></svg>' },
  "Dio": { color: "#10B981", svg: '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>' }
};

const COMMON_STACK_ICON = '<svg class="brand-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 21 8.2 12 13.4 3 8.2 12 3"/><polyline points="3 13 12 18.2 21 13"/></svg>';
const FALLBACK_STACK_COLORS = [
  "#0284C7", "#10B981", "#8B5CF6", "#F59E0B",
  "#EC4899", "#14B8A6", "#6366F1", "#EA580C",
  "#06B6D4", "#E11D48", "#84CC16", "#A855F7"
];

function getStackIconMeta(name) {
  if (BRAND_ICONS[name]) return BRAND_ICONS[name];
  if (name.includes("Dart")) return BRAND_ICONS["Dart"];
  if (name.includes("Android")) return BRAND_ICONS["Android"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0;
  }
  const color = FALLBACK_STACK_COLORS[Math.abs(hash) % FALLBACK_STACK_COLORS.length];
  return { color, svg: COMMON_STACK_ICON };
}

function getStoreLinkIcon(label) {
  if (label === "Play Store") {
    return {
      color: "#16A34A",
      svg: '<svg class="store-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3.6c0-.8.9-1.3 1.6-.9l13.2 7.8c.7.4.7 1.4 0 1.8L6.6 20.1c-.7.4-1.6-.1-1.6-.9V3.6z"/></svg>'
    };
  }
  if (label === "App Store") {
    return {
      color: "#027DFD",
      svg: '<svg class="store-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4L5.5 18.5M12 4l6.5 14.5M7 14.5h10"/></svg>'
    };
  }
  return {
    color: "#7C3AED",
    svg: '<svg class="store-icon w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>'
  };
}

const PROJECT_ACCENTS = {
  "multi-tenant": "#027DFD",
  "fitnessmate": "#10B981",
  "chavara": "#E11D48",
  "smart-campus": "#4F46E5",
  "hoy-vendor": "#7C3AED",
  "thermal-pro": "#D97706",
  "shopper-app": "#0D9488"
};

const PROJECTS = [
  {
    id: "fitnessmate",
    title: "FitnessMate – Fitness App",
    subtitle: "Dual-interface trainer & client fitness platform",
    company: "Technopalatte Solutions LLP",
    period: "Feb 2024 – Jul 2026",
    category: "production",
    categoryLabel: "Production App",
    platform: "Android, iOS",
    status: "Release-ready · Client Testing",
    featured: true,
    description: "A dual-app fitness platform connecting trainers and clients, built with Flutter. Features flexible subscriptions, native Mastercard payment processing, personalized workout plans, and real-time progress tracking.",
    stack: ["Flutter", "Riverpod", "Dio", "GoRouter", "Firebase", "Fastlane"],
    contributions: [
      "Architected core platform features including secure authentication, dynamic onboarding, trainer discovery, real-time revenue dashboards, trainee progress tracking, an interactive feedback chat system, and a custom subscription module.",
      "Integrated secure Mastercard payment processing by bridging native Android and iOS payment SDKs with the Flutter layer.",
      "Implemented OAuth sign-in (Apple & Google) with JWT-based session management for secure, stateless authentication across trainer and client interfaces.",
      "Integrated Firebase Cloud Messaging (FCM) with state-aware payload handling for both foreground and background states, enabling real-time trainer-client engagement notifications.",
      "Configured flavor-based build environments (Dev, Beta, Prod) and automated the full release pipeline using Fastlane, with Firebase Crashlytics, Performance, and Analytics integrated for health monitoring."
    ],
    links: [],
    visualType: "fitness"
  },
  {
    id: "chavara",
    title: "Chavara Matrimony App",
    subtitle: "High-traffic enterprise matrimonial platform",
    company: "Technopalatte Solutions LLP",
    period: "Feb 2024 – Jul 2026",
    category: "production",
    categoryLabel: "Production App",
    platform: "Android, iOS",
    status: "Live · Play Store & App Store",
    featured: false,
    description: "Engineered an enterprise-grade matrimonial platform with Flutter. Prioritised clean code and efficient performance to create a smooth, secure, and intuitive matchmaking experience for users seeking long-term connections.",
    stack: ["Flutter", "Riverpod", "Freezed", "Dio", "Hive", "GoRouter", "Fastlane", "GitHub Actions"],
    contributions: [
      "Engineered core application layers for a high-traffic matrimonial platform, implementing a fully decoupled architecture with Riverpod and Freezed for robust state management and data immutability.",
      "Owned the development of critical, high-traffic features, implementing proper state management to ensure smooth UI performance and responsive layouts that adapt perfectly to all screen sizes.",
      "Streamlined delivery pipelines by managing CI/CD workflows via Fastlane and GitHub Actions, automating build signing, provisioning, and multi-platform store deployments.",
      "Engaged in regular code reviews and ongoing refactoring to improve application stability and ensure a maintainable architecture."
    ],
    links: [
      { label: "Play Store", url: "https://play.google.com/store/apps/details?id=appn.chavaramatrimony" },
      { label: "App Store", url: "https://apps.apple.com/in/app/chavara-christian-matrimony/id1347027907" }
    ],
    visualType: "matrimony"
  },
  {
    id: "smart-campus",
    title: "Smart Campus Application",
    subtitle: "Role-based academic & live bus tracking platform",
    company: "Technopalatte Solutions LLP",
    period: "Feb 2024 – Jul 2026",
    category: "production",
    categoryLabel: "Production App",
    platform: "Android, iOS",
    status: "Live · Play Store & App Store",
    featured: false,
    description: "A comprehensive, role-based campus management platform built with Flutter, designed to streamline academic operations and student transportation. Connects parents, teachers, and staff with a dedicated real-time school bus tracking module.",
    stack: ["Flutter", "Provider", "HTTP", "JWT", "Geolocation", "Camera Integration"],
    contributions: [
      "Took ownership of an early-stage project, integrating Provider for state management and establishing maintainable coding standards to transition the initial build into a stable, production-ready release.",
      "Developed a school bus transportation module leveraging native GPS and camera integration to authenticate driver attendance and accurately log student pickup and drop-off events.",
      "Executed a comprehensive UI redesign ensuring fully responsive layouts across all device sizes, optimizing asset delivery and reducing the final bundle size for improved performance.",
      "Secured multi-role access (Parent, Teacher, Driver) by implementing JWT authentication, and managed end-to-end deployment to both the Apple App Store and Google Play Store."
    ],
    links: [
      { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.topscore.smartcampus" },
      { label: "App Store", url: "https://apps.apple.com/in/app/smart-campus/id6746404807" }
    ],
    visualType: "campus"
  },
  {
    id: "hoy-vendor",
    title: "HOY VENDOR – E-Commerce App",
    subtitle: "Vendor catalog, order & settlement management",
    company: "Oravco Private Limited, Palakkad",
    period: "Nov 2022 – Oct 2023",
    category: "production",
    categoryLabel: "Production App",
    platform: "Android",
    status: "Live · Play Store",
    featured: false,
    description: "Developed and launched the HOY VENDOR e-commerce app on Google Play Store. The app serves vendors with comprehensive tools for managing product listings, orders, and settlements.",
    stack: ["Flutter", "Dart", "REST API", "GetX"],
    contributions: [
      "Developed and launched the full e-commerce vendor application using Flutter and Dart.",
      "Implemented product catalog management, user authentication, and order tracking features.",
      "Built settlement and payment reconciliation workflows for vendor operations.",
      "Integrated RESTful APIs for seamless backend communication and data synchronization."
    ],
    links: [
      { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.hoydao.hoy_vendor" }
    ],
    visualType: "vendor"
  },
  {
    id: "thermal-pro",
    title: "Thermal Pro",
    subtitle: "Cross-platform real-time thermal monitoring package",
    company: "Personal Project · Open Source",
    period: "Flutter Package",
    category: "opensource",
    categoryLabel: "Open Source",
    platform: "Android, iOS",
    status: "GitHub Repository",
    featured: false,
    description: "A Flutter package for real-time device temperature monitoring on Android and iOS. Bridges Android's BatteryManager API and iOS's native ProcessInfo thermal state API, delivering a unified, cross-platform ThermalTrend output.",
    stack: ["Flutter", "Dart", "BatteryManager API", "ProcessInfo API"],
    contributions: [
      "Bridged Android's native BatteryManager API and iOS's ProcessInfo thermal state API into Flutter.",
      "Engineered a unified cross-platform ThermalTrend stream classifying real-time device thermal state as rising, falling, or stable."
    ],
    links: [
      { label: "GitHub", url: "https://github.com/safwanjmuhammed/thermal_pro" }
    ],
    visualType: "thermal"
  },
  {
    id: "shopper-app",
    title: "Shopper App",
    subtitle: "Modular Riverpod & Dio e-commerce showcase",
    company: "Personal Project · Open Source",
    period: "Flutter Showcase",
    category: "opensource",
    categoryLabel: "Open Source",
    platform: "Android, iOS",
    status: "GitHub Repository",
    featured: false,
    description: "A Flutter e-commerce showcase app built with Riverpod and Dio, demonstrating scalable project structure, maintainable layering, and clean state management practices.",
    stack: ["Flutter", "Riverpod", "Dio", "Clean Architecture"],
    contributions: [
      "Structured scalable feature-first layers separating domain, data, and presentation responsibilities.",
      "Demonstrated reactive state management with Riverpod paired with typed Dio networking."
    ],
    links: [
      { label: "GitHub", url: "https://github.com/safwanjmuhammed/shopper_app" }
    ],
    visualType: "shopper"
  },
  {
    id: "multi-tenant",
    title: "Multi-Brand Mobile Architecture",
    subtitle: "Shared Flutter core for multi-brand mobile delivery",
    company: "Enterprise Mobile Platform",
    period: "Jul 2026 – Oct 2026",
    category: "architecture",
    categoryLabel: "Architecture",
    platform: "Android, iOS",
    status: "Enterprise Framework",
    featured: false,
    description: "A shared Flutter architecture enabling multiple brands to ship from a unified codebase with runtime configuration, feature toggles, and shared native Android & iOS capabilities.",
    stack: ["Dart Packages", "Riverpod", "Native Android & iOS"],
    contributions: [
      "Structured reusable Dart packages with strict single-responsibility boundaries for scalable multi-brand delivery.",
      "Implemented runtime configuration and feature toggles alongside shared native Android & iOS integrations.",
      "Revamped existing production features with updated UI and enhanced functionality for live users."
    ],
    links: [],
    visualType: "workspace"
  }
];

const EXPERIENCE = [
  {
    company: "Enterprise Mobile Product",
    role: "Mobile Developer",
    period: "Jul 2026 – Oct 2026",
    project: "Multi-Brand Flutter Platform",
    summary: "Built reusable Flutter packages with runtime brand configuration, feature toggles, and shared native Android & iOS capabilities while revamping live production features.",
    bullets: [
      "Designed reusable Dart package boundaries enabling multiple brands to launch from a single unified codebase.",
      "Integrated shared native Android & iOS capabilities and revamped existing production features for live users."
    ]
  },
  {
    company: "Technopalatte Solutions LLP",
    role: "Software Engineer",
    period: "Feb 2024 – Jul 2026",
    project: "FitnessMate · Chavara Matrimony · Smart Campus",
    summary: "Led architecture, native SDK integration, and automated Play Store / App Store delivery across three major Flutter platforms.",
    bullets: [
      "Built FitnessMate dual-app platform with Riverpod, Mastercard native payment SDK integration, Apple/Google OAuth + JWT, FCM, flavor environments (Dev/Beta/Prod), and Fastlane.",
      "Owned the development of critical, high-traffic features for Chavara Matrimony, implementing proper state management to ensure smooth UI performance and responsive layouts that adapt perfectly to all screen sizes.",
      "Owned Smart Campus end-to-end: Provider state management, native GPS + camera bus tracking module, JWT multi-role access, UI redesign, and bundle optimization."
    ]
  },
  {
    company: "Oravco Private Limited, Palakkad",
    role: "Flutter Developer",
    period: "Nov 2022 – Oct 2023",
    project: "HOY VENDOR – E-Commerce App",
    summary: "Developed and launched the full Android vendor e-commerce application on Google Play Store using Flutter, Dart, GetX, and REST APIs.",
    bullets: [
      "Implemented product catalog management, user authentication, and order tracking flows.",
      "Built settlement and payment reconciliation workflows synchronized with RESTful backend APIs."
    ]
  }
];

const SKILLS = [
  { category: "Languages & Frameworks", items: ["Dart", "Flutter"] },
  { category: "Architecture & Patterns", items: ["Clean Architecture", "MVC", "MVVM"] },
  { category: "State Management", items: ["Riverpod", "BLoC", "GetX", "Provider"] },
  { category: "Networking & Backend", items: ["REST API", "Dio", "HTTP", "Firebase", "JWT"] },
  { category: "Local Storage", items: ["Hive", "SQLite"] },
  { category: "Tools & DevOps", items: ["Git", "GitHub", "Fastlane", "GitHub Actions", "Flavors"] },
  { category: "Testing & Quality", items: ["Unit Testing", "TDD", "Code Reviews"] },
  { category: "Methodology", items: ["Agile"] }
];
