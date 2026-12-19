import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { rspack } from "@rspack/core";
import { verifyMobileAudioSafety } from "./check_mobile_audio.mjs";

verifyMobileAudioSafety();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "build");
const PUBLIC_SRC = path.join(ROOT, "public");
const PUBLIC_DST = path.join(OUT_DIR, "public");

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const compiler = rspack({
  mode: "production",
  context: ROOT,
  entry: {
    main: path.join(ROOT, "src", "web", "main.tsx"),
  },
  output: {
    path: OUT_DIR,
    filename: "assets/[name].[contenthash:8].js",
    chunkFilename: "assets/[name].[contenthash:8].chunk.js",
    publicPath: "./",
    clean: false,
  },
  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
  },
  experiments: {
    css: true,
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        loader: "builtin:swc-loader",
        options: {
          jsc: {
            parser: {
              syntax: "typescript",
              tsx: true,
            },
            transform: {
              react: {
                runtime: "automatic",
              },
            },
          },
        },
      },
      {
        test: /\.css$/,
        type: "css",
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: path.join(ROOT, "src", "web", "index.html"),
      filename: "index.html",
    }),
  ],
  performance: {
    hints: false,
  },
});

compiler.run((err, stats) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  if (stats && stats.hasErrors()) {
    console.error(stats.toString({ colors: true, errors: true }));
    process.exit(1);
  }
  fs.cpSync(PUBLIC_SRC, PUBLIC_DST, { recursive: true });
  // Prevent GitHub Pages Jekyll processing so all directories load cleanly
  fs.writeFileSync(path.join(OUT_DIR, ".nojekyll"), "");
  console.log(stats ? stats.toString({ colors: true, chunks: false, modules: false, assets: false }) : "Built.");
  console.log(`Web player built at ${OUT_DIR}`);
  compiler.close((closeErr) => {
    if (closeErr) {
      console.error(closeErr);
      process.exit(1);
    }
  });
});
