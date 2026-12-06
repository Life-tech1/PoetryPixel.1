/**
 * ============================================================================
 * POETRY PIXEL — PORTFOLIO DATA (ไฟล์เดียวจบสำหรับอัปเดตผลงานในอนาคต)
 * ============================================================================
 *
 * วิธีเพิ่มงานใหม่ (ง่ายมาก แค่ 1 บรรทัด):
 *   1. แปะลิงก์ YouTube / YouTube Shorts / Google Drive / TikTok หรือ path รูปใน assets/
 *      ไว้บนสุดของหมวดที่ต้องการได้เลย เช่น:
 *        "https://youtu.be/XXXXXXXXXXX",
 *
 *   2. หรือถ้าอยากใส่ชื่อเรื่อง/แท็กเอง (ไม่ใส่ก็ได้ ระบบตั้งให้อัตโนมัติ):
 *        { url: "https://youtu.be/...", title: "คลิปเปิดตัวสินค้า X", tag: "Commercial", featured: true },
 *
 *   3. กด git push — หน้าเว็บ GitHub Pages อัปเดตเองทันที!
 */

window.PORTFOLIO_CONFIG = {
  studio: {
    name: "Poetry Pixel",
    taglineTh: "Pixels That Speak Like Poetry",
    taglineEn: "Pixels That Speak Like Poetry",
    facebookUrl: "https://www.facebook.com/Poetry.Pixel1/",
    messengerUrl: "https://m.me/Poetry.Pixel1",
    // ถ้าอนาคตมี LINE OA หรือเบอร์โทร ค่อยมาเติมตรงนี้ ปุ่มจะโผล่ให้อัตโนมัติ
    lineUrl: "",
    showreelUrl: "https://youtu.be/7pFDqp_cQQY",
    availabilityTh: "พร้อมรับงานใหม่ในเดือนนี้",
    availabilityEn: "Available for new projects",
  },

  /**
   * ผลงานแนะนำที่โชว์เป็นค่าเริ่มต้น (สลับลำดับได้ตามใจ)
   * สามารถใส่ได้ทั้งลิงก์ตรงๆ หรือ object ที่มี title/tag/aspect
   */
  featured: [
    {
      url: "https://youtu.be/Znybs8YddeU",
      title: "Commercial Showreel Highlight",
      category: "commercial",
      tag: "Commercial",
      aspect: "16:9",
    },
    {
      url: "https://youtu.be/OpwSI3ov7NI",
      title: "Motion & Visual Identity",
      category: "motion",
      tag: "Motion",
      aspect: "16:9",
    },
    {
      url: "https://youtu.be/7pFDqp_cQQY",
      title: "Music Video Production",
      category: "film",
      tag: "Film & MV",
      aspect: "16:9",
    },
    {
      url: "https://youtu.be/a0-bkh5uixs",
      title: "Cinematic Music Video",
      category: "film",
      tag: "Film & MV",
      aspect: "16:9",
    },
    {
      url: "https://drive.google.com/file/d/1CplToRwLZYcD724TwQbyjJ4ys7QoiwVj/view?usp=sharing",
      title: "Clinic & Aesthetic Reels",
      category: "clinic",
      tag: "Clinic",
      aspect: "9:16",
    },
    {
      url: "https://youtube.com/shorts/EKR1n6uQu1Q",
      title: "High-Retention Short-Form",
      category: "shortform",
      tag: "Short-Form",
      aspect: "9:16",
    },
    {
      url: "https://youtu.be/LPFEhuNYmIA",
      title: "Vertical Campaign Edit",
      category: "shortform",
      tag: "Short-Form",
      aspect: "9:16",
    },
    {
      url: "https://drive.google.com/thumbnail?id=1-syw9UzN8-CDTWC8YtcMUKIlPy7K3oMM&sz=w1200",
      title: "Brand & Ads Graphic Key Visual",
      category: "graphics",
      tag: "Graphic",
      type: "image",
      aspect: "1:1",
    },
  ],

  /**
   * หมวดผลงานทั้งหมด — เพิ่มลิงก์ใหม่ไว้บรรทัดบนสุดของหมวดนั้นๆ ได้เลย
   */
  categories: [
    {
      id: "clinic",
      labelTh: "คลินิก",
      labelEn: "Clinic",
      descTh: "คลิปสั้นให้ความรู้ รีวิวเคส และสร้างความน่าเชื่อถือให้คลินิก",
      descEn: "Medical, aesthetic clinic reels and trust-building educational edits",
      defaultAspect: "9:16",
      items: [
        // Curated 8 cleanest 9:16 portrait clinic reels (5 + 3 visual grid)
        { url: "https://drive.google.com/file/d/1CplToRwLZYcD724TwQbyjJ4ys7QoiwVj/view?usp=sharing", title: "CLINIC REEL — Social Dopamine Loop", tag: "Clinic Education", curated: true },
        { url: "https://drive.google.com/file/d/1TsHnDmqbshK9KKnLZTSya36K-tHz-wkQ/view?usp=sharing", title: "CLINIC REEL — Cytokine Screening", tag: "Medical Expert", curated: true },
        { url: "https://drive.google.com/file/d/1XjLt-LB6GnsP1qUKKg3YpJukePidvGQU/view?usp=sharing", title: "CLINIC REEL — Cytokine Storm Explained", tag: "Clinic Education", curated: true },
        { url: "https://drive.google.com/file/d/1v6rxhWQBm-_LX_dEXEd9G4_Rcf2-p-6X/view?usp=sharing", title: "CLINIC REEL — Cellular Messaging", tag: "Medical Expert", curated: true },
        { url: "https://drive.google.com/file/d/1h1KPW7PAJv4YMjN57UtV1UqThNvC5V9i/view?usp=sharing", title: "CLINIC REEL — Hormone Cycle Insights", tag: "Women's Wellness", curated: true },
        { url: "https://drive.google.com/file/d/1bAEBWeIBZgYdcPsx0XkZ10h__CClWxvx/view?usp=sharing", title: "CLINIC REEL — Running & Heart Health", tag: "Health Warning", curated: true },
        { url: "https://drive.google.com/file/d/1A8zTiVIQBjVCpV7GwFPSFmnPIxRXUYhq/view?usp=sharing", title: "BANGKOK EYE CLINIC — Festive Intro", tag: "Clinic Branding", curated: true },
        { url: "https://drive.google.com/file/d/1uxtuvcVw21pA2Jb395M7h3JHzDE9WD5Z/view?usp=sharing", title: "BANGKOK EYE CLINIC — Slit Lamp Exam", tag: "Clinical Procedure", curated: true },
        // Archived 7 clinic reels -> Swiss Client Archive Index
        { url: "https://drive.google.com/file/d/1GTgGaRLDQg98HfQmad1a0FR_oAE8MBpU/view?usp=sharing", title: "CLINIC ARCHIVE — Immunotherapy Brief", tag: "Clinic Education", archive: true },
        { url: "https://drive.google.com/file/d/1Vo6z2Ds1irqGrdf5xSK5_SekhE3OhrNe/view?usp=sharing", title: "EYE CLINIC — Snow Glare Advisory", tag: "Optical Care", archive: true },
        { url: "https://drive.google.com/file/d/1gCiNURRGxi-glMbN-Js8xY-CpPOBv92_/view?usp=sharing", title: "WELLNESS — 4 Anti-Aging Beverages", tag: "Health Tips", archive: true },
        { url: "https://drive.google.com/file/d/1MBYTGe2EIt5mFpi-A6XbghzkoGye_0WA/view?usp=sharing", title: "AURA DOCTOR — Live Pillow Talk Q&A", tag: "Clinic Live", archive: true },
        { url: "https://drive.google.com/file/d/1tUBF5uRZcQ8pjEu1Xbut4u7CGtPCrqo2/view?usp=sharing", title: "DR. KHUN — Daily Consultation Story", tag: "Personal Brand", archive: true },
        { url: "https://drive.google.com/file/d/1lPpeQTXzTOpC-HzSjSEGy9F4ElJOr6LY/view?usp=sharing", title: "EYE CLINIC — Ocular Close-up Diagnosis", tag: "Case Review", archive: true },
        { url: "https://drive.google.com/file/d/1fKSk7K-lJE7T7F1uZCC3Kl7-L67Vjj22/view?usp=sharing", title: "HYDRO CLINIC — Mineral Hydration Panel", tag: "Wellness Briefing", aspect: "16:9", archive: true },
      ],
    },
    {
      id: "shortform",
      labelTh: "คลิปสั้น 9:16",
      labelEn: "Short-Form",
      descTh: "ตัดต่อกระชับ คุมจังหวะหยุดนิ้วโป้ง สำหรับ Reels, Shorts และ TikTok",
      descEn: "Fast-paced vertical edits engineered for retention on Reels, Shorts & TikTok",
      defaultAspect: "9:16",
      items: [
        // Row 1 — 5 Flagship Behance Multi-Cut Vertical Reels (Static Poster at rest -> Hover-to-Play WebP)
        { url: "assets/shorts/short_01.webp", poster: "assets/shorts/short_01_poster.jpg", title: "AUTHENTIC FLAVORS — Thai Culinary Reel", tag: "Food & Dining", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_02.webp", poster: "assets/shorts/short_02_poster.jpg", title: "WEEKEND VIBE — Ari Cafe Reel", tag: "F&B Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_03.webp", poster: "assets/shorts/short_03_poster.jpg", title: "MONO — Timeline & Edit Reel", tag: "Studio Edit", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_04.webp", poster: "assets/shorts/short_04_poster.jpg", title: "GLOW PROTOCOL — Clinic Skincare Reel", tag: "Clinic Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_05.webp", poster: "assets/shorts/short_05_poster.jpg", title: "MEGA FLASH 12.12 — Live Commerce Reel", tag: "E-Commerce", aspect: "9:16", type: "image" },
        // Row 2 — Sumi Grill 3-Reel Campaign Series
        { url: "assets/shorts/short_06.webp", poster: "assets/shorts/short_06_poster.jpg", title: "SUMI GRILL — Crafted to Delight", tag: "Restaurant Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_07.webp", poster: "assets/shorts/short_07_poster.jpg", title: "SUMI GRILL — Fire & Precision", tag: "Restaurant Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_08.webp", poster: "assets/shorts/short_08_poster.jpg", title: "SUMI GRILL — Every Detail Counts", tag: "Restaurant Reel", aspect: "9:16", type: "image" },
        // Row 3 — Curated 5 cleanest client product & lifestyle reels (verified studio aesthetics)
        { url: "https://youtube.com/shorts/TVIm8bYkTaE", title: "PROVAMED — Mirror Acne Skincare", tag: "Skincare Reel", curated: true },
        { url: "https://drive.google.com/file/d/1Bw9gd9U1zM5f-c_g8tiqC1L9_zlXVXl9/view", title: "CREATOR MIC — Studio Audio Review", tag: "Tech Gear", curated: true },
        { url: "https://drive.google.com/file/d/1gcDRS4EGI56z3uCiiD6-5LjCbWvwPqXO/view", title: "DESK SETUP — 7-in-1 Cleaning Kit", tag: "Product Demo", curated: true },
        { url: "https://drive.google.com/file/d/1PFht0iLXpMPuewLjCOi-ZATK-BfVud1z/view", title: "CHUBBY — Acne & Dark Spot Gel", tag: "Beauty Product", curated: true },
        { url: "https://drive.google.com/file/d/1AEZfYjzOsAPP0QrvPPCSr1dPW45Yri29/view", title: "CHUBBY — Oatmeal Anti-Acne Soap", tag: "Beauty Product", curated: true },
        // Archived 15 client short-form reels -> Swiss Client Archive Index (100% preserved)
        { url: "https://drive.google.com/file/d/1hvPs_kwEv993fikgC8mY_bZQ53Hch6HX/view?usp=sharing", title: "CLOUD STUDIO — Vertical Commercial Cut", tag: "Commercial Reel", archive: true },
        { url: "https://drive.google.com/file/d/1mFcs9ZVIWbDKvpBvInzVBIFjP3aL_FJc/view", title: "BRAND CAMPAIGN — Vertical Showcase #02", tag: "Brand Reel", archive: true },
        { url: "https://drive.google.com/file/d/131Ns-nw0yL0k8t_7MB0cqSvGSf79duiG/view?usp=sharing", title: "MOTION HOOK — Fast Paced Opener", tag: "Short-Form", archive: true },
        { url: "https://drive.google.com/file/d/1UQ9C9ol97r3J1AoRrFqgLlr59R1Rrx57/view?usp=sharing", title: "LIFEMOTION — Founder Talking Head #01", tag: "Talking Head", archive: true },
        { url: "https://youtube.com/shorts/EKR1n6uQu1Q", title: "BANGKOK EYE CLINIC — Optical Care Promo", tag: "Clinic Intro", archive: true },
        { url: "https://youtu.be/LPFEhuNYmIA", title: "SIAM CAMPUS — Street Challenge 2.7M", tag: "Street Interview", archive: true },
        { url: "https://youtube.com/shorts/71QC2dUJwO8", title: "NIGHT MARKET — Lifestyle Duo Feature", tag: "Lifestyle", archive: true },
        { url: "https://youtube.com/shorts/2PKldWa3a7c", title: "AMATA LAB — Vitamin B6 Explainer", tag: "Wellness Ad", archive: true },
        { url: "https://youtube.com/shorts/5nyjcpFhVJ4", title: "MAX SUPPLEMENT — Presenter Spotlight", tag: "Presenter Ad", archive: true },
        { url: "https://youtube.com/shorts/PVRuioNnGBA", title: "CLEANING PASTE — Stain Removal Demo", tag: "E-Commerce Ad", archive: true },
        { url: "https://youtube.com/shorts/qsnX7on2NoU", title: "JUVIE EXOGLOW — Travel Vlog Edit", tag: "Beauty Vlog", archive: true },
        { url: "https://youtube.com/shorts/Xbj_gYgSJfA", title: "LIFEMOTION — Retention Hook Cut #02", tag: "Talking Head", archive: true },
        { url: "https://drive.google.com/file/d/1XlY2PiMiPRKv_PVI1CDz1E0K4j6ycoCk/view", title: "BODY SCRUB — Macro Texture Shot #01", tag: "Product Texture", archive: true },
        { url: "https://drive.google.com/file/d/1JKrP8bd0MiVHuSbSISaR1BDA3OYELgH5/view", title: "BODY SCRUB — Macro Texture Shot #02", tag: "Product Texture", archive: true },
        { url: "https://drive.google.com/file/d/1jBjAo907zXcIu2rib9q4pMpMV07uJ-WH/view", title: "KAWAII STUDIO — Unboxing Parcel Edit", tag: "Unboxing", archive: true },
      ],
    },
    {
      id: "commercial",
      labelTh: "โฆษณา",
      labelEn: "Commercial",
      descTh: "วิดีโอโฆษณาและคอนเทนต์แบรนด์ที่เล่าเรื่องชัดและสร้างยอดขาย",
      descEn: "Brand commercials and campaign films built to convert attention into trust",
      defaultAspect: "16:9",
      items: [
        "https://youtu.be/Znybs8YddeU",
        "https://youtu.be/BP-v3Qacqkk",
        "https://youtu.be/ZefDXXIjz8g",
        "https://youtu.be/AQETlaYZiIY",
        "https://youtu.be/Vic8NoGLrDA",
        "https://youtu.be/1TR0l4mr0Rc",
        "https://youtu.be/3SmEJ2zJMV4",
        "https://youtu.be/7TEaiz9yt_Y",
        "https://youtu.be/awtQeg38xCE",
        "https://youtu.be/MElFZeqGNAY",
        "https://youtu.be/8Am5o_wBrFI",
      ],
    },
    {
      id: "film",
      labelTh: "หนัง & MV",
      labelEn: "Film & MV",
      descTh: "งานภาพยนตร์สั้น มิวสิกวิดีโอ และสารคดีระดับโปรดักชัน",
      descEn: "Cinematic storytelling, music videos, and documentary post-production",
      defaultAspect: "16:9",
      items: [
        "https://youtu.be/7pFDqp_cQQY",
        "https://youtu.be/a0-bkh5uixs",
        "https://youtu.be/BSN5My9DLbA",
        "https://youtu.be/b2jZQe3A8EI",
        "https://youtu.be/T9xEJFWqB6A",
        "https://youtu.be/H5ji14AhWX4",
        "https://youtu.be/bn2VJz-cLYs",
        "https://youtu.be/FNoIhoD39zY",
        "https://youtu.be/zIb9URSqiFQ",
        "https://youtu.be/zOdS71eQBpY",
      ],
    },
    {
      id: "motion",
      labelTh: "โมชัน",
      labelEn: "Motion",
      descTh: "งาน Motion Graphics, Visual Effects และโปรเจกต์พิเศษหลากหลายสไตล์",
      descEn: "Motion graphics, visual effects, and bespoke creative productions",
      defaultAspect: "16:9",
      items: [
        // 12 Flagship 16:9 Motion Loops (Static Hero Poster at rest -> Hover-to-Play WebP)
        { url: "assets/motion/motion_01.webp", poster: "assets/motion/motion_01_poster.jpg", title: "LUMÈA — Botanical Light Sweep", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_02.webp", poster: "assets/motion/motion_02_poster.jpg", title: "VOLT PRO — Kinetic Pulse & Flare", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_03.webp", poster: "assets/motion/motion_03_poster.jpg", title: "AURA CLINIC — Optical Wipe", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_04.webp", poster: "assets/motion/motion_04_poster.jpg", title: "KURO ROASTERY — Paper Collage", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_05.webp", poster: "assets/motion/motion_05_poster.jpg", title: "Swiss Kinetic Typography", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_06.webp", poster: "assets/motion/motion_06_poster.jpg", title: "VOLT ACOUSTICS — Sonic Wave", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_07.webp", poster: "assets/motion/motion_07_poster.jpg", title: "BRAND OPENER — Swiss Split Shutter", tag: "Brand Opener", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_08.webp", poster: "assets/motion/motion_08_poster.jpg", title: "VOLT PRO — Acoustic Telemetry HUD", tag: "Spec HUD", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_09.webp", poster: "assets/motion/motion_09_poster.jpg", title: "STUDIO ANALYTICS — UI Micro-Motion", tag: "UI Motion", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_10.webp", poster: "assets/motion/motion_10_poster.jpg", title: "BANGKOK CRAFT — Broadcast Lower-Third", tag: "Broadcast Title", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_11.webp", poster: "assets/motion/motion_11_poster.jpg", title: "AURA PROTOCOL — Clinical Glass Lens", tag: "Glass Motion", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_12.webp", poster: "assets/motion/motion_12_poster.jpg", title: "PACKAGING REEL — 3-Panel Studio Strip", tag: "Packaging Reel", type: "image", aspect: "16:9" },
        // Curated 3 clean 16:9 studio motion videos
        { url: "https://youtu.be/OpwSI3ov7NI", title: "Motion & Visual Identity Showreel", tag: "Client Motion", curated: true },
        { url: "https://youtu.be/b2jZQe3A8EI", title: "Title Sequence & Rhythm Cut", tag: "Client Motion", curated: true },
        { url: "https://drive.google.com/file/d/1Bs7b5zc_Ii2gD3k4W6KWqmXvbOWikvWu/view?usp=sharing", title: "Kinetic Stage & Dark Broadcast", tag: "Client Motion", curated: true },
        // Archived 4 external motion links -> Swiss Motion Archive Index
        { url: "https://www.youtube.com/shorts/DDCfIg6Vq7o", title: "Vertical Kinetic Promo Loop", tag: "Motion Short", aspect: "9:16", archive: true },
        { url: "https://drive.google.com/file/d/1uxtuvcVw21pA2Jb395M7h3JHzDE9WD5Z/view", title: "Clinical Explainer Motion Cut", tag: "Motion Cut", aspect: "9:16", archive: true },
        { url: "https://drive.google.com/file/d/1t1YC_ZlV78O0xdD5S_bTcsvAb6do49Ez/view?usp=sharing", title: "Minimalist Title Slide Sequence", tag: "Title Card", aspect: "16:9", archive: true },
        { url: "https://drive.google.com/file/d/1_zSKiJGp2Seh38Th-gh_DIIFMnyf-kVq/view?usp=sharing", title: "Transition & VFX Reel Package", tag: "VFX / Motion", aspect: "16:9", archive: true },
      ],
    },
    {
      id: "graphics",
      labelTh: "ภาพ Ads",
      labelEn: "Graphic Ads",
      descTh: "ภาพสินค้า โปสเตอร์โปรโมชัน และ Key Visual สำหรับยิงแอดทุกแพลตฟอร์ม",
      descEn: "Scroll-stopping e-commerce product graphics, ads, and brand visuals",
      defaultAspect: "1:1",
      defaultType: "image",
      items: [
        // (01a) Original 7 cohesive Graphic Design artworks (ads & banners)
        { url: "https://drive.google.com/thumbnail?id=1-syw9UzN8-CDTWC8YtcMUKIlPy7K3oMM&sz=w1200", title: "รับออกแบบกราฟิก — Design Banner", tag: "Graphic Ads", subcat: "ads", aspect: "1:1", type: "image" },
        { url: "https://drive.google.com/thumbnail?id=1Cfbuv8hBu6X0q6XOt8MbtQLJe5mdYkH-&sz=w1200", title: "กราฟิกคุมโทน & คอนเทนต์", tag: "Brand Visual", subcat: "ads", aspect: "1:1", type: "image" },
        { url: "https://drive.google.com/thumbnail?id=1dDnTB8WPwaPsBfKmZEco3G8WR5NDas8H&sz=w1200", title: "คุมโทนร้านอาหาร", tag: "Food Grid", subcat: "ads", aspect: "1:1", type: "image" },
        { url: "https://drive.google.com/thumbnail?id=1JM1JPhJ6sqJ9NzE-QNWV0wdKPkoJozWX&sz=w1200", title: "ภาพคอนเทนต์โซเชียล", tag: "Social Ads", subcat: "ads", aspect: "1:1", type: "image" },
        { url: "https://drive.google.com/thumbnail?id=1ti_ZP2bNVDdTUQunnEO8uHa34QThvEjU&sz=w1200", title: "ภาพโฆษณาสินค้า #01", tag: "Product Ads", subcat: "ads", aspect: "1:1", type: "image" },
        { url: "https://drive.google.com/thumbnail?id=10FryoDiNq2O7YstOaPsO_Tz8v-6FTjMi&sz=w1200", title: "ภาพโฆษณาสินค้า #02", tag: "Product Ads", subcat: "ads", aspect: "1:1", type: "image" },
        { url: "https://drive.google.com/thumbnail?id=1VRMvFj5P8mVtqAhuemwd09u-RSENQHPL&sz=w1200", title: "ออกแบบใบปลิว & โปสเตอร์", tag: "Flyer Design", subcat: "ads", aspect: "1:1", type: "image" },

        // (01b) ออกแบบเมนูอาหาร — Authentic Thai Restaurant & QSR Promotional Menus
        { url: "assets/thai-graphics/menu_01.jpg", title: "สุกี้มังกรทอง — อิ่มจุใจ! ชุดสุกี้ซีฟู้ด 499.-", tag: "Heritage Suki Promo", subcat: "menu", aspect: "4:5", type: "image" },
        { url: "assets/thai-graphics/menu_02.jpg", title: "ชาบูตี๋ใหญ่ — บุฟเฟต์สุกี้-ชาบู 219.- อิ่มไม่อั้น", tag: "Mass Value Buffet", subcat: "menu", aspect: "4:5", type: "image" },
        { url: "assets/thai-graphics/menu_03.jpg", title: "โกเด้ง ไก่กรอบหาดใหญ่ — กรอบสะใจ! ชุดอิ่มฟินยกแก๊ง 159.-", tag: "QSR Key Visual", subcat: "menu", aspect: "4:5", type: "image" },
        { url: "assets/thai-graphics/menu_04.jpg", title: "แซ่บนัว เฟรช — สดใหม่ทุกวัน! เซ็ตคู่แซ่บสุขภาพ 99.-", tag: "Modern Fresh Deal", subcat: "menu", aspect: "4:5", type: "image" },
        { url: "assets/thai-graphics/menu_05.jpg", title: "ครัวบ้านดิน — อาหารแนะนำ Recommended Thai Signature", tag: "Botanical Menu", subcat: "menu", aspect: "4:5", type: "image" },
        { url: "assets/thai-graphics/menu_06.jpg", title: "เส้นทอง โภชนา — เมนูเด็ดประจำร้าน ก๋วยเตี๋ยว & อีสาน", tag: "Chalkboard Menu", subcat: "menu", aspect: "4:5", type: "image" },

        // (01c) ป้ายไวนิลหน้าร้าน — In-Situ Storefront Vinyl Banners
        { url: "assets/thai-graphics/vinyl_01.jpg", title: "เส้นสุข — ป้ายไวนิลร้านก๋วยเตี๋ยวเรืออยุธยา", tag: "Storefront Vinyl", subcat: "vinyl", aspect: "1:1", type: "image" },
        { url: "assets/thai-graphics/vinyl_02.jpg", title: "ชานัวร์ CHA NOIR — ป้ายไวนิลแขวนร้านชานมไข่มุก", tag: "Hanging Vinyl", subcat: "vinyl", aspect: "1:1", type: "image" },
        { url: "assets/thai-graphics/vinyl_03.jpg", title: "ทะเลเผา บางแสน — ป้ายไวนิลร้านซีฟู้ดกลางคืน", tag: "Night Stall Vinyl", subcat: "vinyl", aspect: "1:1", type: "image" },
        { url: "assets/thai-graphics/vinyl_04.jpg", title: "สดใส มินิมาร์ท — ป้ายไวนิลกันสาดร้านค้า", tag: "Shopfront Fascia", subcat: "vinyl", aspect: "1:1", type: "image" },
        { url: "assets/thai-graphics/vinyl_05.jpg", title: "โกเด้ง ไก่กรอบ — ป้ายไวนิลไก่ทอดหาดใหญ่", tag: "Street Vinyl", subcat: "vinyl", aspect: "1:1", type: "image" },
        { url: "assets/thai-graphics/vinyl_06.jpg", title: "SPIN DAY 24 ชม. — ป้ายร้านสะดวกซัก 24 ชั่วโมง", tag: "Business Signage", subcat: "vinyl", aspect: "1:1", type: "image" },

        // (01d) สื่อสิ่งพิมพ์ — Standee, Table Tent & Promotional Flyer
        { url: "assets/thai-graphics/print_01.jpg", title: "ชาบูตี๋ใหญ่ 219.- — ป้ายสแตนดี้หน้าร้าน (X-Stand)", tag: "Roll-Up Standee", subcat: "print", aspect: "4:5", type: "image" },
        { url: "assets/thai-graphics/print_02.jpg", title: "ชานัวร์ — ป้ายอะคริลิคตั้งโต๊ะคาเฟ่ Signature Drinks", tag: "Table Tent", subcat: "print", aspect: "4:5", type: "image" },
        { url: "assets/thai-graphics/print_03.jpg", title: "ครัวบ้านดิน — ใบปลิวโปรโมชันเปิดสาขาใหม่ (-20%)", tag: "A5 Print Flyer", subcat: "print", aspect: "4:5", type: "image" },
      ],
    },
    {
      id: "tiktok",
      labelTh: "TikTok",
      labelEn: "TikTok",
      descTh: "ผลงานคลิปที่เผยแพร่จริงบน TikTok ทั้งสาย Viral และสาย Organic Lifestyle",
      descEn: "Published TikTok campaigns across viral hooks and organic lifestyle niches",
      defaultAspect: "9:16",
      items: [
        { url: "https://vt.tiktok.com/ZS6qTRsKo/", title: "TikTok Viral Edit #01", tag: "TikTok Viral" },
        { url: "https://vt.tiktok.com/ZS6q3sE1F/", title: "TikTok Viral Edit #02", tag: "TikTok Viral" },
        { url: "https://vt.tiktok.com/ZS6q3bSBf/", title: "TikTok Viral Edit #03", tag: "TikTok Viral" },
        { url: "https://vt.tiktok.com/ZS6q3cDLu/", title: "TikTok Viral Edit #04", tag: "TikTok Viral" },
        { url: "https://vt.tiktok.com/ZS6q3wRUa/", title: "TikTok Viral Edit #05", tag: "TikTok Viral" },
        { url: "https://vt.tiktok.com/ZS6q3GG1r/", title: "TikTok Viral Edit #06", tag: "TikTok Viral" },
        { url: "https://vt.tiktok.com/ZSDAGxWdh/", title: "Green & Organic #01", tag: "Organic" },
        { url: "https://vt.tiktok.com/ZSDAGnr21/", title: "Green & Organic #02", tag: "Organic" },
        { url: "https://vt.tiktok.com/ZSDAtdHYm/", title: "Green & Organic #03", tag: "Organic" },
        { url: "https://vt.tiktok.com/ZSDAtRPLb/", title: "Green & Organic #04", tag: "Organic" },
        { url: "https://vt.tiktok.com/ZSDAGTsLo/", title: "Green & Organic #05", tag: "Organic" },
        { url: "https://vt.tiktok.com/ZSDAtkUvR/", title: "Green & Organic #06", tag: "Organic" },
      ],
    },
  ],
};
