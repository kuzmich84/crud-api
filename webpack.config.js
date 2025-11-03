const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = {
  entry: './src/index.ts', 
  target: 'node',         
  mode: 'development',
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],  
  },
  output: {
    filename: 'bundle.js',      
    path: path.resolve(__dirname, 'dist'), 
  },
  devtool: 'source-map', 
  plugins: [
    new CleanWebpackPlugin(), 
  ],
};