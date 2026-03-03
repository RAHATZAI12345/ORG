const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const filesToUpdate = ['about.html', 'academics.html', 'contact.html', 'downloads.html', 'facilities.html', 'faculty.html', 'gallery.html', 'login.html', 'results.html', 'news.html'];

filesToUpdate.forEach(fileName => {
    const filePath = path.join(dir, fileName);
    if (!fs.existsSync(filePath)) return;

    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Find the .navbar css block
    // We expect it to have "top: 0" inside ".navbar { ... }"
    // and we want to change it to "top: 36px"
    const navbarRegex = /\.navbar\s*{[^}]*?top:\s*0;[^}]*?}/;
    const navbarMatch = content.match(navbarRegex);

    if (navbarMatch) {
        let newNavbarCSS = navbarMatch[0].replace(/top:\s*0;/, 'top: 36px;');
        content = content.replace(navbarMatch[0], newNavbarCSS);
        modified = true;
    }

    // Find .navbar.scrolled block to ensure it has top: 0
    const navbarScrolledRegex = /\.navbar\.scrolled\s*{/;
    if (content.match(navbarScrolledRegex) && modified) {
        // Just inject top: 0 if it doesn't have it
        if (!content.match(/\.navbar\.scrolled\s*{[^}]*?top:\s*0;[^}]*?}/)) {
            content = content.replace(/\.navbar\.scrolled\s*{/, '.navbar.scrolled {\n            top: 0;');
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated navbar CSS in ${fileName}`);
    }
});
