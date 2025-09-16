import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';

export default function SchedulePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Team Schedule</CardTitle>
        <CardDescription>
          View and manage the schedule for all technicians.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Calendar
            mode="range"
            numberOfMonths={3}
            className="p-0"
        />
      </CardContent>
    </Card>
  );
}
