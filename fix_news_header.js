const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const newsFile = path.join(dir, 'news.html');
const indexFile = path.join(dir, 'index.html');

let newsContent = fs.readFileSync(newsFile, 'utf8');
const indexContent = fs.readFileSync(indexFile, 'utf8');

// 1. Extract standard components from index.html
const extractComponent = (content, startStr, endStr) => {
    const startIdx = content.indexOf(startStr);
    const endIdx = content.indexOf(endStr, startIdx);
    if (startIdx !== -1 && endIdx !== -1) {
        return content.substring(startIdx, endIdx + endStr.length);
    }
    return null;
};

const standardMobileMenu = extractComponent(indexContent, '<!-- موبائل مینیو -->', '</div>');
const topBarRegex = /<!-- ٹاپ یوٹلیٹی بار -->[\s\S]*?<!-- نیویگیشن -->/;
const topBarMatch = indexContent.match(topBarRegex);

const navbarRegex = /<!-- نیویگیشن -->[\s\S]*?<\/nav>/;
const navbarMatch = indexContent.match(navbarRegex);

const headStylesRegex = /<style>[\s\S]*?<\/style>/;
const headStylesMatch = indexContent.match(headStylesRegex);


// Extract news specific css
const newsSpecificCssStart = newsContent.indexOf('/* ============================================ */');
const newsSpecificCssEnd = newsContent.indexOf('</style>', newsSpecificCssStart);
let newsSpecificCss = '';
if (newsSpecificCssStart !== -1 && newsSpecificCssEnd !== -1) {
    newsSpecificCss = newsContent.substring(newsSpecificCssStart, newsSpecificCssEnd);
}

// 2. Replace in news.html
if (topBarMatch && navbarMatch && headStylesMatch) {

    // Replace styles
    // First, let's remove existing navbar and related styles from news.html? Not strictly necessary if we just replace the whole <style> block, but we want to retain news specific css.
    let newStyles = headStylesMatch[0].replace('</style>', '\n        ' + newsSpecificCss + '\n    </style>');
    newsContent = newsContent.replace(/<style>[\s\S]*?<\/style>/, newStyles);

    // Find the body start
    const bodyStartIdx = newsContent.indexOf('<body>');
    // In news.html, the hero section starts with <!-- --- ہیرو سیکشن --- -->
    let heroStartIdx = newsContent.indexOf('<!-- --- ہیرو سیکشن --- -->');
    if (heroStartIdx === -1) {
        // Fallback or exact match
        heroStartIdx = newsContent.indexOf('<div class="hero">');
        if (heroStartIdx === -1) {
            heroStartIdx = newsContent.indexOf('<section class="hero');
        }
    }

    if (bodyStartIdx !== -1 && heroStartIdx !== -1) {

        // Remove existing mobile menu btn if it exists
        // Actually we will just replace everything from <body> to hero start

        let newBodyStart = `<body>

    <!-- کسٹم کرسر ایلیمنٹس -->
    <div class="custom-cursor-dot" id="cursorDot"></div>
    <div class="custom-cursor-outline" id="cursorOutline"></div>

    <!-- سکرول پروگریس بار -->
    <div class="scroll-progress" id="scrollProgress"></div>

`;
        newBodyStart += standardMobileMenu + '\n\n    ';
        newBodyStart += topBarMatch[0].replace('<!-- نیویگیشن -->', '') + '\n';

        // Fix active class in navbar for news.html
        let navbarContent = navbarMatch[0];
        navbarContent = navbarContent.replace('class="active"', ''); // remove from index
        navbarContent = navbarContent.replace('href="news.html"', 'href="news.html" class="active"'); // add to news

        newBodyStart += navbarContent + '\n\n    ';

        // Inject news ticker if required? The user has it in index.html, we should also include it if it's part of the global.
        const newsTickerRegex = /<!-- نیوز ٹکر -->[\s\S]*?<\/div>\r?\n    <\/div>/;
        const newsTickerMatch = indexContent.match(newsTickerRegex);
        if (newsTickerMatch) {
            // Let's hold off on the news ticker in news.html itself unless necessary.
            // Actually, the user's index has a news ticker. We probably want it globally too? Let's add it.
            newBodyStart += newsTickerMatch[0] + '\n\n    ';
        }

        // Wait, news.html ALREADY has a news ticker specific to it (breaking news). Let's see if we should keep the breaking news ticker or replace it.
        // User said: "اسان طریقہ یہی ہے کہ نیوز والی فائل کے لیے اپ ایک ماسٹر پٹ لکھ کر اس میں جاری کر دیں کہ وہ اپنے سیٹ اپ کلر وغیرہ میں تو وہ بقیہ کی طرح ہیں لیکن اوپر جو ڈیش بورڈ میں ہیڈر اتا ہے جہاں لکھائی ہوتی ہے اس میں وہ تھوڑا سا فرق ا رہا ہے تو اپ پہلے دیکھ لیں جن جن چیزوں میں فرق ا رہا ہو اس کو بقیہ کے ساتھ یکساں کر دیں"
        // This means we should just replace everything from <body> up to <main> or hero.

        newsContent = newsContent.substring(0, bodyStartIdx) + newBodyStart + newsContent.substring(heroStartIdx);

        fs.writeFileSync(newsFile, newsContent, 'utf8');
        console.log("Successfully updated news.html structure to match master design.");
    } else {
        console.log("Could not find body or hero section in news.html");
        console.log("bodyStartIdx: " + bodyStartIdx);
        console.log("heroStartIdx: " + heroStartIdx);
    }
} else {
    console.log("Could not extract components from index.html");
}
