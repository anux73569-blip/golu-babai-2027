import { GiftBoxDesign, JointPromiseItem, LoveAgreement } from '../types';

export const PASSCODE = 'GOLU2027';

export const STORAGE_KEY = 'babai_golu_2027_vault_bn_v2';

export const GIFT_BOXES: GiftBoxDesign[] = [
  {
    id: 'sapphire',
    label: 'Gift One',
    subtitle: 'Blue Ribbon Box',
    boxBase: 'linear-gradient(155deg, #1d4ed8 0%, #0f172a 100%)',
    boxSide: 'linear-gradient(180deg, #1e40af 0%, #090d1f 100%)',
    lidTop: 'linear-gradient(135deg, #60a5fa 0%, #2563eb 55%, #1e3a8a 100%)',
    lidFront: 'linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%)',
    ribbon: 'linear-gradient(180deg, #f8fafc 0%, #bae6fd 45%, #38bdf8 100%)',
    ribbonDark: '#0284c7',
    glow: 'rgba(56, 189, 248, 0.58)',
    accentHex: '#38bdf8',
    sealColor: '#e0f2fe',
  },
  {
    id: 'crimson',
    label: 'Gift Two',
    subtitle: 'Crimson Gold Box',
    boxBase: 'linear-gradient(155deg, #e11d48 0%, #4c0519 100%)',
    boxSide: 'linear-gradient(180deg, #be123c 0%, #2b0410 100%)',
    lidTop: 'linear-gradient(135deg, #fb7185 0%, #e11d48 52%, #9f1239 100%)',
    lidFront: 'linear-gradient(180deg, #f43f5e 0%, #be123c 100%)',
    ribbon: 'linear-gradient(180deg, #fef3c7 0%, #fde68a 45%, #f59e0b 100%)',
    ribbonDark: '#b45309',
    glow: 'rgba(253, 224, 71, 0.55)',
    accentHex: '#fde047',
    sealColor: '#ffe4e6',
  },
  {
    id: 'violet',
    label: 'Gift Three',
    subtitle: 'Cream Silk Box',
    boxBase: 'linear-gradient(155deg, #fff5eb 0%, #e7cfc0 100%)',
    boxSide: 'linear-gradient(180deg, #eed8c9 0%, #d4b29f 100%)',
    lidTop: 'linear-gradient(135deg, #ffffff 0%, #f5e2d5 55%, #e2c4b3 100%)',
    lidFront: 'linear-gradient(180deg, #fdf1e6 0%, #e7cfc0 100%)',
    ribbon: 'linear-gradient(180deg, #fb7185 0%, #e11d48 50%, #9f1239 100%)',
    ribbonDark: '#881337',
    glow: 'rgba(255, 240, 220, 0.65)',
    accentHex: '#fff1e6',
    sealColor: '#ffe4e6',
  },
  {
    id: 'emerald',
    label: 'Gift Four',
    subtitle: 'Royal Gold Box',
    boxBase: 'linear-gradient(155deg, #0d9488 0%, #062825 100%)',
    boxSide: 'linear-gradient(180deg, #0f766e 0%, #031917 100%)',
    lidTop: 'linear-gradient(135deg, #5eead4 0%, #0d9488 55%, #115e59 100%)',
    lidFront: 'linear-gradient(180deg, #14b8a6 0%, #0f766e 100%)',
    ribbon: 'linear-gradient(180deg, #fef9c3 0%, #fcd34d 50%, #d97706 100%)',
    ribbonDark: '#92400e',
    glow: 'rgba(253, 224, 71, 0.52)',
    accentHex: '#5eead4',
    sealColor: '#ccfbf1',
  },
];

export const ORDER_META: Record<1 | 2 | 3 | 4, { title: string; tag: string }> = {
  1: { title: 'Happy New Year & 1,000 KISS', tag: '1st Gift · Free Unlock' },
  2: { title: 'Wish Lantern · ইচ্ছে ফানুস', tag: '2nd Gift · Granted Wish' },
  3: { title: 'Joint 2027 Promises', tag: '3rd Gift · Our Vows' },
  4: { title: 'Love Letter & Keepsake', tag: '4th Gift · Forever Yours' },
};

