export type Platform = "Android" | "iOS";
export type AppStatus = "live" | "coming-soon";

export type DataPoint = {
  type: string;
  purpose: string;
  optional?: boolean;
};

export type PrivacyData = {
  /** ISO date the policy was last reviewed */
  lastUpdated: string;
  /** Short plain-language summary shown at the top of the policy */
  summary: string;
  collectsPersonalData: boolean;
  accountRequired: boolean;
  showsAds: boolean;
  usesAnalytics: boolean;
  sharesWithThirdParties: boolean;
  childDirected: boolean;
  dataPoints: DataPoint[];
  /** Named third-party processors / SDKs */
  thirdParties: { name: string; purpose: string; policyUrl: string }[];
  /**
   * Optional data-deletion instructions. When present, the policy renders a
   * dedicated "Data deletion" section anchored at #data-deletion — the URL to
   * submit as the Data Deletion Instructions URL for platforms like Meta.
   */
  dataDeletion?: {
    summary: string;
    steps: string[];
  };
};

export type TermsData = {
  /** ISO date the terms take effect */
  effectiveDate: string;
  /** Short plain-language summary shown at the top of the terms */
  summary: string;
  /** Third-party platforms the user streams to / signs into, referenced in the ToS */
  platforms?: string[];
  /** Whether the app is free and ad-supported (drives the fees/ads clause) */
  adSupported?: boolean;
};

export type Feature = {
  title: string;
  body: string;
  /** key into the icon set in components/Glyph.tsx */
  icon: string;
};

export type Screen = {
  /** which mock screen template to render */
  kind: "list" | "stat" | "player" | "calendar" | "split" | "scan" | "docs" | "reader" | "prayer";
  title: string;
};

export type App = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: AppStatus;
  platforms: Platform[];
  /** brand accent for this app, used in icon + detail page */
  accent: { from: string; to: string; ink: string };
  /** glyph drawn inside the squircle icon (fallback when iconSrc is absent) */
  glyph: string;
  /** real app icon image (public path); overrides the generated glyph icon */
  iconSrc?: string;
  /** real Play Store screenshots (public paths); shown instead of mock screens */
  screenshots?: string[];
  version: string;
  updated: string;
  rating?: number;
  installs?: string;
  storeUrl?: string;
  short: string;
  description: string[];
  features: Feature[];
  screens: Screen[];
  privacy: PrivacyData;
  /** Optional terms of service. When present, /apps/[slug]/terms is generated. */
  terms?: TermsData;
};

