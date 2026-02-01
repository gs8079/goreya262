import { ReactNode } from 'react';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { AdminLink } from './AdminLink';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main className="pb-20">{children}</main>
      <BottomNav />
      {/* 관리자 링크 - 하단 내비 위 */}
      <div className="fixed bottom-14 right-4 z-30">
        <AdminLink />
      </div>
    </div>
  );
}
