export type CategoryId =
  | "mudpot"
  | "soups"
  | "vegdry"
  | "veggravy"
  | "nvgravy"
  | "nvdry"
  | "tandoori"
  | "biriyani"
  | "rice";

export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  { id: "mudpot", label: "Mud Pot Specials", blurb: "Slow-cooked in a clay pot. Please order in advance." },
  { id: "soups", label: "Soups", blurb: "Served hot, made fresh to order." },
  { id: "vegdry", label: "Veg Dry", blurb: "Your choice of mushroom, paneer, cauliflower or baby corn." },
  { id: "veggravy", label: "Veg Gravy", blurb: "Rich vegetarian gravies for rice, parotta or chapati." },
  { id: "nvgravy", label: "Non-Veg Gravy", blurb: "Chicken gravies from mild to fiery." },
  { id: "nvdry", label: "Non-Veg Dry", blurb: "Fried, tossed and roasted chicken starters." },
  { id: "tandoori", label: "Tandoori & Grill", blurb: "Charred over live fire." },
  { id: "biriyani", label: "Biriyani", blurb: "Fragrant rice, cooked the traditional way." },
  { id: "rice", label: "Rice & Noodles", blurb: "Fried rice and noodles, tossed on a hot wok." },
];

export type MenuItem = {
  id: number;
  name: string;
  category: CategoryId;
  veg: boolean;
  /** Price in INR. null means the price is given when you pre-order. */
  price: number | null;
  note: string;
  mustTry: boolean;
  /** Replace the file in public/dishes with the real dish photo. */
  image: string;
};

type Row = [name: string, price: number | null, veg: boolean, note?: string, mustTry?: boolean];

const PRE = "Clay pot special · pre-order";
const VEG_BASE = "Mushroom, paneer, cauliflower or baby corn";

