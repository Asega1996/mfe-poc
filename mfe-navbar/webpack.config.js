import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import webpack from 'webpack';
import { DEV_SERVER_CONFIG } from './config/dev-server.js';

const { container } = webpack;
const { ModuleFederationPlugin } = container;

export default {
    entry: './src/index.tsx',
    mode: 'development',
    devServer: {
        port: DEV_SERVER_CONFIG.PORT,
        historyApiFallback: DEV_SERVER_CONFIG.HISTORY_API_FALLBACK
    },
    output: {
        publicPath: 'auto',
        path: path.resolve('./dist'),
        clean: true
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js']
    },
    module: {
        rules: [
            { test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ },
            { test: /\.css$/, use: ['style-loader', 'css-loader'] },
            { test: /\.s[ac]ss$/i, use: ['style-loader', 'css-loader', 'sass-loader'] }
        ]
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'mfe_navbar',
            filename: 'remoteEntry.js',
            exposes: { './Navbar': './src/bootstrap.tsx' },
            shared: {
                react: { singleton: true, strictVersion: true },
                'react-dom': { singleton: true, strictVersion: true },
                '@reduxjs/toolkit': { singleton: true, strictVersion: true },
                'react-redux': { singleton: true, strictVersion: true }
            }
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html'
        })
    ]
};
