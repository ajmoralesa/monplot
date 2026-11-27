// Wraps the page fragment (index.html, also published as a Claude artifact) into a standalone document for GitHub Pages.
import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
const src = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const head = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Monplot">
<meta name="theme-color" content="#f2f4fc" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15152c" media="(prefers-color-scheme: dark)">
<style>:root{color-scheme:light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
`;
mkdirSync(new URL("./docs/", import.meta.url), {recursive: true});
writeFileSync(new URL("./docs/index.html", import.meta.url), head + src + "\n</body>\n</html>\n");
console.log("built docs/index.html");
