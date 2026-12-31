export type GiftBoxId = 'sapphire' | 'violet' | 'crimson' | 'emerald';

export type OpenOrder = 1 | 2 | 3 | 4;

export interface GiftBoxDesign {
  id: GiftBoxId;
  label: string;
  subtitle: string;
  boxBase: string;
  boxSide: string;
  lidTop: string;
  lidFront: string;
  ribbon: string;
  ribbonDark: string;
  glow: string;
  accentHex: string;
  sealColor: string;
}

export interface LoveAgreement {
  order: 2 | 3 | 4;
  kicker: string;
  title: string;
  promise: string;
  finePrint: string;
  confirmLabel: string;
  sealPrompt: string;
  accentBg: string;
  pinColor: string;
  notePlaceholder?: string;
}

export interface JointPromiseItem {
  id: string;
  code: string;
  number: string;
  title: string;
  detail: string;
  accent: string;
  pin: string;
}

export interface VaultState {
  unlocked: boolean;
  /** Maps boxId -> order number (1..4) in which she opened it */
  openedMap: Partial<Record<GiftBoxId, OpenOrder>>;
  /** Exact timestamp ISO string captured when each gift order (1..4) was opened */
  openedAt: Partial<Record<OpenOrder, string>>;
  /** Orders (2,3,4) whose promise she signed */
  signedOrders: number[];
  /** Live kiss counter from Gift 1 */
  kissCount: number;
  /** Number of secret wishes launched via Wish Lantern (Gift 2) */
  lanternWishCount: number;
  /** Whether a lantern wish has been granted by God (Choto Bandor) */
  wishGranted: boolean;
  /** Joint promises Golu has signed/granted in Gift 3 */
  grantedPromises: string[];
  /** Optional reply note she wrote in Gift 4 agreement */
  goluNote: string;
}
