import type { ComponentType } from 'react';

declare const __webpack_init_sharing__: (scope: string) => Promise<void>;
declare const __webpack_share_scopes__: { default: object };
declare const __REMOTE_URLS__: Record<string, string>;

export type RemotePage = { Page: ComponentType };

const scriptCache = new Map<string, Promise<void>>();

function loadScript(url: string): Promise<void> {
  if (!scriptCache.has(url)) {
    scriptCache.set(
      url,
      new Promise<void>((resolve, reject) => {
        const el = document.createElement('script');
        el.src = url;
        el.onload = () => resolve();
        el.onerror = () => reject(new Error(`Failed to load remote script: ${url}`));
        document.head.appendChild(el);
      }),
    );
  }
  return scriptCache.get(url)!;
}

export async function loadRemote<T = RemotePage>(scope: string, module: string): Promise<T> {
  await loadScript(__REMOTE_URLS__[scope]);
  await __webpack_init_sharing__('default');
  const container = (window as unknown as Record<string, unknown>)[scope] as {
    init(shareScope: object): Promise<void>;
    get(module: string): Promise<() => T>;
  };
  await container.init(__webpack_share_scopes__.default);
  const factory = await container.get(module);
  return factory();
}
