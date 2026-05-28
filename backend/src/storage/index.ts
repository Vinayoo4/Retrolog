import { JsonStorage } from './jsonStorage';
import type { User, Snippet, TwittableSnippet, Tag, Template } from '../../../shared/types';

export const usersStorage = new JsonStorage<User>('users/users');
export const snapSnippetsStorage = new JsonStorage<Snippet>('snap-code-shop/snippets');
export const snapTagsStorage = new JsonStorage<Tag>('snap-code-shop/tags');
export const twittableSnippetsStorage = new JsonStorage<TwittableSnippet>('twittable-snippets/snippets');
export const twittableTemplatesStorage = new JsonStorage<Template>('twittable-snippets/templates');
