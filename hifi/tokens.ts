// Hourberry design tokens — the single source for the Expo app.
import { Platform } from 'react-native';

// Same values as the hi-fi prototype (:root in prototype/index.html), docs/STYLE-SPEC.md and the
// Figma "Hourberry" variable collection (design-system file → page "HB · Components").

export const color = {
  ink: '#1C1C1E',        // main text
  mute: '#6E6E73',       // secondary text, icons
  faint: '#AEAEB2',      // disabled button text, placeholder, past dates (iOS gray2)
  canvas: '#F2F2F7',     // grey page base (only under the map; pages are white)
  card: '#FFFFFF',
  g0: '#FAFAFC',
  g1: '#F2F2F7',         // light grey: grey cards, chips, text fields, segmented track (iOS gray6)
  g2: '#E5E5EA',         // pressed state only (iOS gray5)
  g3: '#D1D1D6',
  accent: '#4A3FD8',     // the only brand color: primary button, selected, badges, own berry
  accentPress: '#3E34BD',// pressed primary; text on accentSoft
  accentTint: '#EDECFB', // selected chip background
  accentSoft: '#DCD9FA', // "starting soon" pill, selected map pin
  red: '#FF383C',        // iOS 26 system red (use PlatformColor('systemRed') on iOS)
  free: '#34C759',       // ONLY the "free" dot
  glass: 'rgba(255,255,255,0.72)', // things floating on the map/content; + blur 20, saturate 180%
  tabSelected: 'rgba(120,120,128,0.12)', // selected tab background (icon + label in accent)
  scrim: 'rgba(60,60,67,0.18)',     // behind sheets, with blur 2
  veil: 'rgba(242,242,247,0.35)',   // behind the Free now panel — just dims the map
  popover: 'rgba(255,255,255,0.9)', // floating panels and menus, with the glass blur
  separator: 'rgba(60,60,67,0.12)', // 1px inset line between rows of ONE grouped list only (settings group,
                                     // person rows, place details). Never between cards or sections.
} as const;

// Selected state (12/1, option B) — never black, never a stroke.
export const selected = {
  bg: color.accentTint,   // chips, option rows, tiles, calendar day, segmented chips, picker cells
  fg: color.accent,       // their label and icon
  mark: color.accent,     // the check / radio dot / checkbox itself (solid, white glyph)
  // Not "selected", solid accent instead: signup progress bar, current page dot, send button, switch on.
} as const;

// Berry colors — avatars and berry artwork only, never UI color.
export const berry = {
  blue:  '#8C86E6', // Blueberry
  straw: '#EB2134', // Strawberry
  rasp:  '#F393B3', // Raspberry
  black: '#580D4B', // Blackberry
  gold:  '#FF8F00', // Goldenberry
} as const;

// Host tint — light background at the top of a plan card / plan page, follows the host's berry.
export const hostTint = {
  blue:  '#EFEEFC',
  straw: '#FDE8EB',
  rasp:  '#FDF0F4',
  black: '#F3EBF1',
  gold:  '#FFF3E3',
} as const;
export type Berry = keyof typeof berry;

export const radius = {
  sheet: 24,    // top corners of every sheet / Home drawer / bottom modal
  card: 16,     // cards placed directly on a page, list rows
  control: 12,  // text fields, segmented control track, blocks nested inside a card
  thumb: 9,     // segmented control thumb (concentric: 12 - 3 padding)
  pill: 999,    // buttons, chips, map pills, chat composer, soon pill
} as const;

export const space = { 4: 4, 8: 8, 12: 12, 16: 16, 24: 24, 32: 32, 48: 48 } as const;
// screen side margin 16 · card padding 16 · list row padding 12 vertical / 16 horizontal
// Block spacing (12/1, replaces the earlier "different groups 32 · label → content 12"):
// same group 8 · title area → first block 16 · different groups 24 · group label: 24 above, 8 below.

// Page skeleton (12/1) — build these once as shared components, never measure per screen.
export const layout = {
  pagePadding: 16,
  header: { rowHeight: 48, toContent: 8 },          // row starts at insets.top; large title 30/800 rounded, left; trailing control centered in the row (44 circle / 40 pill)
  titleArea: { titleToSubtitle: 4, toFirstBlock: 16 }, // title area = big title + subtitle, search field, top segmented control
  block: { sameGroup: 8, otherGroup: 24 },
  groupLabel: { above: 24, aboveAfterTitleArea: 16, below: 8 }, // 0 above when it is the first block on the page
  footnote: { above: 8 },                            // 13 mute, under the block it explains
  sectionTitle: { above: 24, below: 12 },            // 22/700 — "Tonight", "11 spots near you"
  rowCard:  { avatar: 44, padV: 12, padH: 16, gap: 8, radius: 16, minHeight: 68 }, // grey-card row (Home plans, Lists, Who was there)
  rowPlain: { avatar: 44, padV: 12, padH: 0,  gap: 0, minHeight: 68 },             // plain row (People, Chats, Spots, search results)
  rowGrouped: { padV: 12, padH: 16, minHeight: 52 }, // rows inside one grey grouped card, inset separators
  rowText: { title: 17, titleWeight: '600', sub: 13, gap: 4, avatarGap: 12 },
  sheet: { grabber: 24, padH: 16, titleToSubtitle: 4, titleToFirstBlock: 16, lastBlockToButton: 24, buttonToButton: 8, close: 34 },
  drawer: { grabber: 24, buttonRowHeight: 52, buttonRowToChips: 12, chipsToSectionTitle: 24 },
} as const;

