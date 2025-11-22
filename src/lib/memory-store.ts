import Database from 'better-sqlite3';
import { join } from 'path';

export interface Memory {
  id: string;
  systemId: string;
  systemName: string;
  text: string;
  timestamp: number;
}

class MemoryStore {
  private db: Database.Database;

  constructor() {
    // Store database at project root
    const dbPath = join(process.cwd(), 'memories.db');
    this.db = new Database(dbPath);

    // Enable WAL mode for better concurrent access
    this.db.pragma('journal_mode = WAL');

    // Initialize database schema
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS memories (
        id TEXT PRIMARY KEY,
        systemId TEXT NOT NULL,
        systemName TEXT NOT NULL,
        text TEXT NOT NULL,
        timestamp INTEGER NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_systemId ON memories(systemId);
      CREATE INDEX IF NOT EXISTS idx_timestamp ON memories(timestamp DESC);
    `);
  }

  addMemory(systemId: string, systemName: string, text: string): Memory {
    const memory: Memory = {
      id: crypto.randomUUID(),
      systemId,
      systemName,
      text,
      timestamp: Date.now(),
    };

    const stmt = this.db.prepare(`
      INSERT INTO memories (id, systemId, systemName, text, timestamp)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(memory.id, memory.systemId, memory.systemName, memory.text, memory.timestamp);

    return memory;
  }

  getAllMemories(): Memory[] {
    const stmt = this.db.prepare(`
      SELECT id, systemId, systemName, text, timestamp
      FROM memories
      ORDER BY timestamp DESC
    `);

    return stmt.all() as Memory[];
  }

  getBySystemId(systemId: string): Memory[] {
    const stmt = this.db.prepare(`
      SELECT id, systemId, systemName, text, timestamp
      FROM memories
      WHERE systemId = ?
      ORDER BY timestamp DESC
    `);

    return stmt.all(systemId) as Memory[];
  }

  searchMemories(systemId: string, query: string): Memory[] {
    const lowerQuery = `%${query.toLowerCase()}%`;

    const stmt = this.db.prepare(`
      SELECT id, systemId, systemName, text, timestamp
      FROM memories
      WHERE systemId = ?
        AND (LOWER(text) LIKE ? OR LOWER(systemName) LIKE ?)
      ORDER BY timestamp DESC
    `);

    return stmt.all(systemId, lowerQuery, lowerQuery) as Memory[];
  }

  getMemoryById(id: string): Memory | undefined {
    const stmt = this.db.prepare(`
      SELECT id, systemId, systemName, text, timestamp
      FROM memories
      WHERE id = ?
    `);

    return stmt.get(id) as Memory | undefined;
  }

  deleteMemory(id: string): boolean {
    const stmt = this.db.prepare(`
      DELETE FROM memories WHERE id = ?
    `);

    const result = stmt.run(id);
    return result.changes > 0;
  }
}

// Singleton instance
export const memoryStore = new MemoryStore();
