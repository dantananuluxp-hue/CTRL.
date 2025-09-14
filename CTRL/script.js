$(document).ready(function(){

    // --- 1. จัดการ Active State ตอนคลิกเมนูหลัก ---
    // ส่วนนี้จะทำงานร่วมกับโค้ด scroll ด้านล่าง
    $('.main-nav a').on('click', function() {
        // ไม่ต้องทำอะไรซับซ้อนที่นี่ เพราะ CSS smooth scroll จะจัดการการเลื่อน
        // และโค้ด scroll ด้านล่างจะจัดการ active state ให้เอง
    });

    // --- 2. จัดการ Active State ตอนเลื่อน scroll หน้าจอ ---
    $(window).on('scroll', function() {
        let currentPos = $(window).scrollTop();

        $('.page-section').each(function() {
            // -200 เพื่อให้ active เร็วขึ้น และเผื่อความสูงของ header
            let sectionTop = $(this).offset().top - 200;
            let sectionId = $(this).attr('id');

            if (currentPos >= sectionTop) {
                $('.main-nav a').removeClass('active');
                // หาลิงก์ที่มี href ชี้ไปที่ section ปัจจุบันแล้ว active
                $('.main-nav a[href="#' + sectionId + '"]').addClass('active');
            }
        });
    });


    // =============================================
    // ★★★ โค้ดใหม่สำหรับหน้า Product เริ่มตรงนี้ ★★★
    // =============================================

    // --- 3. จัดการ Brand Filter ---
    $('.brand-filter').on('click', function(e) {
        e.preventDefault(); // ป้องกันการ refresh หน้าเว็บของแท็ก <a>

        // --- ส่วนจัดการไฮไลท์ (active state) ---
        // เอากรอบหรือสไตล์ active ออกจากฟิลเตอร์ทุกอันก่อน
        $('.brand-filter').removeClass('active');
        // แล้วค่อยเพิ่ม active ให้กับอันที่เราเพิ่งคลิก
        $(this).addClass('active');

        // --- ส่วนการกรองสินค้า ---
        // อ่านค่า brand จาก data-brand attribute ที่เราใส่ไว้ใน HTML
        let selectedBrand = $(this).data('brand');

        if (selectedBrand === 'all') {
            // ถ้าคลิก "ดูทั้งหมด" (ที่มี data-brand="all")
            // ให้แสดงสินค้าทุกชิ้นแบบค่อยๆ ปรากฏขึ้นมา
            $('.product-card').fadeIn(300); // 300 คือความเร็ว (0.3 วินาที)
        } else {
            // ถ้าเลือกแบรนด์อื่นๆ
            $('.product-card').fadeOut(150, function() {
                // ซ่อนการ์ดสินค้าทุกชิ้นก่อน
                // แล้วค่อยแสดงเฉพาะการ์ดที่มี data-brand ตรงกับที่เราเลือก
                $('.product-card[data-brand="' + selectedBrand + '"]').fadeIn(300);
            });
        }
    });


    // --- 4. จัดการปุ่ม "ดูทั้งหมด" (Load More) ---
    $('#load-more-btn').on('click', function() {
        // เลือกการ์ดสินค้าทุกใบที่กำลังถูกซ่อนอยู่ (:hidden)
        // แล้วสั่งให้ค่อยๆ สไลด์ลงมาแสดงผล
        $('.product-card:hidden').slideDown(400); 
        
        // ซ่อนปุ่ม "ดูทั้งหมด" หลังจากกดแล้ว เพราะเราแสดงสินค้าทั้งหมดแล้ว
        $(this).fadeOut(400);
    });

});

 // --- 5. Initial Product Filter on Page Load ---
    // โค้ดส่วนนี้จะทำงานแค่ครั้งเดียว ตอนที่หน้าเว็บโหลดเสร็จ
    $(function() {
        // หาฟิลเตอร์ (รูปภาพ) ที่อยู่ใน div ที่มี class 'active' อยู่แล้ว
        const initialFilter = $('.brand-logo-filter.active .brand-filter');
        
        // เช็คว่าเจอหรือไม่
        if (initialFilter.length > 0) {
            // ถ้าเจอ ให้ทำเหมือนว่ามีคน "คลิก" ที่ฟิลเตอร์นั้น
            // เพื่อเรียกใช้โค้ดกรองสินค้าที่เราเขียนไว้แล้ว
            initialFilter.trigger('click');
        }
    });
 // ปิด $(document).ready