const rows: Record<CategoryId, Row[]> = {
  mudpot: [
    ["Nattu Kozhi Vara Milagai Kari", null, false, PRE],
    ["Nattu Kozhi Pachai Milagai Kari", null, false, PRE],
    ["Nattu Kozhi Kaattu Varuval", null, false, PRE],
    ["Nattu Kozhi Aasari Varuval", null, false, PRE],
    ["Nattu Kozhi Nallampatti", null, false, PRE],
    ["Nattu Kozhi Pallipalayam", null, false, PRE],
    ["Mutton Milagai Kari", null, false, PRE],
    ["Mutton Kaattu Varuval", null, false, PRE],
    ["Mutton Aasari Varuval", null, false, PRE],
    ["Mutton Nallampatti", null, false, PRE],
    ["Mutton Pallipalayam", null, false, PRE],
    ["Arisi Paruppu Sadam", null, true, PRE],
    ["Nallampatti Leg", null, false, PRE],
    ["Uppu Kari", null, false, PRE],
  ],
  soups: [
    ["Veg Clear Soup", 80, true],
    ["Baby Corn Soup", 80, true],
    ["Tomato Soup", 80, true],
    ["Mushroom Soup", 80, true],
    ["Sweet Corn Soup", 80, true],
    ["Hot & Sour Veg Soup", 80, true],
    ["Egg Soup", 80, false],
    ["Nattu Kozhi Soup", 100, false],
    ["Sweet Corn Chicken Soup", 100, false],
    ["Hot & Sour Chicken Soup", 100, false],
    ["Crab Soup", 110, false],
    ["Eiyarkai Special Soup", 110, false],
    ["Aattukaal Soup", 110, false],
  ],
  vegdry: [
    ["Chilly", 170, true, VEG_BASE],
    ["Hot Pepper", 170, true, VEG_BASE],
    ["Fry", 170, true, VEG_BASE],
    ["Pallipalayam", 170, true, VEG_BASE],
    ["Manchurian", 170, true, VEG_BASE],
    ["Chinese Chilly", 170, true, VEG_BASE],
    ["Pepper Fry", 170, true, VEG_BASE],
    ["Veg 65", 170, true, VEG_BASE],
    ["Dynamite", 190, true, VEG_BASE],
    ["Maharani", 200, true, VEG_BASE],
    ["Japan", 200, true, VEG_BASE],
    ["Methi", 200, true, VEG_BASE],
  ],
  veggravy: [
    ["Tomato Subji", 150, true],
    ["Mushroom Gravy / Paneer Gravy", 190, true],
    ["Cauliflower Gravy", 190, true],
    ["Chettinad Gravy", 190, true, "Mushroom, paneer, gobi or baby corn"],
    ["Veg Mix", 200, true],
    ["Veg Kadaai", 230, true],
  ],
  nvgravy: [
    ["Chettinad Chicken (Bone)", 260, false],
    ["Chicken Masal (Bone)", 260, false],
    ["Pepper Chicken", 290, false],
    ["Garlic Masal", 290, false],
    ["Hyderabad Chicken", 290, false],
    ["Butter Chicken", 310, false],
    ["Ginger Chicken", 290, false],
    ["Mehalaya Chicken", 310, false],
    ["Jaipur Masal", 310, false],
    ["Chicken Kadaai", 330, false, "", true],
    ["Eiyarkai Special", 330, false, "", true],
    ["Naattu Kozhi Chettinadu", 380, false],
  ],
  nvdry: [
    ["Eiyarkai Fried Chicken", 330, false, "5 pcs", true],
    ["Peri Peri Wings", 320, false, "5 pcs", true],
    ["Chicken Maharani", 310, false, "", true],
    ["Methi Chicken", 310, false, "", true],
    ["Monika Chicken", 310, false],
    ["Japan Chicken", 310, false, "", true],
    ["Chicken 555", 310, false],
    ["Ghee Podi Chicken", 310, false, "", true],
    ["Andhra Chicken", 290, false],
    ["Chicken Manchurian", 290, false],
    ["Dragon Chicken", 290, false, "", true],
    ["Hyderabad Chicken (Dry)", 290, false],
    ["Ooty Chicken", 290, false],
    ["Chicken 65", 290, false],
    ["Chicken Hot Pepper", 290, false, "", true],
    ["Chicken 007", 290, false, "", true],
    ["Kerala Chicken", 290, false],
    ["Diamond Chicken", 290, false],
    ["Lemon Chicken", 290, false],
    ["Bombay Chicken", 290, false],
    ["Puthina Chicken", 290, false],
    ["Chinese Chilly Chicken", 290, false],
    ["Dynamite Chicken", 290, false],
    ["Chicken Lollipop", 290, false, "5 pcs"],
    ["Nallampatti Varuval", 280, false],
    ["Chicken Chinthamani", 250, false],
    ["Chilly Chicken (Boneless)", 250, false],
    ["Chicken Pallipalayam", 250, false],
    ["Sivakasi Chicken", 250, false, "", true],
    ["Chicken Kattu Varuval", 250, false],
    ["Chilly Chicken (Bone)", 220, false],
  ],
  tandoori: [
    ["Tandoori Leg Piece", 160, false],
    ["Tandoori Kaadai", 180, false],
    ["Paneer Tikka", 250, true],
    ["Tandoori Chicken Half", 300, false],
    ["Tandoori Chicken Full", 500, false],
    ["Tandoori Half – Flavoured", 330, false, "Indian, pepper, cashew or egg"],
    ["Tandoori Full – Flavoured", 550, false, "Indian, pepper, cashew or egg"],
    ["Prawn Tandoori", 350, false],
    ["Chicken Grill Half", 300, false],
    ["Grill Half – Flavoured", 330, false, "Indian, pepper, cashew or egg"],
    ["Chicken Grill Full", 500, false],
    ["Grill Full – Flavoured", 550, false, "Indian, pepper, cashew or egg"],
    ["Oil Leg", 160, false, "Chicken leg piece"],
    ["Garlic Leg", 200, false, "Chicken leg piece"],
    ["Nallampatti Leg Piece", 200, false, "Chicken leg piece"],
  ],
  biriyani: [
    ["Plain Biriyani", 120, false],
    ["Egg Biriyani", 140, false],
    ["Chicken Biriyani", 220, false],
    ["Chicken 65 Biriyani", 220, false],
    ["Special Mutton Biriyani", 280, false],
  ],
  rice: [
    ["Curd Rice", 100, true],
    ["Veg Rice / Noodles", 120, true],
    ["Tomato Rice / Zeera Rice", 120, true],
    ["Ghee Rice / Garlic Rice", 120, true],
    ["White Rice", 120, true],
    ["Special Curd Rice", 120, true],
    ["Schezwan Veg Rice / Noodles", 140, true],
    ["Egg Rice / Noodles", 140, false],
    ["Mushroom Rice", 150, true],
    ["Gobi Rice / Paneer Rice", 150, true],
    ["Schezwan Egg Rice / Noodles", 160, false],
    ["Mix Veg Rice / Noodles", 160, true],
    ["Chicken Rice / Noodles", 170, false],
    ["Schezwan Chicken Rice / Noodles", 190, false],
    ["Nallampatti Chicken Rice", 200, false],
    ["Prawn Rice", 210, false],
    ["Mix Non Veg Rice / Noodles", 210, false],
  ],
};

let nextId = 0;
export const MENU: MenuItem[] = CATEGORIES.flatMap((cat) =>
  rows[cat.id].map(([name, price, veg, note, mustTry]) => {
    nextId += 1;
    return {
      id: nextId,
      name,
      category: cat.id,
      veg,
      price,
      note: note ?? "",
      mustTry: mustTry ?? false,
      image: `/dishes/blankimage${nextId}.png`,
    };
  }),
);
