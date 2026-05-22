import type { JSX } from 'react';
import { atom, useAtom } from 'jotai';

const counterAtom = atom(0);

export function Page(): JSX.Element {
  const [count, setCount] = useAtom(counterAtom);

  return (
    <div>
      <section className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Micro Frontend 학습 프로젝트
        </h1>
        <p className="text-lg text-gray-500 mb-8">
          React 19 · Webpack 5 · Module Federation · Jotai · Tailwind v4
        </p>
        <div className="inline-flex flex-col items-center gap-4 p-8 bg-white rounded-2xl shadow-md">
          <p className="text-sm text-gray-400">Jotai 로컬 카운터 (remote-main 내부 상태)</p>
          <span className="text-5xl font-bold text-indigo-600">{count}</span>
          <div className="flex gap-3">
            <button
              onClick={() => setCount((c) => c - 1)}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-lg font-medium transition-colors"
            >
              −
            </button>
            <button
              onClick={() => setCount((c) => c + 1)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-lg font-medium transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {FEATURES.map((f) => (
          <div key={f.title} className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-gray-800 mb-1">{f.title}</h3>
            <p className="text-sm text-gray-500">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

const FEATURES = [
  { icon: '🧩', title: 'Module Federation', desc: 'Webpack 5의 모듈 공유 기능으로 remotes를 런타임에 동적 로딩' },
  { icon: '⚛️', title: 'React 19', desc: 'Concurrent Features와 Suspense로 부드러운 비동기 로딩 처리' },
  { icon: '🐿️', title: 'Jotai', desc: '원자 단위 상태 관리, singleton 설정으로 앱 전체 공유 가능' },
];
