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
        "https://drive.google.com/file/d/1CplToRwLZYcD724TwQbyjJ4ys7QoiwVj/view?usp=sharing",
        "https://drive.google.com/file/d/1TsHnDmqbshK9KKnLZTSya36K-tHz-wkQ/view?usp=sharing",
        "https://drive.google.com/file/d/1GTgGaRLDQg98HfQmad1a0FR_oAE8MBpU/view?usp=sharing",
        "https://drive.google.com/file/d/1XjLt-LB6GnsP1qUKKg3YpJukePidvGQU/view?usp=sharing",
        "https://drive.google.com/file/d/1v6rxhWQBm-_LX_dEXEd9G4_Rcf2-p-6X/view?usp=sharing",
        "https://drive.google.com/file/d/1h1KPW7PAJv4YMjN57UtV1UqThNvC5V9i/view?usp=sharing",
        "https://drive.google.com/file/d/1bAEBWeIBZgYdcPsx0XkZ10h__CClWxvx/view?usp=sharing",
        "https://drive.google.com/file/d/1Vo6z2Ds1irqGrdf5xSK5_SekhE3OhrNe/view?usp=sharing",
        "https://drive.google.com/file/d/1gCiNURRGxi-glMbN-Js8xY-CpPOBv92_/view?usp=sharing",
        "https://drive.google.com/file/d/1MBYTGe2EIt5mFpi-A6XbghzkoGye_0WA/view?usp=sharing",
        "https://drive.google.com/file/d/1A8zTiVIQBjVCpV7GwFPSFmnPIxRXUYhq/view?usp=sharing",
        "https://drive.google.com/file/d/1tUBF5uRZcQ8pjEu1Xbut4u7CGtPCrqo2/view?usp=sharing",
        "https://drive.google.com/file/d/1lPpeQTXzTOpC-HzSjSEGy9F4ElJOr6LY/view?usp=sharing",
        "https://drive.google.com/file/d/1uxtuvcVw21pA2Jb395M7h3JHzDE9WD5Z/view?usp=sharing",
        "https://drive.google.com/file/d/1fKSk7K-lJE7T7F1uZCC3Kl7-L67Vjj22/view?usp=sharing",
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
        // Row 1 — Behance-grade multi-cut vertical reels (Animated WebP loops)
        { url: "assets/shorts/short_01.webp", title: "LUMÈA — 3-Cut Serum Reveal", tag: "Beauty Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_02.webp", title: "KURO — Cold Brew Pour", tag: "F&B Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_03.webp", title: "AURA — Clinic Transformation", tag: "Clinic Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_04.webp", title: "VOLT — Whip-Pan Drop", tag: "Tech Commercial", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_05.webp", title: "POETRY PIXEL — Creator Showreel", tag: "Studio Edit", aspect: "9:16", type: "image" },
        // Row 2 — Sumi Grill 3-Reel Campaign Series
        { url: "assets/shorts/short_06.webp", title: "SUMI GRILL — Wagyu Sizzle", tag: "Restaurant Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_07.webp", title: "SUMI GRILL — Charcoal Craft", tag: "Restaurant Reel", aspect: "9:16", type: "image" },
        { url: "assets/shorts/short_08.webp", title: "SUMI GRILL — Omakase Night", tag: "Restaurant Reel", aspect: "9:16", type: "image" },
        "https://drive.google.com/file/d/1hvPs_kwEv993fikgC8mY_bZQ53Hch6HX/view?usp=sharing",
        "https://drive.google.com/file/d/1mFcs9ZVIWbDKvpBvInzVBIFjP3aL_FJc/view",
        "https://drive.google.com/file/d/131Ns-nw0yL0k8t_7MB0cqSvGSf79duiG/view?usp=sharing",
        "https://drive.google.com/file/d/1UQ9C9ol97r3J1AoRrFqgLlr59R1Rrx57/view?usp=sharing",
        "https://youtube.com/shorts/EKR1n6uQu1Q",
        "https://youtu.be/LPFEhuNYmIA",
        "https://youtube.com/shorts/TVIm8bYkTaE",
        "https://youtube.com/shorts/71QC2dUJwO8",
        "https://youtube.com/shorts/2PKldWa3a7c",
        "https://youtube.com/shorts/5nyjcpFhVJ4",
        "https://youtube.com/shorts/PVRuioNnGBA",
        "https://youtube.com/shorts/qsnX7on2NoU",
        "https://youtube.com/shorts/Xbj_gYgSJfA",
        "https://drive.google.com/file/d/1Bw9gd9U1zM5f-c_g8tiqC1L9_zlXVXl9/view",
        "https://drive.google.com/file/d/1gcDRS4EGI56z3uCiiD6-5LjCbWvwPqXO/view",
        "https://drive.google.com/file/d/1XlY2PiMiPRKv_PVI1CDz1E0K4j6ycoCk/view",
        "https://drive.google.com/file/d/1JKrP8bd0MiVHuSbSISaR1BDA3OYELgH5/view",
        "https://drive.google.com/file/d/1jBjAo907zXcIu2rib9q4pMpMV07uJ-WH/view",
        "https://drive.google.com/file/d/1PFht0iLXpMPuewLjCOi-ZATK-BfVud1z/view",
        "https://drive.google.com/file/d/1AEZfYjzOsAPP0QrvPPCSr1dPW45Yri29/view",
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
        // 6 Behance-style live silent motion loops (auto-playing Animated WebP)
        { url: "assets/motion/motion_01.webp", title: "LUMÈA — Botanical Light Sweep", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_02.webp", title: "VOLT PRO — Kinetic Pulse & Flare", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_03.webp", title: "AURA CLINIC — Optical Wipe", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_04.webp", title: "KURO ROASTERY — Paper Collage", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_05.webp", title: "Swiss Kinetic Typography", tag: "Motion Loop", type: "image", aspect: "16:9" },
        { url: "assets/motion/motion_06.webp", title: "VOLT ACOUSTICS — Sonic Wave", tag: "Motion Loop", type: "image", aspect: "16:9" },
        // Existing studio motion & special video works
        "https://youtu.be/OpwSI3ov7NI",
        "https://www.youtube.com/shorts/DDCfIg6Vq7o",
        "https://youtu.be/b2jZQe3A8EI",
        "https://drive.google.com/file/d/1uxtuvcVw21pA2Jb395M7h3JHzDE9WD5Z/view",
        "https://drive.google.com/file/d/1t1YC_ZlV78O0xdD5S_bTcsvAb6do49Ez/view?usp=sharing",
        "https://drive.google.com/file/d/1_zSKiJGp2Seh38Th-gh_DIIFMnyf-kVq/view?usp=sharing",
        "https://drive.google.com/file/d/1Bs7b5zc_Ii2gD3k4W6KWqmXvbOWikvWu/view?usp=sharing",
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
        // Row 1 — Real Thai Live-Commerce Photoshop Works
        { url: "assets/work/live_01.jpg", title: "LIVE FRAME — Studio Broadcast 01", tag: "Live Commerce", aspect: "1:1" },
        { url: "assets/work/live_02.jpg", title: "LIVE FRAME — Studio Broadcast 02", tag: "Live Commerce", aspect: "1:1" },
        { url: "assets/work/live_03.jpg", title: "LIVE FRAME — Studio Broadcast 03", tag: "Live Commerce", aspect: "1:1" },
        // Row 2 — LUMÈA Botanicals (Skincare Concept Series)
        { url: "assets/series/lumea_01.jpg", title: "LUMÈA — Pure Serum", tag: "Skincare Series", aspect: "1:1" },
        { url: "assets/series/lumea_02.jpg", title: "LUMÈA — Deep Glow", tag: "Skincare Series", aspect: "1:1" },
        { url: "assets/series/lumea_03.jpg", title: "LUMÈA — The 3-Step Ritual", tag: "Skincare Series", aspect: "1:1" },
        // Row 3 — KURO Roastery (Specialty Coffee Series)
        { url: "assets/series/kuro_01.jpg", title: "KURO ROASTERY — Cold Brew", tag: "Food & Beverage", aspect: "1:1" },
        { url: "assets/series/kuro_02.jpg", title: "KURO ROASTERY — Roasted Daily", tag: "Food & Beverage", aspect: "1:1" },
        { url: "assets/series/kuro_03.jpg", title: "KURO ROASTERY — House Blend", tag: "Food & Beverage", aspect: "1:1" },
        // Row 4 — VOLT Audio (3D E-Commerce Tech Ads Series)
        { url: "assets/series/volt_01.jpg", title: "VOLT AUDIO — Pro ANC", tag: "E-Commerce Ads", aspect: "1:1" },
        { url: "assets/series/volt_02.jpg", title: "VOLT AUDIO — Pure Silence", tag: "E-Commerce Ads", aspect: "1:1" },
        { url: "assets/series/volt_03.jpg", title: "VOLT AUDIO — Sound Engineered", tag: "E-Commerce Ads", aspect: "1:1" },
        // Row 5 — AURA Aesthetic Clinic (Medical Luxury Series)
        { url: "assets/series/aura_01.jpg", title: "AURA CLINIC — Glass Skin", tag: "Clinic Series", aspect: "1:1" },
        { url: "assets/series/aura_02.jpg", title: "AURA CLINIC — Skin Renewal", tag: "Clinic Series", aspect: "1:1" },
        { url: "assets/series/aura_03.jpg", title: "AURA CLINIC — Skin Booster", tag: "Clinic Series", aspect: "1:1" },
        // Row 6 — Real Thai Client Graphics
        { url: "assets/work/ads_final.jpg", title: "POETRY PIXEL — Social Ads", tag: "Client Graphic", aspect: "1:1" },
        { url: "assets/work/corner_iphone.jpg", title: "CORNER — iPhone Installment Table", tag: "Client Graphic", aspect: "1:1" },
        { url: "assets/work/rachasima.jpg", title: "RACHASIMA — Campaign Key Visual", tag: "Client Graphic", aspect: "1:1" },
        // Existing client graphic design works
        "https://drive.google.com/thumbnail?id=1-syw9UzN8-CDTWC8YtcMUKIlPy7K3oMM&sz=w1200",
        "https://drive.google.com/thumbnail?id=1Cfbuv8hBu6X0q6XOt8MbtQLJe5mdYkH-&sz=w1200",
        "https://drive.google.com/thumbnail?id=1dDnTB8WPwaPsBfKmZEco3G8WR5NDas8H&sz=w1200",
        "https://drive.google.com/thumbnail?id=1JM1JPhJ6sqJ9NzE-QNWV0wdKPkoJozWX&sz=w1200",
        "https://drive.google.com/thumbnail?id=1ti_ZP2bNVDdTUQunnEO8uHa34QThvEjU&sz=w1200",
        "https://drive.google.com/thumbnail?id=10FryoDiNq2O7YstOaPsO_Tz8v-6FTjMi&sz=w1200",
        "https://drive.google.com/thumbnail?id=1VRMvFj5P8mVtqAhuemwd09u-RSENQHPL&sz=w1200",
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
