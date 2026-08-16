import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldX } from "lucide-react";

export const UnauthorizedPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <ShieldX className="w-16 h-16 text-destructive mb-4" />
      <h1 className="text-2xl font-heading font-semibold mb-2">Access Denied</h1>
      <p className="text-muted-foreground mb-6 max-w-md">
        You don't have permission to access this page. Please contact an administrator if you believe this is an error.
      </p>
      <Button asChild>
        <Link to="/dashboard">Go to Dashboard</Link>
      </Button>
    </div>
  );
};
