import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import SettingsForm from '@/components/settings/settings-form';

export default function SettingsPage() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Settings</h1>
      </div>
       <Card>
        <CardHeader>
            <CardTitle>Company Details</CardTitle>
            <CardDescription>
                Update your company's information.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <SettingsForm />
        </CardContent>
      </Card>
    </div>
  );
}
