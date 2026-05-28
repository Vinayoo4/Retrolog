// User Types
export interface User {
  id: string;
  username: string;
  passwordHash: string;
  role: 'admin' | 'developer';
  createdAt: string;
  updatedAt: string;
}

// Snap & Code Shop Types
export interface Snippet {
  id: string;
  userId: string;
  title: string;
  rawCode: string;
  cleanedCode: string;
  language: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  isDraft: boolean;
}

export interface Tag {
  id: string;
  name: string;
}

// Twittable Snippets Types
export interface TwittableSnippet {
  id: string;
  userId: string;
  rawCode: string;
  explanation: string;
  generatedContent: string;
  createdAt: string;
  updatedAt: string;
  isDraft: boolean;
}

export interface Template {
  id: string;
  name: string;
  formatString: string;
}
