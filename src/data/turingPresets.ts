export type TapeSymbol = '0' | '1' | '_';
export type MoveDirection = 'L' | 'R';

export interface TransitionRule {
  id: string;
  state: string;
  read: TapeSymbol;
  nextState: string;
  write: TapeSymbol;
  move: MoveDirection;
  note: string;
}

export interface TuringPreset {
  id: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  tint: 'mint' | 'butter' | 'peach';
  defaultInput: string;
  exampleInputs: { label: string; value: string }[];
  initialState: string;
  acceptStates: string[];
  rejectStates: string[];
  rules: TransitionRule[];
}

export const TURING_PRESETS: TuringPreset[] = [
  {
    id: 'bit-flipper',
    name: "Bit Flipper (1's Complement)",
    shortLabel: 'Bit Flipper',
    subtitle: 'Inverts every bit from 0 to 1 and 1 to 0',
    description:
      'Scans left-to-right across the tape, replacing each 0 with 1 and each 1 with 0 until it reaches a blank cell.',
    tint: 'mint',
    defaultInput: '10110',
    exampleInputs: [
      { label: '10110', value: '10110' },
      { label: '000111', value: '000111' },
      { label: '1111', value: '1111' },
    ],
    initialState: 'q0',
    acceptStates: ['q_accept'],
    rejectStates: ['q_reject'],
    rules: [
      {
        id: 'bf-0',
        state: 'q0',
        read: '0',
        nextState: 'q0',
        write: '1',
        move: 'R',
        note: 'Flip 0 to 1, advance right',
      },
      {
        id: 'bf-1',
        state: 'q0',
        read: '1',
        nextState: 'q0',
        write: '0',
        move: 'R',
        note: 'Flip 1 to 0, advance right',
      },
      {
        id: 'bf-blank',
        state: 'q0',
        read: '_',
        nextState: 'q_accept',
        write: '_',
        move: 'R',
        note: 'End of tape reached — accept',
      },
    ],
  },
  {
    id: 'binary-increment',
    name: 'Binary Increment (+1)',
    shortLabel: 'Binary +1',
    subtitle: 'Adds 1 to a binary integer with full carry propagation',
    description:
      'Walks to the least significant bit, then propagates the carry leftward—turning trailing 1s into 0s until a 0 or blank becomes 1.',
    tint: 'butter',
    defaultInput: '1011',
    exampleInputs: [
      { label: '1011 (+1 → 1100)', value: '1011' },
      { label: '111 (+1 → 1000)', value: '111' },
      { label: '0 (+1 → 1)', value: '0' },
    ],
    initialState: 'q_scan',
    acceptStates: ['q_accept'],
    rejectStates: ['q_reject'],
    rules: [
      {
        id: 'inc-scan-0',
        state: 'q_scan',
        read: '0',
        nextState: 'q_scan',
        write: '0',
        move: 'R',
        note: 'Seek right end past 0',
      },
      {
        id: 'inc-scan-1',
        state: 'q_scan',
        read: '1',
        nextState: 'q_scan',
        write: '1',
        move: 'R',
        note: 'Seek right end past 1',
      },
      {
        id: 'inc-scan-blank',
        state: 'q_scan',
        read: '_',
        nextState: 'q_add',
        write: '_',
        move: 'L',
        note: 'Reached end; step left to LSB',
      },
      {
        id: 'inc-add-0',
        state: 'q_add',
        read: '0',
        nextState: 'q_accept',
        write: '1',
        move: 'L',
        note: '0 + 1 = 1 (no carry) — accept',
      },
      {
        id: 'inc-add-1',
        state: 'q_add',
        read: '1',
        nextState: 'q_add',
        write: '0',
        move: 'L',
        note: '1 + 1 = 0, carry 1 left',
      },
      {
        id: 'inc-add-blank',
        state: 'q_add',
        read: '_',
        nextState: 'q_accept',
        write: '1',
        move: 'R',
        note: 'Carry overflow; prepend 1 — accept',
      },
    ],
  },
  {
    id: 'palindrome-checker',
    name: 'Palindrome Checker',
    shortLabel: 'Palindrome',
    subtitle: 'Accepts symmetric binary strings, rejects asymmetric ones',
    description:
      'Erases the outermost bit, scans to the opposite end to verify a match, and repeats inward until empty (Accept) or mismatched (Reject).',
    tint: 'peach',
    defaultInput: '1001',
    exampleInputs: [
      { label: '1001 (Accept)', value: '1001' },
      { label: '101 (Accept)', value: '101' },
      { label: '1010 (Reject)', value: '1010' },
      { label: '110 (Reject)', value: '110' },
    ],
    initialState: 'q0',
    acceptStates: ['q_accept'],
    rejectStates: ['q_reject'],
    rules: [
      {
        id: 'pal-q0-blank',
        state: 'q0',
        read: '_',
        nextState: 'q_accept',
        write: '_',
        move: 'R',
        note: 'All pairs matched (or empty) — accept',
      },
      {
        id: 'pal-q0-0',
        state: 'q0',
        read: '0',
        nextState: 'q_end0',
        write: '_',
        move: 'R',
        note: 'Erase leading 0, seek right end',
      },
      {
        id: 'pal-q0-1',
        state: 'q0',
        read: '1',
        nextState: 'q_end1',
        write: '_',
        move: 'R',
        note: 'Erase leading 1, seek right end',
      },
      {
        id: 'pal-end0-0',
        state: 'q_end0',
        read: '0',
        nextState: 'q_end0',
        write: '0',
        move: 'R',
        note: 'Scan right for end (matching 0)',
      },
      {
        id: 'pal-end0-1',
        state: 'q_end0',
        read: '1',
        nextState: 'q_end0',
        write: '1',
        move: 'R',
        note: 'Scan right for end (matching 0)',
      },
      {
        id: 'pal-end0-blank',
        state: 'q_end0',
        read: '_',
        nextState: 'q_chk0',
        write: '_',
        move: 'L',
        note: 'Reached right end; check last bit for 0',
      },
      {
        id: 'pal-chk0-blank',
        state: 'q_chk0',
        read: '_',
        nextState: 'q_accept',
        write: '_',
        move: 'R',
        note: 'Single middle 0 remaining — accept',
      },
      {
        id: 'pal-chk0-0',
        state: 'q_chk0',
        read: '0',
        nextState: 'q_rew',
        write: '_',
        move: 'L',
        note: 'Matched trailing 0; erase & rewind',
      },
      {
        id: 'pal-chk0-1',
        state: 'q_chk0',
        read: '1',
        nextState: 'q_reject',
        write: '1',
        move: 'L',
        note: 'Expected 0, found 1 — reject',
      },
      {
        id: 'pal-end1-0',
        state: 'q_end1',
        read: '0',
        nextState: 'q_end1',
        write: '0',
        move: 'R',
        note: 'Scan right for end (matching 1)',
      },
      {
        id: 'pal-end1-1',
        state: 'q_end1',
        read: '1',
        nextState: 'q_end1',
        write: '1',
        move: 'R',
        note: 'Scan right for end (matching 1)',
      },
      {
        id: 'pal-end1-blank',
        state: 'q_end1',
        read: '_',
        nextState: 'q_chk1',
        write: '_',
        move: 'L',
        note: 'Reached right end; check last bit for 1',
      },
      {
        id: 'pal-chk1-blank',
        state: 'q_chk1',
        read: '_',
        nextState: 'q_accept',
        write: '_',
        move: 'R',
        note: 'Single middle 1 remaining — accept',
      },
      {
        id: 'pal-chk1-1',
        state: 'q_chk1',
        read: '1',
        nextState: 'q_rew',
        write: '_',
        move: 'L',
        note: 'Matched trailing 1; erase & rewind',
      },
      {
        id: 'pal-chk1-0',
        state: 'q_chk1',
        read: '0',
        nextState: 'q_reject',
        write: '0',
        move: 'L',
        note: 'Expected 1, found 0 — reject',
      },
      {
        id: 'pal-rew-0',
        state: 'q_rew',
        read: '0',
        nextState: 'q_rew',
        write: '0',
        move: 'L',
        note: 'Rewind left past 0',
      },
      {
        id: 'pal-rew-1',
        state: 'q_rew',
        read: '1',
        nextState: 'q_rew',
        write: '1',
        move: 'L',
        note: 'Rewind left past 1',
      },
      {
        id: 'pal-rew-blank',
        state: 'q_rew',
        read: '_',
        nextState: 'q0',
        write: '_',
        move: 'R',
        note: 'Back at left boundary; repeat cycle',
      },
    ],
  },
];
