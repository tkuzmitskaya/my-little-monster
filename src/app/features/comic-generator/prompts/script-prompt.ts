import { ComicStyle } from './comic-style-prompts';

type BuildComicScriptPromptParams = {
  topic: string;
  childAge: string;
  linesCount: number;
  tenses: string[];
  comicStyle: ComicStyle;
  panelsCount: number;
};

export function buildComicScriptPrompt({
  topic,
  childAge,
  linesCount,
  tenses,
  comicStyle,
  panelsCount,
}: BuildComicScriptPromptParams) {
  return `
Generate a child-friendly English learning comic script.

Topic: ${topic}
Child age: ${childAge}
Total dialogue lines requested by user: ${linesCount}
Grammar focus: ${tenses.join(', ')}
Comic style: ${comicStyle}

Return ONLY valid JSON.
Do not use markdown.
Do not wrap JSON in backticks.
Do not add explanations.

JSON shape:
{
  "title": "Short comic title",
  "characters": [
    {
      "name": "Character name",
      "appearance": "Detailed stable visual description of this character"
    }
  ],
  "panels": [
    {
      "order": 1,
      "speaker": "Character name",
      "text": "One short English sentence for the speech bubble",
      "imagePrompt": "Detailed visual prompt for this comic panel"
    }
  ]
}

Rules:
- Create exactly ${panelsCount} panels.
- All panels must belong to ONE continuous story.
- The story must progress naturally from panel 1 to panel ${panelsCount}.
- Use the same main characters in all panels.
- Do not introduce completely new main characters in every panel.
- Characters must keep the same names, colors, clothes, accessories, species, and personalities.
- Each panel must be one comic panel.
- Each panel must contain one short speech bubble sentence.
- The sentence must fit naturally inside a speech bubble.
- Use original characters only.
- No copyrighted characters.
- No Marvel, DC, Disney, Pixar, Pokemon, Ghibli, anime franchises, or existing IP.
- If the topic references existing IP, transform it into an original educational equivalent.
- English must be suitable for children aged ${childAge}.
- Focus on grammar: ${tenses.join(', ')}.
- imagePrompt must describe:
  1. the same recurring characters
  2. environment
  3. action
  4. emotions
  5. comic framing
  6. speech bubble placement
  7. how this panel continues the previous one
- Child-safe atmosphere only.
- No horror.
- No gore.
- No realistic violence.
`;
}