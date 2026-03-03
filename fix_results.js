const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const resultsFile = path.join(dir, 'results.html');
const indexFile = path.join(dir, 'index.html');

let resultsContent = fs.readFileSync(resultsFile, 'utf8');
const indexContent = fs.readFileSync(indexFile, 'utf8');

const topBarRegex = /<!-- ٹاپ یوٹلیٹی بار -->[\s\S]*?<!-- نیویگیشن -->/;
const topBarMatch = indexContent.match(topBarRegex);

if (topBarMatch && !resultsContent.includes('<!-- ٹاپ یوٹلیٹی بار -->')) {
    const navbarStartIdx = resultsContent.indexOf('<!-- نیویگیشن -->');
    if (navbarStartIdx !== -1) {

        let topBarHTML = topBarMatch[0].replace('<!-- نیویگیشن -->', '') + '\n    ';

        resultsContent = resultsContent.substring(0, navbarStartIdx) + topBarHTML + resultsContent.substring(navbarStartIdx);

        fs.writeFileSync(resultsFile, resultsContent, 'utf8');
        console.log("Successfully added the Top Bar to results.html.");
    } else {
        console.log("Could not find <!-- نیویگیشن --> in results.html");
    }
} else {
    console.log("Top bar match failed or already exists.");
}
