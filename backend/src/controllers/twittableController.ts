import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { twittableSnippetsStorage, twittableTemplatesStorage } from '../storage';
import { generateId, getCurrentTimestamp } from '../../../shared/utils';
import type { TwittableSnippet } from '../../../shared/types';

const splitIntoThread = (rawCode: string, explanation: string): string => {
  const explanationLines = explanation.trim().split('\n\n');
  let threadParts = [];
  let step = 1;
  for (const part of explanationLines) {
    threadParts.push(`${step}/ 🧵 ${part.trim()}`);
    step++;
  }
  threadParts.push(`${step}/ 💻 Here's the code:\n\n${rawCode.trim()}`);
  return threadParts.join('\n\n---\n\n');
};

export const createThread = async (req: AuthRequest, res: Response) => {
  try {
    const { rawCode, explanation, isDraft } = req.body;
    const userId = req.user!.id;
    const generatedContent = splitIntoThread(rawCode, explanation);
    const snippet: TwittableSnippet = {
      id: generateId(),
      userId,
      rawCode,
      explanation,
      generatedContent,
      isDraft: !!isDraft,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };
    const snippets = await twittableSnippetsStorage.read();
    snippets.push(snippet);
    await twittableSnippetsStorage.write(snippets);
    res.status(201).json(snippet);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getThreads = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const snippets = await twittableSnippetsStorage.read();
    const userSnippets = snippets.filter(s => s.userId === userId);
    res.json(userSnippets);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
