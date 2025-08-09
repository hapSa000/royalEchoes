/**
 * Placeholder story service. Replace with Firestore calls later.
 */

export type Story = {
  id: string;
  title: string;
  text: string;
  audioUrl: string;
  thumbnail: string;
  duration: string;
  region: string;
  tags?: string[];
};

export const SAMPLE_STORIES: Story[] = [
  {
    id: "s1",
    title: "Panna Dhai Ki Kahani",
    text: "Panna Dhai sacrificed her own son to save the young prince Udai Singh of Mewar.",
    audioUrl: "",
    thumbnail: "https://rajasthanone.com/rajasth.../panna_image.jpg", // use the exact image link from turn0image7
    duration: "04:35",
    region: "Mewar",
    tags: ["history", "bravery"],
  },
  {
    id: "s2",
    title: "Veer Tejaji Maharaj",
    text: "Legendary protector folk-deity revered as guardian against snake bites, shown riding fearlessly.",
    audioUrl: "",
    thumbnail: "https://commons.wikimedia.org/.../Veer_Tejaji.jpg", // use the exact image link from turn0image9
    duration: "05:20",
    region: "Nagaur",
    tags: ["faith", "valor"],
  },
  {
    id: "s3",
    title: "The Camel Trader’s Tale",
    text: "Tales of a desert camel trader navigating life’s paths in the dunes of Pushkar.",
    audioUrl: "",
    thumbnail: "https://udaipurblog.com/.../camel_trader.jpg", // use the exact image link from turn0image5
    duration: "03:50",
    region: "Pushkar",
    tags: ["folk", "travel"],
  },
  // ...other stories
];

export const getStoryById = (id: string) => {
  return SAMPLE_STORIES.find((s) => s.id === id);
};
