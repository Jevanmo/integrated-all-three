import TopBar from "@/components/layout/TopBar";
import ContextHeader from "@/components/layout/ContextHeader";
import SecondaryPanel from "@/components/layout/SecondaryPanel";
import ProofFooter from "@/components/layout/ProofFooter";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const sampleCards = [
  { title: "User Authentication", description: "Email & password login with session management.", status: "shipped" as const },
  { title: "Dashboard Layout", description: "Responsive grid with sidebar navigation.", status: "in-progress" as const },
  { title: "Payment Integration", description: "Stripe checkout flow with webhook handling.", status: "not-started" as const },
];

const statusBadge = {
  "shipped": { label: "Shipped", variant: "success" as const },
  "in-progress": { label: "In Progress", variant: "warning" as const },
  "not-started": { label: "Not Started", variant: "secondary" as const },
};

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TopBar
        projectName="KodNest Premium"
        currentStep={3}
        totalSteps={6}
        status="in-progress"
      />

      <ContextHeader
        headline="Design System Foundation"
        subtext="Every element designed with calm intention — no visual drift, no noise."
      />

      <div className="flex flex-1">
        {/* Primary Workspace — 70% */}
        <main className="flex-[7] p-6">
          <div className="max-w-prose mb-6">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-2">Component Library</h2>
            <p className="text-sm text-muted-foreground">A living reference of every styled component in the system.</p>
          </div>

          {/* Sample Cards */}
          <div className="grid gap-4 mb-10">
            {sampleCards.map((card) => (
              <Card key={card.title}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{card.title}</CardTitle>
                    <Badge variant={statusBadge[card.status].variant}>
                      {statusBadge[card.status].label}
                    </Badge>
                  </div>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Button Showcase */}
          <div className="mb-10">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-4">Buttons</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="default">Primary</Button>
              <Button variant="outline">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          {/* Input Showcase */}
          <div className="mb-10">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-4">Inputs</h2>
            <div className="flex flex-col gap-4 max-w-prose">
              <Input placeholder="Enter your email" />
              <Input placeholder="Disabled input" disabled />
            </div>
          </div>

          {/* Badge Showcase */}
          <div className="mb-10">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-4">Badges</h2>
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>

          {/* Empty State */}
          <div className="mb-10">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-4">Empty State</h2>
            <Card>
              <CardContent className="py-10 text-center">
                <p className="text-muted-foreground mb-4">No items here yet.</p>
                <Button variant="outline">Create your first item</Button>
              </CardContent>
            </Card>
          </div>

          {/* Error State */}
          <div className="mb-10">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-4">Error State</h2>
            <Card className="border-destructive/30">
              <CardContent className="py-6">
                <p className="text-sm font-medium text-destructive mb-1">Something went wrong</p>
                <p className="text-sm text-muted-foreground">The build failed due to a missing dependency. Try running the install command again.</p>
              </CardContent>
            </Card>
          </div>
        </main>

        {/* Secondary Panel — 30% */}
        <div className="flex-[3] min-w-[280px]">
          <SecondaryPanel
            explanation="This step establishes the visual foundation. Every token, font, and spacing value is locked in before any feature work begins."
            prompt={`Create a premium design system with:\n- Off-white background (#F7F6F3)\n- Deep red accent (#8B0000)\n- Serif headings, sans-serif body\n- 8/16/24/40/64 spacing scale`}
          />
        </div>
      </div>

      <ProofFooter />
    </div>
  );
};

export default Index;
