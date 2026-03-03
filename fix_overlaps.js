const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(fileName => {
    const filePath = path.join(dir, fileName);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix .admission-banner
    if (content.match(/\.admission-banner\s*{/)) {
        if (!content.match(/\.admission-banner\s*{[^}]*?margin-top:/)) {
            content = content.replace(/\.admission-banner\s*{/, '.admission-banner {\n            margin-top: 106px;');
            modified = true;
        } else {
            content = content.replace(/(\.admission-banner\s*{[^}]*?margin-top:\s*)[^;]+;/, '$1106px;');
            modified = true;
        }
    }

    // Fix .ticker-bar
    if (content.match(/\.ticker-bar\s*{/)) {
        if (!content.match(/\.ticker-bar\s*{[^}]*?margin-top:/)) {
            content = content.replace(/\.ticker-bar\s*{/, '.ticker-bar {\n            margin-top: 106px;');
            modified = true;
        } else {
            content = content.replace(/(\.ticker-bar\s*{[^}]*?margin-top:\s*)[^;]+;/, '$1106px;');
            modified = true;
        }
    }

    // Fix .news-ticker
    if (content.match(/\.news-ticker\s*{/)) {
        if (!content.match(/\.news-ticker\s*{[^}]*?margin-top:/)) {
            content = content.replace(/\.news-ticker\s*{/, '.news-ticker {\n            margin-top: 106px;');
            modified = true;
        } else {
            content = content.replace(/(\.news-ticker\s*{[^}]*?margin-top:\s*)[^;]+;/, '$1106px;');
            modified = true;
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated margins in ${fileName}`);
    }
});
