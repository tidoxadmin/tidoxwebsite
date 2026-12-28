export type ProductCategory =
  | 'Media & Entertainment'
  | 'Productivity'
  | 'Music'
  | 'Smart Home'
  | 'Communication'
  | 'Security';

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  icon: string;
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Media & Entertainment',
  'Productivity',
  'Music',
  'Smart Home',
  'Communication',
  'Security',
];

export const products: Product[] = [
  {
    slug: 'player',
    name: 'Tidox Player',
    tagline: 'Play your own M3U playlists on your phone, TV or Chromecast',
    category: 'Media & Entertainment',
    icon: '/images/products/player.png',
  },
  {
    slug: 'vr-player',
    name: 'VR Tidox Player 360',
    tagline: 'Watch and test 360, VR180 and 3D video',
    category: 'Media & Entertainment',
    icon: '/images/products/vr-player.png',
  },
  {
    slug: 'colorful-world',
    name: 'Colorful World: Paint 3D',
    tagline: 'A 3D coloring game for children',
    category: 'Media & Entertainment',
    icon: '/images/products/colorful-world.png',
  },
  {
    slug: 'offline-audio',
    name: 'Tidox: Offline Audio Player',
    tagline: 'Play and organize the audio files on your phone',
    category: 'Media & Entertainment',
    icon: '/images/products/offline-audio.png',
  },
  {
    slug: 'scanner',
    name: 'Tidox Scanner',
    tagline: 'Scan paper to PDF and copy the text from it',
    category: 'Productivity',
    icon: '/images/products/scanner.png',
  },
  {
    slug: 'task-manager',
    name: 'Tidox Task Manager',
    tagline: 'Projects, reminders and repeating tasks',
    category: 'Productivity',
    icon: '/images/products/task-manager.png',
  },
  {
    slug: 'transcript',
    name: 'Offline Transcript',
    tagline: 'Speech to text that runs on your phone',
    category: 'Productivity',
    icon: '/images/products/transcript.png',
  },
  {
    slug: 'qr-scanner',
    name: 'Tidox QR Scanner',
    tagline: 'Scan codes and see where a link goes before opening it',
    category: 'Productivity',
    icon: '/images/products/qr-scanner.png',
  },
  {
    slug: 'voice-memo',
    name: 'Tidox Voice Memo',
    tagline: 'Record, organize and share voice memos',
    category: 'Productivity',
    icon: '/images/products/voice-memo.png',
  },
  {
    slug: 'clipboard',
    name: 'Tidox Clipboard',
    tagline: 'Find the text you copied earlier',
    category: 'Productivity',
    icon: '/images/products/clipboard.png',
  },
  {
    slug: 'app-locker',
    name: 'Private App Locker',
    tagline: 'Lock your apps with a PIN or fingerprint',
    category: 'Productivity',
    icon: '/images/products/app-locker.png',
  },
  {
    slug: 'flashcards',
    name: 'Private Flashcards',
    tagline: 'Study your own cards with FSRS spaced repetition',
    category: 'Productivity',
    icon: '/images/products/flashcards.png',
  },
  {
    slug: 'recording',
    name: 'Tidox Recording',
    tagline: 'Record your screen with sound, then trim and share',
    category: 'Productivity',
    icon: '/images/products/recording.png',
  },
  {
    slug: 'guitar-tuner',
    name: 'Tidox Guitar Tuner',
    tagline: 'Chromatic tuner for guitar, bass and ukulele',
    category: 'Music',
    icon: '/images/products/guitar-tuner.svg',
  },
  {
    slug: 'remote-control',
    name: 'Tidox Universal Remote',
    tagline: 'Infrared TV remote for phones with an IR blaster',
    category: 'Smart Home',
    icon: '/images/products/remote-control.png',
  },
  {
    slug: 'kora',
    name: 'Tidox Kora',
    tagline: 'Nearby chat that works without internet',
    category: 'Communication',
    icon: '/images/products/kora.png',
  },
  {
    slug: 'lucid',
    name: 'Tidox Lucid',
    tagline: 'Check a suspicious message before you act',
    category: 'Security',
    icon: '/images/products/lucid.png',
  },
  {
    slug: 'alarm',
    name: 'Tidox Alarm',
    tagline: 'Alarm clock with wake-up challenges and sleep sounds',
    category: 'Productivity',
    icon: '/images/products/alarm.png',
  },
  {
    slug: 'daily-companion',
    name: 'Daily Companion',
    tagline: 'A day by day guide to your baby\'s first year',
    category: 'Productivity',
    icon: '/images/products/daily-companion.png',
  },
  {
    slug: 'piano',
    name: 'Tidox Piano',
    tagline: 'On-screen piano, lessons and songs to play along',
    category: 'Music',
    icon: '/images/products/piano.png',
  },
  {
    slug: 'sentinel',
    name: 'Tidox Sentinel',
    tagline: 'Turn a spare phone into a Wi-Fi camera (video only)',
    category: 'Security',
    icon: '/images/products/sentinel.png',
  },
  {
    slug: 'cleaner',
    name: 'Tidox Cleaner',
    tagline: 'See what fills your storage and delete what you choose',
    category: 'Productivity',
    icon: '/images/products/cleaner.png',
  },
  {
    slug: 'pdf-reader',
    name: 'Tidox PDF Reader',
    tagline: 'Open, read and listen to your PDF files',
    category: 'Productivity',
    icon: '/images/products/pdf-reader.png',
  },
  {
    slug: 'reader',
    name: 'Tidox Reader',
    tagline: 'Read your books, or have them read to you',
    category: 'Productivity',
    icon: '/images/products/reader.png',
  },
  {
    slug: 'secure-browser',
    name: 'Private Secure Browser',
    tagline: 'Blocks trackers and clears cookies at the next start',
    category: 'Security',
    icon: '/images/products/secure-browser.png',
  },
  {
    slug: 'sound-meter',
    name: 'Tidox Sound Meter',
    tagline: 'Live microphone levels and peaks, for comparing noise',
    category: 'Productivity',
    icon: '/images/products/sound-meter.png',
  },
  {
    slug: 'beam',
    name: 'Tidox Beam: File Transfer',
    tagline: 'Device to device file sending on your own Wi-Fi',
    category: 'Productivity',
    icon: '/images/products/beam.svg',
  },
  {
    slug: 'guardian',
    name: 'Tidox Guardian: App Watchdog',
    tagline: 'Check what your installed apps are allowed to do',
    category: 'Security',
    icon: '/images/products/guardian.svg',
  },
  {
    slug: 'local',
    name: 'Tidox Local: Offline AI Chat',
    tagline: 'An AI chat model that runs on your phone',
    category: 'Productivity',
    icon: '/images/products/local.svg',
  },
  {
    slug: 'prompt',
    name: 'Tidox Prompt: AI Prompt Vault',
    tagline: 'Keep your best AI prompts ready to reuse',
    category: 'Productivity',
    icon: '/images/products/prompt.svg',
  },
];

export function productsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}
