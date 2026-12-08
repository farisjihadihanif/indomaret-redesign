import { ALL_INDONESIA_LOCATIONS } from './indonesia-locations';

export interface ProductCategory {
  code: string;
  name: string;
  summary: string;
  highlights: string[];
}

export type IslandRegion =
  | 'Sumatera'
  | 'Jawa'
  | 'Bali & Nusa'
  | 'Kalimantan'
  | 'Sulawesi'
  | 'Maluku & Papua';

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  province: string;
  island: IslandRegion;
  hours: string;
  mapsQuery: string;
  lat: number;
  lng: number;
}

export interface IndomaretApp {
  id: string;
  name: string;
  tagline: string;
  playUrl: string;
  appStoreUrl: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    code: '01',
    name: 'Kebutuhan Rumah Tangga',
    summary: 'Deterjen, pembersih & perlengkapan harian',
    highlights: ['Deterjen cair & bubuk', 'Cairan pencuci piring', 'Tisu & perlengkapan rumah'],
  },
  {
    code: '02',
    name: 'Makanan Ringan',
    summary: 'Keripik, biskuit, wafer & cokelat',
    highlights: ['Keripik kentang & singkong', 'Wafer cokelat & biskuit', 'Camilan Nusantara'],
  },
  {
    code: '03',
    name: 'Camilan & Sarapan',
    summary: 'Roti, sereal & kudapan favorit keluarga',
    highlights: ['Roti Mr. Bread segar', 'Sereal & oat sarapan', 'Selai & susu kental'],
  },
  {
    code: '04',
    name: 'Minuman & Kopi',
    summary: 'Teh botol, jus, kopi siap minum & soda',
    highlights: ['Point Coffee siap seduh', 'Teh & jus kemasan dingin', 'Susu UHT berbagai rasa'],
  },
  {
    code: '05',
    name: 'Air Mineral & Lengkap',
    summary: 'Segar setiap hari di seluruh rak gerai',
    highlights: ['Air mineral botol & galon', 'Minuman isotonik', 'Produk promo hemat mingguan'],
  },
];

export const ISLAND_REGIONS: IslandRegion[] = [
  'Sumatera',
  'Jawa',
  'Bali & Nusa',
  'Kalimantan',
  'Sulawesi',
  'Maluku & Papua',
];

export const STORE_LOCATIONS: StoreLocation[] = ALL_INDONESIA_LOCATIONS;

export const INDOMARET_APPS: IndomaretApp[] = [
  {
    id: 'klik',
    name: 'Klik Indomaret',
    tagline: 'Belanja kebutuhan harian & kirim ekspres 1 jam sampai',
    playUrl: 'https://play.google.com/store/apps/details?id=com.indomaret.klikindomaret',
    appStoreUrl: 'https://apps.apple.com/id/app/klikindomaret/id1151044314',
  },
  {
    id: 'poinku',
    name: 'Indomaret Poinku',
    tagline: 'Kumpulkan stempel, koin & tukar voucher member',
    playUrl: 'https://play.google.com/store/apps/details?id=id.co.indomaret.poinku',
    appStoreUrl: 'https://apps.apple.com/id/app/indomaret-poinku/id1437876942',
  },
  {
    id: 'isaku',
    name: 'i.saku',
    tagline: 'Dompet digital resmi untuk QRIS, tarik tunai & tagihan',
    playUrl: 'https://play.google.com/store/apps/details?id=com.isaku.app',
    appStoreUrl: 'https://apps.apple.com/id/app/i-saku/id1294575902',
  },
];
