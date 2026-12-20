import { Building2, CalendarDays, MapPin, Send } from "lucide-react";

import { COLLECTION_POINT, formatDate, type FoundItem } from "@/lib/items";

type Props = {
  item: FoundItem;
  onShare?: (item: FoundItem) => void;
  onToggleStatus?: (id: string) => void;
};

export function ItemCard({ item, onShare, onToggleStatus }: Props) {
  const available = item.status === "available";

  return (
    <article className="cf-card">
      <div className="cf-card-photo">
        <img src={item.image} alt={item.name} loading="lazy" />
        <span className={available ? "cf-status cf-status-available" : "cf-status cf-status-collected"}>
          {available ? "Available" : "Collected"}
        </span>
      </div>
      <div className="cf-card-body">
        <h3>{item.name}</h3>
        <p className="cf-card-desc">{item.description}</p>
        <ul className="cf-card-facts">
          <li>
            <MapPin size={16} />
            <span>Found at: {item.location}</span>
          </li>
          <li>
            <CalendarDays size={16} />
            <span>Date found: {formatDate(item.dateFound)}</span>
          </li>
          <li>
            <Building2 size={16} />
            <span>Collect from: {COLLECTION_POINT}</span>
          </li>
        </ul>
        {(onShare || onToggleStatus) && (
          <div className="cf-card-actions">
            {onShare && (
              <button type="button" className="cf-btn cf-btn-small cf-btn-whatsapp" onClick={() => onShare(item)}>
                <Send size={16} />
                Share on WhatsApp
              </button>
            )}
            {onToggleStatus && (
              <button
                type="button"
                className="cf-btn cf-btn-small cf-btn-outline"
                onClick={() => onToggleStatus(item.id)}
              >
                {available ? "Mark as collected" : "Mark as available"}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
