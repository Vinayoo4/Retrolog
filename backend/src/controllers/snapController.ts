import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { snapSnippetsStorage, snapTagsStorage } from '../storage';
import { generateId, getCurrentTimestamp } from '../../../shared/utils';
import type { Snippet, Tag } from '../../../shared/types';

const cleanCode = (raw: string): string => {
  return raw.replace(/\r\n/g, '\n').split('\n').map(line => line.trimEnd()).join('\n').replace(/\t/g, '  ').replace(/\n{3,}/g, '\n\n').trim();
};

export const createSnippet = async (req: AuthRequest, res: Response) => {
  try {
    const { title, rawCode, language, tags, isDraft } = req.body;
    const userId = req.user!.id;
    const cleanedCode = cleanCode(rawCode);
    const snippet: Snippet = {
      id: generateId(),
      userId,
      title: title || 'Untitled Sketch',
      rawCode,
      cleanedCode,
      language: language || 'plaintext',
      tags: tags || [],
      isDraft: !!isDraft,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };
    const snippets = await snapSnippetsStorage.read();
    snippets.push(snippet);
    await snapSnippetsStorage.write(snippets);
    res.status(201).json(snippet);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getSnippets = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const snippets = await snapSnippetsStorage.read();
    const userSnippets = snippets.filter(s => s.userId === userId);
    res.json(userSnippets);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getTags = async (req: AuthRequest, res: Response) => {
  try {
    const tags = await snapTagsStorage.read();
    res.json(tags);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
