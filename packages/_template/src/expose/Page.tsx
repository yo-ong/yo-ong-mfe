import type { JSX } from 'react';

export function Page(): JSX.Element {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-4">새 페이지 제목</h1>
      <p className="text-gray-500">여기에 페이지 내용을 작성하세요.</p>
    </div>
  );
}
