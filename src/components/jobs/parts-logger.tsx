'use client';

import type { Job } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PackagePlus, Bot } from 'lucide-react';
import { suggestParts } from '@/lib/actions';
import { useState } from 'react';
import { Skeleton } from '../ui/skeleton';

export default function PartsLogger({ job }: { job: Job }) {
  const [suggestedParts, setSuggestedParts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSuggestParts = async () => {
    setIsLoading(true);
    setSuggestedParts([]);
    const parts = await suggestParts(job.description);
    setSuggestedParts(parts);
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Parts & Materials</CardTitle>
          <CardDescription>
            Log all parts used to complete this job.
          </CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="ml-auto gap-1">
              <PackagePlus className="h-4 w-4" />
              Add Part
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Part</DialogTitle>
              <DialogDescription>
                Search for a part in your inventory or use our AI tool to get suggestions.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="sku" className="text-right">
                  SKU / Name
                </Label>
                <Input id="sku" placeholder="Search for part..." className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="quantity" className="text-right">
                  Quantity
                </Label>
                <Input id="quantity" type="number" defaultValue="1" className="col-span-3" />
              </div>
            </div>
            <div className="space-y-2">
              <Button variant="outline" size="sm" onClick={handleSuggestParts} disabled={isLoading}>
                <Bot className="mr-2 h-4 w-4" />
                {isLoading ? 'Thinking...' : 'AI Suggest Parts'}
              </Button>
              <div className="p-4 border rounded-md min-h-[100px] bg-background">
                {isLoading && (
                   <div className="space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                )}
                {suggestedParts.length > 0 && (
                  <ul className="list-disc list-inside text-sm space-y-1">
                    {suggestedParts.map((part, index) => (
                      <li key={index}>{part}</li>
                    ))}
                  </ul>
                )}
                {!isLoading && suggestedParts.length === 0 && (
                  <p className="text-sm text-center text-muted-foreground">Click the button to get AI-powered suggestions based on the job description.</p>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Add Part</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Part</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {job.partsUsed.length > 0 ? (
              job.partsUsed.map((part) => (
                <TableRow key={part.id}>
                  <TableCell className="font-medium">{part.name}</TableCell>
                  <TableCell>{part.sku}</TableCell>
                  <TableCell className="text-right">{part.quantity}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No parts have been logged for this job.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
