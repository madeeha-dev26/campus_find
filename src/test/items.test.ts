import { describe, expect, it } from "vitest";

import { buildWhatsAppMessage, filterItemsByName, whatsappLink, type FoundItem } from "@/lib/items";

const item: FoundItem = {
  id: "1",
  name: "Blue Bottle",
  description: "Steel bottle",
  location: "Library",
  dateFound: "2026-12-18",
  image: "",
  status: "available",
  createdAt: 1,
};

describe("WhatsApp sharing", () => {
  it("includes the item name, description, found location and portal link", () => {
    const message = buildWhatsAppMessage(item, "https://campusfind.example/items");
    expect(message).toContain("Blue Bottle");
    expect(message).toContain("Steel bottle");
    expect(message).toContain("Library");
    expect(message).toContain("https://campusfind.example/items");
    expect(message).toContain("Admin Block");
  });

  it("builds a click-to-chat link for a student's number", () => {
    expect(whatsappLink("Hi there", "+91 90000 00001")).toBe(
      "https://wa.me/919000000001?text=Hi%20there",
    );
  });
});

describe("Search", () => {
  it("finds items by name, ignoring upper and lower case", () => {
    const other = { ...item, id: "2", name: "Black Umbrella" };
    expect(filterItemsByName([item, other], "umbr")).toEqual([other]);
    expect(filterItemsByName([item, other], "  ")).toHaveLength(2);
  });
});
