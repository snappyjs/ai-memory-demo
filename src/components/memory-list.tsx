'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { type Memory } from '@/lib/memory-store';
import { deleteMemory } from '@/app/actions';
import { useTransition } from 'react';
import { Trash2 } from 'lucide-react';

interface MemoryListProps {
  memories: Memory[];
}

export function MemoryList({ memories }: MemoryListProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: string) => {
    startTransition(async () => {
      await deleteMemory(id);
    });
  };
  if (memories.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center">
        <div className="space-y-2">
          <p className="text-lg font-medium text-muted-foreground">No memories yet</p>
          <p className="text-sm text-muted-foreground">
            Add your first memory using the form on the right
          </p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full pr-4">
      <div className="space-y-4">
        {memories.map((memory) => (
          <Card key={memory.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <CardTitle className="text-base">{memory.systemName}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-mono text-xs">
                      {memory.systemId}
                    </Badge>
                    <span className="text-xs">
                      {new Date(memory.timestamp).toLocaleString()}
                    </span>
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(memory.id)}
                  disabled={isPending}
                  className="h-8 w-8"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{memory.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
}
