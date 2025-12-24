export const OFFICIAL_DIVISIONS = [
    'Penulis',
    'Liputan',
    'Editing',
    'Design & Sosmed'
] as const;

export type DivisionName = (typeof OFFICIAL_DIVISIONS)[number];
