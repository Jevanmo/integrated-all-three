import * as React from "react";

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="px-6 py-16 md:py-24">
      <h1 className="font-serif text-4xl font-semibold text-foreground">
        {title}
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        This section will be built in the next step.
      </p>
    </div>
  );
};

export { PlaceholderPage };
