import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, CheckCircle2, ImagePlus } from "lucide-react";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

import { ItemCard } from "@/components/ItemCard";
import { SharePanel } from "@/components/SharePanel";
import { useItems } from "@/hooks/use-items";
import { resizeImage, type FoundItem } from "@/lib/items";

export const Route = createFileRoute("/upload")({
  head: () => ({
    meta: [
      { title: "Upload Found Item — CampusFind" },
      {
        name: "description",
        content: "Found something on the JNNCE campus? Upload its photo and details and share it on WhatsApp.",
      },
      { property: "og:title", content: "Upload Found Item — CampusFind" },
      { property: "og:description", content: "Report an item you found on the JNNCE campus." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Upload,
});

function Upload() {
  const { addItem } = useItems();
  const [photo, setPhoto] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [dateFound, setDateFound] = useState("");
  const [today, setToday] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<FoundItem | null>(null);

  // Start with today's date (known only in the browser).
  useEffect(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    setToday(local);
    setDateFound(local);
  }, []);

  async function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose a photo.");
      return;
    }
    try {
      setPhoto(await resizeImage(file));
      setError("");
    } catch {
      setError("That photo could not be opened. Please try another one.");
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!photo) {
      setError("Please add a photo of the item.");
      return;
    }
    if (!name.trim() || !description.trim() || !location.trim() || !dateFound) {
      setError("Please fill in all the details.");
      return;
    }
    if (today && dateFound > today) {
      setError("The date found cannot be in the future.");
      return;
    }

    const item: FoundItem = {
      id: `item-${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      location: location.trim(),
      dateFound,
      image: photo,
      status: "available",
      createdAt: Date.now(),
    };

    if (!addItem(item)) {
      setError("This device has no space left to save more items.");
      return;
    }
    setError("");
    setSubmitted(item);
    window.scrollTo({ top: 0 });
  }

  function reset() {
    setPhoto("");
    setName("");
    setDescription("");
    setLocation("");
    setDateFound(today);
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <div className="cf-container cf-page">
        <div className="cf-success" role="status">
          <CheckCircle2 size={28} />
          <div>
            <h1>Item uploaded successfully!</h1>
            <p>It now appears on the home page and in Found Items. Please hand it over at the Admin Block.</p>
          </div>
        </div>

        <div className="cf-success-layout">
          <ItemCard item={submitted} />
          <div className="cf-panel">
            <h2>Notify students on WhatsApp</h2>
            <SharePanel item={submitted} />
          </div>
        </div>

        <div className="cf-success-actions">
          <button type="button" className="cf-btn cf-btn-outline" onClick={reset}>
            Upload another item
          </button>
          <Link to="/items" className="cf-btn cf-btn-primary">
            View Found Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cf-container cf-page cf-narrow">
      <div className="cf-page-head">
        <h1>Upload Found Item</h1>
        <p>Found something on campus? Add its photo and details so the owner can find it.</p>
      </div>

      <form className="cf-form" onSubmit={handleSubmit} noValidate>
        <div className="cf-field">
          <span className="cf-label">Item photograph</span>
          {photo ? (
            <img className="cf-preview" src={photo} alt="Preview of the item" />
          ) : (
            <div className="cf-preview cf-preview-empty">No photo added yet</div>
          )}
          <div className="cf-photo-buttons">
            <label className="cf-btn cf-btn-outline">
              <ImagePlus size={18} />
              {photo ? "Change photo" : "Upload photo"}
              <input type="file" accept="image/*" className="cf-hidden-input" onChange={handlePhoto} />
            </label>
            <label className="cf-btn cf-btn-outline">
              <Camera size={18} />
              Take photo
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="cf-hidden-input"
                onChange={handlePhoto}
              />
            </label>
          </div>
        </div>

        <div className="cf-field">
          <label className="cf-label" htmlFor="item-name">
            Item name
          </label>
          <input
            id="item-name"
            type="text"
            maxLength={60}
            placeholder="e.g. Blue water bottle"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="cf-field">
          <label className="cf-label" htmlFor="item-description">
            Short description
          </label>
          <textarea
            id="item-description"
            rows={3}
            maxLength={200}
            placeholder="Colour, brand or anything that helps identify it"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div className="cf-field-row">
          <div className="cf-field">
            <label className="cf-label" htmlFor="item-location">
              Where it was found
            </label>
            <input
              id="item-location"
              type="text"
              maxLength={80}
              placeholder="e.g. Library, 1st floor"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />
          </div>
          <div className="cf-field">
            <label className="cf-label" htmlFor="item-date">
              Date found
            </label>
            <input
              id="item-date"
              type="date"
              max={today}
              value={dateFound}
              onChange={(event) => setDateFound(event.target.value)}
            />
          </div>
        </div>

        {error && (
          <p className="cf-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="cf-btn cf-btn-primary cf-btn-large cf-btn-block">
          Submit
        </button>
      </form>
    </div>
  );
}
