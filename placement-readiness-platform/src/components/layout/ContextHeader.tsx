interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

const ContextHeader = ({ headline, subtext }: ContextHeaderProps) => {
  return (
    <section className="px-6 py-10 border-b border-border">
      <h1 className="text-3xl font-serif font-semibold text-foreground mb-2">{headline}</h1>
      <p className="text-base text-muted-foreground max-w-prose">{subtext}</p>
    </section>
  );
};

export default ContextHeader;
