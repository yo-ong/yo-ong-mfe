/** 전체 패키지의 포트 번호를 한곳에서 관리합니다. */
const PORTS = {
  host: 3000,
  remoteMain: 3001,
  remoteBoard: 3002,
  remoteGallery: 3003,
  remoteAbout: 3004,
};

/**
 * host의 ModuleFederationPlugin > remotes 에 사용되는 URL 맵.
 * 새 remote 추가 시 PORTS에 항목을 추가하면 여기도 자동 반영됩니다.
 */
const REMOTE_URLS = Object.fromEntries(
  Object.entries(PORTS)
    .filter(([key]) => key !== 'host')
    .map(([key, port]) => [key, `http://localhost:${port}/remoteEntry.js`]),
);

/** ts-loader + Tailwind/PostCSS CSS 처리 규칙 */
const moduleRules = [
  {
    test: /\.tsx?$/,
    use: 'ts-loader',
    exclude: /node_modules/,
  },
  {
    test: /\.css$/,
    use: ['style-loader', 'css-loader', 'postcss-loader'],
  },
];

/** 모든 패키지가 공유하는 webpack resolve 설정 */
const resolve = {
  extensions: ['.tsx', '.ts', '.js'],
};

/**
 * ModuleFederationPlugin > shared 에 사용되는 공유 모듈 목록.
 * singleton: true 는 앱 전체에서 인스턴스를 하나만 사용하게 강제합니다.
 * (React hooks는 동일 인스턴스를 보장해야 정상 동작)
 */
const sharedDeps = {
  react: { singleton: true, requiredVersion: '^19.0.0' },
  'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
  'react-router-dom': { singleton: true, requiredVersion: '^6.0.0' },
  jotai: { singleton: true },
};

module.exports = { PORTS, REMOTE_URLS, moduleRules, resolve, sharedDeps };
