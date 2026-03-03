const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(fileName => {
    const filePath = path.join(dir, fileName);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // 1. Fix .navbar top: 0 in @media (max-width: 768px) or max-width:768px
    const mediaRegex = /@media\s*\(\s*max-width\s*:\s*768px\s*\)\s*{([\s\S]*?)(?=\n\s*}|@media)/;
    const mediaMatch = content.match(mediaRegex);

    if (mediaMatch) {
        let mediaContent = mediaMatch[1];

        // Find .navbar and add top: 0
        if (mediaContent.match(/\.navbar\s*{/)) {
            if (!mediaContent.match(/\.navbar\s*{[^}]*?top:\s*0/)) {
                let newMediaContent = mediaContent.replace(/(\.navbar\s*{)/, '$1\n                top: 0;');
                content = content.replace(mediaContent, newMediaContent);
                mediaContent = newMediaContent; // update for next replacements
                modified = true;
            }
        } else {
            // If .navbar is not inside the media query, add it
            let newMediaContent = mediaContent + '\n            .navbar {\n                top: 0;\n            }\n';
            content = content.replace(mediaContent, newMediaContent);
            mediaContent = newMediaContent;
            modified = true;
        }

        // 2. Adjust margin-tops to 60px for banners on mobile
        const fixMargin = (className) => {
            // Check if class exists in the file globally
            if (content.match(new RegExp(`\\.${className}\\s*{`))) {
                if (mediaContent.match(new RegExp(`\\.${className}\\s*{`))) {
                    if (!mediaContent.match(new RegExp(`\\.${className}\\s*{[^}]*?margin-top:`))) {
                        mediaContent = mediaContent.replace(new RegExp(`(\\.${className}\\s*{)`), `$1\n                margin-top: 60px;`);
                        modified = true;
                    } else {
                        mediaContent = mediaContent.replace(new RegExp(`(\\.${className}\\s*{[^}]*?margin-top:\\s*)[^;]+;`), `$160px;`);
                        modified = true;
                    }
                } else {
                    mediaContent = mediaContent + `\n            .${className} {\n                margin-top: 60px;\n            }\n`;
                    modified = true;
                }
            }
        };

        fixMargin('admission-banner');
        fixMargin('ticker-bar');
        fixMargin('news-ticker');

        // Always apply mediaContent back if modified inside this block
        if (modified) {
            content = content.replace(mediaMatch[1], mediaContent);
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated mobile CSS in ${fileName}`);
    }
});
