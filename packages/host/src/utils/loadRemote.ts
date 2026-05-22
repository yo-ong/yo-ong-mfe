const injected = new Set<string>();
const initialized = new Set<string>();

function injectScript(url: string): Promise<void> {
  if (injected.has(url)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = () => { injected.add(url); resolve(); };
    script.onerror = () => reject(new Error(`Failed to load remote: ${url}`));
    document.head.appendChild(script);
  });
}

export async function loadRemote<T>(
  scope: string,
  url: string,
  module: string,
): Promise<T> {
  await __webpack_init_sharing__('default');
  await injectScript(url);

  const container = (window as unknown as Record<string, RemoteContainer>)[scope];
  if (!container) throw new Error(`Remote container not found: ${scope}`);

  if (!initialized.has(scope)) {
    await container.init(__webpack_share_scopes__.default);
    initialized.add(scope);
  }

  const factory = await container.get(module);
  return (factory as () => T)();
}
