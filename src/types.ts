// types.ts - Representasi Tipe Data Pendukung
export interface Member {
  wa: string;
  name: string;
  coins: number;
}

export interface Reward {
  id: string;
  tier: 'Epic' | 'Rare' | 'Common';
  name: string;
  color: string;
}

// Konfigurasi Hadiah Statis di Frontend
export const REWARD_POOL: Reward[] = [
  { id: 'R1', tier: 'Epic', name: 'Voucher Rp50.000', color: 'bg-amber-500' },
  { id: 'R2', tier: 'Rare', name: 'Voucher Rp25.000', color: 'bg-purple-500' },
  { id: 'R3', tier: 'Common', name: 'Snack Gratis di Kasir', color: 'bg-emerald-500' },
];
