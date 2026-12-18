export const categories = {
  Groceries: "Fresh vegetables, fruit and pantry staples",
  Electronics: "Phones, laptops and accessories",
  Gifts: "Flowers, gift baskets and personalized cards",
  Salons: "Haircuts, styling and beauty services",
  Hotels: "Rooms, inns and short stays",
} as const;

export type Category = keyof typeof categories;
export const categoryNames = Object.keys(categories) as Category[];
export const popularCategories: Category[] = [
  "Groceries",
  "Electronics",
  "Gifts",
  "Salons",
];
export const searchHints = [
  "Saloon palace...",
  "Grocery store...",
  "Shop gifts to your loved one...",
  "An inn to stay...",
  "Electronics near me...",
];

export function searchCategories(query: string) {
  const normalized = query
    .trim()
    .toLowerCase()
    .replace(/grocery$/, "groceri")
    .replace(/^saloon/, "salon");
  return categoryNames.filter((name) =>
    (name + " " + categories[name]).toLowerCase().includes(normalized),
  );
}
