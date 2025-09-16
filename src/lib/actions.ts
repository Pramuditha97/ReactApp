'use server';

import { revalidatePath } from 'next/cache';
import { suggestParts as suggestPartsFlow } from '@/ai/flows/suggest-parts-from-job-description';
import { summarizeTaskNotes as summarizeTaskNotesFlow } from '@/ai/flows/summarize-task-notes';
import { jobs, users, customers } from './data';
import type { Job } from './types';

export async function suggestParts(jobDescription: string) {
  try {
    const result = await suggestPartsFlow({ jobDescription });
    return result.suggestedParts;
  } catch (error) {
    console.error('Error suggesting parts:', error);
    return [];
  }
}

export async function summarizeNotes(notes: string) {
  try {
    // The flow expects attachments, but we can pass an empty array
    const result = await summarizeTaskNotesFlow({ notes, attachments: [] });
    return result.summary;
  } catch (error) {
    console.error('Error summarizing notes:', error);
    return 'Could not generate summary.';
  }
}

export async function createJob(data: {
  title: string;
  description: string;
  customerId: string;
  technicianId: string;
  priority: 'Low' | 'Medium' | 'High';
  scheduledDate: Date;
}) {
  const customer = customers.find((c) => c.id === data.customerId);
  const technician = users.find((u) => u.id === data.technicianId);

  if (!customer || !technician) {
    throw new Error('Invalid customer or technician');
  }

  const newJob: Job = {
    id: `job-${String(jobs.length + 1).padStart(3, '0')}`,
    title: data.title,
    description: data.description,
    customer,
    assignedTechnicians: [technician],
    status: 'Scheduled',
    priority: data.priority,
    scheduledDate: data.scheduledDate.toISOString(),
    createdDate: new Date().toISOString(),
    partsUsed: [],
    timeEntries: [],
    notes: [],
  };

  jobs.unshift(newJob);

  revalidatePath('/jobs');
  revalidatePath('/dashboard');
}
