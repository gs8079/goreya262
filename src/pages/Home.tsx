import { Link } from 'react-router-dom';
import { UtensilsCrossed, Shirt, Circle } from 'lucide-react';
import { store } from '../store';

export function Home() {
  const { user, notice, operatingStatus } = store;

  return (
    <div className="px-4 pb-24">
      {/* 환영 메시지 */}
      <section className="py-6">
        <h1 className="text-xl font-black text-primary">
          {user.name}님 환영합니다!
        </h1>
        <p className="mt-1 text-gray-600">오늘은 어떤 서비스를 도와드릴까요?</p>
      </section>

      {/* 현재 운영 현황 */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800">현재 운영 현황</h2>
          <span className="flex items-center gap-1 text-xs text-green-600">
            <Circle size={8} fill="currentColor" />
            실시간 정보
          </span>
        </div>
        <div className="bg-gray-50 rounded-[28px] p-4">
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'hall', label: '홀 영업', active: operatingStatus.hall },
              { key: 'pickup', label: '픽업', active: operatingStatus.pickup },
              { key: 'delivery', label: '배달', active: operatingStatus.delivery },
              { key: 'packaging', label: '포장', active: operatingStatus.packaging },
            ].map(({ key, label, active }) => (
              <div
                key={key}
                className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2.5 shadow-sm"
              >
                <Circle
                  size={10}
                  className={active ? 'text-green-500 fill-green-500' : 'text-gray-300'}
                />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 서비스 퀵 버튼 */}
      <section className="mb-6">
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/order"
            className="flex flex-col items-center justify-center bg-orange-50 rounded-[28px] p-6 border border-orange-100 overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&h=80&fit=crop"
              alt="주문하기"
              className="w-16 h-16 object-cover rounded-xl mb-2"
              loading="eager"
            />
            <UtensilsCrossed size={28} className="text-orange-500 mb-1" />
            <span className="font-bold text-gray-800">주문하기</span>
            <span className="text-xs text-gray-500 mt-0.5">배달 & 포장</span>
          </Link>
          <Link
            to="/service"
            className="flex flex-col items-center justify-center bg-blue-50 rounded-[28px] p-6 border border-blue-100 overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=120&h=80&fit=crop"
              alt="세탁예약"
              className="w-16 h-16 object-cover rounded-xl mb-2"
              loading="eager"
            />
            <Shirt size={28} className="text-primary mb-1" />
            <span className="font-bold text-gray-800">세탁예약</span>
            <span className="text-xs text-gray-500 mt-0.5">집앞 수거/배송</span>
          </Link>
        </div>
      </section>

      {/* 공지사항 */}
      <section>
        <div className="bg-primary rounded-[28px] p-5 text-white">
          <span className="text-xs opacity-80">NOTICE</span>
          <p className="mt-1 font-bold text-base">{notice}</p>
        </div>
      </section>
    </div>
  );
}
