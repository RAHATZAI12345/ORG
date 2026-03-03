const fs = require('fs');
let content = fs.readFileSync('c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge\\\\gallery.html', 'utf8');

let startIdx = content.indexOf('<!-- ══════════════════════════════════════════\n     🦸 پیج ہیرو');
if (startIdx === -1) {
    startIdx = content.indexOf('<!-- ══════════════════════════════════════════\r\n     🦸 پیج ہیرو');
}

let endIdx = content.indexOf('<!-- نوٹیفکیشن ٹکر -->');
if (endIdx === -1) {
    console.log("End marker not found");
    process.exit(1);
}

if (startIdx !== -1 && endIdx !== -1) {
    let newContent = `    <!-- ══════════════════════════════════════════
     🖼️ پیج ہیرو
     ══════════════════════════════════════════ -->
    <section class="page-hero">
        <div class="hero-bg-orb orb-1"></div>
        <div class="hero-bg-orb orb-2"></div>
        <div class="hero-grid"></div>

        <div class="breadcrumb">
            <a href="index.html">ہوم</a>
            <span class="sep">›</span>
            <span>گیلری</span>
        </div>

        <h1>
            <span class="gradient-text">اسکول کی جھلکیاں</span><br>
            اور یادگار لمحات
        </h1>

        <p>
            اوریجن آف نالج انسٹیٹیوٹ کی سرگرمیوں، تقریبات اور مقابلوں کی تصاویر اور ویڈیوز دیکھیں۔
        </p>
    </section>

    <!-- ══════════════════════════════════════════
     📸 گیلری فلٹرز اور گرڈ
     ══════════════════════════════════════════ -->
    <section class="section">
        <div class="section-header center reveal">
            <div class="section-label">میڈیا گیلری</div>
            <h2 class="section-title">تصاویر اور ویڈیوز</h2>
            <p class="section-desc">مختلف تقریبات اور سرگرمیوں کی جھلکیاں</p>
        </div>

        <!-- گیلری فلٹرز -->
        <div class="gallery-filters reveal" style="display: flex; justify-content: center; gap: 15px; margin-bottom: 40px; flex-wrap: wrap;">
            <button class="btn-primary" style="padding: 10px 24px; border-radius: 30px;">سب دیکھیں</button>
            <button class="btn-secondary" style="padding: 10px 24px; border-radius: 30px;">کھیل اور سپورٹس</button>
            <button class="btn-secondary" style="padding: 10px 24px; border-radius: 30px;">سائنس فیئر</button>
            <button class="btn-secondary" style="padding: 10px 24px; border-radius: 30px;">تقسیم انعامات</button>
            <button class="btn-secondary" style="padding: 10px 24px; border-radius: 30px;">ویڈیوز</button>
        </div>

        <style>
            .full-gallery-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                gap: 20px;
                max-width: 1300px;
                margin: 0 auto;
                padding: 0 24px;
            }
            .gallery-media-item {
                position: relative;
                border-radius: var(--radius-lg);
                overflow: hidden;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                border: 1px solid var(--border-subtle);
                cursor: pointer;
                transition: var(--transition-fast);
            }
            .gallery-media-item:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 30px rgba(99, 102, 241, 0.4);
                border-color: var(--accent);
            }
            .gallery-media-item img {
                width: 100%;
                height: 250px;
                object-fit: cover;
                transition: transform 0.5s;
            }
            .gallery-media-item:hover img {
                transform: scale(1.05);
            }
            .gallery-overlay {
                position: absolute;
                inset: 0;
                background: linear-gradient(to top, rgba(0,0,0,0.8), transparent 50%, rgba(99,102,241,0.2));
                opacity: 0;
                transition: var(--transition-fast);
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                padding: 20px;
                color: white;
            }
            .gallery-media-item:hover .gallery-overlay {
                opacity: 1;
            }
            .gallery-title {
                font-size: 1.1rem;
                font-weight: 600;
                margin-bottom: 5px;
                transform: translateY(10px);
                transition: transform 0.3s;
            }
            .gallery-media-item:hover .gallery-title {
                transform: translateY(0);
            }
            .video-marker {
                position: absolute;
                top: 50%; left: 50%;
                transform: translate(-50%, -50%);
                width: 60px; height: 60px;
                background: var(--gradient-1);
                border-radius: 50%;
                display: flex; align-items: center; justify-content: center;
                color: white; font-size: 1.5rem;
                box-shadow: 0 4px 15px rgba(0,0,0,0.5);
                opacity: 0.9;
                transition: transform 0.3s;
            }
            .gallery-media-item:hover .video-marker {
                transform: translate(-50%, -50%) scale(1.1);
            }
        </style>

        <div class="full-gallery-grid reveal delay-1">
            <!-- Photo 1 -->
            <div class="gallery-media-item">
                <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="سائنس ایگزیبیشن">
                <div class="gallery-overlay">
                    <div class="gallery-title">سائنس ایگزیبیشن 2025</div>
                </div>
            </div>

            <!-- Photo 2 -->
            <div class="gallery-media-item">
                <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="کلاس روم کی سرگرمی">
                <div class="gallery-overlay">
                    <div class="gallery-title">کلاس روم ایکٹیویٹی</div>
                </div>
            </div>

            <!-- Video 1 -->
            <div class="gallery-media-item video-item">
                <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="اسپورٹس گالا">
                <div class="video-marker">▶</div>
                <div class="gallery-overlay">
                    <div class="gallery-title">سالانہ اسپورٹس گالا جھلکیاں (ویڈیو)</div>
                </div>
            </div>

            <!-- Photo 4 -->
            <div class="gallery-media-item">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="انعامات کی تقریب">
                <div class="gallery-overlay">
                    <div class="gallery-title">سالانہ تقریب تقسیم انعامات</div>
                </div>
            </div>

            <!-- Photo 5 -->
            <div class="gallery-media-item">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="لائبریری">
                <div class="gallery-overlay">
                    <div class="gallery-title">مرکزی لائبریری کا دورہ</div>
                </div>
            </div>

            <!-- Video 2 -->
            <div class="gallery-media-item video-item">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="طالبات کا پراجیکٹ">
                <div class="video-marker">▶</div>
                <div class="gallery-overlay">
                    <div class="gallery-title">طالبات کا روبوٹکس پراجیکٹ (ویڈیو)</div>
                </div>
            </div>
            
            <!-- Photo 7 -->
            <div class="gallery-media-item">
                <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="یوم آزادی">
                <div class="gallery-overlay">
                    <div class="gallery-title">یوم آزادی کی تقریب</div>
                </div>
            </div>
            
            <!-- Photo 8 -->
            <div class="gallery-media-item">
                <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="اساتذہ کی ٹریننگ">
                <div class="gallery-overlay">
                    <div class="gallery-title">اساتذہ کی جدید ٹریننگ ورکشاپ</div>
                </div>
            </div>
            
            <!-- Photo 9 -->
            <div class="gallery-media-item">
                <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="کمپیوٹر لیب">
                <div class="gallery-overlay">
                    <div class="gallery-title">جدید کمپیوٹر لیب پریکٹیکلز</div>
                </div>
            </div>
        </div>
        
        <div class="section-footer reveal" style="text-align: center; margin-top: 50px;">
            <button class="btn-primary" style="padding: 14px 30px;">مزید لوڈ کریں ↓</button>
        </div>
    </section>

`;

    let finalContent = content.substring(0, startIdx) + newContent + content.substring(endIdx);

    finalContent = finalContent.replace('<li><a href="about.html" class="active">ہمارے بارے میں</a></li>', '<li><a href="about.html">ہمارے بارے میں</a></li>');
    finalContent = finalContent.replace('<li><a href="gallery.html">گیلری</a></li>', '<li><a href="gallery.html" class="active">گیلری</a></li>');

    finalContent = finalContent.replace('<title>ہمارے بارے میں | اوریجن آف نالج انسٹیٹیوٹ</title>', '<title>میڈیا گیلری | اوریجن آف نالج انسٹیٹیوٹ</title>');

    fs.writeFileSync('c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge\\\\gallery.html', finalContent);
    console.log("Success! File replaced.");
} else {
    console.log("Start: " + startIdx + ", End: " + endIdx);
}
