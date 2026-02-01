import { ReactNode } from 'react';
import { AdminLink } from './AdminLink';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white font-sans">
      <main className="pb-20">{children}</main>
      {/* 관리자 페이지로 이동하는 작은 링크 - 화면 하단 우측 */}
      <footer className="fixed bottom-4 right-4 z-10">
        <AdminLink />
      </footer>
    </div>
  );
}
