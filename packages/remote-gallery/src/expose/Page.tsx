import type { JSX } from 'react';
import { useState } from 'react';

const COLORS = [
  'bg-rose-100', 'bg-sky-100', 'bg-emerald-100',
  'bg-amber-100', 'bg-purple-100', 'bg-teal-100',
];
const TAGS = ['자연', '도시', '인물', '건축'];

const ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `이미지 ${i + 1}`,
  color: COLORS[i % COLORS.length],
  tag: TAGS[i % TAGS.length],
}));

export function Page(): JSX.Element {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">갤러리</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item.id === selected ? null : item.id)}
            className={`group relative aspect-square rounded-xl overflow-hidden transition-all duration-200 ${
              item.color
            } ${selected === item.id ? 'ring-4 ring-indigo-500 scale-95' : 'hover:scale-105 hover:shadow-lg'}`}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl">🖼️</span>
              <span className="text-xs text-gray-600 mt-2">{item.title}</span>
            </div>
            <span className="absolute top-2 right-2 text-xs bg-white/70 px-1.5 py-0.5 rounded-full">
              {item.tag}
            </span>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="mt-6 p-4 bg-white rounded-xl shadow-sm border border-gray-100 text-sm text-gray-600">
          선택된 항목: <strong>이미지 {selected}</strong>
        </div>
      )}
    </div>
  );
}
