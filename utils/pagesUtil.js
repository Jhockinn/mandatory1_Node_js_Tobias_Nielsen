import { readPage, constructPage } from './templatingEngine.js';

export const frontpagePage = constructPage(
  readPage("./public/pages/frontend/index.html"), 
  {
    tabTitle: "Node.js Docs"
  }
);

export const loopMethodsPage = constructPage(
  readPage("./public/pages/loop_methods/loop_methods.html"),
  {
    tabTitle: "Loop Methods",
    cssLinks: `<link rel="stylesheet" href="/pages/loop_methods/loop_methods.css">`
  }  
);

export const terminalTechPage = constructPage(
  readPage("./public/pages/terminal_tech/terminal_tech.html"),
  {
    tabTitle: "Terminal Techniques"
  }
);

export const exportImportPage = constructPage(
  readPage("./public/pages/export_import/export_import.html"),
  {
    tabTitle: "Export and Import"
  }
)
export const timePage = constructPage(
  readPage("./public/pages/time_fetch/time_fetch.html"),
  {
    tabTitle: "Time_Date"
  }
)