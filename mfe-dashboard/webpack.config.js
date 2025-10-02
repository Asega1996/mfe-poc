import path from 'path';
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import webpack from 'webpack';
import { VueLoaderPlugin } from 'vue-loader';
import { DEV_SERVER_CONFIG } from './config/dev-server.js';

const { container } = webpack;
const { ModuleFederationPlugin } = container;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    mode: 'development',
    entry: './src/main.ts',
    output: {
        publicPath: 'auto',
        path: path.resolve(__dirname, 'dist'),
        clean: true
    },
    devServer: {
        port: DEV_SERVER_CONFIG.PORT,
        historyApiFallback: DEV_SERVER_CONFIG.HISTORY_API_FALLBACK
    },
    resolve: {
        extensions: ['.ts', '.js', '.vue'],
        alias: {
            vue$: 'vue/dist/vue.runtime.esm-bundler.js',
            '@': path.resolve(__dirname, 'src'),
        }
    },
    module: {
        rules: [
            { test: /\.vue$/, loader: 'vue-loader' },
            {
                test: /\.ts$/,
                loader: 'ts-loader',
                exclude: /node_modules/,
                options: { appendTsSuffixTo: [/\.vue$/] }
            },
            {
                test: /\.scss$/,
                use: ['style-loader', 'css-loader', 'sass-loader'],
            },
            {
                test: /\.(png|jpe?g|gif|svg)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'assets/[name][ext][query]'
                }
            },
        ]
    },
    plugins: [
        new VueLoaderPlugin(),
        new HtmlWebpackPlugin({
            template: './public/index.html'
        }),
        new ModuleFederationPlugin({
            name: 'mfe_dashboard',
            filename: 'remoteEntry.js',
            exposes: {
                './Dashboard': './src/bootstrap.ts'
            },
            shared: {
                vue: { singleton: true, strictVersion: true },
                '@reduxjs/toolkit': { singleton: true, strictVersion: true }
            }
        })
    ]
};