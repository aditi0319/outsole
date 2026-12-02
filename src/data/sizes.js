// UK sizing is the default in India. EU / US / CM are derived for the size guide.
export const sizeChart = [
  { uk: 5, eu: 39, us: 6, cm: 24.0 },
  { uk: 6, eu: 40, us: 7, cm: 24.8 },
  { uk: 7, eu: 41, us: 8, cm: 25.7 },
  { uk: 8, eu: 42, us: 9, cm: 26.5 },
  { uk: 9, eu: 43, us: 10, cm: 27.4 },
  { uk: 10, eu: 44, us: 11, cm: 28.2 },
  { uk: 11, eu: 45, us: 12, cm: 29.1 },
  { uk: 12, eu: 46, us: 13, cm: 29.9 },
];

export const ALL_SIZES = sizeChart.map((s) => s.uk);

export function sizeLabel(uk) {
  const row = sizeChart.find((s) => s.uk === uk);
  return row ? `UK ${row.uk} / EU ${row.eu}` : `UK ${uk}`;
}
