import { Link } from 'react-router-dom';

/**
 * 관리자 페이지로 이동하는 작은 링크
 * 마스터 프롬프트: 관리자 페이지 접근용 백엔드 링크
 */
export function AdminLink() {
  return (
    <Link
      to="/admin"
      className="text-[10px] text-gray-400 hover:text-blue-600 transition-colors"
    >
      관리자
    </Link>
  );
}
