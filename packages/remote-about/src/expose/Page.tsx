import type { JSX } from 'react';

const STACK = [
  { name: 'React 19', desc: 'Concurrent mode, Suspense, 향상된 훅', color: 'bg-sky-50 text-sky-700' },
  { name: 'Webpack 5', desc: 'Module Federation으로 MFE 구현', color: 'bg-orange-50 text-orange-700' },
  { name: 'TypeScript', desc: '정적 타입으로 안전한 개발', color: 'bg-blue-50 text-blue-700' },
  { name: 'Jotai', desc: '원자 기반 경량 상태 관리', color: 'bg-purple-50 text-purple-700' },
  { name: 'Tailwind v4', desc: 'CSS-first 유틸리티 프레임워크', color: 'bg-teal-50 text-teal-700' },
  { name: 'pnpm', desc: 'Workspace 기반 모노레포 관리', color: 'bg-amber-50 text-amber-700' },
];

export function Page(): JSX.Element {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">사이트소개</h1>
      <p className="text-gray-500 mb-8">
        이 프로젝트는 Micro Frontend 아키텍처를 학습하기 위해 구성된 예제입니다.
        각 페이지(remote)는 독립적으로 개발·배포 가능하며, host가 런타임에 동적으로 불러옵니다.
      </p>

      <h2 className="text-lg font-semibold text-gray-800 mb-4">기술 스택</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {STACK.map(({ name, desc, color }) => (
          <div key={name} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full mt-0.5 ${color}`}>
              {name}
            </span>
            <p className="text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <h3 className="font-semibold text-indigo-800 mb-1">MFE 구조</h3>
        <pre className="text-xs text-indigo-700 font-mono leading-relaxed">
{`host (3000) ─ 레이아웃, 라우팅, Jotai 공유 상태
├── remote-main  (3001) ─ 메인 페이지
├── remote-board (3002) ─ 게시판
├── remote-gallery (3003) ─ 갤러리
└── remote-about (3004) ─ 사이트소개`}
        </pre>
      </div>
    </div>
  );
}
