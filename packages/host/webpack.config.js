const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const { DefinePlugin } = require('webpack');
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

  resolve: { ...resolve, fallback: { path: false } },
  module: { rules: moduleRules },

  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      shared: sharedDeps,
    }),
    new DefinePlugin({
      __REMOTE_URLS__: JSON.stringify(REMOTE_URLS),
    }),
    new HtmlWebpackPlugin({ template: './public/index.html' }),
  ],

  devServer: {
    port: PORTS.host,
    historyApiFallback: true,
    hot: true,
  },
};
