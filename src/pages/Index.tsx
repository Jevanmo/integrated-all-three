import React, { useState } from "react";
import { TopBar, ContextHeader, ProofFooter, AppLayout, type ProofItem } from "@/components/layout/AppLayout";
import { SecondaryPanel } from "@/components/layout/SecondaryPanel";
import { ErrorState, EmptyState } from "@/components/patterns/StatePatterns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";

const Index = () => {
  const [proofItems, setProofItems] = useState<ProofItem[]>([
    { label: "UI Built", checked: false, onToggle: () => toggleProof(0), proofValue: "", onProofChange: (v) => updateProof(0, v) },
    { label: "Logic Working", checked: false, onToggle: () => toggleProof(1), proofValue: "", onProofChange: (v) => updateProof(1, v) },
    { label: "Test Passed", checked: false, onToggle: () => toggleProof(2), proofValue: "", onProofChange: (v) => updateProof(2, v) },
    { label: "Deployed", checked: false, onToggle: () => toggleProof(3), proofValue: "", onProofChange: (v) => updateProof(3, v) },
  ]);

  const toggleProof = (index: number) => {
    setProofItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, checked: !item.checked, onToggle: () => toggleProof(i), onProofChange: (v: string) => updateProof(i, v) }
          : item
      )
    );
  };

  const updateProof = (index: number, value: string) => {
    setProofItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, proofValue: value, onToggle: () => toggleProof(i), onProofChange: (v: string) => updateProof(i, v) }
          : item
      )
    );
  };

  return (
    <AppLayout
      topBar={<TopBar projectName="KodNest Premium" currentStep={1} totalSteps={6} status="In Progress" />}
      contextHeader={
        <ContextHeader
          headline="Design System Showcase"
          subtext="Every token, component, and layout pattern in one view."
        />
      }
      primaryContent={
        <div className="flex flex-col gap-10">
          {/* Color Tokens */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Color Tokens</h2>
            <div className="flex flex-wrap gap-4">
              {[
                { name: "Background", className: "bg-background border border-border" },
                { name: "Foreground", className: "bg-foreground" },
                { name: "Primary", className: "bg-primary" },
                { name: "Secondary", className: "bg-secondary border border-border" },
                { name: "Muted", className: "bg-muted border border-border" },
                { name: "Success", className: "bg-success" },
                { name: "Warning", className: "bg-warning" },
                { name: "Destructive", className: "bg-destructive" },
              ].map((color) => (
                <div key={color.name} className="flex flex-col items-center gap-2">
                  <div className={`h-16 w-16 rounded-md ${color.className}`} />
                  <span className="text-xs text-muted-foreground">{color.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Typography</h2>
            <div className="flex flex-col gap-4 max-w-prose">
              <h1 className="font-serif text-4xl font-semibold">Heading One — Lora Serif</h1>
              <h2 className="font-serif text-2xl font-semibold">Heading Two</h2>
              <h3 className="font-serif text-xl font-semibold">Heading Three</h3>
              <p className="text-body leading-relaxed text-muted-foreground">
                Body text at 16px with 1.7 line-height. Clean, readable, constrained to 720px max-width. 
                This paragraph demonstrates the text-block utility that keeps content scannable and professional.
              </p>
              <p className="text-sm text-muted-foreground">Small text — labels, captions, metadata.</p>
            </div>
          </section>

          {/* Spacing Scale */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Spacing Scale</h2>
            <div className="flex flex-col gap-2">
              {[
                { label: "8px", size: "w-2" },
                { label: "16px", size: "w-4" },
                { label: "24px", size: "w-6" },
                { label: "40px", size: "w-10" },
                { label: "64px", size: "w-16" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-4">
                  <span className="w-10 text-xs text-muted-foreground text-right">{s.label}</span>
                  <div className={`h-4 ${s.size} rounded-sm bg-primary`} />
                </div>
              ))}
            </div>
          </section>

          {/* Buttons */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Buttons</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="default">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="success">Success</Button>
              <Button variant="warning">Warning</Button>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button disabled>Disabled</Button>
            </div>
          </section>

          {/* Badges */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Badges</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="status">Not Started</Badge>
              <Badge variant="warning">In Progress</Badge>
              <Badge variant="success">Shipped</Badge>
              <Badge variant="destructive">Error</Badge>
            </div>
          </section>

          {/* Form Elements */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Form Elements</h2>
            <div className="flex flex-col gap-6 max-w-prose">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="demo-input">Text Input</Label>
                <Input id="demo-input" placeholder="Enter something..." />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="demo-textarea">Textarea</Label>
                <Textarea id="demo-textarea" placeholder="Write your thoughts..." />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="demo-check" />
                <Label htmlFor="demo-check">Checkbox label</Label>
              </div>
            </div>
          </section>

          {/* Cards */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Cards</h2>
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                  <CardDescription>Subtle border, no drop shadow, balanced padding.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Content area with consistent spacing from the design scale.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Another Card</CardTitle>
                  <CardDescription>Every card follows the same visual rules.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={65} className="h-2" />
                  <p className="mt-2 text-xs text-muted-foreground">65% complete</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* State Patterns */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">State Patterns</h2>
            <div className="flex flex-col gap-6">
              <ErrorState
                message="The build process couldn't find the configuration file it needs to run."
                suggestion="Check that kodnnest.config.ts exists in your project root and try again."
                onRetry={() => {}}
              />
              <EmptyState
                title="No builds yet"
                description="Start your first build to see progress tracked here. Each step will be logged with proof."
                actionLabel="Start Building"
                onAction={() => {}}
              />
            </div>
          </section>
        </div>
      }
      secondaryPanel={
        <SecondaryPanel
          stepTitle="Step 1: Design System"
          stepDescription="Establish the visual foundation. Colors, typography, spacing, and components — all coherent, all intentional."
          prompt={`Create a premium design system with:\n- Background: #F7F6F3\n- Text: #111111\n- Accent: #8B0000\n- Serif headings, sans-serif body\n- 8/16/24/40/64px spacing scale`}
        />
      }
      proofFooter={<ProofFooter items={proofItems} />}
    />
  );
};

export default Index;
