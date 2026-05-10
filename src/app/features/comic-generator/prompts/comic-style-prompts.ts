export type ComicStyle =
  | 'superhero'
  | 'cartoon'
  | 'indie'
  | 'franco-belgian'
  | 'manga';

export const DEFAULT_COMIC_STYLE: ComicStyle = 'superhero';

export const COMIC_STYLE_PROMPTS: Record<ComicStyle, string> = {
  superhero: `
Dynamic modern superhero comic-book style.
Bold black ink outlines, vibrant saturated colors, dramatic lighting,
cinematic perspective, energetic panel composition, expressive heroic poses,
high contrast, professional graphic novel aesthetic.
Adventurous and exciting, but child-safe and non-violent.
  `,

  cartoon: `
Playful cartoon humor comic style.
Expressive original characters, exaggerated funny reactions, rounded shapes,
bright cheerful colors, soft outlines, whimsical environments,
animated TV-series feeling, comedic timing, lighthearted family-friendly mood.
  `,

  indie: `
Modern indie literary graphic novel style.
Atmospheric composition, subtle emotions, textured brushwork,
muted but beautiful colors, soft lighting, cinematic framing,
quiet storytelling energy, thoughtful visual mood.
  `,

  'franco-belgian': `
Classic Franco-Belgian bande dessinée comic style.
Clean ligne claire line art, detailed backgrounds, elegant ink outlines,
balanced vivid colors, charming expressive characters,
adventurous European comic album feeling, polished visual storytelling.
  `,

  manga: `
Modern manga-inspired comic style.
Expressive original characters, dynamic panel composition, dramatic perspective,
clean detailed line art, motion lines, stylized cel shading,
emotional storytelling energy, cinematic framing, child-friendly adventure mood.
  `,
};

export function getComicStyle(value: unknown): ComicStyle {
  if (
    value === 'superhero' ||
    value === 'cartoon' ||
    value === 'indie' ||
    value === 'franco-belgian' ||
    value === 'manga'
  ) {
    return value;
  }

  return DEFAULT_COMIC_STYLE;
}