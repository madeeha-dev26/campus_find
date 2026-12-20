import { Check, Info, Send } from "lucide-react";
import { useEffect, useState } from "react";

import { students } from "@/data/students";
import { buildWhatsAppMessage, whatsappLink, type FoundItem } from "@/lib/items";

// Lets a student send the found item notification through WhatsApp.
export function SharePanel({ item }: { item: FoundItem }) {
  const [portalLink, setPortalLink] = useState("");
  const [sentTo, setSentTo] = useState<number[]>([]);

  // The portal link is only known once the page is open in the browser.
  useEffect(() => {
    setPortalLink(`${window.location.origin}/items`);
  }, []);

  const message = buildWhatsAppMessage(item, portalLink);

  return (
    <div className="cf-share">
      <p className="cf-share-note">
        <Info size={18} />
        <span>
          WhatsApp needs your confirmation: each button opens WhatsApp with the message ready, and
          you press Send yourself. A website cannot message every student automatically.
        </span>
      </p>

      <a
        className="cf-btn cf-btn-whatsapp"
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
      >
        <Send size={18} />
        Share to a group or chosen contacts
      </a>

      <h3 className="cf-share-title">
        Or send to each student ({sentTo.length} of {students.length} opened)
      </h3>
      <ul className="cf-contacts">
        {students.map((student) => {
          const sent = sentTo.includes(student.id);
          return (
            <li key={student.id} className="cf-contact">
              <div className="cf-contact-info">
                <span className="cf-contact-name">{student.name}</span>
                <span className="cf-contact-branch">{student.branch}</span>
              </div>
              <a
                className={sent ? "cf-btn cf-btn-small cf-btn-ghost" : "cf-btn cf-btn-small cf-btn-outline"}
                href={whatsappLink(message, student.phone)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Send to ${student.name}`}
                onClick={() => setSentTo((prev) => (prev.includes(student.id) ? prev : [...prev, student.id]))}
              >
                {sent ? <Check size={16} /> : <Send size={16} />}
                {sent ? "Opened" : "Send"}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
