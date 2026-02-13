function BankHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-3">
                    <img
                        src="/assets/generated/9-sea-bank-wordmark.dim_1200x300.png"
                        alt="9 Sea Bank"
                        className="h-8 w-auto"
                    />
                </div>
            </div>
        </header>
    );
}

export default BankHeader;
