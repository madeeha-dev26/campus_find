import { useEffect, useState } from "react";

import { sampleItems } from "@/data/sampleItems";
import { loadItems, saveItems, sortNewestFirst, type FoundItem } from "@/lib/items";

// Keeps the list of found items and saves it in the browser (LocalStorage).
export function useItems() {
  const [items, setItems] = useState<FoundItem[]>(sampleItems);

  // Load saved items once the page is open in the browser.
  useEffect(() => {
    const saved = loadItems();
    if (saved) setItems(sortNewestFirst(saved));
  }, []);

  function addItem(item: FoundItem): boolean {
    const next = sortNewestFirst([item, ...items]);
    if (!saveItems(next)) return false;
    setItems(next);
    return true;
  }

  function toggleStatus(id: string) {
    const next = items.map((item) =>
      item.id === id
        ? { ...item, status: item.status === "available" ? ("collected" as const) : ("available" as const) }
        : item,
    );
    setItems(next);
    saveItems(next);
  }

  return { items, addItem, toggleStatus };
}
