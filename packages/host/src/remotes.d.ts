// webpack Module Federation 런타임 전역 함수
declare function __webpack_init_sharing__(scope: string): Promise<void>;
declare const __webpack_share_scopes__: Record<string, unknown>;

// webpack DefinePlugin으로 빌드 시 주입 (host/webpack.config.js 참고)
declare const __REMOTE_URLS__: Readonly<{
  remoteMain: string;
  remoteBoard: string;
  remoteGallery: string;
  remoteAbout: string;
}>;

// Module Federation remote 컨테이너 인터페이스
interface RemoteContainer {
  get(module: string): Promise<() => unknown>;
  init(shareScope: unknown): Promise<void> | void;
}
