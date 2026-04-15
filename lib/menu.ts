import menuData from "@/data/menu.json";

export type MenuTag = "spicy" | "popular" | "gf-available";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: MenuTag[];
  available: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  order: number;
};

export const menu = menuData as {
  currency: string;
  categories: MenuCategory[];
  items: MenuItem[];
};

export function itemsByCategory(categoryId: string): MenuItem[] {
  return menu.items.filter((i) => i.category === categoryId && i.available);
}

export function popularItems(): MenuItem[] {
  return menu.items.filter((i) => i.tags.includes("popular") && i.available);
}

export function findItem(id: string): MenuItem | undefined {
  return menu.items.find((i) => i.id === id);
}
