import type { JSX } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAtom } from 'jotai';
import { notificationCountAtom } from '../store/atoms';

const NAV_LINKS = [
  { to: '/', label: '메인' },
  { to: '/board', label: '게시판' },
  { to: '/gallery', label: '갤러리' },
  { to: '/about', label: '사이트소개' },
] as const;

export function Nav(): JSX.Element {
  const { pathname } = useLocation();
  const [count, setCount] = useAtom(notificationCountAtom);

  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4 max-w-5xl flex items-center gap-6 h-16">
        <span className="font-bold text-lg tracking-tight">MFE App</span>

        <div className="flex gap-1 flex-1">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                pathname === to
                  ? 'bg-white text-indigo-700 font-semibold'
                  : 'hover:bg-indigo-600'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setCount((c) => c + 1)}
          className="relative text-xs bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded transition-colors"
        >
          알림
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
