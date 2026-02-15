import { Mail } from "lucide-react";

const Digest = () => {
  return (
    <div className="px-6 py-16 md:py-24 max-w-3xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">
        Daily Digest
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Your curated 9AM summary of top-matched opportunities.
      </p>

      <div className="mt-16 flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center">
        <Mail className="h-10 w-10 text-muted-foreground/50" />
        <h4 className="mt-6 font-serif text-xl font-semibold text-foreground">
          No digests yet
        </h4>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Once your preferences are set and data is loaded, daily digests will appear here.
        </p>
      </div>
    </div>
  );
};

export default Digest;
