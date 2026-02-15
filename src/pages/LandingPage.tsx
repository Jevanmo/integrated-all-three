import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code, Video, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Practice Problems",
    description: "Solve curated coding problems across data structures, algorithms, and more.",
  },
  {
    icon: Video,
    title: "Mock Interviews",
    description: "Simulate real interview scenarios with timed sessions and feedback.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description: "Monitor your improvement with detailed analytics and performance insights.",
  },
];

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 md:py-32">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
          Ace Your Placement
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-md">
          Practice, assess, and prepare for your dream job
        </p>
        <Button size="lg" onClick={() => navigate("/dashboard")}>
          Get Started
        </Button>
      </section>

      {/* Features Grid */}
      <section className="px-6 pb-24 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center p-6">
              <CardHeader className="items-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border py-6 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Placement Prep. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
