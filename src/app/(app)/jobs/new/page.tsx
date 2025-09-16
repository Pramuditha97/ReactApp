import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CreateJobForm from '@/components/jobs/create-job-form';
import { users, customers } from '@/lib/data';

export default function NewJobPage() {
  const technicians = users.filter((user) => user.role === 'Technician');
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Create New Job</CardTitle>
        <CardDescription>
          Fill out the form below to create a new service job.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <CreateJobForm technicians={technicians} customers={customers} />
      </CardContent>
    </Card>
  );
}
