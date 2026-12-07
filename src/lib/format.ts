/** Pad an index for section/system labels: 1 → "01". */
export const pad2 = (n: number) => String(n).padStart(2, '0')
