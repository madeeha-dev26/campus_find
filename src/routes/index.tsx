import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, MessageCircle, Search } from "lucide-react";

import campusPhoto from "@/assets/jnnce-campus.png";
import { CollectionNotice } from "@/components/CollectionNotice";
import { ItemCard } from "@/components/ItemCard";
import { useItems } from "@/hooks/use-items";
import { COLLEGE_NAME } from "@/lib/items";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusFind — JNNCE Lost and Found Portal" },
      {
        name: "description",
        content:
          "Lost something on campus? CampusFind helps JNNCE Shivamogga students report found items and collect lost belongings from the Admin Block.",
      },
      { property: "og:title", content: "CampusFind — JNNCE Lost and Found Portal" },
      {
        property: "og:description",
        content: "Report found items and find your lost belongings at JNNCE, Shivamogga.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { items } = useItems();
  const recentItems = items.slice(0, 3);     

  return (
    <>
      <section className="cf-hero">
        <div className="cf-container cf-hero-inner">
          <div className="cf-hero-text">
            <p className="cf-eyebrow">{COLLEGE_NAME}</p>
            <h1>Lost Something? Find It Here!</h1>
            <p className="cf-hero-desc">
              CampusFind is the lost and found portal for our college. Found something on campus?
              Upload its photo and details, share it with students on WhatsApp, and the owner can
              collect it from the Admin Block.
            </p>
            <div className="cf-hero-actions">
              <Link to="/upload" className="cf-btn cf-btn-light cf-btn-large">
                <Camera size={20} />
                Report Found Item
              </Link>
              <Link to="/items" className="cf-btn cf-btn-on-dark cf-btn-large">
                Browse Found Items
              </Link>
            </div>
          </div>
          <div className="cf-hero-photo">
            <img
              src={campusPhoto}
              alt="JNNCE campus building, Shivamogga"
              fetchPriority="high"
              width={680}
              height={510}
            />
          </div>
        </div>
      </section>

      <section className="cf-container cf-section">
        <div className="cf-steps">
          <div className="cf-step">
            <span className="cf-step-icon">
              <Camera size={22} />
            </span>
            <h3>1. Upload the item</h3>
            <p>Take a photo and add where and when you found it.</p>
          </div>
          <div className="cf-step">
            <span className="cf-step-icon">
              <MessageCircle size={22} />
            </span>
            <h3>2. Share on WhatsApp</h3>
            <p>Send the notification to students in a few taps.</p>
          </div>
          <div className="cf-step">
            <span className="cf-step-icon">
              <Search size={22} />
            </span>
            <h3>3. Owner collects it</h3>
            <p>The owner identifies the item and visits the Admin Block.</p>
          </div>
        </div>
      </section>

      <section className="cf-container cf-section">
        <div className="cf-section-head">
          <h2>Recently Found Items</h2>
          <Link to="/items" className="cf-link">
            View all items
          </Link>
        </div>
        <div className="cf-grid">
          {recentItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="cf-container cf-section">
        <CollectionNotice />
      </section>
    </>
  );
}
