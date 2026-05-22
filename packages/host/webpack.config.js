const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const webpack = require('webpack');
const path = require('path');
const { PORTS, REMOTE_URLS, moduleRules, resolve, sharedDeps } = require('../../config/webpack.common');

/** @type {import('webpack').Configuration} */
module.exports = {
  mode: 'development',
  entry: './src/index.tsx',

  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath: `http://localhost:${PORTS.host}/`,
    clean: true,
  },

  resolve,
  module: { rules: moduleRules },

  plugins: [
    new webpack.DefinePlugin({
      // REMOTE_URLS를 브라우저 코드에서 __REMOTE_URLS__ 상수로 접근 가능하게 주입
      __REMOTE_URLS__: JSON.stringify(REMOTE_URLS),
    }),
    new ModuleFederationPlugin({
      name: 'host',
      // remotes 제거 — 동적 로딩으로 대체 (loadRemote 유틸 참고)
      shared: sharedDeps,
    }),
    new HtmlWebpackPlugin({ template: './public/index.html' }),
  ],

  devServer: {
    port: PORTS.host,
    historyApiFallback: true,
    hot: true,
  },
};
