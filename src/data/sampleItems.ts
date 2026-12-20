// Sample found items shown when the portal is opened for the first time.

import bottle from "@/assets/sample-water-bottle.jpg";
import calculator from "@/assets/sample-calculator.jpg";
import keys from "@/assets/sample-keys.jpg";
import umbrella from "@/assets/sample-umbrella.jpg";
import earphones from "@/assets/sample-earphones.jpg";
import notebook from "@/assets/sample-notebook.jpg";
import type { FoundItem } from "@/lib/items";

export const sampleItems: FoundItem[] = [
  {
    id: "sample-1",
    name: "Steel Water Bottle",
    description: "Blue steel bottle with a small dent near the cap.",
    location: "Central Library, 1st floor reading hall",
    dateFound: "2026-12-18",
    image: bottle,
    status: "available",
    createdAt: 1797580800000,
  },
  {
    id: "sample-2",
    name: "Scientific Calculator",
    description: "Black scientific calculator with a name sticker on the back.",
    location: "CSE Block, Room 204",
    dateFound: "2026-12-17",
    image: calculator,
    status: "available",
    createdAt: 1797494400000,
  },
  {
    id: "sample-3",
    name: "Bunch of Keys",
    description: "Three keys on a ring with a red keychain.",
    location: "Canteen, near the juice counter",
    dateFound: "2026-12-16",
    image: keys,
    status: "collected",
    createdAt: 1797408000000,
  },
  {
    id: "sample-4",
    name: "Black Umbrella",
    description: "Folding umbrella with a wooden handle.",
    location: "Main gate security cabin",
    dateFound: "2026-12-15",
    image: umbrella,
    status: "available",
    createdAt: 1797321600000,
  },
  {
    id: "sample-5",
    name: "Wireless Earphones",
    description: "White earphones in a charging case.",
    location: "Seminar Hall, back row",
    dateFound: "2026-12-14",
    image: earphones,
    status: "available",
    createdAt: 1797235200000,
  },
  {
    id: "sample-6",
    name: "Spiral Notebook",
    description: "Purple spiral notebook with maths notes inside.",
    location: "Mechanical Block, drawing hall",
    dateFound: "2026-12-12",
    image: notebook,
    status: "collected",
    createdAt: 1797062400000,
  },
];
