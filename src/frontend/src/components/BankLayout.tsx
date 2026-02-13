import { type ReactNode } from 'react';
import BankHeader from './BankHeader';
import BankFooter from './BankFooter';

interface BankLayoutProps {
    children: ReactNode;
}

function BankLayout({ children }: BankLayoutProps) {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <BankHeader />
            <main className="flex-1">{children}</main>
            <BankFooter />
        </div>
    );
}

export default BankLayout;