export const LOVE_AGREEMENTS: Record<2 | 3 | 4, LoveAgreement> = {
  2: {
    order: 2,
    kicker: 'Promise 1 of 3 · Required Before Unboxing',
    title: 'একটা দারুণ জরুরি শর্ত',
    promise: 'By opening this gift, তুমি Babai-কে একটা JHINKU Kissy দেওয়ার promise করছো!',
    finePrint: 'No excuses allowed. দেখা হওয়ার সাথে সাথে অথবা video call-এ সাথে সাথে আদায় করা হবে!',
    confirmLabel: 'I Promise — Send Love',
    sealPrompt: 'Tap heart seal to sign',
    accentBg: 'from-[#1696f7] to-[#0b68d8]',
    pinColor: '#38bdf8',
  },
  3: {
    order: 3,
    kicker: 'Promise 2 of 3 · Required Before Unboxing',
    title: 'Warm Hug Promise',
    promise: 'তুমি Babai-কে একটা tight hug দেবে আর সারা বছর ওর সব silly jokes-এ হাসবে।',
    finePrint: 'Especially the really bad ones that nobody else laughs at.',
    confirmLabel: 'Signed With A Hug',
    sealPrompt: 'Tap heart seal to lock in',
    accentBg: 'from-[#7c3aed] to-[#5b21b6]',
    pinColor: '#c084fc',
  },
  4: {
    order: 4,
    kicker: 'Promise 3 of 3 · Final Gift Unlock',
    title: 'Always Hold My Hand',
    promise: '২০২৭-এর প্রতিটা রোদ আর বৃষ্টির দিনে তুমি Babai-এর হাত শক্ত করে ধরে রাখবে।',
    finePrint: 'চাইলে নিচে Babai-এর জন্য ছোট্ট একটা sweet note লিখে দিতে পারো।',
    confirmLabel: 'Forever Locked In',
    sealPrompt: 'Tap heart seal to finish',
    accentBg: 'from-[#e11d48] to-[#9f1239]',
    pinColor: '#fbbf24',
    notePlaceholder: 'Write a tiny sweet note for Babai...',
  },
};

export const JOINT_PROMISES: JointPromiseItem[] = [
  {
    id: 'fullday',
    code: 'BG-2027-01',
    number: '০১',
    title: '২০২৭-এ পুরো একটা দিন একসাথে দেখা',
    detail: 'No rush, no clock watching — সকাল থেকে সন্ধ্যা শুধু আমরা দুজন।',
    accent: '#0ea5e9',
    pin: '#38bdf8',
  },
  {
    id: 'fifty_years',
    code: 'BG-2027-02',
    number: '০২',
    title: 'আগামী ৫০–৬০ বছর একসাথে থাকা',
    detail: 'Growing old together, holding hands through every single New Year.',
    accent: '#e11d48',
    pin: '#fb7185',
  },
  {
    id: 'marry',
    code: 'BG-2027-03',
    number: '০৩',
    title: 'একে অপরকে বিয়ে করার promise',
    detail: 'সময় এলে সব বাধা পার হয়ে দুজনে মিলে নিজেদের সুন্দর সংসার সাজানো।',
    accent: '#db2777',
    pin: '#f9a8d4',
  },
  {
    id: 'summer_date',
    code: 'BG-2027-04',
    number: '০৪',
    title: '২০২৭ summer-এ দারুণ একটা date',
    detail: 'Good food, lots of laughter, and one unforgettable memory.',
    accent: '#d97706',
    pin: '#fcd34d',
  },
  {
    id: 'success',
    code: 'BG-2027-05',
    number: '০৫',
    title: 'দুজনেই আমাদের goals-এ সফল হবো',
    detail: 'Becoming each other’s biggest cheerleader in every dream.',
    accent: '#0d9488',
    pin: '#5eead4',
  },
  {
    id: 'never_leave',
    code: 'BG-2027-06',
    number: '০৬',
    title: 'যত ঝগড়াই হোক, হাত ছাড়বো না কখনো',
    detail: 'Even on tough days, we hug it out and stay on the same team.',
    accent: '#7c3aed',
    pin: '#c4b5fd',
  },
];

export const LOVE_REASONS = [
  {
    front: 'তোমার Laugh',
    back: 'My absolute favorite sound on earth. আমার সবচেয়ে খারাপ দিনটাও এক নিমেষে ভালো হয়ে যায়।',
  },
  {
    front: 'তোমার Face',
    back: 'যতবার তোমার দিকে তাকাই, মনে হয় যেন প্রথম দিনের মতোই নতুন করে প্রেমে পড়ছি।',
  },
  {
    front: 'তোমার Heart',
    back: 'You care deeply and honestly. তুমি পাশে থাকলে সবকিছু অনেক সুন্দর আর শান্ত লাগে।',
  },
  {
    front: 'তোমার Little Moods',
    back: 'ঘুমচোখে, রেগে গিয়ে, বা নাটক করে মুখ ফুলিয়ে থাকো যখন — তখন তোমাকে আরও বেশি cute লাগে।',
  },
];

export const WISH_SUGGESTIONS = [
  'আমাদের আজীবন একসাথে থাকা',
  'সব স্বপ্ন আর goals-এ সফল হওয়া',
  'সুস্থ, খুশি আর শান্তির ২০২৭',
  'সারা বছর অনেক love & laughs',
];

export function formatExactDateTime(isoString?: string): {
  dateLabel: string;
  timeLabel: string;
  fullLabel: string;
} {
  const date = isoString ? new Date(isoString) : new Date();
  const day = date.getDate();
  const mod100 = day % 100;
  const suffix =
    mod100 >= 11 && mod100 <= 13
      ? 'th'
      : day % 10 === 1
      ? 'st'
      : day % 10 === 2
      ? 'nd'
      : day % 10 === 3
      ? 'rd'
      : 'th';

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const dateLabel = `${day}${suffix} ${months[date.getMonth()]} ${date.getFullYear()}`;
  const timeLabel = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return {
    dateLabel,
    timeLabel,
    fullLabel: `${dateLabel} · ${timeLabel}`,
  };
}
