import Dexie, { type EntityTable } from 'dexie';

// Offline database schema for PWA
export interface DexieVisit {
  id: string;
  se_id: string;
  store_id: string;
  beat_id?: string;
  call_type?: string;
  impression?: number;
  products_discussed?: string[];
  price_reaction?: string;
  objections?: string;
  order_value?: number;
  gps_lat?: number;
  gps_lng?: number;
  started_at?: string;
  completed_at?: string;
  is_synced: boolean;
  created_at: string;
}

export interface DexieStore {
  id: string;
  name: string;
  store_type?: string;
  customer_category?: string;
  owner_name?: string;
  owner_phone?: string;
  city?: string;
  lat?: number;
  lng?: number;
  beat_id?: string;
  assigned_se_id?: string;
}

export interface DexieProduct {
  id: string;
  name: string;
  name_hindi?: string;
  slug?: string;
  category?: string;
}

export interface DexieVariant {
  id: string;
  product_id: string;
  sku?: string;
  pack_size: string;
  mrp?: number;
  prices?: Record<string, number>;
  margin_pct?: number;
}

export interface DexieSyncQueue {
  id?: number;
  table_name: string;
  record_id: string;
  action: 'INSERT' | 'UPDATE' | 'DELETE';
  data: Record<string, unknown>;
  retries: number;
  created_at: string;
}

export class AdalajDB extends Dexie {
  visits!: EntityTable<DexieVisit, 'id'>;
  stores!: EntityTable<DexieStore, 'id'>;
  products!: EntityTable<DexieProduct, 'id'>;
  variants!: EntityTable<DexieVariant, 'id'>;
  syncQueue!: EntityTable<DexieSyncQueue, 'id'>;

  constructor() {
    super('AdalajPWA');

    this.version(1).stores({
      visits: 'id, se_id, store_id, beat_id, is_synced, created_at',
      stores: 'id, name, beat_id, assigned_se_id, city',
      products: 'id, name, slug, category',
      variants: 'id, product_id, sku',
      syncQueue: '++id, table_name, record_id, action',
    });
  }
}

export const db = new AdalajDB();
