export type EquipmentCategory = 'Trucks & Utes' | 'Rollers' | 'Dozers' | 'Excavators' | 'Pumps & Screens' | 'Parts & Attachments';

export type Equipment = {
  id: string;
  name: string;
  make: string;
  category: EquipmentCategory;
  price: number | null; // in Kina; null = POA
  condition: 'Used' | 'New';
};

export const equipment: Equipment[] = [
  { id: 'ute-lc', name: 'Ute Toyota Land Cruiser', make: 'Toyota', category: 'Trucks & Utes', price: 15000, condition: 'Used' },
  { id: 'striker-screen', name: 'Striker Screen', make: 'Striker', category: 'Pumps & Screens', price: 10000, condition: 'Used' },
  { id: 'roller-volvo-sd', name: 'Single Drum Roller Volvo', make: 'Volvo', category: 'Rollers', price: 150000, condition: 'Used' },
  { id: 'pump-cat', name: 'Pump Caterpillar Engine', make: 'Caterpillar', category: 'Pumps & Screens', price: 10000, condition: 'Used' },
  { id: 'roller-multi-tyre', name: 'Multi Tyred Roller', make: 'Assorted', category: 'Rollers', price: 50000, condition: 'Used' },
  { id: 'clark-bobcat', name: 'Clark Bobcat', make: 'Clark', category: 'Excavators', price: 20000, condition: 'Used' },
  { id: 'dozer-d85', name: 'Bull Dozer Komatsu D85EX-15R', make: 'Komatsu', category: 'Dozers', price: 650000, condition: 'Used' },
  { id: 'dozer-d155', name: 'Bull Dozer Komatsu D155A-6', make: 'Komatsu', category: 'Dozers', price: 700000, condition: 'Used' },
  { id: 'astra-adt40', name: 'Astra ADT40', make: 'Astra', category: 'Trucks & Utes', price: 400000, condition: 'Used' },
  { id: 'komatsu-pc350', name: 'Komatsu PC350-8MO', make: 'Komatsu', category: 'Excavators', price: 650000, condition: 'Used' },
  { id: 'hyundai-r300', name: 'Hyundai Robex R300LC', make: 'Hyundai', category: 'Excavators', price: 450000, condition: 'Used' },
  { id: 'assorted-buckets', name: 'Assorted Buckets (various sizes)', make: 'Assorted', category: 'Parts & Attachments', price: null, condition: 'Used' },
  { id: 'hydraulic-cylinders', name: 'Hydraulic Cylinders', make: 'Assorted', category: 'Parts & Attachments', price: null, condition: 'Used' },
  { id: 'culverts', name: 'Concrete Culverts', make: 'Assorted', category: 'Parts & Attachments', price: null, condition: 'New' },
  { id: 'spare-parts', name: 'Assorted Plant Parts', make: 'Assorted', category: 'Parts & Attachments', price: null, condition: 'Used' },
];

export const equipmentCategories: ('All' | EquipmentCategory)[] = [
  'All',
  'Trucks & Utes',
  'Rollers',
  'Dozers',
  'Excavators',
  'Pumps & Screens',
  'Parts & Attachments',
];

export function formatKina(price: number | null) {
  if (price === null) return 'POA';
  return 'K' + price.toLocaleString('en-US');
}
