import { Heart } from 'lucide-react';

function BankFooter() {
    const currentYear = new Date().getFullYear();
    const appIdentifier = encodeURIComponent(
        typeof window !== 'undefined' ? window.location.hostname : 'unknown-app'
    );

    return (
        <footer className="border-t border-border bg-muted/30">
            <div className="container py-6">
                <div className="flex flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                    <p>© {currentYear} 9 Sea Bank. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Built with{' '}
                        <Heart className="h-3 w-3 fill-primary text-primary" aria-label="love" /> using{' '}
                        <a
                            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-foreground hover:text-primary transition-colors"
                        >
                            caffeine.ai
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default BankFooter;
