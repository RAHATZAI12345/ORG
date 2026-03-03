const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const links = [
    { href: 'index.html', text: 'ہوم', mobileIcon: '🏠' },
    { href: 'about.html', text: 'ہمارے بارے میں', mobileIcon: '📖' },
    { href: 'admissions.html', text: 'داخلے', mobileIcon: '📝' },
    { href: 'academics.html', text: 'تعلیمی پروگرام', mobileIcon: '🎓' },
    { href: 'faculty.html', text: 'اساتذہ', mobileIcon: '👨‍🏫' },
    { href: 'facilities.html', text: 'سہولیات', mobileIcon: '🏊' },
    { href: 'gallery.html', text: 'گیلری', mobileIcon: '🖼️' },
    { href: 'news.html', text: 'خبریں', mobileIcon: '📰' },
    { href: 'results.html', text: 'نتائج', mobileIcon: '🏆' },
    { href: 'contact.html', text: 'رابطہ', mobileIcon: '📞' }
];

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // 1. Update <ul class="nav-center">
    let navCenterRegex = /<ul class="nav-center">[\s\S]*?<\/ul>/;
    let newNavCenter = '<ul class="nav-center">\n';
    links.forEach(link => {
        let isActive = (file === link.href) ? ' class="active"' : '';
        newNavCenter += `            <li><a href="${link.href}"${isActive}>${link.text}</a></li>\n`;
    });
    newNavCenter += '        </ul>';
    content = content.replace(navCenterRegex, newNavCenter);

    // 2. Update mobile menu
    let mobileMenuRegex = /<div class="mobile-menu" id="mobileMenu">[\s\S]*?<\/div>/;
    let newMobileMenu = '<div class="mobile-menu" id="mobileMenu">\n        <button class="mobile-menu-close" id="menuClose">✕</button>\n';
    links.forEach(link => {
        // Mobile menu didn't have active classes generally, but we'll leave it out for mobile to match previous style except if we explicitly want it.
        // Actually the previous structure didn't use active for mobile, so let's omit it for a cleaner look.
        newMobileMenu += `        <a href="${link.href}">${link.mobileIcon} ${link.text}</a>\n`;
    });
    newMobileMenu += '        <a href="login.html" style="color:var(--accent-light);">🔐 لاگ ان</a>\n    </div>';

    content = content.replace(mobileMenuRegex, newMobileMenu);

    fs.writeFileSync(path.join(dir, file), content, 'utf8');
});
console.log("Updated navigation in all HTML files.");
