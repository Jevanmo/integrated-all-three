import { Link } from 'react-router-dom';

export function HomePage() {
    return (
        <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center bg-background text-foreground p-4">
            <div className="max-w-3xl text-center space-y-8">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary">
                    Build a Resume That Gets Read.
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Create a professional, premium resume in minutes with our AI-powered builder.
                    Minimalist design, maximum impact.
                </p>
                <Link
                    to="/builder"
                    className="inline-flex items-center justify-center h-11 rounded-md px-8 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                    Start Building
                </Link>
            </div>
        </div>
    );
}
