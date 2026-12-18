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
    intro:
      'This policy explains how the **Firmo - Firmar PDF** app ("Firmo", "the app"), developed by **Marco Sanz Pérez** ("we", "us"), handles information.',
    sections: [
      {
        title: '1. Summary',
        blocks: [
          {
            p: 'Firmo works completely offline. **We do not collect, store on servers, sell or share any personal data.** The app has no user accounts, shows no ads, includes no analytics or tracking tools and does not connect to the Internet.',
          },
        ],
      },
      {
        title: '2. Information the app handles',
        blocks: [
          { p: 'The app only handles the following information, and always **on your device**:' },
          {
            list: [
              '**Handwritten signatures:** the strokes you draw, their color, their optional name, whether they are favorites, and their creation and last-used dates. They are stored in a local database inside the app’s private storage.',
              '**PDF documents:** only the files you choose with the system file picker are opened. Firmo reads the document to display it and add your signatures, but does not keep copies on any server. The signed PDF is saved wherever you decide or shared with the app you choose.',
            ],
          },
          { p: 'None of this information is sent to us or to third parties.' },
        ],
      },
      {
        title: '3. Permissions',
        blocks: [
          { p: 'Firmo does not request any special permissions. Specifically:' },
          {
            list: [
              'It does **not** request Internet access.',
              'It does **not** request general storage access: it uses the system file picker, which only grants access to the document you choose.',
              'It does **not** access the camera, microphone, location, contacts or any other data on your device.',
            ],
          },
        ],
      },
      {
        title: '4. Sharing documents',
        blocks: [
          {
            p: 'If you use the share option, the signed PDF is sent to the app you choose (email, messaging, cloud storage, etc.) through the Android share menu. From that moment on, how the file is handled depends on that app and its own privacy policy.',
          },
        ],
      },
      {
        title: '5. Backups',
        blocks: [
          {
            p: 'If Android backup is turned on on your device, the system may include the app’s data (for example, your saved signatures) in your Google account backup. This backup is managed by Google according to your settings and its privacy policy; we have no access to it. You can turn it off in your device settings.',
          },
        ],
      },
      {
        title: '6. Data retention and deletion',
        blocks: [
          {
            p: 'Your signatures stay on your device until you delete them in the app. You can also erase all of Firmo’s data from Android settings (Apps > Firmo > Storage > Clear data) or by uninstalling the app.',
          },
        ],
      },
      {
        title: '7. Signature validity',
        blocks: [
          {
            p: 'Firmo adds a graphic representation of your handwritten signature to the PDF. It is not a qualified or advanced electronic signature and does not include digital certificates. Check whether this type of signature is valid for your intended use.',
          },
        ],
      },
      {
        title: '8. Children',
        blocks: [
          { p: 'Firmo is not directed at children under 13 and does not collect data from any user, including children.' },
        ],
      },
      {
        title: '9. Changes to this policy',
        blocks: [
          {
            p: 'If the way the app handles information changes, we will update this policy and its "Last updated" date.',
          },
        ],
      },
      {
        title: '10. Contact',
        blocks: [{ p: 'If you have any questions about this policy, write to us at: {email}' }],
      },
    ],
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
