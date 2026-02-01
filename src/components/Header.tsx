import { LogOut, Bell } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
      <div className="flex items-center gap-2">
        <img src="/whale.svg" alt="고래터" className="w-8 h-8" />
        <span className="text-primary font-bold text-lg">고래터</span>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className="flex items-center gap-1 text-sm text-gray-600">
          <LogOut size={16} />
          로그아웃
        </button>
        <button type="button" className="relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}
