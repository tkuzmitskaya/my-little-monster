import {
  COMIC_STYLE_PROMPTS,
  ComicStyle,
} from './comic-style-prompts';

export type ComicCharacter = {
  name: string;
  appearance: string;
};

export type ComicScriptPanel = {
  order: number;
  speaker: string;
  text: string;
  imagePrompt: string;
};

type BuildImagePromptParams = {
  panel: ComicScriptPanel;
  childAge: string;
  comicStyle: ComicStyle;
  characters: ComicCharacter[];
};

function buildCharactersReference(characters: ComicCharacter[]) {
  return characters
    .map((character) => `${character.name}: ${character.appearance}`)
    .join('\n');
}

export function buildImagePrompt({
  panel,
  childAge,
  comicStyle,
  characters,
}: BuildImagePromptParams) {
  const stylePrompt = COMIC_STYLE_PROMPTS[comicStyle];
  const charactersReference = buildCharactersReference(characters);

  return `
Create ONE complete comic panel illustration.

Character consistency reference:
${charactersReference}

Panel number:
${panel.order}

Panel scene:
${panel.imagePrompt}

Speech bubble:
- Add one clear speech bubble inside the image.
- The speech bubble text must be exactly:
"${panel.text}"
- The speaker is ${panel.speaker}.
- Make the bubble readable and naturally placed.
- Do not add any other text.

Comic style:
${stylePrompt}

Continuity rules:
- Keep all characters visually identical across all panels.
- Preserve species, outfits, colors, hairstyles, accessories, and body shape.
- Maintain the same art direction and visual mood.
- This panel must feel like part of the same comic story.
- Do not redesign the characters.

Strict rules:
- original fictional characters only
- no real people
- no existing franchise characters
- no Marvel, DC, Disney, Pixar, Pokemon, Ghibli, anime franchise, or copyrighted heroes
- no logos
- no gore
- no horror
- no realistic weapons
- no explicit violence
- child-safe adventure mood
- suitable for children aged ${childAge}
- single panel only
- square composition
  `;
}

export function buildFallbackImagePrompt({
  panel,
  childAge,
  comicStyle,
  characters,
}: BuildImagePromptParams) {
  const stylePrompt = COMIC_STYLE_PROMPTS[comicStyle];
  const charactersReference = buildCharactersReference(characters);

  return `
Create a safe child-friendly comic panel.

Character consistency reference:
${charactersReference}

Scene:
The same recurring characters are having a simple English learning conversation.
This is panel ${panel.order} of one continuous comic story.

Speech bubble:
"${panel.text}"

Style:
${stylePrompt}

Rules:
- keep the same characters visually consistent
- preserve character colors, clothes, accessories, and species
- original characters only
- no copyrighted characters
- no logos
- no real people
- no violence
- no horror
- suitable for children aged ${childAge}
- one readable speech bubble
- no extra text
  `;
}