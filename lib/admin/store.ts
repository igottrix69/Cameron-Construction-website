const CONTENT_KEY = 'ccs_admin_content';
const EQUIPMENT_KEY = 'ccs_admin_equipment';
const BLOGS_KEY = 'ccs_admin_blogs';

export type StoredEquipment = {
  id: string;
  name: string;
  make: string;
  category: string;
  price: number | null;
  condition: 'Used' | 'New';
  description?: string;
  imageUrl?: string;
  dateAdded?: string;
};

export type StoredBlog = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: number;
  category: string;
  tone: 'navy' | 'sky' | 'orange';
  imageUrl?: string;
};

export type SiteContent = Record<string, Record<string, string>>;

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function getContent(): SiteContent {
  return safeGet(CONTENT_KEY, {});
}

export function setContent(section: string, fields: Record<string, string>) {
  const content = getContent();
  content[section] = { ...content[section], ...fields };
  safeSet(CONTENT_KEY, content);
}

export function getSectionContent(section: string): Record<string, string> {
  return getContent()[section] || {};
}

export function getEquipmentList(): StoredEquipment[] | null {
  return safeGet(EQUIPMENT_KEY, null);
}

export function setEquipmentList(items: StoredEquipment[]) {
  safeSet(EQUIPMENT_KEY, items);
}

export function getBlogList(): StoredBlog[] | null {
  return safeGet(BLOGS_KEY, null);
}

export function setBlogList(items: StoredBlog[]) {
  safeSet(BLOGS_KEY, items);
}

export function exportAllData(): string {
  return JSON.stringify(
    {
      content: getContent(),
      equipment: getEquipmentList(),
      blogs: getBlogList(),
      exportedAt: new Date().toISOString(),
    },
    null,
    2,
  );
}
