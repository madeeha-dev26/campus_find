import { createFileRoute, Link } from "@tanstack/react-router";

import { CollectionNotice } from "@/components/CollectionNotice";
import { COLLEGE_NAME } from "@/lib/items";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — CampusFind" },
      {
        name: "description",
        content: "What CampusFind is, how it works and how WhatsApp sharing works for JNNCE students.",
      },
      { property: "og:title", content: "About — CampusFind" },
      { property: "og:description", content: "How the JNNCE lost and found portal works." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="cf-container cf-page cf-about">
      <div className="cf-page-head">
        <h1>About CampusFind</h1>
        <p>A simple lost and found portal for students of {COLLEGE_NAME}.</p>
      </div>

      <div className="cf-panel">
        <h2>Why CampusFind?</h2>
        <p>
          Bottles, calculators, ID cards and umbrellas get left behind on campus every day.
          CampusFind gives every student one place to report what they found and one place to look
          for what they lost.
        </p>
      </div>

      <div className="cf-panel">
        <h2>How it works</h2>
        <ol className="cf-list">
          <li>A student finds an item and hands it over at the Admin Block.</li>
          <li>They upload a photo and details on CampusFind.</li>
          <li>They share the notification with other students on WhatsApp.</li>
          <li>The owner recognises the item and collects it from the Admin Block.</li>
        </ol>
      </div>

      <div className="cf-panel">
        <h2>About WhatsApp sharing</h2>
        <p>
          CampusFind uses free WhatsApp click-to-chat links. Each link opens WhatsApp with the
          message already written, and you press Send to confirm. A website on its own cannot send
          messages to all students automatically — WhatsApp always asks the sender to confirm.
        </p>
        <p>The fastest way to reach everyone is to share the message once in a class or college group.</p>
      </div>

      <div className="cf-panel">
        <h2>Where items are saved</h2>
        <p>
          Uploaded items are saved in the browser of the device used to upload them, so they appear
          on that device only.
        </p>
      </div>

      <CollectionNotice />

      <div className="cf-about-cta">
        <Link to="/upload" className="cf-btn cf-btn-primary cf-btn-large">
          Report Found Item
        </Link>
      </div>
    </div>
  );
}
