import type { ProductName } from "@/components/product";

/* Demo stores. The groups, prices and drops are made up to show what a store
   can look like; nothing here can be bought. */

export type Item = { product: ProductName; name: string; price: number; kind: "Clothing" | "Accessories" };

export const ITEMS = {
  crewneck: { product: "crewneck", name: "Crewneck", price: 42, kind: "Clothing" },
  hoodie: { product: "hoodie", name: "Hoodie", price: 48, kind: "Clothing" },
  tee: { product: "tee", name: "T-shirt", price: 22, kind: "Clothing" },
  shorts: { product: "shorts", name: "Shorts", price: 26, kind: "Clothing" },
  cap: { product: "cap", name: "Cap", price: 20, kind: "Accessories" },
  tumbler: { product: "tumbler", name: "Tumbler", price: 28, kind: "Accessories" },
  tote: { product: "tote", name: "Tote", price: 18, kind: "Accessories" },
} satisfies Record<string, Item>;

/* `theme` is a class in store.module.css and storefront.module.css. */
export type Store = {
  slug: string;
  name: string;
  theme: "volt" | "teal" | "purple";
  headline: string;
  blurb: string;
  items: Item[];
};

export const STORES: Store[] = [
  {
    slug: "run-club",
    name: "Riverside Run Club",
    theme: "volt",
    headline: "Gear for every mile.",
    blurb: "The spring drop is open to all members.",
    items: [ITEMS.tee, ITEMS.shorts, ITEMS.cap, ITEMS.tumbler, ITEMS.hoodie, ITEMS.tote],
  },
  {
    slug: "studio",
    name: "Northline Studio",
    theme: "teal",
    headline: "Welcome to the team.",
    blurb: "Pick your team kit. New starters, this one’s for you.",
    items: [ITEMS.hoodie, ITEMS.tote, ITEMS.tumbler, ITEMS.crewneck, ITEMS.cap, ITEMS.tee],
  },
  {
    slug: "school",
    name: "Maple Hill School",
    theme: "purple",
    headline: "Spirit week starts here.",
    blurb: "Wear it on Friday and cheer the loudest.",
    items: [ITEMS.crewneck, ITEMS.cap, ITEMS.tee, ITEMS.hoodie, ITEMS.shorts, ITEMS.tote],
  },
];
