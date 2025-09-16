'use client';

import { useState, useMemo } from 'react';
import { jobs, getUserById } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Job, JobStatus } from '@/lib/types';

type SortKey = 'status' | 'priority' | 'scheduledDate';

const priorityOrder: Record<'Low' | 'Medium' | 'High', number> = {
  High: 1,
  Medium: 2,
  Low: 3,
};

const statusOrder: Record<JobStatus, number> = {
  'In-Progress': 1,
  'On Hold': 2,
  Scheduled: 3,
  'QA Review': 4,
  Completed: 5,
  Closed: 6,
};

export default function TechnicianJobsPage() {
  const technician = getUserById('user-1');
  const initialAssignedJobs = useMemo(
    () =>
      jobs.filter((job) =>
        job.assignedTechnicians.some((t) => t.id === technician?.id)
      ),
    [technician?.id]
  );

  const [assignedJobs, setAssignedJobs] =
    useState<Job[]>(initialAssignedJobs);
  const [sortConfig, setSortConfig] = useState<{
    key: SortKey;
    direction: 'ascending' | 'descending';
  } | null>({ key: 'scheduledDate', direction: 'ascending' });

  const sortedJobs = useMemo(() => {
    let sortableJobs = [...assignedJobs];
    if (sortConfig !== null) {
      sortableJobs.sort((a, b) => {
        if (sortConfig.key === 'priority') {
          const aValue = priorityOrder[a.priority];
          const bValue = priorityOrder[b.priority];
          if (aValue < bValue) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
          }
          if (aValue > bValue) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
          }
          return 0;
        }

        if (sortConfig.key === 'status') {
          const aValue = statusOrder[a.status];
          const bValue = statusOrder[b.status];
          if (aValue < bValue) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
          }
          if (aValue > bValue) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
          }
          return 0;
        }

        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableJobs;
  }, [assignedJobs, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'ascending'
    ) {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
      return null;
    }
    if (sortConfig.direction === 'ascending') {
      return <ArrowUp className="h-4 w-4" />;
    }
    return <ArrowDown className="h-4 w-4" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">My Assigned Jobs</CardTitle>
        <CardDescription>All jobs assigned to you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => requestSort('status')}
                  className="px-0"
                >
                  Status
                  {getSortIcon('status')}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => requestSort('priority')}
                  className="px-0"
                >
                  Priority
                  {getSortIcon('priority')}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => requestSort('scheduledDate')}
                  className="px-0"
                >
                  Scheduled
                  {getSortIcon('scheduledDate')}
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedJobs.map((job) => (
              <TableRow key={job.id}>
                <TableCell className="font-medium">
                  <Link
                    href={`/technician/jobs/${job.id}`}
                    className="hover:underline"
                  >
                    {job.title}
                  </Link>
                </TableCell>
                <TableCell>{job.customer.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{job.status}</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      job.priority === 'High' ? 'destructive' : 'secondary'
                    }
                  >
                    {job.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  {new Date(job.scheduledDate).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
