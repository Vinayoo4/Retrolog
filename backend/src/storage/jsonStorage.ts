import fs from 'fs/promises';
import path from 'path';
import writeFileAtomic from 'write-file-atomic';
import lockfile from 'lockfile';

const DATA_DIR = path.resolve(process.cwd(), '../data');

export class JsonStorage<T> {
  private filePath: string;
  private lockPath: string;

  constructor(collection: string) {
    this.filePath = path.join(DATA_DIR, `${collection}.json`);
    this.lockPath = path.join(DATA_DIR, `${collection}.lock`);
  }

  private async acquireLock(): Promise<void> {
    return new Promise((resolve, reject) => {
      lockfile.lock(this.lockPath, { retries: 10, retryWait: 100 }, (err) => {
        if (err) return reject(err);
        resolve();
      });
    });
  }

  private releaseLock(): Promise<void> {
    return new Promise((resolve, reject) => {
      lockfile.unlock(this.lockPath, (err) => {
        if (err) return reject(err);
        resolve();
      });
    });
  }

  async read(): Promise<T[]> {
    try {
      const data = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  async write(data: T[]): Promise<void> {
    await this.acquireLock();
    try {
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      await writeFileAtomic(this.filePath, JSON.stringify(data, null, 2));
    } finally {
      await this.releaseLock();
    }
  }
}
