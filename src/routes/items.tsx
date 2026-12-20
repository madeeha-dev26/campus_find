import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { CollectionNotice } from "@/components/CollectionNotice";
import { ItemCard } from "@/components/ItemCard";
import { ShareDialog } from "@/components/ShareDialog";
import { useItems } from "@/hooks/use-items";
import { filterItemsByName, type FoundItem } from "@/lib/items";

export const Route = createFileRoute("/items")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Found Items — CampusFind" },
      {
        name: "description",
        content: "Browse and search all items found on the JNNCE campus and collect yours from the Admin Block.",
      },
      { property: "og:title", content: "Found Items — CampusFind" },
      { property: "og:description", content: "Search items found on the JNNCE campus." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FoundItems,
});

function FoundItems() {
  const { items, toggleStatus } = useItems();
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [shareItem, setShareItem] = useState<FoundItem | null>(null);

  const query = q ?? "";
  const visibleItems = filterItemsByName(items, query);

  return (
    <div className="cf-container cf-page">
      <div className="cf-page-head">
        <h1>Found Items</h1>
        <p>Everything students have found on campus. Spot yours and collect it from the Admin Block.</p>
      </div>

      <label className="cf-search">
        <Search size={20} />
        <input
          type="search"
          placeholder="Search items by name…"
          aria-label="Search items by name"
          value={query}
          onChange={(event) => {
            const value = event.target.value;
            void navigate({ to: ".", search: value ? { q: value } : {}, replace: true });
          }}
        />
      </label>

      {visibleItems.length > 0 ? (
        <div className="cf-grid">
          {visibleItems.map((item) => (
            <ItemCard key={item.id} item={item} onShare={setShareItem} onToggleStatus={toggleStatus} />
          ))}
        </div>
      ) : (
        <div className="cf-empty">
          <h2>No items match “{query}”</h2>
          <p>Try a different name, or report the item if you have found it.</p>
          <Link to="/upload" className="cf-btn cf-btn-primary">
            Report Found Item
          </Link>
        </div>
      )}

      <div className="cf-section">
        <CollectionNotice />
      </div>

      {shareItem && <ShareDialog item={shareItem} onClose={() => setShareItem(null)} />}
    </div>
  );
}