// SF Pro Rounded: React Native's iOS text renderer (New Architecture / Fabric — default for all projects
// since Expo SDK 53) maps fontFamily 'ui-rounded' to the system font with UIFontDescriptor design .rounded
// (ReactCommon/.../textlayoutmanager/RCTFontUtils.mm, RCTGetFontDescriptorSystemDesign). So on iOS
// `fontFamily: 'ui-rounded'` + fontWeight gives real SF Pro Rounded — no font files, works in Expo Go.
// Not supported on the old architecture or Android: there it falls back to the default font.
// Do NOT bundle the SF Pro Rounded .otf files (Apple's font license is for Apple platforms only).
// If Android must look rounded, load a rounded open font (e.g. Nunito) with expo-font and use it there.
export const font = {
  ui: 'System',                                                 // SF Pro
  rounded: Platform.OS === 'ios' ? 'ui-rounded' : 'System',     // big titles & big numbers only
} as const;

// Only these 8 sizes + 2 small exceptions, and 4 weights (400 / 600 / 700 / 800). No 500.
// Line heights (12/2, option A = iOS): set lineHeight from here, never a multiplier.
export const type = {
  largeTitle: { fontSize: 30, lineHeight: 36, fontWeight: '800', rounded: true },  // page titles
  big:        { fontSize: 26, lineHeight: 32, fontWeight: '700', rounded: true },  // Make-a-plan sentence, 3-up numbers, place title
  title:      { fontSize: 22, lineHeight: 28, fontWeight: '700' },                 // sheet titles, card titles
  rowTitle:   { fontSize: 17, lineHeight: 22, fontWeight: '600' },                 // list row titles, nav title
  button:     { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  body:       { fontSize: 16, lineHeight: 21, fontWeight: '400' },                 // all body text (no 15 for body)
  control:    { fontSize: 15, lineHeight: 20, fontWeight: '600' },                 // small buttons, chips, segmented labels (unselected segment: 400, color.mute)
  secondary:  { fontSize: 13, lineHeight: 18, fontWeight: '400' },                 // distance, time, helper — color.mute
  groupLabel: { fontSize: 12, lineHeight: 16, fontWeight: '600', uppercase: true },// CLOSE FRIENDS — color.mute
  // exceptions — only where space is tiny:
  mapLabel:   { fontSize: 12, lineHeight: 16, fontWeight: '700' },                 // map pin titles, place names on the map
  caption:    { fontSize: 11, lineHeight: 13, fontWeight: '600' },                 // tab labels, badges/counts (700), pin time row, soon pill, chat sender name
} as const;
// Not part of the scale: sign-up "Hourberry" wordmark (use the wordmark image), the people-stepper
// number 48, letters inside avatars (scale with the avatar), system UI (keyboard, alerts, time wheel).

export const size = {
  primaryButton: 52,
  smallButton: 40,
  iconButton: 44,     // round icon buttons (back, ⋯, map top). Sheet close × is 34.
  chip: 36,           // padding 0 16, type.control 15/600, icon gap 8
  chipSmall: 32,      // padding 0 12, 13/600, icon gap 4 — only where 5+ sit in one tight row (berry editor tabs, Best time days)
  tag: 24,            // read-only label: padding 0 8, 13/600
  textButton: 40,     // no background (Cancel, Back, Not this time); in a nav bar 17/600 accent
  segmented: 40,      // track height (thumb 34, padding 3); map Plans/Spots is the same size, glass background
  menuItemPad: 12,    // popup menu: radius 16, padding 8, items 16/400, check in accent
  rowMin: 52,
  hitMin: 44,
  avatar: [22, 32, 44, 56, 96] as const, // berry avatars: pin/inline · stacks · list rows · headers · profile
} as const;

export const shadow = {
  card: '0 2px 12px rgba(0,0,0,0.05)',
  floating: '0 8px 24px rgba(0,0,0,0.08)',  // things on the map
  tabBar: '0 10px 30px rgba(0,0,0,0.12)',
  thumb: '0 1px 4px rgba(0,0,0,0.12)',      // segmented thumb (map Plans/Spots too)
  popover: '0 16px 40px rgba(0,0,0,0.14)',  // popup menus and the Free now panel
  selectedPin: '0 10px 22px rgba(0,0,0,0.18)',
} as const;

export const motion = {
  spring: { damping: 14, stiffness: 180 },  // 200–350ms feel, slight overshoot
  pinSelectIn: 600,   // ms — square avatar squash → jump → legs grow mid-air → land squash → settle
  pinSelectOut: 250,  // ms — legs tuck, shrink back to square avatar
} as const;
