export type ProductionEntry = {
  timestamp: string;
  category: string;
  productName: string;
  ajettuMaara: number;
  lampotila: number;
  kommentti: string;
};

const STORAGE_KEY = 'myynti-entries';

export function getEntries(): ProductionEntry[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const entriesJson = localStorage.getItem(STORAGE_KEY);
    return entriesJson ? JSON.parse(entriesJson) : [];
  } catch (error) {
    console.error('Error reading from localStorage', error);
    return [];
  }
}

export function saveEntry(entry: Omit<ProductionEntry, 'timestamp'>): void {
  if (typeof window === 'undefined') {
    return;
  }
  const entries = getEntries();
  const newEntry: ProductionEntry = {
    ...entry,
    timestamp: new Date().toISOString(),
  };
  entries.push(newEntry);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error('Error writing to localStorage', error);
  }
}
