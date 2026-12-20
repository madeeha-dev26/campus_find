// Helpers for found items: saving on this device, searching and WhatsApp links.

export const COLLEGE_NAME = "Jawaharlal Nehru New College of Engineering, Shivamogga";
export const COLLECTION_POINT = "Admin Block";
export const STORAGE_KEY = "campusfind_items";

export type ItemStatus = "available" | "collected";

export type FoundItem = {
  id: string;
  name: string;
  description: string;
  location: string;
  dateFound: string; // YYYY-MM-DD
  image: string; // image address or saved photo data
  status: ItemStatus;
  createdAt: number;
};

export function loadItems(): FoundItem[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FoundItem[]) : null;
  } catch {
    return null;
  }
}

// Returns false when the browser's storage is full.
export function saveItems(items: FoundItem[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function sortNewestFirst(items: FoundItem[]): FoundItem[] {
  return [...items].sort((a, b) => b.createdAt - a.createdAt);
}

export function filterItemsByName(items: FoundItem[], query: string): FoundItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) => item.name.toLowerCase().includes(q));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-18" -> "18 Dec 2026"
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  const monthName = MONTHS[Number(month) - 1];
  if (!year || !monthName || !day) return isoDate;
  return `${Number(day)} ${monthName} ${year}`;
}

export function buildWhatsAppMessage(
  item: Pick<FoundItem, "name" | "description" | "location" | "dateFound">,
  portalLink: string,
): string {
  return [
    "*CampusFind - Found Item*",
    "",
    `*Item:* ${item.name}`,
    `*Description:* ${item.description}`,
    `*Found at:* ${item.location}`,
    `*Date found:* ${formatDate(item.dateFound)}`,
    "",
    `Is this yours? Collect it from the ${COLLECTION_POINT}, ${COLLEGE_NAME}.`,
    `View on CampusFind: ${portalLink}`,
  ].join("\n");
}

// WhatsApp click-to-chat link. With a phone number it opens that chat;
// without one WhatsApp lets the sender pick contacts or a group.
export function whatsappLink(message: string, phone?: string): string {
  const digits = phone ? phone.replace(/\D/g, "") : "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

// Shrinks a photo so it fits in the browser's storage.
export function resizeImage(file: File, maxSize = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      URL.revokeObjectURL(url);
      if (!ctx) {
        reject(new Error("Could not read the photo"));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read the photo"));
    };
    img.src = url;
  });
}
