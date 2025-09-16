import Link from 'next/link';
import { ArrowUpRight, CheckCircle, Clock, PlayCircle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import KpiCard from '@/components/dashboard/kpi-card';
import { jobs } from '@/lib/data';
import { getUserById } from '@/lib/data';

export default function TechnicianDashboard() {
  const technician = getUserById('user-1');
  const assignedJobs = jobs.filter(job => job.assignedTechnicians.some(t => t.id === technician?.id));
  
  const inProgressJobs = assignedJobs.filter(job => job.status === 'In-Progress');
  const upcomingJobs = assignedJobs.filter(job => job.status === 'Scheduled').slice(0, 5);
  const jobsCompleted = assignedJobs.filter(job => job.status === 'Completed').length;


  return (
    <div className="flex flex-col gap-4">
       <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
            Welcome back, {technician?.name.split(' ')[0]}!
        </h1>
      </div>
       <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <KpiCard title="Jobs In Progress" value={inProgressJobs.length.toString()} icon={<PlayCircle className="h-4 w-4 text-muted-foreground" />} />
        <KpiCard title="Jobs Completed (All Time)" value={jobsCompleted.toString()} icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />} />
        <KpiCard title="Upcoming Jobs (Today)" value={upcomingJobs.length.toString()} icon={<Clock className="h-4 w-4 text-muted-foreground" />} />
      </div>

       <Card>
          <CardHeader>
            <CardTitle>In-Progress Jobs</CardTitle>
            <CardDescription>
              Jobs you are currently working on.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job</TableHead>
                   <TableHead>Customer</TableHead>
                  <TableHead className="text-right">Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inProgressJobs.length > 0 ? inProgressJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>
                      <Link
                        href={`/technician/jobs/${job.id}`}
                        className="font-medium hover:underline"
                      >
                       <div className="font-medium">{job.title}</div>
                      </Link>
                    </TableCell>
                    <TableCell>
                         <div className="hidden text-sm text-muted-foreground md:inline">
                          {job.customer.name}
                        </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={job.priority === 'High' ? 'destructive' : 'outline'}>{job.priority}</Badge>
                    </TableCell>
                  </TableRow>
                )) : (
                   <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center">
                      No jobs currently in progress.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

       <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Upcoming Jobs</CardTitle>
              <CardDescription>
                Your next scheduled jobs.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/technician/jobs">
                View All My Jobs
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job</TableHead>
                   <TableHead>Customer</TableHead>
                  <TableHead>Scheduled</TableHead>
                  <TableHead className="text-right">Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingJobs.length > 0 ? upcomingJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>
                      <Link
                        href={`/technician/jobs/${job.id}`}
                        className="font-medium hover:underline"
                      >
                       <div className="font-medium">{job.title}</div>
                      </Link>
                    </TableCell>
                    <TableCell>
                         <div className="hidden text-sm text-muted-foreground md:inline">
                          {job.customer.name}
                        </div>
                    </TableCell>
                    <TableCell>{new Date(job.scheduledDate).toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={job.priority === 'High' ? 'destructive' : 'outline'}>{job.priority}</Badge>
                    </TableCell>
                  </TableRow>
                )) : (
                   <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      No upcoming jobs.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
    </div>
  );
}
