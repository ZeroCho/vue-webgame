const { VueLoaderPlugin } = require('vue-loader');
const path = require('path');

module.exports = {
  devtool: 'eval',
  mode: 'development',
  resolve: {
    extensions: ['.vue', '.js'],
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  },
  entry: {
    app: [path.join(__dirname, 'main.js')],
  },
  module: {
    rules: [{
      test: /\.vue$/,
      loader: 'vue-loader',
    }],
  },
  plugins: [
    new VueLoaderPlugin(),
  ],
  output: {
    filename: 'app.js',
    path: path.join(__dirname, 'dist'),
  },
};
