const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(fileName => {
    const filePath = path.join(dir, fileName);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    const targetClasses = ['admission-banner', 'ticker-bar', 'news-ticker'];

    targetClasses.forEach(cls => {
        // Desktop margin
        // We do a global replace in case there are multiple matches or it spans multiple lines weirdly
        // Use a function to ensure we only replace the number
        const desktopRegex = new RegExp(`(\\.${cls}\\s*{[^}]*?margin-top:\\s*)106px`, 'g');
        if (content.match(desktopRegex)) {
            content = content.replace(desktopRegex, '$1126px');
            modified = true;
        }

        // Mobile margin
        const mobileRegex = new RegExp(`(\\.${cls}\\s*{[^}]*?margin-top:\\s*)60px`, 'g');
        if (content.match(mobileRegex)) {
            content = content.replace(mobileRegex, '$180px');
            modified = true;
        }
    });

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated gap in ${fileName}`);
    }
});