export const apps: App[] = [
  {
    slug: "pocket-scanner",
    name: "Pocket Scanner",
    tagline: "Scan, edit, and sign PDFs — right from your pocket.",
    category: "Productivity",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#F6577A", to: "#E11748", ink: "#3A0714" },
    glyph: "scan",
    iconSrc: "/apps/pocket-scanner/icon.png",
    screenshots: [
      "/apps/pocket-scanner/screens/01-home.png",
      "/apps/pocket-scanner/screens/02-tools.png",
      "/apps/pocket-scanner/screens/03-reader.png",
      "/apps/pocket-scanner/screens/04-sign.png",
      "/apps/pocket-scanner/screens/05-watermark.png",
      "/apps/pocket-scanner/screens/06-compress.png",
      "/apps/pocket-scanner/screens/07-crop.png",
      "/apps/pocket-scanner/screens/08-reorder.png",
    ],
    version: "1.0.0",
    updated: "2026-07-19",
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.pocketscanner",
    short:
      "Scan documents, edit and sign PDFs, and open any file — fast, private, and fully offline.",
    description: [
      "Pocket Scanner turns your phone into a document scanner and a complete PDF editor. Point your camera to capture receipts, IDs, notes, or whiteboards — automatic page detection gives you crisp, clean scans, and built-in OCR makes every page searchable and copyable.",
      "It's a whole document toolkit in one app: merge, split, reorder, and compress PDFs, sign contracts with a saved signature, annotate and redact, and open PDF, Word, Excel, PowerPoint, and EPUB files in a beautiful reader. Everything works fully offline — your files never leave your device, and no account is required.",
    ],
    features: [
      { icon: "scan", title: "Scan with OCR", body: "Capture documents, receipts, and IDs with automatic page detection — every scan is searchable." },
      { icon: "doc", title: "Full PDF toolkit", body: "Merge, split, reorder, rotate, and compress PDFs, then add page numbers or extract text." },
      { icon: "shield", title: "Sign & protect", body: "Sign contracts, add watermarks, password-protect files, and redact private information." },
      { icon: "folder", title: "Open any format", body: "Read PDF, Word, Excel, PowerPoint, EPUB, and text files in a clean viewer with dark mode." },
    ],
    screens: [
      { kind: "scan", title: "Scan" },
      { kind: "docs", title: "My Documents" },
      { kind: "reader", title: "Contract.pdf" },
    ],
    privacy: {
      lastUpdated: "2026-07-19",
      summary:
        "Pocket Scanner works entirely on your device — your scans and documents never leave your phone, and no account is required. The app is free and supported by ads, but it does not share your data with third parties.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: false,
      sharesWithThirdParties: false,
      childDirected: false,
      dataPoints: [
        { type: "Camera", purpose: "Used only while scanning to capture pages. Images are processed on your device." },
        { type: "Documents & files", purpose: "The scans and files you open are stored locally on your device. We never upload or see them." },
        { type: "Advertising ID", purpose: "Used by our ad partner to display ads. It is not linked to your identity or your documents." },
      ],
      thirdParties: [
        { name: "Google AdMob", purpose: "Advertising", policyUrl: "https://support.google.com/admob/answer/6128543" },
      ],
    },
  },
  {
    slug: "deen",
    name: "Deen",
    tagline: "Prayer times, Quran, and qibla — beautifully simple.",
    category: "Lifestyle",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#34CB8C", to: "#13865B", ink: "#073D29" },
    glyph: "crescent",
    iconSrc: "/apps/deen/icon.png",
    screenshots: [
      "/apps/deen/screens/02-prayer.png",
      "/apps/deen/screens/03-quran.png",
      "/apps/deen/screens/01-home.png",
      "/apps/deen/screens/04-quran-audio.png",
      "/apps/deen/screens/05-hadith.png",
      "/apps/deen/screens/06-dua.png",
    ],
    version: "2.0.4",
    updated: "2026-06-09",
    rating: 4.9,
    installs: "100k+",
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.deen",
    short:
      "Accurate prayer times, adhan reminders, the Holy Quran, and qibla — Bangla-first and offline.",
    description: [
      "Deen is a calm, ad-light companion for daily worship, designed in Bangla from the ground up. Get accurate prayer times for your location, gentle adhan reminders, and a qibla compass that works offline.",
      "Read the Holy Quran with translation, bookmark your place, and keep everything available without a connection. Deen asks for the minimum it needs and keeps your data on your device.",
    ],
    features: [
      { icon: "bell", title: "Adhan reminders", body: "Precise prayer-time notifications with a choice of adhans." },
      { icon: "book", title: "The Holy Quran", body: "Read with translation and bookmarks — fully offline." },
      { icon: "compass", title: "Qibla finder", body: "Point toward the Kaaba with an accurate on-device compass." },
      { icon: "globe", title: "Bangla-first", body: "Crafted in Bangla, with more languages built in." },
    ],
    screens: [
      { kind: "prayer", title: "Today" },
      { kind: "reader", title: "Al-Fatihah" },
    ],
    privacy: {
      lastUpdated: "2026-06-09",
      summary:
        "Deen works offline and needs no account. It uses your approximate location only to calculate prayer times and qibla direction on your device — you can also set your city manually. The app is free and ad-supported.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Approximate location", purpose: "Used on-device to compute prayer times and qibla. Optional — you can set your city manually.", optional: true },
        { type: "Notifications", purpose: "To deliver adhan and prayer-time reminders you enable." },
        { type: "Advertising ID", purpose: "Used by our ad partner to show ads and limit repetition." },
        { type: "Anonymous app diagnostics", purpose: "Crash logs and aggregated usage to improve the app.", optional: true },
      ],
      thirdParties: [
        { name: "Google AdMob", purpose: "Advertising", policyUrl: "https://support.google.com/admob/answer/6128543" },
        { name: "Google Firebase Analytics", purpose: "Aggregated usage analytics", policyUrl: "https://firebase.google.com/support/privacy" },
      ],
    },
  },
  {
    slug: "all-document-reader",
    name: "All Document Reader",
    tagline: "Open any document — PDF, Word, Excel, and more.",
    category: "Productivity",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#7AE3B0", to: "#1FAE76", ink: "#073D29" },
    glyph: "folder",
    iconSrc: "/apps/all-document-reader/icon.png",
    screenshots: [
      "/apps/all-document-reader/screens/01-home.png",
      "/apps/all-document-reader/screens/02-excel.png",
      "/apps/all-document-reader/screens/03-ppt.png",
    ],
    version: "1.0.0",
    updated: "2026-07-02",
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.allfilereader",
    short:
      "One fast, lightweight reader for PDF, Word, Excel, PowerPoint, and text files.",
    description: [
      "All Document Reader opens virtually any file you throw at it — PDF, Word, Excel, PowerPoint, and plain text — in a single, fast app, so you don't need a separate viewer for every format.",
      "A smart library organises your files by type and recents, large documents open instantly, and everything is read locally on your device. It's free, lightweight, and gets out of your way.",
    ],
    features: [
      { icon: "doc", title: "Every format", body: "PDF, DOC/DOCX, XLS/XLSX, PPT, and TXT — all in one place." },
      { icon: "bolt", title: "Fast & light", body: "Opens large files instantly without slowing your phone down." },
      { icon: "folder", title: "Smart library", body: "Files auto-organised by type, with quick access to recents." },
      { icon: "lock", title: "Stays on device", body: "Your files are read locally and never uploaded." },
    ],
    screens: [
      { kind: "docs", title: "Library" },
      { kind: "reader", title: "Project plan.docx" },
    ],
    privacy: {
      lastUpdated: "2026-07-02",
      summary:
        "All Document Reader opens the files you choose directly on your device — we never upload them, and the app collects no personal data. It is free, with ads and optional in-app purchases, and does not share your data with third parties.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: false,
      sharesWithThirdParties: false,
      childDirected: false,
      dataPoints: [
        { type: "Files & storage access", purpose: "Used only to open and display the documents you choose. Files are read on your device and never uploaded." },
        { type: "Advertising ID", purpose: "Used by our ad partner to display ads. It is not linked to your identity or your files." },
      ],
      thirdParties: [
        { name: "Google AdMob", purpose: "Advertising", policyUrl: "https://support.google.com/admob/answer/6128543" },
      ],
    },
  },
  {
    slug: "voice-recorder",
    name: "AI Voice Recorder",
    tagline: "A serious recorder that never sends your audio anywhere.",
    category: "Tools",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#7D9BD0", to: "#3D5C8D", ink: "#121419" },
    glyph: "wave",
    iconSrc: "/apps/voice-recorder/icon.png",
    screenshots: [
      "/apps/voice-recorder/screens/01-record.png",
      "/apps/voice-recorder/screens/02-library.png",
      "/apps/voice-recorder/screens/03-player.png",
      "/apps/voice-recorder/screens/04-settings.png",
      "/apps/voice-recorder/screens/05-privacy.png",
    ],
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.aivoicerecorder",
    version: "0.0.1",
    updated: "2026-08-29",
    short:
      "Record meetings, lectures, and ideas in high quality — with on-device transcription and nothing uploaded.",
    description: [
      "AI Voice Recorder is built for the recordings you cannot afford to lose. It captures through a foreground service, so the recording keeps running when you switch apps or lock the screen, and it handles interruptions properly — an incoming call pauses the capture and resumes it afterwards instead of silently ending it.",
      "Everything happens on your phone. Recordings are written straight to your device's storage, transcription runs locally on the device rather than on a server, and no account is ever required. The app is free and ad-supported, and Pro removes every ad and unlocks transcription, markers, capture settings, and batch export.",
    ],
    features: [
      { icon: "wave", title: "Reliable capture", body: "Records through screen-off and app switches, and pauses for calls instead of losing the take." },
      { icon: "doc", title: "On-device transcription", body: "Turn a recording into searchable text on the phone — the audio is never uploaded to transcribe it." },
      { icon: "bolt", title: "Markers", body: "Drop a bookmark mid-recording and jump straight back to that moment later." },
      { icon: "lock", title: "Stays on device", body: "Your recordings are stored locally. We have no server and never receive them." },
    ],
    screens: [
      { kind: "list", title: "Recordings" },
      { kind: "player", title: "Team meeting" },
    ],
    privacy: {
      lastUpdated: "2026-08-29",
      summary:
        "AI Voice Recorder records and stores your audio entirely on your device — we have no server, and your recordings are never uploaded to us or to anyone else. Transcription also runs on the phone. No account is required. The app is free and supported by ads, and Pro removes them. Ads, crash reports and anonymous usage counts go to Google; your recordings never do, and all of it stays switched off until you have answered the consent prompt.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Microphone", purpose: "Used only while you are recording, to capture audio. The audio is written directly to your device and is never transmitted to us." },
        { type: "Audio recordings & files", purpose: "Your recordings are stored locally on your device. They leave the phone only when you yourself share or export one." },
        { type: "Advertising ID", purpose: "Used by our ad partner to display ads and limit how often the same ad repeats. It is not linked to your identity and never to the contents of your recordings. Pro removes ads.", optional: true },
        { type: "Purchase status", purpose: "Google Play tells the app whether you have an active Pro subscription so it can unlock Pro features. We never see or store your payment details." },
        { type: "Notifications", purpose: "Used to show the recording controls and elapsed time while a recording is running in the background, and to deliver any notification you opt into." },
        { type: "Crash logs & performance", purpose: "If the app crashes, where in the code it happened plus your device model and Android version. Never a recording, a title or a transcript.", optional: true },
        { type: "Anonymous app events", purpose: "Counts such as \"a recording was started\". The list of events is fixed in the source, and event data is limited to numbers and true/false flags, so no title or transcript can be included.", optional: true },
      ],
      thirdParties: [
        { name: "Google AdMob", purpose: "Advertising", policyUrl: "https://support.google.com/admob/answer/6128543" },
        { name: "Google Firebase", purpose: "Crash reporting, anonymous analytics, performance monitoring and notifications", policyUrl: "https://firebase.google.com/support/privacy" },
        { name: "Google Play Billing", purpose: "Processing the Pro subscription", policyUrl: "https://policies.google.com/privacy" },
      ],
      dataDeletion: {
        summary:
          "Because AI Voice Recorder stores everything on your device and we hold no copy of your data, deleting it is entirely in your hands — there is no account for us to erase and no server-side record to request.",
        steps: [
          "Delete an individual recording from the recordings list in the app.",
          "To remove everything at once, uninstall the app, or go to Android Settings → Apps → AI Voice Recorder → Storage → Clear storage. This permanently deletes all recordings and transcripts held by the app.",
          "Recordings you previously exported or shared elsewhere (for example to Drive or a messaging app) are outside the app and must be deleted there.",
          "To reset advertising personalisation, use Android Settings → Privacy → Ads. In the EEA and the UK you can also change or withdraw your consent at any time from the app's own privacy options — that one answer governs advertising, crash reporting and analytics together.",
        ],
      },
    },
    terms: {
      effectiveDate: "2026-08-29",
      summary:
        "AI Voice Recorder is a tool for recording your own audio. You are responsible for what you record, and for complying with the recording-consent laws that apply where you are — in many places recording a conversation without the other party's consent is illegal. The app is provided as-is, free with ads, and offers an optional Pro subscription billed through Google Play.",
      adSupported: true,
    },
  },
  {
    slug: "golive-studio",
    name: "GoLive Studio",
    tagline: "Go live to YouTube and Facebook at the same time.",
    category: "Video",
    status: "coming-soon",
    platforms: ["Android"],
    accent: { from: "#FF7A5A", to: "#E01E4F", ink: "#3A0714" },
    glyph: "wave",
    iconSrc: "/apps/golive-studio/icon.svg",
    version: "1.0.0",
    updated: "2026-07-03",
    short:
      "Broadcast your camera or screen live to YouTube and Facebook at once — no computer needed.",
    description: [
      "GoLive Studio turns your phone into a multistreaming studio. Point your camera or share your screen and broadcast to YouTube and Facebook Live simultaneously — no laptop, capture card, or encoder required.",
      "Sign in with your own YouTube and Facebook accounts, pick where to go live, and start streaming in a couple of taps. You stay in control of your channels and pages; GoLive Studio only sends the stream you start, when you start it.",
    ],
    features: [
      { icon: "wave", title: "Multistream at once", body: "One tap sends your broadcast to YouTube and Facebook together." },
      { icon: "split", title: "Camera or screen", body: "Go live from your camera or share whatever's on your screen." },
      { icon: "users", title: "Your own accounts", body: "Connect your channels and pages securely — you keep full control." },
      { icon: "bolt", title: "No computer needed", body: "A complete streaming setup that lives entirely on your phone." },
    ],
    screens: [
      { kind: "player", title: "Live" },
      { kind: "split", title: "Destinations" },
      { kind: "stat", title: "Viewers" },
    ],
    privacy: {
      lastUpdated: "2026-07-03",
      summary:
        "GoLive Studio streams to the YouTube and Facebook accounts you connect. We use those platforms' official sign-in to get permission to start streams on your behalf — we never see or store your passwords, and we only broadcast the streams you start. Your video is sent directly to the platforms you choose, not to us.",
      collectsPersonalData: true,
      accountRequired: true,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Google / YouTube account", purpose: "Used via Google sign-in (OAuth) only to create and start live streams on your YouTube channel. We never receive your password." },
        { type: "Facebook account", purpose: "Used via Facebook Login only to publish live videos to the pages or profile you choose. We never receive your password." },
        { type: "Camera & microphone", purpose: "Captured only while you are live to send your audio and video to the platforms you selected. The stream is not stored by us." },
        { type: "Screen recording", purpose: "Captured only when you choose to share your screen, and only while you are live." },
        { type: "Advertising ID", purpose: "Used by our ad partner to show ads and limit repetition." },
        { type: "Anonymous app diagnostics", purpose: "Crash logs and aggregated usage to improve the app.", optional: true },
      ],
      thirdParties: [
        { name: "Google / YouTube (YouTube Live Streaming API)", purpose: "Sign-in and live streaming to your YouTube channel", policyUrl: "https://policies.google.com/privacy" },
        { name: "Meta / Facebook (Facebook Login & Live API)", purpose: "Sign-in and live streaming to your Facebook pages", policyUrl: "https://www.facebook.com/policy.php" },
        { name: "Google AdMob", purpose: "Advertising", policyUrl: "https://support.google.com/admob/answer/6128543" },
        { name: "Google Firebase Analytics", purpose: "Aggregated usage analytics", policyUrl: "https://firebase.google.com/support/privacy" },
      ],
      dataDeletion: {
        summary:
          "GoLive Studio does not keep a server-side profile of you. The only account data it holds are the secure access tokens you grant when you connect YouTube or Facebook, which let the app start streams on your behalf. You can revoke these and delete all associated data at any time using the steps below.",
        steps: [
          "In GoLive Studio, open Settings → Connected accounts and tap Disconnect next to YouTube and/or Facebook. This deletes the stored access tokens from your device and requests deletion on our side.",
          "To fully revoke Facebook access, open Facebook → Settings & privacy → Settings → Apps and websites, select \"GoLive Studio\", and tap Remove.",
          "To fully revoke Google/YouTube access, visit https://myaccount.google.com/permissions, select \"GoLive Studio\", and tap Remove access.",
          "Uninstalling the app removes all remaining data stored on your device.",
          "To request deletion of any data associated with your account directly, email rasel.dev.cse@gmail.com with the subject \"Delete my data\". We will confirm and complete the deletion within 30 days.",
        ],
      },
    },
    terms: {
      effectiveDate: "2026-07-04",
      summary:
        "GoLive Studio is a tool that lets you broadcast to your own YouTube and Facebook accounts. You are responsible for the content you stream and must follow YouTube's and Facebook's own terms. The app is provided as-is and free with ads.",
      platforms: ["YouTube", "Facebook"],
      adSupported: true,
    },
  },
  {
    slug: "metro-buddy",
    name: "Metro Buddy",
    tagline: "Tap your Dhaka metro card, see your balance instantly.",
    category: "Navigation",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#37D67A", to: "#00A651", ink: "#04321D" },
    glyph: "compass",
    iconSrc: "/apps/metro-buddy/icon.png",
    version: "1.0.0",
    updated: "2026-08-22",
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.metrobuddy",
    short:
      "Check your Dhaka MRT Pass or Rapid Pass balance and trips in a tap — 100% offline.",
    description: [
      "Metro Buddy lets you check your Dhaka Metro Rail MRT Pass or Rapid Pass balance and trip history in seconds — just tap the card to the back of your phone. No internet, no account, no waiting at the station machine.",
      "See recent journeys with station in and out, fares, and balance after each trip, plus monthly spending stats and an interactive MRT Line 6 fare map. Everything runs fully offline and read-only — Metro Buddy can only read your card, never change it. Bangla-first, with an English toggle and a beautiful dark mode.",
    ],
    features: [
      { icon: "scan", title: "Instant balance", body: "Tap your MRT or Rapid Pass to the back of your phone and your balance appears at once." },
      { icon: "chart", title: "Trips & spending", body: "Recent journeys with station in/out and fares, plus monthly spend and travel stats." },
      { icon: "compass", title: "Fares & route map", body: "An interactive MRT Line 6 map showing the fare between any two stations." },
      { icon: "lock", title: "Private & offline", body: "Works 100% offline and read-only — no account, no ads, and nothing leaves your phone." },
    ],
    screens: [
      { kind: "stat", title: "This month" },
      { kind: "scan", title: "Tap card" },
    ],
    privacy: {
      lastUpdated: "2026-07-20",
      summary:
        "Metro Buddy is 100% offline and read-only. It reads your MRT / Rapid Pass card on your device only — there is no account, no ads, no analytics, and nothing ever leaves your phone.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: false,
      usesAnalytics: false,
      sharesWithThirdParties: false,
      childDirected: false,
      dataPoints: [
        { type: "NFC card reading", purpose: "Used only to read your transit card's balance and recent trips when you tap it. The app can read the card but never modify it." },
        { type: "Card data (on device)", purpose: "Balances, trips, and nicknames are stored locally on your device so you can view them later. They are never uploaded." },
      ],
      thirdParties: [],
    },
  },
  {
    slug: "japan-train-card-balance-check",
    name: "Japan Train Card Balance Check",
    tagline: "Tap your Suica or PASMO, see your balance and every trip.",
    category: "Navigation",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#16A85F", to: "#008C45", ink: "#04291A" },
    glyph: "scan",
    iconSrc: "/apps/japan-train-card-balance-check/icon.png",
    screenshots: [
      "/apps/japan-train-card-balance-check/screens/01-tap.png",
      "/apps/japan-train-card-balance-check/screens/02-balance.png",
      "/apps/japan-train-card-balance-check/screens/03-trips.png",
      "/apps/japan-train-card-balance-check/screens/04-cards.png",
      "/apps/japan-train-card-balance-check/screens/05-privacy.png",
    ],
    version: "0.1.2",
    updated: "2026-09-18",
    storeUrl:
      "https://play.google.com/store/apps/details?id=com.mobilemint.japantraincardbalancecheck",
    short:
      "Check your Suica, PASMO, or ICOCA balance and ride history in a tap — your card data never leaves your phone.",
    description: [
      "Hold your Japanese transit IC card to the back of your phone and your balance appears at once — no internet, no account, no queue at the station machine. Suica, PASMO, ICOCA, and the other cards on the same network all work.",
      "Your card only remembers its last 20 journeys. This app remembers every one it has ever seen, so your history keeps growing long after the card has forgotten. Each trip shows the stations you entered and left by name, the fare, and the balance you were left with. Japanese first, with English available. Reading your card needs no internet at all, and the app can read your card but can never change it.",
    ],
    features: [
      { icon: "scan", title: "Instant balance", body: "Hold your Suica, PASMO, or ICOCA to the back of your phone and the balance appears at once." },
      { icon: "chart", title: "History that outlasts the card", body: "The card keeps 20 journeys; the app keeps every one it has seen, building a history the card itself cannot hold." },
      { icon: "compass", title: "Real station names", body: "Trips show the stations you entered and left by name — and an honest \"unknown\" when a code is not in the table, never a guess." },
      { icon: "lock", title: "Your card stays yours", body: "No account. Your balance and journeys are stored on your phone and never uploaded, and the app can never write to your card." },
    ],
    screens: [
      { kind: "scan", title: "Tap card" },
      { kind: "list", title: "Trips" },
    ],
    privacy: {
      lastUpdated: "2026-08-29",
      summary:
        "Your card is read on your device, and your balance and trips are stored only on your phone — that data is never uploaded. There is no account. The app is free and ad-supported, and it reports anonymous usage and crash information to Google Firebase so we can see what breaks and what gets used.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "NFC card reading", purpose: "Used only to read your transit card's balance and stored journeys when you hold it to your phone. The app can read the card but never modify it, and it cannot add balance." },
        { type: "Card data (on device)", purpose: "Balances, journeys, and any nickname you give a card are saved locally on your phone so your history outlives the card's own 20-journey limit. They are never uploaded, and you can erase them at any time in Settings." },
        { type: "Advertising identifier", purpose: "Your device's advertising ID and coarse device information are used by Google AdMob to show ads and to limit how often you see the same one. This is handled by Google, not by us — we never receive it." },
        { type: "Usage events", purpose: "Anonymous counts of what happens in the app — that a scan succeeded and how many journeys it found, that a scan failed and why, that a card was renamed, that the language was changed. Never your balance, your stations, your card number or a nickname: no card data is included in any event." },
        { type: "Crash and performance diagnostics", purpose: "If the app crashes or runs slowly, the device model, OS version, app version and a stack trace are sent so the fault can be found and fixed." },
        { type: "Push notification token", purpose: "A device token from Firebase Cloud Messaging, used only to deliver app notices. You are asked for permission first, and the app works normally if you decline." },
      ],
      thirdParties: [
        {
          name: "Google AdMob",
          purpose: "Shows the ads that keep the app free, and applies frequency limits so the same ad is not repeated.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "Google Firebase (Analytics, Crashlytics, Performance Monitoring, Cloud Messaging)",
          purpose: "Anonymous usage counts, crash reports, performance measurements, and delivery of push notifications. No card data is ever sent.",
          policyUrl: "https://firebase.google.com/support/privacy",
        },
      ],
      dataDeletion: {
        summary:
          "Your card data lives on your phone alone, so erasing it is immediate and needs no request to us. Anonymous usage and crash reports held by Firebase are not tied to your identity; uninstalling stops any further reporting, and you can ask us to purge what has already been collected.",
        steps: [
          "Open the app and go to the Settings tab.",
          "Under Data, tap \"Delete local data\".",
          "Confirm. Every saved card, its nickname, and its stored journey history are removed from the phone straight away.",
          "To remove everything at once instead, uninstall the app — all of its local data goes with it.",
        ],
      },
    },
  },
  {
    slug: "tmoney-balance",
    name: "Korea Card Balance for T-money",
    tagline: "Tap your T-money or Cashbee card, see your balance in your own currency.",
    category: "Navigation",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#288BC4", to: "#0B1F3B", ink: "#050E1D" },
    glyph: "scan",
    iconSrc: "/apps/tmoney-balance/icon.png",
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.tmoneybalance",
    version: "0.1.0",
    updated: "2026-09-25",
    short:
      "Check your Korean transit card balance, history and rides left in a tap — made for travellers, in 9 languages.",
    description: [
      "Hold your T-money, Cashbee or Rail Plus card to the back of your phone and see what's left on it at once — in won and in your home currency. The app shows whether it's an adult, teen or child card, when it expires, and roughly how many subway rides your balance still covers, with a warning before you get stuck at the gate.",
      "Your card only keeps its latest records; the app keeps every one it has seen. A built-in guide covers topping up, getting your balance refunded before you fly home, transit tips, and big-text Korean phrases to show the staff. English, 한국어, 中文, 日本語, ไทย, Tiếng Việt, Bahasa Indonesia and Español. Reading your card needs no internet, and the app can never change it. Unofficial — not affiliated with T-money Co., Ltd.",
    ],
    features: [
      { icon: "scan", title: "Instant balance", body: "Tap a T-money, Cashbee or Rail Plus card and see the balance in won and your own currency." },
      { icon: "chart", title: "Rides left", body: "An honest estimate of how many Seoul subway rides your balance covers, and a warning before it runs out." },
      { icon: "compass", title: "Traveller's guide", body: "How to top up, how to get your money back before you leave, and Korean phrases to show the staff." },
      { icon: "lock", title: "Your card stays yours", body: "No account. Card data is stored on your phone and never uploaded, and the app can never write to your card." },
    ],
    screens: [
      { kind: "scan", title: "Tap card" },
      { kind: "list", title: "History" },
    ],
    privacy: {
      lastUpdated: "2026-09-25",
      summary:
        "Your card is read on your device, and your balance and history are stored only on your phone — that data is never uploaded. There is no account. The app fetches currency exchange rates once a day, is free and ad-supported, and reports anonymous usage and crash information to Google Firebase so we can see what breaks and what gets used.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "NFC card reading", purpose: "Used only to read your transit card's balance, card type, expiry and stored records when you hold it to your phone. The app can read the card but never modify it, and it cannot add balance." },
        { type: "Card data (on device)", purpose: "Balances, records, and any nickname you give a card are saved locally on your phone so your history outlives the card's own record limit. They are never uploaded, and you can erase them at any time in Settings." },
        { type: "Exchange rates", purpose: "Once a day the app downloads public currency exchange rates to show your balance in your home currency. The request contains no card data and nothing about you beyond what any web request carries (such as your IP address)." },
        { type: "Advertising identifier", purpose: "Your device's advertising ID and coarse device information are used by Google AdMob to show ads and to limit how often you see the same one. This is handled by Google, not by us — we never receive it." },
        { type: "Usage events", purpose: "Anonymous counts of what happens in the app — that a scan succeeded, that a scan failed and why, that a card was renamed, that the language or currency was changed. Never your balance, your card number, your records or a nickname: no card data is included in any event." },
        { type: "Crash and performance diagnostics", purpose: "If the app crashes or runs slowly, the device model, OS version, app version and a stack trace are sent so the fault can be found and fixed." },
      ],
      thirdParties: [
        {
          name: "Google AdMob",
          purpose: "Shows the ads that keep the app free, and applies frequency limits so the same ad is not repeated.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "Google Firebase (Analytics, Crashlytics, Performance Monitoring)",
          purpose: "Anonymous usage counts, crash reports and performance measurements. No card data is ever sent.",
          policyUrl: "https://firebase.google.com/support/privacy",
        },
        {
          name: "ExchangeRate-API (open.er-api.com)",
          purpose: "Supplies the daily currency exchange rates used to convert your balance. No card or personal data is sent.",
          policyUrl: "https://www.exchangerate-api.com/terms",
        },
      ],
      dataDeletion: {
        summary:
          "Your card data lives on your phone alone, so erasing it is immediate and needs no request to us. Anonymous usage and crash reports held by Firebase are not tied to your identity; uninstalling stops any further reporting, and you can ask us to purge what has already been collected.",
        steps: [
          "Open the app and go to the Settings tab.",
          "Under Data, tap \"Delete local data\".",
          "Confirm. Every saved card, its nickname, its stored history and the cached exchange rates are removed from the phone straight away.",
          "To remove everything at once instead, uninstall the app — all of its local data goes with it.",
        ],
      },
    },
  },
  {
    slug: "octopus-balance",
    name: "HK Card Balance for Octopus",
    tagline: "Tap your Octopus card, see your balance in your own currency.",
    category: "Navigation",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#2DAAAA", to: "#071E21", ink: "#031012" },
    glyph: "scan",
    iconSrc: "/apps/octopus-balance/icon.png",
    screenshots: [
      "/apps/octopus-balance/screens/01-tap.png",
      "/apps/octopus-balance/screens/02-balance.png",
      "/apps/octopus-balance/screens/03-overdraft.png",
      "/apps/octopus-balance/screens/04-cards.png",
      "/apps/octopus-balance/screens/06-refund.png",
      "/apps/octopus-balance/screens/07-phrases.png",
    ],
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.octopusbalance",
    version: "1.0.0",
    updated: "2026-12-08",
    short:
      "Check your Hong Kong Octopus card balance in a tap, in your own currency — made for travellers, in 9 languages.",
    description: [
      "Hold your Octopus card to the back of your phone and see what's left on it at once — in Hong Kong dollars and in your home currency. The app estimates roughly how many MTR trips your balance still covers, and if the card has gone below zero it tells you what you owe before you get stuck at the gate.",
      "An Octopus keeps no readable trip history, so the app builds a balance log from the scans you make and shows how much has changed since the last one. A built-in guide covers adding value, getting your On-Loan deposit back before you fly home, the Airport Express, and Chinese phrases to show the staff. English, 한국어, 中文, 日本語, ไทย, Tiếng Việt, Bahasa Indonesia and Español. Reading your card needs no internet, and the app can never change it. Unofficial — not affiliated with Octopus Cards Limited or MTR Corporation.",
    ],
    features: [
      { icon: "scan", title: "Instant balance", body: "Tap an Octopus card and see the balance in Hong Kong dollars and your own currency." },
      { icon: "chart", title: "Rides left", body: "An honest estimate of how many MTR trips your balance covers, and a clear warning when the card is below zero." },
      { icon: "compass", title: "Traveller's guide", body: "How to add value, how to get your On-Loan deposit back before you leave, and Chinese phrases to show the staff." },
      { icon: "lock", title: "Your card stays yours", body: "No account. Card data is stored on your phone and never uploaded, and the app can never write to your card." },
    ],
    screens: [
      { kind: "scan", title: "Tap card" },
      { kind: "stat", title: "Balance" },
    ],
    privacy: {
      lastUpdated: "2026-12-08",
      summary:
        "Your card is read on your device, and your balance and balance log are stored only on your phone — that data is never uploaded. There is no account. The app fetches currency exchange rates once a day, is free and ad-supported, and reports anonymous usage and crash information to Google Firebase so we can see what breaks and what gets used.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "NFC card reading", purpose: "Used only to read your Octopus card's balance and card number when you hold it to your phone. The app can read the card but never modify it, and it cannot add value." },
        { type: "Card data (on device)", purpose: "Balances from each scan, and any name you give a card, are saved locally on your phone to build its balance log. They are never uploaded, and you can erase them at any time in Settings." },
        { type: "Exchange rates", purpose: "Once a day the app downloads public currency exchange rates to show your balance in your home currency. The request contains no card data and nothing about you beyond what any web request carries (such as your IP address)." },
        { type: "Advertising identifier", purpose: "Your device's advertising ID and coarse device information are used by Google AdMob to show ads and to limit how often you see the same one. This is handled by Google, not by us — we never receive it." },
        { type: "Usage events", purpose: "Anonymous counts of what happens in the app — that a scan succeeded, that a scan failed and why, that a guide topic was opened, that the language or currency was changed. Never your balance, your card number or a card's name: no card data is included in any event." },
        { type: "Crash and performance diagnostics", purpose: "If the app crashes or runs slowly, the device model, OS version, app version and a stack trace are sent so the fault can be found and fixed." },
      ],
      thirdParties: [
        {
          name: "Google AdMob",
          purpose: "Shows the ads that keep the app free, and applies frequency limits so the same ad is not repeated.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "Google Firebase (Analytics, Crashlytics, Performance Monitoring)",
          purpose: "Anonymous usage counts, crash reports and performance measurements. No card data is ever sent.",
          policyUrl: "https://firebase.google.com/support/privacy",
        },
        {
          name: "ExchangeRate-API (open.er-api.com)",
          purpose: "Supplies the daily currency exchange rates used to convert your balance. No card or personal data is sent.",
          policyUrl: "https://www.exchangerate-api.com/terms",
        },
      ],
      dataDeletion: {
        summary:
          "Your card data lives on your phone alone, so erasing it is immediate and needs no request to us. Anonymous usage and crash reports held by Firebase are not tied to your identity; uninstalling stops any further reporting, and you can ask us to purge what has already been collected.",
        steps: [
          "Open the app and go to the Settings tab.",
          "Under Data, tap \"Delete local data\".",
          "Confirm. Every saved card, its name, its balance log and the cached exchange rates are removed from the phone straight away.",
          "To remove everything at once instead, uninstall the app — all of its local data goes with it.",
        ],
      },
    },
  },
  {
    slug: "sg-card-balance",
    name: "Singapore MRT Bus Card Balance",
    tagline: "Tap your EZ-Link or NETS FlashPay card, see your balance and every trip.",
    category: "Navigation",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#E5495A", to: "#8E1424", ink: "#2A0508" },
    glyph: "scan",
    iconSrc: "/apps/sg-card-balance/icon.png",
    screenshots: [
      "/apps/sg-card-balance/screens/01-balance.png",
      "/apps/sg-card-balance/screens/02-trips.png",
      "/apps/sg-card-balance/screens/03-spending.png",
      "/apps/sg-card-balance/screens/04-insights.png",
      "/apps/sg-card-balance/screens/05-reminder.png",
      "/apps/sg-card-balance/screens/06-settings.png",
    ],
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.sgcardbalance",
    version: "1.6.0",
    updated: "2026-11-14",
    short:
      "Check your Singapore transit card balance and trip history in a tap — bus rides combined, spending tracked, in 4 languages.",
    description: [
      "Hold your EZ-Link or NETS FlashPay card to the back of your phone and see what's left on it at once, in Singapore dollars and in your home currency. The app shows when the card expires and lists every trip: MRT journeys with their stations, bus rides with the fare you actually paid, and top-ups.",
      "Your card only remembers its last 30 records; the app keeps every one it has seen, so your history keeps growing. See what you spend each week and month, your most-used routes, and roughly how long your balance will last. Get a reminder before the card expires, and export your history as a CSV file for expense claims. The app is free with ads; a one-time purchase removes them for life. English, 简体中文, বাংলা and Bahasa Melayu. Reading your card needs no internet, and the app can never change it. Unofficial — not affiliated with EZ-Link, SimplyGo, NETS or LTA.",
      "A street map of the MRT and LRT network shows each station's exits, how crowded it is right now, its first and last train and how often trains come, and plans a trip between two stations with the scheduled time on the train. A bus view lists every bus stop with live arrival times for each service. A Live view adds layers you switch on one by one, from LTA DataMall and data.gov.sg: taxis and taxi stands, traffic incidents and cameras, road signs, flood alerts, carparks with free lots, EV charging points, bicycle parking, and the weather (the 2-hour forecast, rainfall and temperature). The map and the live information need an internet connection; train times, exits and bus stops are from the Land Transport Authority.",
    ],
    features: [
      { icon: "scan", title: "Instant balance", body: "Tap an EZ-Link or NETS FlashPay card and see the balance in Singapore dollars and your own currency." },
      { icon: "chart", title: "Trips and spending", body: "Bus charges and refunds are combined into one ride with the real fare, plus weekly and monthly spending." },
      { icon: "compass", title: "Reminders and export", body: "A reminder before your card expires, and your whole history as a CSV file you can share." },
      { icon: "lock", title: "Your card stays yours", body: "No account. Card data is stored on your phone and never uploaded, and the app can never write to your card." },
    ],
    screens: [
      { kind: "scan", title: "Tap card" },
      { kind: "list", title: "Trips" },
    ],
    privacy: {
      lastUpdated: "2026-11-14",
      summary:
        "Your card is read on your device, and your balance and history are stored only on your phone — that data is never uploaded. There is no account. The app fetches currency exchange rates once a day. The street map loads map tiles from OpenFreeMap, and when you open a station or a bus stop it asks the Land Transport Authority for live crowd levels, bus arrival times, train service alerts and lift outages; these requests contain no card data and no account. The map's Live view, if you switch its layers on, asks LTA DataMall for taxis, traffic, carparks, EV charging and bicycle parking and asks data.gov.sg for the weather; those requests carry nothing about you beyond your IP address, except that the Bicycle parking layer sends the centre of the map area in view, rounded to about 110 metres. When the map opens, and when you tap the Near me button, the app reads your phone's location (only while the app is open, and only if you allow it) to show where you are and the closest stations and bus stops; your location stays on your phone and is never sent to us, stored or shared. The stations and bus stops you save are kept on your phone only. If you switch on train disruption alerts in Settings, the app checks the Land Transport Authority in the background about every 15 minutes and sends you a notification on your phone. The app is free and ad-supported, and uses Google Firebase to report anonymous usage and crash information, and to be able to send you messages from us.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "NFC card reading", purpose: "Used only to read your transit card's balance, expiry and stored records when you hold it to your phone. The app can read the card but never modify it, and it cannot add balance." },
        { type: "Card data (on device)", purpose: "Balances, records, and any nickname you give a card are saved locally on your phone so your history outlives the card's own 30-record limit. They are never uploaded, and you can erase them at any time in Settings." },
        { type: "Expiry reminder (optional)", purpose: "If you switch it on, the app asks for notification permission and schedules one notification on your phone for 30 days before your card expires. It is created and delivered locally on the device; nothing is sent to us." },
        { type: "History export (optional)", purpose: "When you tap Export, the app writes your saved records to a temporary CSV file on your phone and opens Android's share sheet so you can choose where it goes. The file goes only to the app you pick; we never receive it." },
        { type: "Purchase status (optional)", purpose: "The app is free and ad-supported. You can pay once to remove ads for life. The payment is handled entirely by Google Play, so we never see your card or payment details. The app only asks Google Play whether this Google account owns the purchase, and keeps a note on your phone so ads stay off." },
        { type: "Exchange rates", purpose: "Once a day the app downloads public currency exchange rates to show your balance in your home currency. The request contains no card data and nothing about you beyond what any web request carries (such as your IP address)." },
        { type: "Street map", purpose: "The map loads map tiles from OpenFreeMap as you pan and zoom. Each request carries the part of the map being shown and, like any web request, your IP address. It carries no card data and no account. Because the map opens on your position when you allow location, the part of the map requested then is the area around you, which like any web request goes with your IP address. Station, exit, timetable and bus stop information is stored inside the app, so searching and planning a trip run on your phone." },
        { type: "Location (optional)", purpose: "If you allow it, the app reads your phone's approximate or precise location while it is open: when the map opens, and each time you tap the Near me button. It is used on your phone only, to centre the map on you, to draw where you are and to list the closest stations and bus stops by straight-line distance. It is never stored, never sent to us and never shared with anyone else, and the app never reads your location in the background. You can decline, and everything else in the app still works." },
        { type: "Saved places (on device)", purpose: "The stations and bus stops you star are saved on your phone so you can find them again. They are never uploaded, and Delete local data in Settings removes them." },
        { type: "Train disruption alerts (optional)", purpose: "If you switch it on in Settings, the app asks for notification permission and, about every 15 minutes (sometimes later to save battery), asks the Land Transport Authority whether a train line is disrupted, then sends a notification on your phone if so. The request carries only your IP address, like any web request; nothing about you or your card is sent, and nothing is sent to us. You can switch it off at any time." },
        { type: "Messages from us (Firebase)", purpose: "The app includes Firebase Cloud Messaging and Firebase In-App Messaging, so we can show you an occasional message about the app. Firebase gives your installation of the app an identifier and uses it to deliver them, and receives the device model, OS version and app version. No card data, location or saved places are sent. Notifications from us need your notification permission, which you can refuse or withdraw in Android settings." },
        { type: "Live station and bus information", purpose: "When you open a station card, a bus stop card, the bus view or the saved places list, the app asks the Land Transport Authority's DataMall for that line's crowd levels and lift outages, or that bus stop's arrival times, and the Metro view asks whether a train line is disrupted. The request names only the line or the bus stop and carries your IP address; nothing about you or your card is sent. It is asked for once and refreshed while the card stays open." },
        { type: "Live map layers (optional)", purpose: "In the map's Live view you switch layers on one at a time: taxis, taxi stands, traffic incidents and cameras, road signs, flood alerts, carparks, EV charging, bicycle parking and the weather. The app asks LTA DataMall and data.gov.sg for them directly, with no server of ours in between, and only while a layer is switched on and the Live view is on screen. Each request carries your IP address, as any web request does, and nothing about you or your card. Which layers you switched on is remembered on your phone and cleared by Delete local data." },
        { type: "Bicycle parking layer (optional)", purpose: "When you switch on the Bicycle parking layer, the app sends the centre of the map area you are looking at to LTA, rounded to about 110 metres, to find racks nearby. That position is not stored by the app and is not sent to us." },
        { type: "Advertising identifier", purpose: "Your device's advertising ID and coarse device information are used by Google AdMob to show ads and to limit how often you see the same one. This is handled by Google, not by us — we never receive it." },
        { type: "Usage events", purpose: "Anonymous counts of what happens in the app — that a scan succeeded, that a scan failed and why, that a card was renamed, that history was exported, that the language or currency was changed, which screens such as the map or a guide topic were opened. Never your balance, your card number, your records or a nickname: no card data is included in any event." },
        { type: "Crash and performance diagnostics", purpose: "If the app crashes or runs slowly, the device model, OS version, app version and a stack trace are sent so the fault can be found and fixed." },
      ],
      thirdParties: [
        {
          name: "Google AdMob",
          purpose: "Shows the ads that keep the app free, and applies frequency limits so the same ad is not repeated.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "Google Firebase (Analytics, Crashlytics, Performance Monitoring, Cloud Messaging, In-App Messaging)",
          purpose: "Anonymous usage counts, crash reports and performance measurements, and delivery of messages from us to your installation of the app. No card data, location or saved places are ever sent.",
          policyUrl: "https://firebase.google.com/support/privacy",
        },
        {
          name: "Google Play Billing",
          purpose: "Processes the optional one-time purchase that removes ads and tells the app whether you own it. We receive no payment details.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "ExchangeRate-API (open.er-api.com)",
          purpose: "Supplies the daily currency exchange rates used to convert your balance. No card or personal data is sent.",
          policyUrl: "https://www.exchangerate-api.com/terms",
        },
        {
          name: "OpenFreeMap",
          purpose: "Supplies the map tiles for the street map. Its privacy policy says it has no user accounts, uses no cookies or tracking, and does not store IP addresses in its normal access logs. Map data is © OpenStreetMap contributors.",
          policyUrl: "https://openfreemap.org/privacy/",
        },
        {
          name: "Land Transport Authority (LTA DataMall)",
          purpose: "Supplies the live station crowd levels, bus arrival times, train service alerts and lift outages, and the Live view's taxis, traffic, carparks, EV charging and bicycle parking. Only the line or the bus stop being viewed is sent, with your IP address, plus, for the Bicycle parking layer, the centre of the map area in view rounded to about 110 metres; no card or personal data.",
          policyUrl: "https://www.lta.gov.sg/content/ltagov/en/privacy-statement.html",
        },
        {
          name: "data.gov.sg (Government of Singapore open data)",
          purpose: "Supplies the weather shown in the map's Live view: the 2-hour forecast, rainfall and temperature. The request carries your IP address and nothing else about you.",
          policyUrl: "https://data.gov.sg",
        },
      ],
      dataDeletion: {
        summary:
          "Your card data lives on your phone alone, so erasing it is immediate and needs no request to us. Anonymous usage and crash reports held by Firebase are not tied to your identity; uninstalling stops any further reporting, and you can ask us to purge what has already been collected.",
        steps: [
          "Open the app and go to the Settings tab.",
          "Under Data, tap \"Delete local data\".",
          "Confirm. Every saved card, its nickname, its stored history, any saved stations and bus stops, any scheduled expiry reminders, which Live layers were switched on, and the cached exchange rates are removed from the phone straight away. A purchase is tied to your Google account, not to this data, and can be restored at any time.",
          "To remove everything at once instead, uninstall the app — all of its local data goes with it.",
        ],
      },
    },
  },
  {
    slug: "malaysia-transit-map",
    name: "Malaysia MRT, LRT & Bus Map",
    tagline: "An offline train and bus map for Kuala Lumpur and Malaysia, with directions and live buses.",
    category: "Navigation",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#1E7FD0", to: "#0B5FA5", ink: "#04233F" },
    glyph: "compass",
    iconSrc: "/apps/malaysia-transit-map/icon.png",
    screenshots: [
      "/apps/malaysia-transit-map/screens/01-map.png",
      "/apps/malaysia-transit-map/screens/02-directions.png",
      "/apps/malaysia-transit-map/screens/03-bus.png",
      "/apps/malaysia-transit-map/screens/04-explore.png",
      "/apps/malaysia-transit-map/screens/05-passport.png",
      "/apps/malaysia-transit-map/screens/06-intercity.png",
    ],
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.klmetromap",
    version: "0.1.0",
    updated: "2026-10-21",
    short:
      "Get around Malaysia by MRT, LRT, KTM Komuter and city bus, with offline train directions, live buses and a station passport, in 5 languages.",
    description: [
      "Malaysia MRT, LRT & Bus Map puts the Klang Valley rail network and the bus services of eleven Malaysian cities on one map. Pick two stations and see the scheduled minutes on the train and how many changes. The timetables are inside the app, so train directions, station cards and bus routes work with no signal.",
      "Rail covers the LRT, MRT, Monorail, BRT Sunway and KTM Komuter lines. Buses cover Kuala Lumpur, Penang, Ipoh, Seremban, Melaka, Johor Bahru, Alor Setar, Kangar, Kota Bharu, Kuala Terengganu and Kuching: search a route to draw it with all its stops, and watch live bus positions move on the map. A list of intercity departures covers ETS and other KTM long-distance trains between two stations.",
      "Collect a stamp for every Rapid Rail station you visit in the Station Passport, set an alarm to be alerted near your stop, and browse places to visit with their nearest station. There is no account. The app is free with ads, and a one-time purchase removes them. English, Bahasa Melayu, 简体中文, Bahasa Indonesia and বাংলা. Unofficial: not affiliated with Prasarana, Rapid KL, KTMB, BAS.MY, Touch 'n Go or any operator or government body. It shows scheduled times only, with no fares or bus arrival times, and it cannot read Touch 'n Go cards.",
    ],
    features: [
      { icon: "compass", title: "Offline train directions", body: "Choose two stations for the scheduled time on the train and the number of changes. No download and no signal needed." },
      { icon: "globe", title: "Buses in 11 cities", body: "Search a route to see all its stops, and watch live bus positions on the map in Kuala Lumpur and other cities." },
      { icon: "star", title: "Station Passport and alarm", body: "Stamp every Rapid Rail station you visit, and get alerted when you are close to your stop." },
      { icon: "lock", title: "No account", body: "Your location is used on your phone only, to show what is near you, and is never stored or sent to us." },
    ],
    screens: [
      { kind: "list", title: "Stations" },
      { kind: "stat", title: "Passport" },
    ],
    privacy: {
      lastUpdated: "2026-10-21",
      summary:
        "There is no account and no sign-up. Train and bus timetables are stored inside the app, so searching and planning a trip run on your phone. The street map loads map tiles from OpenFreeMap, and while the Bus view is open the app asks the Malaysian government's open data service (data.gov.my) for live bus positions; these requests contain no account and nothing about you beyond your IP address. If you allow it, the app reads your phone's location (only while the app is open) to show where you are, the closest stations and bus stops, to stamp your Station Passport and to alert you near your stop; your location stays on your phone and is never sent to us, stored or shared. Your passport stamps, saved places and recent routes are kept on your phone only. The app is free and ad-supported, and uses Google Firebase to report anonymous usage and crash information, and to be able to send you messages from us.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Street map", purpose: "The map loads map tiles from OpenFreeMap as you pan and zoom. Each request carries the part of the map being shown and, like any web request, your IP address. It carries no account. With no connection the app draws the lines, stations and routes on a plain background. Station, timetable and bus stop information is stored inside the app." },
        { type: "Live bus positions", purpose: "While the Bus view is open, about every 30 seconds the app asks data.gov.my for the positions of buses in the city you are looking at. The request names the city's feed and carries your IP address; nothing about you is sent, and nothing is sent to us. Positions older than 5 minutes are not shown." },
        { type: "Location (optional)", purpose: "If you allow it, the app reads your phone's approximate or precise location while it is open, for Near me, the Station Passport check-in (within about 150 metres of a station) and the get-off alarm (within about 700 metres, straight-line). It is used on your phone only, never stored, never sent to us and never shared, and the app never reads your location in the background. You can decline, and everything else in the app still works." },
        { type: "Get-off alarm notification (optional)", purpose: "If you arm the alarm, the app asks for notification permission and shows a notification on your phone when you are close to your stop. It is created and delivered locally on the device; nothing is sent to us. The alarm works only while the app is open." },
        { type: "Passport, saved places and recent routes (on device)", purpose: "The stations you stamp, the stations and stops you star and the routes you search are saved on your phone so you can find them again. They are never uploaded, and uninstalling the app removes them." },
        { type: "Purchase status (optional)", purpose: "The app is free and ad-supported. You can pay once to remove ads. The payment is handled entirely by Google Play, so we never see your card or payment details. The app only asks Google Play whether this Google account owns the purchase, and keeps a note on your phone so ads stay off." },
        { type: "Messages from us (Firebase)", purpose: "The app includes Firebase Cloud Messaging and Firebase In-App Messaging, so we can show you an occasional message about the app. Firebase gives your installation of the app an identifier and uses it to deliver them, and receives the device model, OS version and app version. No location, passport stamps or saved places are sent. Notifications from us need your notification permission, which you can refuse or withdraw in Android settings." },
        { type: "Advertising identifier", purpose: "Your device's advertising ID and coarse device information are used by Google AdMob to show ads and to limit how often you see the same one. This is handled by Google, not by us. There are no ads on the map screen." },
        { type: "Usage events", purpose: "Anonymous counts of what happens in the app, such as which screens or guide topics were opened, that the language or theme was changed, and whether an ad was shown. Never your location, the stations you searched or your routes." },
        { type: "Crash and performance diagnostics", purpose: "If the app crashes or runs slowly, the device model, OS version, app version and a stack trace are sent so the fault can be found and fixed." },
      ],
      thirdParties: [
        {
          name: "Google AdMob",
          purpose: "Shows the ads that keep the app free, and applies frequency limits so the same ad is not repeated.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "Google Firebase (Analytics, Crashlytics, Performance Monitoring, Cloud Messaging, In-App Messaging)",
          purpose: "Anonymous usage counts, crash reports and performance measurements, and delivery of messages from us to your installation of the app. No location, passport stamps or saved places are ever sent.",
          policyUrl: "https://firebase.google.com/support/privacy",
        },
        {
          name: "Google Play Billing",
          purpose: "Processes the optional one-time purchase that removes ads and tells the app whether you own it. We receive no payment details.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "OpenFreeMap",
          purpose: "Supplies the map tiles for the street map. Its privacy policy says it has no user accounts, uses no cookies or tracking, and does not store IP addresses in its normal access logs. Map data is © OpenStreetMap contributors.",
          policyUrl: "https://openfreemap.org/privacy/",
        },
        {
          name: "data.gov.my (Government of Malaysia open data)",
          purpose: "Supplies the live bus positions shown while the Bus view is open. Only the city's feed is requested, with your IP address; no location or personal data. The train and bus timetables stored in the app come from the same open data (Prasarana, KTMB and BAS.MY).",
          policyUrl: "https://data.gov.my",
        },
      ],
      dataDeletion: {
        summary:
          "Your passport stamps, saved places and recent routes live on your phone alone, so removing them needs no request to us. Anonymous usage and crash reports held by Firebase are not tied to your identity; uninstalling stops any further reporting, and you can ask us to purge what has already been collected.",
        steps: [
          "To remove everything, uninstall the app. All of its local data goes with it.",
          "To remove a saved place, open it and tap the star again.",
          "To ask us to purge anonymous usage or crash reports already collected, email us using the address on the Contact page.",
        ],
      },
    },
  },
  {
    slug: "singapore-bus-mrt-live",
    name: "Singapore Bus & MRT Live",
    tagline: "Live buses, MRT crowds, taxis, parking and weather on one Singapore map.",
    category: "Navigation",
    status: "coming-soon",
    platforms: ["Android"],
    accent: { from: "#EF4D5B", to: "#D92D3B", ink: "#3A0710" },
    glyph: "compass",
    iconSrc: "/apps/singapore-bus-mrt-live/icon.png",
    version: "0.1.0",
    updated: "2026-11-09",
    short:
      "One map for Singapore's MRT and LRT, buses, roads, taxis, parking, EV charging, bicycle parking and weather, with live bus arrivals and MRT station crowd levels. No account, in four languages.",
    description: [
      "Singapore Bus & MRT Live puts the MRT and LRT network, every bus stop and live road information on one map. Tap a bus stop for the next buses and how full they are, tap a station for its crowd level, train times and lift outages, and pick any two stations for the scheduled minutes on the train. Station and bus stop information is stored inside the app, and every bus service shows all its stops.",
      "The Live view adds layers you switch on one by one, drawn from LTA DataMall and data.gov.sg: taxis and taxi stands, carparks with free lots, traffic incidents and cameras, road signs, flood alerts, EV charging points with how many are free, bicycle parking, and the weather (the 2-hour forecast, rainfall and temperature). A Road info screen lists expressway travel times, road works, planned openings and faulty traffic lights. Train disruption alerts can be switched on to notify you.",
      "There is no account and no sign-up. Your location is used only while the app is open and only when you ask (Near me), and is never stored or sent to us. The app is free with ads. English, 简体中文, বাংলা and Bahasa Melayu (the translations other than English are machine-made). Unofficial: not affiliated with LTA, PUB, NEA, OneMap, data.gov.sg or any transit operator. Live data can be late, wrong or missing. It shows no fares and no walking times of its own, and this version does not plan door-to-door routes.",
    ],
    features: [
      { icon: "compass", title: "Live bus arrivals", body: "Tap a bus stop for the next buses and how full they are, refreshed every 20 seconds while its card is open. Search any service to see all its stops." },
      { icon: "globe", title: "Live map layers", body: "Taxis, carparks, EV charging, traffic incidents and cameras, flood alerts, bicycle parking and weather, switched on one at a time." },
      { icon: "bell", title: "MRT crowds and alerts", body: "See how crowded a station is and whether its lifts are out, and get a notification when a line is disrupted if you switch alerts on." },
      { icon: "lock", title: "No account", body: "Your location is used on your phone only, when you ask, and is never stored or sent to us." },
    ],
    screens: [
      { kind: "list", title: "Stations" },
      { kind: "stat", title: "Crowd" },
    ],
    privacy: {
      lastUpdated: "2026-11-10",
      summary:
        "There is no account and no sign-up, and no server of ours: the app asks LTA DataMall and data.gov.sg for live data straight from your phone, and loads map tiles from OpenFreeMap. Those requests carry no account and nothing about you beyond your IP address, with one exception: when the Bicycle parking layer is switched on, the centre of the map area you are looking at, rounded to about 110 metres, is sent to LTA to find parking nearby. If you allow it, the app reads your phone's location (only while the app is open, and only when you ask) to show what is near you; it stays on your phone and is never sent to us, stored or shared. Your saved places and settings are kept on your phone only. The app is free and ad-supported, using Google AdMob. The app also uses Google Firebase to count which screens are opened, to find crashes and to measure speed, using a random ID for this installation and never a place, a search or your location (details below).",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Live transport and road data", purpose: "Bus arrivals, MRT crowd levels and alerts, lift outages, taxis, carparks, traffic, EV charging, bicycle parking and weather come from LTA DataMall and data.gov.sg. The app asks them directly, with no server of ours in between. Each request carries your IP address, as any web request does, and nothing else about you. Bus arrivals refresh about every 20 seconds while a bus stop card is open, and the live layers refresh no faster than their data does, only while they are switched on." },
        { type: "Bicycle parking layer (optional)", purpose: "When you switch on the Bicycle parking layer, the app sends the centre of the map area you are looking at to LTA, rounded to about 110 metres, to find racks nearby. That position is not stored by the app and is not sent to us." },
        { type: "Street map", purpose: "The map loads map tiles from OpenFreeMap as you pan and zoom. Each request carries the part of the map being shown and, like any web request, your IP address. It carries no account." },
        { type: "Location (optional)", purpose: "If you allow it, the app reads your phone's approximate or precise location while it is open: when the map opens (to start where you are), when you tap Near me, or when you choose My location in the Plan tab. It is used on your phone only, never stored, never sent to us and never shared, and the app never reads your location in the background. You can decline, and everything else in the app still works." },
        { type: "Saved places and settings (on device)", purpose: "The stations and bus stops you save, your language and theme, and which live layers you switched on are kept on your phone only. Settings, then Delete local data, removes them, and so does uninstalling the app." },
        { type: "Train disruption alerts (optional)", purpose: "If you switch them on, the app asks for notification permission, checks LTA's service status in the background about every 15 minutes and shows a notification on your phone. The check carries your IP address and nothing else about you. It is not a guarantee: check LTA for live status." },
        { type: "Advertising identifier", purpose: "Your device's advertising ID, IP address and coarse device information are used by Google AdMob to show ads and to limit how often you see the same one. This is handled by Google, not by us. Where the law requires it (for example the EEA, the UK and Switzerland), the app first asks for your consent in a form from Google. The app never gives the ads software your exact location." },
        { type: "Usage statistics, crash reports and speed (Google Firebase)", purpose: "Firebase Analytics counts which screens are opened and which live layers are switched on or off, as counts and fixed labels. It never records a place, a station, a bus stop, a search or your location. Firebase Crashlytics sends a report when the app crashes (what went wrong inside the app, plus the phone model, Android version and free memory). Firebase Performance Monitoring measures how quickly the app starts, draws screens and loads data. To do this Firebase collects a random ID for this installation, basic phone and app information (model, Android version, language, app version) and your IP address, from which Google can work out an approximate location. None of it is linked to a name, because there is no account. Firebase Cloud Messaging and In-App Messaging use the same installation ID so the developer can show a notice; the app sends none at present. There is no setting in this version to switch these off." },
      ],
      thirdParties: [
        {
          name: "Google AdMob",
          purpose: "Shows the ads that keep the app free, and applies frequency limits so the same ad is not repeated.",
          policyUrl: "https://policies.google.com/privacy",
        },
        {
          name: "Google Firebase (Analytics, Crashlytics, Performance Monitoring, Cloud Messaging, In-App Messaging)",
          purpose: "Counts which screens are used, reports crashes and measures speed, from a random per-installation ID and basic phone and app information. It never receives a place or your location from the app.",
          policyUrl: "https://firebase.google.com/support/privacy",
        },
        {
          name: "LTA DataMall (Land Transport Authority, Singapore)",
          purpose: "Supplies live bus arrivals, MRT crowd levels and alerts, lift outages, taxis, carparks, traffic, EV charging and bicycle parking. The app asks it directly; each request carries your IP address and, for the Bicycle parking layer, the rounded centre of the map area in view.",
          policyUrl: "https://datamall.lta.gov.sg",
        },
        {
          name: "data.gov.sg (Government of Singapore open data)",
          purpose: "Supplies the weather shown in the Live view: the 2-hour forecast, rainfall and temperature. The request carries your IP address and nothing else about you.",
          policyUrl: "https://data.gov.sg",
        },
        {
          name: "OpenFreeMap",
          purpose: "Supplies the map tiles for the street map. Its privacy policy says it has no user accounts, uses no cookies or tracking, and does not store IP addresses in its normal access logs. Map data is © OpenStreetMap contributors.",
          policyUrl: "https://openfreemap.org/privacy/",
        },
      ],
      dataDeletion: {
        summary:
          "Everything the app keeps lives on your phone alone, so removing it needs no request to us.",
        steps: [
          "To remove your saved places, layer choices and settings, open Settings in the app and choose Delete local data.",
          "To remove a saved place only, open it and tap the star again.",
          "To remove everything, uninstall the app. All of its local data goes with it.",
        ],
      },
    },
  },
  {
    slug: "arrow-glide",
    name: "Arrow Glide",
    tagline: "Untangle the arrows. One clear path at a time.",
    category: "Games",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#5B7FF7", to: "#2F5BEA", ink: "#0C1A4A" },
    glyph: "arrow",
    iconSrc: "/apps/arrow-glide/icon.png",
    screenshots: [
      "/apps/arrow-glide/screens/01-play.png",
      "/apps/arrow-glide/screens/02-praise.png",
      "/apps/arrow-glide/screens/03-win.png",
      "/apps/arrow-glide/screens/04-daily.png",
      "/apps/arrow-glide/screens/05-big.png",
      "/apps/arrow-glide/screens/06-dark.png",
    ],
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.clearpath",
    version: "0.5.1",
    updated: "2026-12-11",
    short:
      "A calm arrow puzzle: tap an arrow with a clear path and it slides off the board. 1,000 levels plus a new puzzle every day.",
    description: [
      "Arrow Glide is a relaxing logic puzzle. The board is full of tangled arrows. Tap one, and if nothing is in its way it slides out. Find the right order and clear them all.",
      "There is no timer and there are no lives to lose. A wrong tap costs a star, never the game, and you can undo as often as you like. Every one of the 1,000 levels has been checked to be solvable, and boards grow from a few arrows to large mazes you can scroll and zoom.",
    ],
    features: [
      { icon: "arrow", title: "1,000 levels", body: "Start small, then take on boards so large that you scroll and zoom to solve them." },
      { icon: "calendar", title: "Daily challenge", body: "A new puzzle every day. Keep your streak and finish the month for a trophy." },
      { icon: "leaf", title: "No timer, no lives", body: "Think as long as you want. Undo is unlimited and every level can be solved." },
      { icon: "moon", title: "Light and dark", body: "Pick a theme or follow your phone. Leave any time and your game is saved." },
    ],
    screens: [
      { kind: "stat", title: "Levels" },
      { kind: "calendar", title: "Daily challenge" },
    ],
    privacy: {
      lastUpdated: "2026-12-11",
      summary:
        "Arrow Glide is free to play and supported by ads. There is no account, and we never ask for your name, email or contacts. Your levels, stars and settings are stored on your phone. Google services in the app process device information to show ads, count anonymous usage and report crashes.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Game progress and settings", purpose: "Levels, stars, daily puzzles, unfinished games and your sound and theme choices are stored on your phone. We have no server that receives them. If Android backup is switched on, Google may keep a copy in your own Google account so it can be restored on a new phone." },
        { type: "Advertising ID and device information", purpose: "Google AdMob uses your advertising ID, IP address (which can show your approximate location), device information and how you interact with ads to show and measure ads and prevent fraud. Where the law requires it, the app asks for your consent first, and you can change your answer under Settings, Ad choices." },
        { type: "App usage", purpose: "Google Firebase Analytics records events such as a level being started or finished, with an app instance ID that is not linked to your name, so we can see which levels are too hard." },
        { type: "Crash reports", purpose: "Google Firebase Crashlytics records technical details and an installation ID when the app fails, so we can fix the problem." },
      ],
      thirdParties: [
        { name: "Google AdMob", purpose: "Advertising and ad consent", policyUrl: "https://policies.google.com/privacy" },
        { name: "Google Firebase (Analytics, Crashlytics)", purpose: "Anonymous usage analytics and crash reporting", policyUrl: "https://firebase.google.com/support/privacy" },
      ],
      dataDeletion: {
        summary: "Your progress lives on your phone, so you can erase it yourself at any time.",
        steps: [
          "In the app, open Settings and choose Reset progress. This erases your levels, stars and daily puzzles.",
          "To erase everything, including settings, uninstall the app or clear its storage in your phone's settings.",
          "To remove the advertising ID, open your phone's Settings, then Privacy, then Ads, and delete or reset it.",
          "For anything else, email us and we will reply within 30 days.",
        ],
      },
    },
  },
  {
    slug: "color-tube",
    name: "Color Tube",
    tagline: "Pour, sort, and fill every tube with one color.",
    category: "Games",
    status: "coming-soon",
    platforms: ["Android"],
    accent: { from: "#FFD21F", to: "#F0A500", ink: "#12292F" },
    glyph: "star",
    iconSrc: "/apps/color-tube/icon.png",
    screenshots: [
      "/apps/color-tube/screens/01-pour.png",
      "/apps/color-tube/screens/02-daily.png",
      "/apps/color-tube/screens/03-mystery.png",
      "/apps/color-tube/screens/04-looks.png",
      "/apps/color-tube/screens/05-dark.png",
    ],
    version: "0.1.0",
    updated: "2026-12-11",
    short:
      "A calm water sort puzzle: pour colors from tube to tube until each one holds a single color. 1,000 levels plus a new puzzle every day.",
    description: [
      "Color Tube is a calm water sort puzzle. Tap a tube and pour its color onto the same color or into an empty tube. When a tube holds just one color, a cork closes it. Cork them all to win.",
      "There is no timer and there are no lives to lose, and you can undo every pour. The 1,000 levels grow from two colors to twelve, and every one can be won without hints or extra tubes.",
    ],
    features: [
      { icon: "calendar", title: "A new puzzle every day", body: "Play the daily puzzle and build a streak. Missed a day? Play it later and the streak joins up again." },
      { icon: "spark", title: "Mystery levels", body: "Hidden layers show their color only when they reach the top." },
      { icon: "leaf", title: "Unlimited undo", body: "Take back as many pours as you want. Undo never costs an ad." },
      { icon: "star", title: "Your own look", body: "Earn stars to unlock new tube shapes and backgrounds. Stars are never spent." },
    ],
    screens: [
      { kind: "stat", title: "Levels" },
      { kind: "calendar", title: "Daily puzzle" },
    ],
    privacy: {
      lastUpdated: "2026-12-11",
      summary:
        "Color Tube is free to play and supported by ads. There is no account, and we never ask for your name, email or contacts. Your levels, stars and settings are stored on your phone. Google services in the app process device information to show ads, count anonymous usage and report crashes.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Game progress and settings", purpose: "Levels, stars, daily puzzles, unfinished games and your sound, theme, tube and background choices are stored on your phone. We have no server that receives them. If Android backup is switched on, Google may keep a copy in your own Google account so it can be restored on a new phone." },
        { type: "Advertising ID and device information", purpose: "Google AdMob uses your advertising ID, IP address (which can show your approximate location), device information and how you interact with ads to show and measure ads and prevent fraud. Where the law requires it, the app asks for your consent first, and you can change your answer under Settings, Ad privacy choices." },
        { type: "App usage", purpose: "Google Firebase Analytics records events such as a level being started or finished, a hint being used or a new look being chosen, with an app instance ID that is not linked to your name, so we can see which levels are too hard." },
        { type: "Crash reports", purpose: "Google Firebase Crashlytics records technical details and an installation ID when the app fails, so we can fix the problem." },
      ],
      thirdParties: [
        { name: "Google AdMob", purpose: "Advertising and ad consent", policyUrl: "https://policies.google.com/privacy" },
        { name: "Google Firebase (Analytics, Crashlytics)", purpose: "Anonymous usage analytics and crash reporting", policyUrl: "https://firebase.google.com/support/privacy" },
      ],
      dataDeletion: {
        summary: "Your progress lives on your phone, so you can erase it yourself at any time.",
        steps: [
          "In the app, open Settings and choose Reset progress. This erases your levels, stars, daily puzzles and unfinished games.",
          "To erase everything, including settings, uninstall the app or clear its storage in your phone's settings.",
          "To remove the advertising ID, open your phone's Settings, then Privacy, then Ads, and delete or reset it.",
          "For anything else, email us and we will reply within 30 days.",
        ],
      },
    },
  },
  {
    slug: "screwy-paws",
    name: "Screwy Paws",
    tagline: "Unscrew the boards, free the pets.",
    category: "Games",
    status: "coming-soon",
    platforms: ["Android"],
    accent: { from: "#FFC93F", to: "#F08A24", ink: "#21170E" },
    glyph: "star",
    iconSrc: "/apps/screwy-paws/icon.png",
    screenshots: [
      "/apps/screwy-paws/screens/01-play.png",
      "/apps/screwy-paws/screens/02-swing.png",
      "/apps/screwy-paws/screens/03-friends.png",
      "/apps/screwy-paws/screens/04-daily.png",
      "/apps/screwy-paws/screens/05-dark.png",
    ],
    version: "1.0.0",
    updated: "2026-12-30",
    short:
      "A screw puzzle with pets to free: take out the screws in the right order and let the boards fall. 5,000 levels plus a new puzzle every day.",
    description: [
      "A pet is waiting behind the boards. Tap a screw and it flies to the box of its color, or waits in the tray when there is no open box. Take out every screw to set your new friend free.",
      "There is no timer and there are no lives to lose, and undo is free and unlimited. Every one of the 5,000 levels can be won without boosters.",
    ],
    features: [
      { icon: "star", title: "Friends to free", body: "Free 88 pets as you play, and 6 party friends who only come to the daily puzzle." },
      { icon: "calendar", title: "A new puzzle every day", body: "Play the daily puzzle and build a streak. Missed a day? Play it later and the streak joins up again." },
      { icon: "spark", title: "New twists", body: "Ice, ropes, locks and shutters join in as the levels go up." },
      { icon: "spark", title: "Dress up your friends", body: "Win coins and choose hats, glasses, scarves and new views from the window." },
      { icon: "leaf", title: "Unlimited undo", body: "Take back as many screws as you want. Undo never costs an ad." },
    ],
    screens: [
      { kind: "stat", title: "Levels" },
      { kind: "calendar", title: "Daily puzzle" },
    ],
    privacy: {
      lastUpdated: "2026-12-30",
      summary:
        "Screwy Paws is free to play, supported by ads and optional purchases. There is no account, and we never ask for your name, email or contacts. Your levels, friends, coins and settings are stored on your phone. Google services in the app process device information to show ads, handle purchases, count anonymous usage and report crashes.",
      collectsPersonalData: false,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Game progress and settings", purpose: "Levels, daily puzzles, unfinished games, your coins, items and outfits, the friend on your home screen and your sound, vibration and theme choices are stored on your phone. We have no server that receives them. If Android backup is switched on, Google may keep a copy in your own Google account so it can be restored on a new phone." },
        { type: "Advertising ID and device information", purpose: "Google AdMob uses your advertising ID, IP address (which can show your approximate location), device information, diagnostics and how you interact with the app and its ads to show and measure ads and prevent fraud. Where the law requires it, the app asks for your consent first, and you can change your answer under Settings, Ad privacy choices." },
        { type: "App usage", purpose: "Google Firebase Analytics records events such as a level being started or finished, a booster being used or a friend being put on the home screen, with an app instance ID that is not linked to your name, so we can see which levels are too hard." },
        { type: "Purchases", purpose: "You can buy optional items through Google Play. Google handles the payment and we never see your card or bank details. The app receives from Google which product was bought and a purchase token, and keeps them on your phone so that you get what you paid for. We also record which product was bought in Google Analytics for Firebase, which may collect the price and currency as well, to understand how the app is used. To ask for a refund, use Google Play or write to us." },
        { type: "Crash reports", purpose: "Google Firebase Crashlytics records technical details and an installation ID when the app fails, so we can fix the problem." },
      ],
      thirdParties: [
        { name: "Google Play", purpose: "Payments for optional purchases", policyUrl: "https://policies.google.com/privacy" },
        { name: "Google AdMob", purpose: "Advertising and ad consent", policyUrl: "https://policies.google.com/privacy" },
        { name: "Google Firebase (Analytics, Crashlytics)", purpose: "Anonymous usage analytics and crash reporting", policyUrl: "https://firebase.google.com/support/privacy" },
      ],
      dataDeletion: {
        summary: "Your progress lives on your phone, so you can erase it yourself at any time.",
        steps: [
          "In the app, open Settings and choose Reset progress. This erases your levels, daily puzzles and unfinished games. Your coins and items stay.",
          "To erase everything, including settings, coins and items, uninstall the app or clear its storage in your phone's settings.",
          "To remove the advertising ID, open your phone's Settings, then Privacy, then Ads, and delete or reset it.",
          "For anything else, email us and we will reply within 30 days.",
        ],
      },
    },
  },
  {
    slug: "cards-29",
    name: "Cards 29",
    tagline: "The classic Twenty-Nine card game, offline against smart computer players.",
    category: "Games",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#F6C445", to: "#C6820F", ink: "#3A2606" },
    glyph: "star",
    iconSrc: "/apps/cards-29/icon.png",
    screenshots: [
      "/apps/cards-29/screens/01-home.png",
      "/apps/cards-29/screens/02-bid.png",
      "/apps/cards-29/screens/03-play.png",
      "/apps/cards-29/screens/04-score.png",
      "/apps/cards-29/screens/05-settings.png",
    ],
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.cards29",
    version: "1.0.0",
    updated: "2026-12-15",
    short:
      "Play Twenty-Nine (29), the 4-player trick-taking card game, offline with a computer partner against two computer opponents.",
    description: [
      "Cards 29 brings the classic Twenty-Nine card game to your phone. Bid from 16 to 28, pick a hidden trump, and take the tricks that carry points (Jacks, Nines, Aces and Tens) with your partner across the table. The first team to reach +6 wins the match.",
      "You play with a computer partner against two computer opponents, and no internet is needed. Choose Easy to learn, Medium for practice or Hard for a real challenge. The rules are the ones people play at home: the hidden trump, the trump reveal, the pair (marriage), the last-trick point and the Single hand, with the score kept the traditional way, a six covered by a card. In English, Español and Français.",
    ],
    features: [
      { icon: "users", title: "Partner play", body: "The real 4-player game: you and your computer partner against two computer opponents." },
      { icon: "spark", title: "Three computer levels", body: "Easy to learn, Medium for practice, and Hard, which thinks ahead and plays to win." },
      { icon: "star", title: "Real 29 rules", body: "Bidding, hidden trump, trump reveal, pair (marriage), Single and the last-trick point." },
      { icon: "globe", title: "No Wi-Fi needed", body: "Play anywhere, on a bus or a plane. In English, Spanish and French." },
    ],
    screens: [
      { kind: "stat", title: "Match" },
      { kind: "split", title: "Scoreboard" },
    ],
    privacy: {
      lastUpdated: "2026-12-29",
      summary:
        "Cards 29 is free to play and supported by ads. You can play offline without signing up. When you open the app it gets a random player ID from Google Firebase. To play online, keep your progress or buy coins, you can sign in with your Google account; we then store your Google email address with your player, along with the name you choose, your coins, online results and purchases. Ads and Firebase also collect your advertising ID, approximate location (from your IP address), app usage and crash reports. You can delete your account and its data from the app at any time.",
      collectsPersonalData: true,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Player ID", purpose: "A random ID from Firebase Authentication, created when you open the app. It keeps your coins, name and online results together." },
        { type: "Email address", purpose: "Only if you sign in with Google: your Google email is stored with your player so you can get your progress back on a new phone.", optional: true },
        { type: "Display name", purpose: "The name you choose, shown to other players online and on the leaderboard.", optional: true },
        { type: "Online game data", purpose: "Room codes, game moves and match results are synced so all players stay in sync and the leaderboard is fair.", optional: true },
        { type: "Purchase history", purpose: "When you buy coins or remove ads, the Google Play order is checked and recorded so you get what you paid for once. We never see your card details.", optional: true },
        { type: "Advertising ID and approximate location", purpose: "Used by Google AdMob to show ads, limit how often you see the same one, and measure them. Location is approximate, from your IP address." },
        { type: "App usage and diagnostics", purpose: "Crash logs, app interactions and performance data from Firebase Analytics and Crashlytics, used to fix bugs and improve the game." },
      ],
      thirdParties: [
        { name: "Google AdMob", purpose: "Advertising", policyUrl: "https://support.google.com/admob/answer/6128543" },
        { name: "Google Firebase", purpose: "Sign-in, online play, analytics & crash reporting", policyUrl: "https://firebase.google.com/support/privacy" },
        { name: "Google Play Games & Google Sign-In", purpose: "Optional sign-in to keep your progress", policyUrl: "https://policies.google.com/privacy" },
        { name: "Google Play Billing", purpose: "Processing coin and remove-ads purchases", policyUrl: "https://policies.google.com/privacy" },
      ],
      dataDeletion: {
        summary:
          "You can delete your Cards 29 account and its data at any time. Deleting removes your player ID, sign-in, Google email, name, coins and online results from our servers. Records of Google Play purchases may be kept for up to the period required for accounting and fraud prevention. Anonymous, aggregated analytics are not linked to you and are not deleted.",
        steps: [
          "In Cards 29, open Settings and find the Account card.",
          "Tap \"Delete my account\", then confirm with \"Delete\". Your account and its data are deleted right away, and you continue as a new guest.",
          "If you no longer have the app, email rasel.dev.cse@gmail.com with the subject \"Delete my Cards 29 account\" and the Google email you signed in with. We will delete the account and confirm within 30 days.",
          "To reset your advertising ID, use Android Settings → Privacy → Ads.",
        ],
      },
    },
  },
  {
    slug: "feedlock",
    name: "FeedLock",
    tagline: "Block Reels and Shorts. Keep the apps you need.",
    category: "Productivity",
    status: "live",
    platforms: ["Android"],
    accent: { from: "#1FC98E", to: "#0A6F4D", ink: "#0B0F17" },
    glyph: "lock",
    iconSrc: "/apps/feedlock/icon.png",
    storeUrl: "https://play.google.com/store/apps/details?id=com.mobilemint.feedlock",
    version: "1.0.0",
    updated: "2026-10-15",
    short:
      "Stop doomscrolling: block Reels, Shorts and endless feeds without deleting the apps, with a strict mode that actually holds.",
    description: [
      "FeedLock closes the endless feeds and leaves the rest of the app alone. Reels, Shorts, Explore and Spotlight shut the moment they open, while messages, search, posting and normal videos keep working. Want an app gone completely? Block the whole app instead.",
      "Strict sessions can't be ended on a whim: changes that weaken your blocks wait until the timer runs out, and uninstall protection keeps FeedLock in place. When you really need out, there's a free 30-minute cooldown or a small instant unlock. See your screen time by app, blocked attempts, time saved and your streak. No account, and what you see, type or which apps you use is never sent. In English, Español, Deutsch, Français and Português.",
    ],
    features: [
      { icon: "shield", title: "Block just the feed", body: "Reels, Shorts, Explore and Spotlight close instantly; messages, search and posting keep working." },
      { icon: "lock", title: "A strict mode that holds", body: "Sessions that can't be ended on a whim, with uninstall protection." },
      { icon: "chart", title: "Screen time that changes habits", body: "Screen time by app, blocked attempts, time saved and your focus streak." },
      { icon: "bell", title: "Schedules and daily limits", body: "Let FeedLock start strict sessions for you, overnight or when a daily limit runs out (Pro)." },
    ],
    screens: [
      { kind: "stat", title: "Focus" },
      { kind: "list", title: "Blockers" },
    ],
    privacy: {
      lastUpdated: "2027-01-02",
      summary:
        "FeedLock blocks feeds on your phone. It uses Android's Accessibility service only to recognise the apps and feeds you chose to block so it can close them; it never records, stores or sends what you see or type. If you turn on the daily feed allowance, it also counts on your phone how long your chosen feeds are open, even when no session is running, and closes them when the minutes run out. Your rules, sessions, allowance, screen time and stats stay on your device. There is no account. If you do not have Pro, FeedLock shows ads through Google AdMob (native, interstitial and app-open ads); AdMob and Google may use the Android advertising ID, device information, your IP address (approximate location) and ad interactions to serve and measure them, and in the EEA, UK and Switzerland a consent form is shown first. Pro removes all ads, and ads are never shown during an active focus session. What you see, type or which apps you use is never used for ads or sent to AdMob. The app reports anonymous crash reports, usage events and performance data to Google Firebase (usage and performance reporting can be switched off in Settings; crash reports cannot) and registers a push token so we can send announcements. No screen content, typed text or names of your apps are ever sent. Purchases are handled by Google Play, and the app downloads a public list of feed signatures so blocking keeps working when apps change.",
      collectsPersonalData: true,
      accountRequired: false,
      showsAds: true,
      usesAnalytics: true,
      sharesWithThirdParties: true,
      childDirected: false,
      dataPoints: [
        { type: "Accessibility service", purpose: "Used only on your device to see which app is in front and whether a feed you chose to block (such as Reels or Shorts) is open, so FeedLock can close it. This happens while a session, schedule or daily limit is running, or while the daily feed allowance you turned on is active. While the service is on, FeedLock also checks in memory which app is in front, with or without a session (about every 30 seconds, and when the screen turns on, the phone is unlocked, a session starts or ends, or your FeedLock settings change); for apps you did not choose, this is not stored or sent. During a strict session it also recognises FeedLock's own pages in system settings. Screen content is never recorded, stored, logged or sent anywhere." },
        { type: "Daily feed allowance (on device)", purpose: "If you turn on the allowance, FeedLock counts how long your chosen feeds were open today. Only the current day's total is kept, with no history, and it resets for each new day. The time is stored only on your phone and is never sent. A feed that was limited when the day began, or when you turned the allowance on, stays limited until the next day even if you remove it." },
        { type: "Usage access", purpose: "Reads Android's own app-usage totals to show your screen time by app. These numbers are read and shown on your phone only and are never uploaded." },
        { type: "Installed apps", purpose: "The list of launchable apps and their icons, so you can pick which ones to block. It stays on your phone." },
        { type: "Rules, sessions and stats (on device)", purpose: "Your block list, schedules, daily limit, session state, blocked-attempt counts and streak are stored locally on your phone and deleted when you uninstall." },
        { type: "Purchases", purpose: "Subscriptions and one-time unlocks are processed by Google Play. FeedLock checks your purchase on the device; we never receive your payment details." },
        { type: "Usage events", purpose: "Anonymous events such as which FeedLock screens are opened, that setup finished, which permissions were granted, whether a session was strict and roughly how long (for example 1h), why it ended, which upgrade screen was shown, whether a purchase completed, whether you have Pro or the free plan, that the daily feed allowance was turned on (with the number of minutes) and that it ran out. Never the content of your screen, what you type, or the names of your apps. You can switch this off in Settings > Privacy." },
        { type: "Crash and performance diagnostics", purpose: "If the app crashes or runs slowly, the device model, Android version, app version, app language and a stack trace are sent so the fault can be fixed, along with start-up and network timings. Crash reports are always on; performance data can be switched off in Settings > Privacy." },
        { type: "Push token", purpose: "A Firebase Cloud Messaging token lets us send occasional announcements from the Firebase console. It identifies your installation, not you." },
        { type: "Feed signature updates", purpose: "The app periodically downloads a small, public, signed file that describes how to recognise each feed. The request contains no data about you or your usage beyond what any web request carries (such as your IP address)." },
        { type: "Advertising ID (ads)", purpose: "Android advertising ID, shared with Google AdMob for advertising and analytics. Used only for users without Pro; the ads SDK is never started for Pro users. In the EEA, UK and Switzerland it is controlled by the consent form (Google UMP), which you can reopen in Settings > Privacy (\"Privacy choices\"). You can reset or delete the advertising ID in Android settings." },
        { type: "Device information for ads", purpose: "Device model and Android version, sent to Google AdMob with ad requests for advertising and analytics. Only for users without Pro, and subject to the same consent choice in the EEA, UK and Switzerland." },
        { type: "Approximate location from IP address (ads)", purpose: "AdMob derives an approximate location from the IP address of ad requests, shared with Google AdMob for advertising and analytics. Only for users without Pro, and subject to the same consent choice in the EEA, UK and Switzerland. FeedLock never reads your precise location." },
        { type: "Ad interactions and diagnostics", purpose: "Ad impressions and taps, plus crash and diagnostic data from the ads SDK, shared with Google AdMob for advertising and analytics. Only for users without Pro, and subject to the same consent choice in the EEA, UK and Switzerland. Screen content, typed text and the apps you use are never used for ads or sent to AdMob." },
        { type: "Device admin (required during setup)", purpose: "FeedLock asks you to turn on uninstall protection in the last setup step. This makes FeedLock a device admin only so it can't be removed during a strict session. It uses no admin policies: it cannot lock, wipe or monitor your device." },
      ],
      thirdParties: [
        { name: "Google Play Billing", purpose: "Processes subscriptions and one-time purchases.", policyUrl: "https://policies.google.com/privacy" },
        { name: "Google Firebase (Analytics, Crashlytics, Cloud Messaging, Performance Monitoring)", purpose: "Anonymous usage events, crash reports, performance measurements and announcement push messages. No screen content, typed text or app names are ever sent.", policyUrl: "https://firebase.google.com/support/privacy" },
        { name: "Google AdMob (Google Mobile Ads SDK)", purpose: "Shows and measures ads for users without Pro, using the Android advertising ID, device information, IP address and ad interactions. Never receives screen content, typed text or app names.", policyUrl: "https://policies.google.com/privacy" },
        { name: "Expo (app updates)", purpose: "When FeedLock starts, it checks Expo's update service for a newer version of the app's interface. The request carries only the app version, release channel and platform, plus your IP address like any web request.", policyUrl: "https://expo.dev/privacy" },
        { name: "GitHub Pages", purpose: "Hosts the public feed-signature file the app downloads. No personal data is sent.", policyUrl: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
      ],
      dataDeletion: {
        summary:
          "Everything FeedLock stores lives on your phone, so deleting it is immediate and needs no request to us. The anonymous Firebase data is not tied to your name or an account; uninstalling stops any further reporting and Google deletes it on its normal retention schedule.",
        steps: [
          "If a strict session is running, wait for it to end (or use the cooldown).",
          "Switch uninstall protection off in FeedLock's Shield tab (or in Android Settings > Security > Device admin apps).",
          "Uninstall FeedLock. Your rules, sessions, screen-time cache and stats are removed with it.",
        ],
      },
    },
  },
];

export function getApp(slug: string): App | undefined {
  return apps.find((a) => a.slug === slug);
}

export function getAppSlugs(): string[] {
  return apps.map((a) => a.slug);
}

export function getTermsSlugs(): string[] {
  return apps.filter((a) => a.terms).map((a) => a.slug);
}
