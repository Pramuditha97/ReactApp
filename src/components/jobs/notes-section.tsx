'use client';

import { useState } from 'react';
import type { Job, Note } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Bot, FileText } from 'lucide-react';
import { summarizeNotes } from '@/lib/actions';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Label } from '../ui/label';
import { usePathname } from 'next/navigation';

export default function NotesSection({ job }: { job: Job }) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  const allNotesText = job.notes.map((note) => note.content).join('\n\n');

  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary('');
    const result = await summarizeNotes(allNotesText);
    setSummary(result);
    setIsLoading(false);
  };
  
  const isDispatcher = !pathname.startsWith('/technician');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notes & Attachments</CardTitle>
        <CardDescription>
          Record observations, add photos, and capture signatures.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isDispatcher && job.notes.length > 0 && (
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSummarize}
              disabled={isLoading}
            >
              <Bot className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Summarize Notes with AI'}
            </Button>
            {summary && (
              <div className="p-4 border rounded-md bg-background text-sm">
                <h4 className="font-semibold mb-2">AI Summary</h4>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {summary}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="space-y-4">
          {job.notes.map((note) => (
            <div key={note.id} className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={job.assignedTechnicians[0].avatarUrl}
                  alt={job.assignedTechnicians[0].name}
                  data-ai-hint="person"
                />
                <AvatarFallback>
                  {job.assignedTechnicians[0].name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="w-full">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-sm">
                    {job.assignedTechnicians[0].name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(note.timestamp).toLocaleTimeString()}
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg text-sm mt-1">
                  {note.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <Label htmlFor="new-note" className="sr-only">
            Add a new note
          </Label>
          <Textarea
            id="new-note"
            placeholder="Type your note here..."
            className="mb-2"
          />
          <div className="flex justify-between">
            <Button variant="outline">Add Attachment</Button>
            <Button>Add Note</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
