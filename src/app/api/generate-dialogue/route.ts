import { NextResponse } from 'next/server';
import { uploadImage } from '@/lib/cloudinary';

import {
  DEFAULT_COMIC_STYLE,
  getComicStyle,
} from '@/app/features/comic-generator/prompts/comic-style-prompts';
import {
  buildFallbackImagePrompt,
  buildImagePrompt,
  ComicCharacter,
  ComicScriptPanel,
} from '@/app/features/comic-generator/prompts/image-prompt';
import { buildComicScriptPrompt } from '@/app/features/comic-generator/prompts/script-prompt';
import { generatePromptHash } from '@/lib/hash';
import { openai } from '@/lib/openai';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const PANELS_COUNT = 4;

type ComicScript = {
  title: string;
  characters: ComicCharacter[];
  panels: ComicScriptPanel[];
};

function safeParseComicScript(value: string): ComicScript {
  const parsed = JSON.parse(value) as ComicScript;

  if (
    !parsed.title ||
    !Array.isArray(parsed.characters) ||
    !Array.isArray(parsed.panels)
  ) {
    throw new Error('Invalid comic script format');
  }

  return {
    title: parsed.title,
    characters: parsed.characters,
    panels: parsed.panels.slice(0, PANELS_COUNT),
  };
}

async function generatePanelImage(
  panel: ComicScriptPanel,
  childAge: string,
  comicStyle: ReturnType<typeof getComicStyle>,
  characters: ComicCharacter[],
) {
  const prompts = [
    buildImagePrompt({
      panel,
      childAge,
      comicStyle,
      characters,
    }),
    buildFallbackImagePrompt({
      panel,
      childAge,
      comicStyle,
      characters,
    }),
  ];

  for (const prompt of prompts) {
  try {
    const imageResponse = await openai.images.generate({
      model: 'gpt-image-1',
      prompt,
      size: '1024x1024',
    });

    const imageBase64 = imageResponse.data?.[0]?.b64_json;

    if (imageBase64) {
      const imageUrl = await uploadImage({
        base64: imageBase64,
      });

      return {
        imagePrompt: prompt,
        imageUrl,
      };
    }
  } catch (error) {
    console.error('IMAGE_GENERATION_ERROR:', error);
  }
}

return {
  imagePrompt: prompts[0],
  imageUrl: null,
};
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      topic,
      linesCount,
      tenses,
      childAge,
      localUserId,
      comicStyle: rawComicStyle,
    } = body;

    const comicStyle = getComicStyle(rawComicStyle ?? DEFAULT_COMIC_STYLE);

    if (!localUserId) {
      return NextResponse.json(
        { message: 'localUserId is required' },
        { status: 400 },
      );
    }

    if (!topic || !linesCount || !childAge || !Array.isArray(tenses)) {
      return NextResponse.json(
        { message: 'Invalid form data' },
        { status: 400 },
      );
    }

    const promptData = {
      topic: topic.trim().toLowerCase(),
      linesCount,
      tenses: [...tenses].sort(),
      childAge,
      comicStyle,
      panelsCount: PANELS_COUNT,
      type: 'comic',
    };

    const promptHash = generatePromptHash(promptData);

    const cachedComic = await prisma.comic.findUnique({
      where: {
        promptHash,
      },
      include: {
        panels: {
          orderBy: {
            order: 'asc',
          },
        },
      },
    });

    if (cachedComic) {
      return NextResponse.json({
        id: cachedComic.id,
        title: cachedComic.title,
        panels: cachedComic.panels,
        cached: true,
      });
    }

    const scriptPrompt = buildComicScriptPrompt({
      topic,
      childAge,
      linesCount,
      tenses,
      comicStyle,
      panelsCount: PANELS_COUNT,
    });

    const scriptResponse = await openai.responses.create({
      model: 'gpt-5.1',
      input: scriptPrompt,
    });

    const comicScript = safeParseComicScript(scriptResponse.output_text);

    if (comicScript.panels.length !== PANELS_COUNT) {
      throw new Error(
        `Comic script must contain exactly ${PANELS_COUNT} panels`,
      );
    }

    const panelsWithImages = [];

    for (const panel of comicScript.panels) {
      const image = await generatePanelImage(
        panel,
        childAge,
        comicStyle,
        comicScript.characters,
      );

      panelsWithImages.push({
        ...panel,
        imagePrompt: image.imagePrompt,
        imageUrl: image.imageUrl,
      });
    }

    const savedComic = await prisma.comic.create({
      data: {
        localUserId,
        topic,
        childAge,
        linesCount,
        tenses: JSON.stringify(tenses),
        title: comicScript.title,
        promptHash,
        panels: {
          create: panelsWithImages.map((panel) => ({
            order: panel.order,
            speaker: panel.speaker,
            text: panel.text,
            imagePrompt: panel.imagePrompt,
            imageUrl: panel.imageUrl,
          })),
        },
      },
      include: {
        panels: {
          orderBy: {
            order: 'asc',
          },
        },
      },
    });

    return NextResponse.json({
      id: savedComic.id,
      title: savedComic.title,
      panels: savedComic.panels,
      cached: false,
    });
  } catch (error) {
    console.error('GENERATE_COMIC_ERROR:', error);

    return NextResponse.json(
      {
        message: 'Failed to generate comic. Please try again.',
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}