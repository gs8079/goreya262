import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, Truck, User } from 'lucide-react';

const navItems = [
  { path: '/', label: '홈', icon: Home },
  { path: '/order', label: '주문', icon: UtensilsCrossed },
  { path: '/service', label: '서비스', icon: Truck },
  { path: '/my', label: 'MY', icon: User },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-20">
      <div className="flex justify-around py-2">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 py-1 px-4 ${
                isActive ? 'text-primary' : 'text-gray-500'
              }`}
            >
              <Icon size={22} />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
