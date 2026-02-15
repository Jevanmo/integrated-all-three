import { Briefcase } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="px-6 py-16 md:py-24 max-w-3xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">
        Dashboard
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Your matched job notifications appear here.
      </p>

      <div className="mt-16 flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center">
        <Briefcase className="h-10 w-10 text-muted-foreground/50" />
        <h4 className="mt-6 font-serif text-xl font-semibold text-foreground">
          No jobs yet
        </h4>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          In the next step, you will load a realistic dataset.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
