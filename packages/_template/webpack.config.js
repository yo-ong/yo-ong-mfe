const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const path = require('path');
const { PORTS, moduleRules, resolve, sharedDeps } = require('../../config/webpack.common');

// TODO: 1) config/webpack.common.js의 PORTS에 새 항목 추가
//       2) 아래 두 값을 그 항목으로 변경
const REMOTE_NAME = 'remoteNEWNAME';
const PORT = PORTS.remoteNEWNAME; // 추가한 키로 변경

/** @type {import('webpack').Configuration} */
module.exports = {
  mode: 'development',
  entry: './src/index.tsx',

  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath: `http://localhost:${PORT}/`,
    clean: true,
  },

  resolve,
  module: { rules: moduleRules },

  plugins: [
    new ModuleFederationPlugin({
      name: REMOTE_NAME,
      filename: 'remoteEntry.js',
      exposes: { './Page': './src/expose/Page' },
      shared: sharedDeps,
    }),
    new HtmlWebpackPlugin({ template: './public/index.html' }),
  ],

  devServer: {
    port: PORT,
    historyApiFallback: true,
    hot: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
  },
};
