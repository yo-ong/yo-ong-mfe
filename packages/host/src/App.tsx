import { lazy, Suspense, type JSX } from 'react';
import { Routes, Route } from 'react-router-dom';
import type { ComponentType } from 'react';
import { importRemote } from '@module-federation/utilities';
import { MainLayout } from './layouts/MainLayout';

type RemoteModule = { Page: ComponentType };

function createRemotePage(scope: string): ReturnType<typeof lazy> {
  return lazy(() =>
    importRemote<RemoteModule>({
      url: __REMOTE_URLS__[scope],
      scope,
      module: './Page',
    }).then(mod => ({ default: mod.Page }))
  );
}

const RemoteMainPage    = createRemotePage('remoteMain');
const RemoteBoardPage   = createRemotePage('remoteBoard');
const RemoteGalleryPage = createRemotePage('remoteGallery');
const RemoteAboutPage   = createRemotePage('remoteAbout');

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
