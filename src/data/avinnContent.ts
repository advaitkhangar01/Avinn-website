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
  { value: "On-device", label: "local AI processing architecture" },
  { value: "Offline-first", label: "chat & vision without cloud AI" },
  { value: "Local Vision", label: "AI image interpretation with vision models" },
  { value: "₹5,000", label: "one-time license, no subscription" },
];

export const MARQUEE_ITEMS: string[] = [
  "Conversational AI",
  "AI Image Interpretation",
  "Local Image Understanding",
  "Offline AI Assistant",
  "Private Desktop AI",
  "Local AI Chatbot",
  "Voice Interaction",
  "Intelligent PC Search",
  "Coding Assistance",
  "Vision Model Support",
  "On-Device Processing",
  "One-Time License",
];

export const WHAT_IS_CARDS: FeatureCard[] = [
  {
    title: "Works offline",
    description:
      "Avinn runs directly on your own hardware. Chat with your local AI assistant and interpret supported images without relying on cloud-based AI services.",
    iconKey: "offline",
  },
  {
    title: "AI Image Interpretation",
    description:
      "Share an image with Avinn and interact with your local AI assistant to understand its visual contents, powered by your installed vision model.",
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
      "Download Avinn once and set up your local models on your drive. Your assistant and supported vision models stay on your computer, ready anytime — even offline.",
    visualKey: "storage",
  },
  {
    title: "Runs on your CPU and GPU",
    description:
      "From conversational AI to local image interpretation, tasks compute directly on your hardware without sending prompts or image attachments to cloud AI services.",
    reversed: true,
    visualKey: "compute",
  },
  {
    title: "Built for local processing",
    description:
      "Avinn is designed to keep your conversations and image interpretation workflows within your local processing environment, without depending on external cloud AI APIs.",
    visualKey: "airgap",
  },
];

export const AVINN_VS_LIST: string[] = [
  "Offline-first desktop AI assistant",
  "Conversational AI & AI image interpretation",
  "₹5,000 one-time purchase — no monthly subscription",
  "No cloud rate limits or message caps",
  "Local inference without cloud-based AI services",
  "Works on flights, air-gapped networks, and remote sites",
  "Attach supported images and ask visual questions",
  "Complete ownership of your local workspace",
];

export const CLOUD_VS_LIST: string[] = [
  "Requires a constant internet connection",
  "Prompts and uploaded images are sent to external servers",
  "Ongoing monthly subscriptions across multiple tools",
  "Strict rate limits and message caps",
  "Separate cloud accounts needed for chat and vision Q&A",
  "Stops working the moment Wi-Fi drops",
  "Cloud vendor terms and data retention policies",
  "Recurring cost every single month",
];

export const THREE_STEPS: StepItem[] = [
  {
    step: "Step 1",
    title: "Install Avinn",
    description:
      "Get Avinn for ₹5,000 and install the native local desktop application on your computer. No cloud AI account required.",
    visualKey: "install",
  },
  {
    step: "Step 2",
    title: "Select a local model",
    description:
      "Use conversational AI or attach a supported image for AI image interpretation with an installed vision model.",
    visualKey: "models",
  },
  {
    step: "Step 3",
    title: "Work completely offline",
    description:
      "Interact with your local AI assistant and ask questions about visual content without relying on cloud-based AI services.",
    visualKey: "chat",
  },
];

