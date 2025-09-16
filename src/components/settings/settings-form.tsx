'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '../ui/card';
import Image from 'next/image';
import { UploadCloud } from 'lucide-react';

const formSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters.'),
  companyLogo: z.instanceof(File).optional(),
});

export default function SettingsForm() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: 'FieldFlow',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Settings Saved',
      description: 'Your company details have been updated.',
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company Name</FormLabel>
              <FormControl>
                <Input placeholder="Your Company Name" {...field} className="max-w-sm"/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="companyLogo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company Logo</FormLabel>
              <FormControl>
                <Card className="max-w-sm border-dashed">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center justify-center gap-4">
                       <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-muted">
                         <UploadCloud className="h-10 w-10 text-muted-foreground" />
                       </div>
                       <p className="text-sm text-muted-foreground">
                        Drag and drop your logo here or click to upload.
                      </p>
                      <Input type="file" className="sr-only" onChange={(e) => field.onChange(e.target.files?.[0])}/>
                    </div>
                  </CardContent>
                </Card>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Save Changes</Button>
      </form>
    </Form>
  );
}
