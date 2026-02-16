import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

export function Navbar() {
    const location = useLocation();
    const path = location.pathname;

    const links = [
        { name: 'Builder', href: '/builder' },
        { name: 'Preview', href: '/preview' },
        { name: 'Proof', href: '/proof' },
    ];

    return (
        <nav className="h-14 border-b bg-background flex items-center justify-between px-6 sticky top-0 z-50">
            <Link to="/" className="flex items-center gap-2 font-semibold text-lg hover:opacity-80 transition-opacity">
                <span className="text-xl">⊞</span>
                <span>AI Resume Builder</span>
            </Link>

            <div className="flex items-center gap-6">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        to={link.href}
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-primary",
                            path === link.href
                                ? "text-primary"
                                : "text-muted-foreground"
                        )}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
}
