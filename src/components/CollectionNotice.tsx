import { MapPin } from "lucide-react";

export function CollectionNotice() {
  return (
    <section className="cf-notice" aria-label="Collection instructions">
      <div className="cf-notice-icon">
        <MapPin size={26} />
      </div>
      <div>
        <h2>How to collect your item</h2>
        <p>
          Have you found your lost belongings? Identify your item on CampusFind and visit the Admin
          Block of Jawaharlal Nehru New College of Engineering, Shivamogga, to collect it.
        </p>
      </div>
    </section>
  );
}
