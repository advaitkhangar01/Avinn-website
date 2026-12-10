export interface StatItem {
  value: string;
  label: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  iconKey: "offline" | "shield" | "price";
}

export interface HowRow {
  title: string;
  description: string;
  reversed?: boolean;
  visualKey: "storage" | "compute" | "airgap";
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
  visualKey: "install" | "models" | "chat";
}

export interface CompetitorRow {
  capability: string;
  avinn: string;
  lmStudio: string;
  ollama: string;
  anythingLlm: string;
}

export interface PlatformTile {
  title: string;
  subtitle: string;
  iconKey: "windows" | "macos" | "linux" | "voice" | "image";
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface StripItem {
  title: string;
  subtitle: string;
  href: string;
  iconKey: "chat" | "mic" | "search" | "code" | "image";
}

export interface RelatedFeature {
  title: string;
  description: string;
  href: string;
}

export const AVINN_STATS: StatItem[] = [
  { value: "0 bytes", label: "leave your device" },
  { value: "100%", label: "offline intelligence without internet" },
  { value: "6 core tools", label: "chat, voice, PC search, code, docs, images" },
  { value: "₹5,000", label: "one-time license, no subscription" },
];

export const MARQUEE_ITEMS: string[] = [
  "Conversational AI",
  "Voice Interaction",
  "Intelligent PC Search",
  "Coding Assistance",
  "Document Generation",
  "AI Image Generation",
  "Local Speech-to-Text",
  "Offline Code Copilot",
  "Private File Indexing",
  "Zero Cloud Telemetry",
  "Local Diffusion Engine",
  "Instant Doc Drafting",
];

export const WHAT_IS_CARDS: FeatureCard[] = [
  {
    title: "Works offline",
    description:
      "Avinn runs directly on your own hardware. Chat, speak, search your PC, and generate documents or images with zero internet connection.",
    iconKey: "offline",
  },
  {
    title: "All-in-one local suite",
    description:
      "Conversational AI, voice interaction, intelligent PC search, coding assistance, document generation, and AI image generation in one app.",
    iconKey: "shield",
  },
  {
    title: "₹5,000 once",
    description:
      "Own Avinn outright with a single ₹5,000 purchase. No monthly cloud subscriptions, no token limits, and no per-seat fees.",
    iconKey: "price",
  },
];

export const HOW_IT_WORKS_ROWS: HowRow[] = [
  {
    title: "Installed locally on your machine",
    description:
      "Download Avinn once and index your workspace locally. Models, voice engines, and search indexes stay on your drive, ready anytime — even offline.",
    visualKey: "storage",
  },
  {
    title: "Runs on your CPU and GPU",
    description:
      "From conversational AI and voice interaction to coding assistance, document generation, and AI image generation, every task computes locally on your hardware.",
    reversed: true,
    visualKey: "compute",
  },
  {
    title: "Nothing leaks out",
    description:
      "Your prompts, voice recordings, local PC search queries, source code, and generated files never leave your computer. Intelligence without internet, end to end.",
    visualKey: "airgap",
  },
];

export const AVINN_VS_LIST: string[] = [
  "Works 100% offline — intelligence without internet",
  "Conversational AI, voice, PC search, code, docs & images",
  "₹5,000 one-time purchase — no monthly subscription",
  "No rate limits or usage caps",
  "Your files and prompts never leave your PC",
  "Works on flights, air-gapped networks, and remote sites",
  "Fast local indexing across your documents",
  "Complete ownership of your local workspace",
];

export const CLOUD_VS_LIST: string[] = [
  "Requires a constant internet connection",
  "Prompts and files are sent to external servers",
  "Ongoing monthly subscriptions across multiple tools",
  "Strict rate limits and message caps",
  "Separate apps needed for search, code, docs, and images",
  "Stops working the moment Wi-Fi drops",
  "Cloud vendor terms and data retention policies",
  "Recurring cost every single month",
];

export const THREE_STEPS: StepItem[] = [
  {
    step: "Step 1",
    title: "Install Avinn",
    description:
      "Get Avinn for ₹5,000 and install the native local suite on your computer. No cloud account required.",
    visualKey: "install",
  },
  {
    step: "Step 2",
    title: "Choose your capability",
    description:
      "Switch seamlessly between conversational AI, voice interaction, PC search, coding assistance, document generation, and image generation.",
    visualKey: "models",
  },
  {
    step: "Step 3",
    title: "Work completely offline",
    description:
      "Run everything locally with zero internet dependency. Your chats, files, code, and images stay strictly on your device.",
    visualKey: "chat",
  },
];

export const COMPETITOR_ROWS: CompetitorRow[] = [
  {
    capability: "Voice interaction",
    avinn: "Built-in",
    lmStudio: "No",
    ollama: "No",
    anythingLlm: "Limited",
  },
  {
    capability: "Intelligent PC search",
    avinn: "Built-in",
    lmStudio: "No",
    ollama: "No",
    anythingLlm: "Workspace RAG",
  },
  {
    capability: "Coding & document gen",
    avinn: "Yes",
    lmStudio: "Chat only",
    ollama: "CLI / API",
    anythingLlm: "Yes",
  },
  {
    capability: "AI image generation",
    avinn: "Built-in",
    lmStudio: "No",
    ollama: "No",
    anythingLlm: "No",
  },
  {
    capability: "Pricing model",
    avinn: "₹5,000 once",
    lmStudio: "Free / Pro",
    ollama: "Free CLI",
    anythingLlm: "Free / Cloud",
  },
];

export const PLATFORM_TILES: PlatformTile[] = [
  { title: "Windows", subtitle: "x64 · Native Desktop", iconKey: "windows" },
  { title: "macOS", subtitle: "Apple Silicon & Intel", iconKey: "macos" },
  { title: "Linux", subtitle: "x86_64 · AppImage", iconKey: "linux" },
  { title: "Voice & Search", subtitle: "Offline Speech & PC Index", iconKey: "voice" },
  { title: "Docs & Images", subtitle: "Local Generation Suite", iconKey: "image" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does 'Intelligence Without Internet' mean for Avinn?",
    answer:
      "Avinn runs all AI workloads directly on your local computer. Once installed, conversational AI, voice interaction, intelligent PC search, coding assistance, document generation, and AI image generation work with zero internet connection.",
    defaultOpen: true,
  },
  {
    question: "How much does Avinn cost?",
    answer:
      "Avinn is priced at ₹5,000 as a one-time purchase. There are no recurring monthly subscriptions, no per-token charges, and no cloud usage caps.",
  },
  {
    question: "What capabilities are included in Avinn?",
    answer:
      "Avinn includes six core offline capabilities in one unified interface: conversational AI, voice interaction, intelligent PC search, coding assistance, document generation, and AI image generation.",
  },
  {
    question: "How does Intelligent PC Search work offline?",
    answer:
      "Avinn indexes your selected local folders and documents directly on your machine, allowing you to search by meaning and context without uploading a single file to the cloud.",
  },
  {
    question: "Can I use Avinn for coding assistance?",
    answer:
      "Yes. Avinn provides offline coding assistance for writing, explaining, refactoring, and debugging code locally while keeping proprietary repositories strictly on your computer.",
  },
  {
    question: "Does Avinn support voice interaction offline?",
    answer:
      "Yes. Avinn processes voice commands and speech locally on your device so you can talk to your assistant hands-free without sending audio to remote servers.",
  },
  {
    question: "Can Avinn generate documents and images without internet?",
    answer:
      "Yes. Avinn includes built-in local document generation for drafts, reports, and structured notes, alongside local AI image generation running directly on your hardware.",
  },
  {
    question: "Does any data leave my computer?",
    answer:
      "No. Every prompt, voice input, PC search query, code snippet, document, and generated image stays on your device. Zero bytes leave your machine.",
  },
  {
    question: "Who is Avinn built for?",
    answer:
      "Avinn is built for developers, writers, researchers, creators, and teams who want reliable AI tools that work anywhere — with full privacy and a predictable ₹5,000 one-time price.",
  },
  {
    question: "Do I need an account or cloud API key to use Avinn?",
    answer:
      "No. Avinn works out of the box on your local machine without requiring cloud API keys or an active internet connection.",
    defaultOpen: true,
  },
];

export const ECOSYSTEM_STRIP: StripItem[] = [
  { title: "Conversational AI", subtitle: "Local chat", href: "#capabilities", iconKey: "chat" },
  { title: "Voice Mode", subtitle: "Offline speech", href: "#capabilities", iconKey: "mic" },
  { title: "PC Search", subtitle: "Local index", href: "#capabilities", iconKey: "search" },
  { title: "Code & Docs", subtitle: "Dev & writing", href: "#capabilities", iconKey: "code" },
  { title: "Image Gen", subtitle: "Local visuals", href: "#capabilities", iconKey: "image" },
];

export const RELATED_FEATURES: RelatedFeature[] = [
  {
    title: "Voice Interaction",
    description:
      "Speak naturally to Avinn and get fast local responses without sending audio to the cloud.",
    href: "#how",
  },
  {
    title: "Intelligent PC Search",
    description:
      "Find files, notes, and local documents by meaning across your computer completely offline.",
    href: "#how",
  },
  {
    title: "Coding & Documents",
    description:
      "Write code, debug locally, and generate structured documents inside one private workspace.",
    href: "#steps",
  },
  {
    title: "AI Image Generation",
    description:
      "Create custom images directly on your machine with zero cloud queues or internet required.",
    href: "#platforms",
  },
];
