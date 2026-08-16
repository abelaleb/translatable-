import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, CheckCircle, Clock } from "lucide-react";

export const DashboardOverview = () => {
  const { user, isAdmin, isManager } = useAuth();

  // These would come from your API in a real app
  const stats = [
    { 
      title: "Total Applicants", 
      value: "1,234", 
      change: "+12%", 
      icon: FileText,
      visible: isAdmin || isManager,
    },
    { 
      title: "Pending Review", 
      value: "56", 
      change: "-5%", 
      icon: Clock,
      visible: isAdmin || isManager,
    },
    { 
      title: "Approved", 
      value: "892", 
      change: "+8%", 
      icon: CheckCircle,
      visible: isAdmin || isManager,
    },
    { 
      title: "Total Users", 
      value: "48", 
      change: "+3%", 
      icon: Users,
      visible: isAdmin,
    },
  ];

  const visibleStats = stats.filter(stat => stat.visible);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-heading font-semibold">
          Welcome back, {user?.first_name || 'User'}
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening with your dashboard today.
        </p>
      </div>

      {/* Stats Grid */}
      {visibleStats.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleStats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                  {' '}from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks you can perform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(isAdmin || isManager) && (
              <a 
                href="/dashboard/applicants" 
                className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
              >
                <FileText className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-medium">Review Applicants</h3>
                <p className="text-sm text-muted-foreground">View and manage applications</p>
              </a>
            )}
            {isAdmin && (
              <a 
                href="/dashboard/users" 
                className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
              >
                <Users className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-medium">Manage Users</h3>
                <p className="text-sm text-muted-foreground">Add, edit, or remove users</p>
              </a>
            )}
            <a 
              href="/dashboard/profile" 
              className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
            >
              <CheckCircle className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-medium">Update Profile</h3>
              <p className="text-sm text-muted-foreground">Edit your personal information</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
