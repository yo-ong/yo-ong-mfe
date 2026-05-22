const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const path = require('path');
const webpack = require('webpack');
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
      remotes: {},
      shared: sharedDeps,
    }),
    new webpack.DefinePlugin({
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
