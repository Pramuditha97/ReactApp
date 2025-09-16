import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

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
import OverviewChart from '@/components/dashboard/overview-chart';

export default function Dashboard() {
  const recentJobs = jobs.slice(0, 5);
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Dashboard</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <KpiCard title="Jobs Completed (Today)" value="12" />
        <KpiCard title="Avg. Resolution Time" value="4.2h" />
        <KpiCard title="SLA Compliance" value="98%" />
        <KpiCard title="Technician Utilization" value="85%" />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Job Activity</CardTitle>
            <CardDescription>
              Recent job completions over the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
             <OverviewChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Jobs</CardTitle>
              <CardDescription>
                Quick access to recently updated jobs.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/jobs">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>
                      <Link
                        href={`/jobs/${job.id}`}
                        className="font-medium hover:underline"
                      >
                       <div className="font-medium">{job.title}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          {job.customer.name}
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline">{job.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
