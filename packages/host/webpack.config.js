const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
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
    new ModuleFederationPlugin({
      name: 'host',
      remotes: {
        remoteMain:    `remoteMain@${REMOTE_URLS.remoteMain}`,
        remoteBoard:   `remoteBoard@${REMOTE_URLS.remoteBoard}`,
        remoteGallery: `remoteGallery@${REMOTE_URLS.remoteGallery}`,
        remoteAbout:   `remoteAbout@${REMOTE_URLS.remoteAbout}`,
      },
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
