import fs from 'fs';

export function readPage(path) {
  return fs.readFileSync(path).toString();
}

export function constructPage(pageContent, options = {}) {
  const header = readPage("./public/components/header/header.html");
  const footer = readPage("./public/components/footer/footer.html");

  return header.replace('$$TAB_TITLE$$', options.tabTitle || "Node.js Docs")
               .replace('$$CSS_LINKS', options.cssLinks || "")
         + pageContent
         + footer;
}
