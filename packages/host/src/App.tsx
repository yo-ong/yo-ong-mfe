import { lazy, Suspense, type JSX } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { loadRemote } from './utils/loadRemote';

type RemotePage = { Page: import('react').ComponentType };

function lazyPage(scope: string, url: string) {
  return lazy(() =>
    loadRemote<RemotePage>(scope, url, './Page').then(m => ({ default: m.Page })),
  );
}

const RemoteMainPage    = lazyPage('remoteMain',    __REMOTE_URLS__.remoteMain);
const RemoteBoardPage   = lazyPage('remoteBoard',   __REMOTE_URLS__.remoteBoard);
const RemoteGalleryPage = lazyPage('remoteGallery', __REMOTE_URLS__.remoteGallery);
const RemoteAboutPage   = lazyPage('remoteAbout',   __REMOTE_URLS__.remoteAbout);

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
          <Route path="/"        element={<RemoteMainPage />} />
          <Route path="/board"   element={<RemoteBoardPage />} />
          <Route path="/gallery" element={<RemoteGalleryPage />} />
          <Route path="/about"   element={<RemoteAboutPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}
