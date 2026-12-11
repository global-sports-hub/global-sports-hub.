export type Article = {
  id: number; category: string; title: string; summary: string;
  image: string; time: string; featured?: boolean;
};

// Editorial demo content only. Replace with original/licensed reporting.
// Do not present demo fixtures or scores as live data.
export const articles: Article[] = [
  {
    id: 1, category: "CRICKET", title: "The new era of T20 cricket: tactics, talent and the global game",
    summary: "A closer look at the trends shaping the shortest format, from powerplay plans to emerging all-rounders.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1400&q=85",
    time: "FEATURED STORY", featured: true
  },
  {
    id: 2, category: "FOOTBALL", title: "What makes a modern midfield tick?",
    summary: "How pressing, spacing and quick transitions are changing the way teams control matches.",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80",
    time: "ANALYSIS"
  },
  {
    id: 3, category: "TENNIS", title: "The details behind a resilient baseline game",
    summary: "Movement, patience and shot selection remain central to consistency on tour.",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80",
    time: "EXPLAINER"
  },
  {
    id: 4, category: "FORMULA 1", title: "Race strategy: the numbers behind a decisive pit stop",
    summary: "Tyre life, clean air and timing all influence a team's strategic calls.",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80",
    time: "INSIGHT"
  }
];

export const sports = ["Cricket", "Football", "Basketball", "Tennis", "Badminton", "Formula 1", "Hockey", "Kabaddi", "More sports"];
