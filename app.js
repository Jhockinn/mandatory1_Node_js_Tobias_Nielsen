import express from 'express';
import {frontpagePage, loopMethodsPage, terminalTechPage, exportImportPage, timePage } from './utils/pagesUtil.js';

const app = express();
app.use(express.static("public"));

// =================== PAGES =======================


app.get("/", (req, res) => {
    res.send(frontpagePage);
})

app.get("/loop_methods", (req, res) => {
    res.send(loopMethodsPage);
})

app.get("/terminal_tech", (req, res) => {
    res.send(terminalTechPage)
})

app.get("/export_import", (req, res) => {
    res.send(exportImportPage)
})

app.get("/time_fetch", (req, res) => {
    res.send(timePage)
})

const PORT = Number(process.env.PORT) || 8080;
app.listen(PORT, () => {
    console.log('Server is running on port:', PORT);
})

