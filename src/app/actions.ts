'use server';

import { memoryStore, type Memory } from '@/lib/memory-store';
import { revalidatePath } from 'next/cache';

export async function addMemory(
  systemId: string,
  systemName: string,
  text: string
): Promise<{ success: boolean; memory?: Memory; error?: string }> {
  try {
    if (!systemId || !systemName || !text) {
      return { success: false, error: 'All fields are required' };
    }

    const memory = memoryStore.addMemory(systemId, systemName, text);
    revalidatePath('/');

    return { success: true, memory };
  } catch {
    return { success: false, error: 'Failed to add memory' };
  }
}

export async function getAllMemories(): Promise<Memory[]> {
  return memoryStore.getAllMemories();
}

export async function getMemoriesBySystemId(systemId: string): Promise<Memory[]> {
  return memoryStore.getBySystemId(systemId);
}

export async function deleteMemory(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    if (!id) {
      return { success: false, error: 'Memory ID is required' };
    }

    const deleted = memoryStore.deleteMemory(id);

    if (!deleted) {
      return { success: false, error: 'Memory not found' };
    }

    revalidatePath('/');
    return { success: true };
  } catch {
    return { success: false, error: 'Failed to delete memory' };
  }
}