export const COMPETITOR_ROWS: CompetitorRow[] = [
  {
    capability: "Voice interaction",
    avinn: "Supported",
    lmStudio: "No",
    ollama: "No",
    anythingLlm: "Limited",
  },
  {
    capability: "Intelligent PC search",
    avinn: "Supported",
    lmStudio: "No",
    ollama: "No",
    anythingLlm: "Workspace RAG",
  },
  {
    capability: "Coding assistance",
    avinn: "Yes",
    lmStudio: "Chat only",
    ollama: "CLI / API",
    anythingLlm: "Yes",
  },
  {
    capability: "AI image interpretation",
    avinn: "Vision models",
    lmStudio: "Model dependent",
    ollama: "CLI / API",
    anythingLlm: "Model dependent",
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
  { title: "Voice & Search", subtitle: "Local Assistant Tools", iconKey: "voice" },
  { title: "Image Interpretation", subtitle: "Local Vision Q&A", iconKey: "image" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does 'Intelligence Without Internet' mean for Avinn?",
    answer:
      "Avinn is an offline-first local AI desktop application. Once installed with your local models, you can chat with your assistant and use AI image interpretation without relying on cloud-based AI services.",
    defaultOpen: true,
  },
  {
    question: "How much does Avinn cost?",
    answer:
      "Avinn is priced at ₹5,000 as a one-time purchase. There are no recurring monthly subscriptions, no per-token charges, and no cloud usage caps.",
  },
  {
    question: "Can Avinn understand images?",
    answer:
      "Avinn supports image interpretation through its local AI capabilities. You can attach a supported image and ask questions about its visual contents. Availability depends on the supported image formats and the capabilities of the installed vision model.",
    defaultOpen: true,
  },
  {
    question: "Does Avinn generate images?",
    answer:
      "No. Avinn focuses on local AI assistance and image interpretation, not AI image generation.",
  },
  {
    question: "Are images processed in the cloud?",
    answer:
      "Avinn is designed for local processing on your device using an installed vision model, rather than sending image attachments to cloud-based AI services. Network connections are only involved for website visits, purchases, downloads, updates, or support.",
  },
  {
    question: "How does Intelligent PC Search work offline?",
    answer:
      "Avinn is designed to index selected local folders and documents directly on your machine so you can search by meaning and context without uploading files to cloud AI services.",
  },
  {
    question: "Can I use Avinn for coding assistance?",
    answer:
      "Avinn is built to assist with writing, explaining, and debugging code locally while keeping your repositories on your own computer.",
  },
  {
    question: "Does Avinn support voice interaction offline?",
    answer:
      "Avinn is designed to support local voice interaction on compatible hardware without sending audio to cloud AI servers.",
  },
  {
    question: "Who is Avinn built for?",
    answer:
      "Avinn is built for developers, writers, researchers, and teams who want a private desktop AI assistant with offline image interpretation and a predictable ₹5,000 one-time price.",
  },
  {
    question: "Do I need an account or cloud API key to use Avinn?",
    answer:
      "No. Avinn is designed to run on your local machine without requiring cloud AI API keys or an active internet connection for local inference.",
  },
];

export const ECOSYSTEM_STRIP: StripItem[] = [
  { title: "Conversational AI", subtitle: "Local chat", href: "#capabilities", iconKey: "chat" },
  { title: "Image Q&A", subtitle: "Local vision", href: "#capabilities", iconKey: "image" },
  { title: "Voice Mode", subtitle: "Local speech", href: "#capabilities", iconKey: "mic" },
  { title: "PC Search", subtitle: "Local index", href: "#capabilities", iconKey: "search" },
  { title: "Code Assist", subtitle: "Local dev help", href: "#capabilities", iconKey: "code" },
];

export const RELATED_FEATURES: RelatedFeature[] = [
  {
    title: "AI Image Interpretation",
    description:
      "Avinn brings visual understanding to your offline AI experience. Attach a supported image and ask questions about what it contains. Get contextual responses from your local AI assistant without relying on cloud-based AI services.",
    href: "#how",
  },
  {
    title: "Voice Interaction",
    description:
      "Speak to Avinn and receive local responses without sending audio to cloud AI services.",
    href: "#how",
  },
  {
    title: "Intelligent PC Search",
    description:
      "Find files, notes, and local documents by meaning across your computer in your local environment.",
    href: "#how",
  },
  {
    title: "Coding Assistance",
    description:
      "Write and debug code locally inside a private desktop AI workspace on your own hardware.",
    href: "#steps",
  },
];
