import { MemoryList } from '@/components/memory-list';
import { AddMemoryForm } from '@/components/add-memory-form';
import { getAllMemories } from './actions';

export default async function Home() {
  const memories = await getAllMemories();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">AI Memory System</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Demo: Store and retrieve context through MCP
          </p>
        </div>
      </header>

      <main className="container mx-auto p-4 h-[calc(100vh-88px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
          <div className="border rounded-lg p-4 h-full overflow-hidden">
            <h2 className="text-lg font-semibold mb-4">Stored Memories</h2>
            <MemoryList memories={memories} />
          </div>

          <div className="h-full">
            <AddMemoryForm />
          </div>
        </div>
      </main>
    </div>
  );
}
