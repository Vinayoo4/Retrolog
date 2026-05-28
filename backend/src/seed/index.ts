import { hashPassword } from '../auth/authService';
import { usersStorage, snapSnippetsStorage, twittableSnippetsStorage, snapTagsStorage } from '../storage';
import { generateId, getCurrentTimestamp } from '../../../shared/utils';

export const seedDatabase = async () => {
  const users = await usersStorage.read();
  if (users.length > 0) {
    console.log('Database already seeded, skipping...');
    return;
  }

  console.log('Seeding database...');
  const passwordHash = await hashPassword('password');
  const adminUser = {
    id: generateId(),
    username: 'admin',
    passwordHash,
    role: 'admin' as const,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  const devUser = {
    id: generateId(),
    username: 'dev',
    passwordHash,
    role: 'developer' as const,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };

  await usersStorage.write([adminUser, devUser]);

  const tags = [
    { id: generateId(), name: 'javascript' },
    { id: generateId(), name: 'vue3' },
    { id: generateId(), name: 'react' },
  ];
  await snapTagsStorage.write(tags);

  const snapSnippet = {
    id: generateId(),
    userId: devUser.id,
    title: 'Vue 3 Setup',
    rawCode: `
    import { createApp } from 'vue'

    import App from './App.vue'
    createApp(App).mount('#app')
    `,
    cleanedCode: `import { createApp } from 'vue'\n\nimport App from './App.vue'\ncreateApp(App).mount('#app')`,
    language: 'javascript',
    tags: ['vue3'],
    isDraft: false,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await snapSnippetsStorage.write([snapSnippet]);

  const twittableSnippet = {
    id: generateId(),
    userId: devUser.id,
    rawCode: 'console.log("Hello Twitter");',
    explanation: 'Here is how you log to the console in JS.',
    generatedContent: '1/ 🧵 Here is how you log to the console in JS.\n\n---\n\n2/ 💻 Here\'s the code:\n\nconsole.log("Hello Twitter");',
    isDraft: false,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await twittableSnippetsStorage.write([twittableSnippet]);

  console.log('Seeding complete.');
};

seedDatabase().catch(console.error);
