const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const path = require('path');
const { PORTS, moduleRules, resolve, sharedDeps } = require('../../config/webpack.common');

/** @type {import('webpack').Configuration} */
module.exports = {
  mode: 'development',
  entry: './src/index.tsx',

  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath: `http://localhost:${PORTS.remoteGallery}/`,
    clean: true,
  },

  resolve,
  module: { rules: moduleRules },

  plugins: [
    new ModuleFederationPlugin({
      name: 'remoteGallery',
      filename: 'remoteEntry.js',
      exposes: { './Page': './src/expose/Page' },
      shared: sharedDeps,
    }),
    new HtmlWebpackPlugin({ template: './public/index.html' }),
  ],

  devServer: {
    port: PORTS.remoteGallery,
    historyApiFallback: true,
    hot: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
  },
};
