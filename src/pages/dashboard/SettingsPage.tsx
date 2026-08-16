import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export const SettingsPage = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-heading font-semibold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage system settings and preferences
        </p>
      </div>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Configure notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="email-notifications">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive email notifications for important events
              </p>
            </div>
            <Switch id="email-notifications" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="new-applicant">New Applicant Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when a new applicant submits an application
              </p>
            </div>
            <Switch id="new-applicant" defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle>System</CardTitle>
          <CardDescription>System-wide settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="maintenance">Maintenance Mode</Label>
              <p className="text-sm text-muted-foreground">
                Disable access to the application for maintenance
              </p>
            </div>
            <Switch id="maintenance" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="registrations">Open Registrations</Label>
              <p className="text-sm text-muted-foreground">
                Allow new users to register
              </p>
            </div>
            <Switch id="registrations" defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
