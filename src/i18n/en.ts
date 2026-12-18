// English texts. Keep the same structure as es.ts.
import type { Dictionary } from './index';

const en: Dictionary = {
  lang: 'en',
  meta: {
    title: 'Firmo — Sign PDF documents on your phone, 100% private',
    description:
      'Firmo is a free, open-source app to sign PDF documents by drawing with your finger. Everything happens on your device: no accounts, no servers and no trackers.',
    privacyTitle: 'Privacy Policy — Firmo',
    privacyDescription:
      'Firmo processes and stores your PDFs and signatures only on your device. It collects and shares no data and includes no third-party SDKs.',
    contactTitle: 'Contact — Firmo',
    contactDescription: 'Get in touch with Firmo for support, suggestions or privacy questions.',
    notFoundTitle: 'Page not found — Firmo',
  },
  nav: {
    label: 'Main navigation',
    features: 'Features',
    howItWorks: 'How it works',
    screenshots: 'Screenshots',
    privacy: 'Privacy',
    home: 'Firmo home',
    themeToggle: 'Toggle light and dark mode',
    langSelector: 'Language selector',
  },
  hero: {
    badge: 'Free · Open source · 100% offline',
    title: 'Sign any PDF with your finger. Nothing leaves your phone.',
    subtitle:
      'Firmo is a minimalist, open-source mobile app to draw your signature, place it on any PDF document, and save the signed copy directly on your device.',
    playCta: 'Get it on Google Play',
    githubCta: 'View on GitHub',
    imageAlt: 'Firmo placing a signature on a PDF document',
  },
  features: {
    title: 'Everything you need to sign. Nothing more.',
    subtitle:
      'No accounts, no subscriptions, and no cluttered menus. Just the essential tools to sign documents in seconds.',
    items: [
      {
        icon: 'draw',
        title: 'Draw to sign',
        text: 'Sketch your signature with your finger on a clean canvas, pick an ink color, and adjust it on the PDF.',
      },
      {
        icon: 'lock',
        title: '100% private & local',
        text: 'All PDF processing happens on your device, even when you are completely offline.',
      },
      {
        icon: 'bookmark_added',
        title: 'Save your signatures',
        text: 'Store your go-to signatures locally so you can reuse them in seconds on future documents.',
      },
      {
        icon: 'terminal',
        title: 'Free & open source',
        text: 'No ads and no hidden fees. Publicly auditable source code available on GitHub.',
      },
    ],
  },
  howItWorks: {
    title: 'How it works',
    subtitle: 'Three direct steps from receiving a PDF to saving your signed copy.',
    stepLabel: 'Step',
    steps: [
      {
        icon: 'picture_as_pdf',
        title: 'Open a PDF',
        text: 'Select any PDF file from your phone or open it straight from your file manager or email app.',
      },
      {
        icon: 'ink_pen',
        title: 'Draw your signature',
        text: 'Draw a new signature with your finger or pick a saved one, then move, rotate, and resize it on the page.',
      },
      {
        icon: 'check_circle',
        title: 'Save the signed copy',
        text: 'Export a new PDF with your signature embedded without altering the original file, ready to save or share.',
      },
    ],
  },
  screenshots: {
    title: 'See Firmo in action',
    subtitle: 'Swipe through the main screens of the app.',
    regionLabel: 'App screenshots gallery',
    captions: [
      'Sign any PDF in seconds',
      'Draw your signature cleanly',
      'Save and reuse your signatures',
      'Simple, fast and 100% offline',
    ],
    altPrefix: 'Screenshot',
  },
  privacyBlock: {
    eyebrow: 'Privacy by design',
    title: 'Your documents never leave your phone',
    text: 'No backend servers, no user accounts, and no trackers. All PDF processing happens locally so your contracts and personal files remain yours alone.',
    cta: 'Privacy Policy',
  },
  footer: {
    tagline: 'Free, open-source mobile app to sign PDF documents directly on your device.',
    privacy: 'Privacy Policy',
    contact: 'Contact',
    copyright: '© 2026 Firmo · Free and open-source software.',
    local: '100% local',
  },
  privacy: {
    back: 'Back to home',
    title: 'Privacy Policy',
    updated: 'Last updated: December 18, 2026',
    summaryTitle: 'Your documents never leave your phone',
    summary:
      'In short: Firmo does not collect, upload or share any personal data, signature or PDF document. Everything stays on your device.',
    sections: [
      {
        title: '1. 100% local processing',
        body: [
          'Everything you do in Firmo (opening PDF files, drawing signatures, saving them to your personal library and generating the signed copy) runs exclusively in your device’s memory and storage.',
          'Firmo has no servers of its own: no document or signature is ever sent over the internet.',
        ],
      },
      {
        title: '2. Data stored on your device',
        body: [
          'The signatures you choose to save and the signed documents you export are stored only on your device: signatures in the app’s private storage and signed PDFs in the location you choose.',
          'You can delete any saved signature from within the app. Uninstalling Firmo removes all of its private storage.',
        ],
      },
      {
        title: '3. No data collection or sharing',
        body: [
          'Firmo does not collect personal or usage data, requires no sign-up or user accounts, and shares no information with third parties.',
          'The app includes no third-party SDKs: no advertising, no analytics, no telemetry and no automatic crash reporting.',
        ],
      },
      {
        title: '4. File access',
        body: [
          'Firmo only accesses the PDF documents you explicitly select through the system file picker, or that you open with Firmo from another app.',
        ],
      },
      {
        title: '5. Google Play',
        body: [
          'Firmo is distributed through Google Play. Google may process data related to app downloads and installs under its own privacy policy, which is independent of Firmo.',
        ],
      },
      {
        title: '6. Open source and transparency',
        body: [
          'Firmo’s full source code is public and available on GitHub so anyone can review how it handles files.',
        ],
      },
      {
        title: '7. Changes to this policy',
        body: [
          'If this policy changes, we will publish the new version on this page and update the “last updated” date.',
        ],
      },
      {
        title: '8. Contact',
        body: [
          'If you have questions about this policy or how the app works, you can open an issue on the GitHub repository{email}.',
        ],
      },
    ],
    emailJoiner: ' or write to ',
  },
  contact: {
    back: 'Back to home',
    title: 'Contact',
    intro:
      'Found a problem, want to suggest an improvement or need help with the app? Reach out through whichever channel you prefer.',
    emailTitle: 'Email',
    emailText: 'For general questions, support or privacy matters.',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: 'Copy email address',
    githubTitle: 'GitHub Issues',
    githubText: 'The best place to report bugs, suggest improvements or contribute translations.',
    formTitle: 'Send a message',
    formText: 'This form opens your email app with the message ready to send. No data is stored on any server.',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@email.com',
    topic: 'Subject',
    topics: ['General question', 'Report a bug', 'Suggestion or improvement', 'Privacy'],
    message: 'Message',
    messagePlaceholder: 'Tell us how we can help...',
    submit: 'Send message',
    success: 'Message ready. If your email app did not open, write to us directly at',
    fromLabel: 'From',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
    cta: 'Back to home',
  },
};

export default en;
