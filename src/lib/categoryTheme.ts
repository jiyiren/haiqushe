export type CategoryTheme = {
  icon: string;
  hue: number;
};

const categoryThemes: Record<string, CategoryTheme> = {
  "ai-chat": { icon: "💬", hue: 168 },
  "ai-search": { icon: "🔍", hue: 198 },
  "ai-tools": { icon: "✨", hue: 172 },
  "blog-frameworks": { icon: "📝", hue: 210 },
  design: { icon: "🎨", hue: 286 },
  developer: { icon: "⚙️", hue: 220 },
  "decompression-websites": { icon: "🌿", hue: 145 },
  "fun-websites": { icon: "🎲", hue: 38 },
  games: { icon: "🎮", hue: 12 },
  growth: { icon: "📈", hue: 32 },
  prototyping: { icon: "📐", hue: 255 },
  resources: { icon: "📦", hue: 205 },
};

const defaultTheme: CategoryTheme = { icon: "📁", hue: 168 };

export function getCategoryTheme(slug: string): CategoryTheme {
  return categoryThemes[slug] ?? defaultTheme;
}
