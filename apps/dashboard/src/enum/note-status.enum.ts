export const NOTE_STATUS = {
  none: 0,
  notApproved: 1,
  pending: 2,
  approved: 3
} as const;

export type TNoteStatus = (typeof NOTE_STATUS)[keyof typeof NOTE_STATUS];

export const NOTE_STATUS_MAPPER: Record<TNoteStatus, keyof typeof NOTE_STATUS> = {
  0: 'none',
  1: 'notApproved',
  2: 'pending',
  3: 'approved'
};
