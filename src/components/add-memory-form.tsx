'use client';

import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { addMemory } from '@/app/actions';

const SYSTEM_OPTIONS = [
  { id: 'users-system', name: 'Users System' },
  { id: 'company-system', name: 'Company System' },
];

export function AddMemoryForm() {
  const [isPending, startTransition] = useTransition();
  const [systemId, setSystemId] = useState('');
  const [systemName, setSystemName] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSystemIdChange = (value: string) => {
    setSystemId(value);
    const system = SYSTEM_OPTIONS.find((s) => s.id === value);
    if (system) {
      setSystemName(system.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    startTransition(async () => {
      const result = await addMemory(systemId, systemName, text);

      if (result.success) {
        setSuccess(true);
        setSystemId('');
        setSystemName('');
        setText('');
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(result.error || 'Failed to add memory');
      }
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Add Memory</CardTitle>
        <CardDescription>
          Store information that can be accessed by LLMs through the MCP server
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <form onSubmit={handleSubmit} className="space-y-4 h-full flex flex-col">
          <div className="space-y-2">
            <label htmlFor="systemId" className="text-sm font-medium">
              System Type
            </label>
            <Select value={systemId} onValueChange={handleSystemIdChange} disabled={isPending} required>
              <SelectTrigger id="systemId">
                <SelectValue placeholder="Select a system type" />
              </SelectTrigger>
              <SelectContent>
                {SYSTEM_OPTIONS.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="systemName" className="text-sm font-medium">
              System Name
            </label>
            <Input
              id="systemName"
              placeholder="Auto-filled based on system type"
              value={systemName}
              disabled
              required
            />
          </div>

          <div className="space-y-2 flex-1 flex flex-col">
            <label htmlFor="text" className="text-sm font-medium">
              Memory Content
            </label>
            <Textarea
              id="text"
              placeholder="Enter the information you want to store..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isPending}
              required
              className="flex-1 min-h-[200px] resize-none"
            />
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
              {error}
            </div>
          )}

          {success && (
            <div className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-md p-3">
              Memory added successfully!
            </div>
          )}

          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? 'Adding...' : 'Add Memory'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
