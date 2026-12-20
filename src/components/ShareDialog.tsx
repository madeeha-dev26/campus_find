import { X } from "lucide-react";
import { useEffect } from "react";

import { SharePanel } from "@/components/SharePanel";
import type { FoundItem } from "@/lib/items";

export function ShareDialog({ item, onClose }: { item: FoundItem; onClose: () => void }) {
  // Close with the Escape key.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="cf-overlay" onClick={onClose}>
      <div
        className="cf-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Share ${item.name} on WhatsApp`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cf-dialog-head">
          <h2>Share “{item.name}” on WhatsApp</h2>
          <button type="button" className="cf-icon-button" aria-label="Close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <SharePanel item={item} />
      </div>
    </div>
  );
}
