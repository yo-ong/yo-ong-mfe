import { lazy, Suspense, type JSX } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { loadRemote, type RemotePage } from './loadRemote';

const RemoteMainPage = lazy(async () => {
  const { Page } = await loadRemote<RemotePage>('remoteMain', './Page');
  return { default: Page };
});

const RemoteBoardPage = lazy(async () => {
  const { Page } = await loadRemote<RemotePage>('remoteBoard', './Page');
  return { default: Page };
});

const RemoteGalleryPage = lazy(async () => {
  const { Page } = await loadRemote<RemotePage>('remoteGallery', './Page');
  return { default: Page };
});

const RemoteAboutPage = lazy(async () => {
  const { Page } = await loadRemote<RemotePage>('remoteAbout', './Page');
  return { default: Page };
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
