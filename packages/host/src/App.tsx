import { lazy, Suspense, type JSX } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';

const RemoteMainPage = lazy(async () => {
  const mod = await import('remoteMain/Page');
  return { default: mod.Page };
});

const RemoteBoardPage = lazy(async () => {
  const mod = await import('remoteBoard/Page');
  return { default: mod.Page };
});

const RemoteGalleryPage = lazy(async () => {
  const mod = await import('remoteGallery/Page');
  return { default: mod.Page };
});

const RemoteAboutPage = lazy(async () => {
  const mod = await import('remoteAbout/Page');
  return { default: mod.Page };
});

export function App(): JSX.Element {
  return (
    <MainLayout>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-64 text-gray-400">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<RemoteMainPage />} />
          <Route path="/board" element={<RemoteBoardPage />} />
          <Route path="/gallery" element={<RemoteGalleryPage />} />
          <Route path="/about" element={<RemoteAboutPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}
