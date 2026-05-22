import type { JSX } from 'react';

const POSTS = [
  { id: 1, title: '게시판 기능 소개', author: '관리자', date: '2026-05-22', views: 142 },
  { id: 2, title: 'MFE 아키텍처란?', author: '개발팀', date: '2026-05-21', views: 98 },
  { id: 3, title: 'Module Federation 설정 가이드', author: '개발팀', date: '2026-05-20', views: 256 },
  { id: 4, title: 'Jotai로 전역 상태 관리하기', author: '홍길동', date: '2026-05-19', views: 74 },
  { id: 5, title: 'Tailwind v4 적용기', author: '김개발', date: '2026-05-18', views: 311 },
];

export function Page(): JSX.Element {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">게시판</h1>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-lg transition-colors">
          글쓰기
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3 text-left">번호</th>
              <th className="px-6 py-3 text-left">제목</th>
              <th className="px-6 py-3 text-left">작성자</th>
              <th className="px-6 py-3 text-left">날짜</th>
              <th className="px-6 py-3 text-right">조회</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {POSTS.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50 cursor-pointer transition-colors">
                <td className="px-6 py-4 text-gray-400">{post.id}</td>
                <td className="px-6 py-4 font-medium text-gray-800">{post.title}</td>
                <td className="px-6 py-4 text-gray-500">{post.author}</td>
                <td className="px-6 py-4 text-gray-400">{post.date}</td>
                <td className="px-6 py-4 text-gray-400 text-right">{post.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            className={`w-8 h-8 rounded text-sm transition-colors ${
              n === 1
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
