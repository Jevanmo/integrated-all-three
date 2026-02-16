import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-24 md:py-40 text-center">
      <h1 className="font-serif text-5xl md:text-6xl font-semibold text-foreground leading-tight max-w-2xl">
        Stop Missing The Right Jobs.
      </h1>
      <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Link to="/settings">
        <Button size="lg" className="mt-10 text-base">
          Start Tracking
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </Link>
    </div>
  );
};

export default Index;
