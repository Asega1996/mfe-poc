import path from 'path';
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import webpack from 'webpack';
import { DEV_SERVER_CONFIG } from './config/dev-server.js';

const { container } = webpack;
const { ModuleFederationPlugin } = container;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    mode: 'development',
    entry: './src/bootstrap.ts',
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
        extensions: ['.ts', '.js', '.jsx', '.tsx']
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                loader: 'ts-loader',
                exclude: /node_modules/,
                options: { appendTsSuffixTo: [/\.vue$/] }
            },
            {
                test: /\.(js|jsx)$/,
                loader: 'babel-loader',
                exclude: /node_modules/
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html'
        }),
        new ModuleFederationPlugin({
            name: 'host',
            remotes: {
                mfe_navbar: 'mfe_navbar@http://localhost:3001/remoteEntry.js',
                mfe_dashboard: 'mfe_dashboard@http://localhost:3002/remoteEntry.js'
            },
            shared: {
                react: { singleton: true, strictVersion: true },
                'react-dom': { singleton: true, strictVersion: true },
                vue: { singleton: true, strictVersion: true },
                'react-redux': { singleton: true, strictVersion: true },
            }
        })
    ]
};
