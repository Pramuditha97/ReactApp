import { notFound } from 'next/navigation';
import {
  Building,
  Calendar,
  ChevronLeft,
  Clock,
  MapPin,
  Tag,
  Users,
} from 'lucide-react';
import Link from 'next/link';

import { getJobById } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import TimeTracker from '@/components/jobs/time-tracker';
import PartsLogger from '@/components/jobs/parts-logger';
import NotesSection from '@/components/jobs/notes-section';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = getJobById(params.id);

  if (!job) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/jobs">
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold font-headline tracking-tight sm:grow-0">
          {job.title}
        </h1>
        <Badge variant="outline" className="ml-auto sm:ml-0">
          {job.status}
        </Badge>
        <div className="hidden items-center gap-2 md:ml-auto md:flex">
          {/* Action buttons can go here */}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
          <TimeTracker job={job} />
          <PartsLogger job={job} />
          <NotesSection job={job} />
        </div>
        <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
               <div className="flex items-center gap-2 text-sm">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold">Priority: {job.priority}</span>
              </div>
              <Separator />
              <div className="flex items-start gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div className="grid gap-1">
                  <span className="font-semibold">Scheduled</span>
                  <span>{new Date(job.scheduledDate).toLocaleString()}</span>
                </div>
              </div>
               <div className="flex items-start gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div className="grid gap-1">
                  <span className="font-semibold">Created</span>
                  <span>{new Date(job.createdDate).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-start gap-2 text-sm">
                 <Building className="h-4 w-4 text-muted-foreground mt-0.5" />
                 <div className="grid gap-1">
                    <span className="font-semibold">{job.customer.name}</span>
                 </div>
              </div>
              <div className="flex items-start gap-2 text-sm">
                 <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                 <div className="grid gap-1">
                    <span className="text-muted-foreground">{job.customer.address}</span>
                 </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Technicians</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              {job.assignedTechnicians.map((tech) => (
                <div key={tech.id} className="flex items-center gap-2 text-sm">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={tech.avatarUrl} alt={tech.name} data-ai-hint="person" />
                    <AvatarFallback>{tech.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-semibold">{tech.name}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
