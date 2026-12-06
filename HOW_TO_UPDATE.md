# วิธีอัปเดตผลงานใหม่ในเว็บ Poetry Pixel (ใช้เวลาไม่เกิน 10 วินาที)

เว็บนี้ออกแบบให้ไม่ต้องแตะโค้ด HTML/CSS เลยเวลาอยากเพิ่มงานใหม่ ทุกอย่างรวมอยู่ในไฟล์เดียวคือ **`portfolio-data.js`**

## โครงสร้างหน้าจอใหม่ (Gallery Portfolio)
หน้าเว็บแบ่งเป็น 5 หมวด ตามลำดับนี้ และแต่ละหมวดดึงงานจาก `categories` ใน `portfolio-data.js`:

| หมวดบนเว็บ | ดึงจาก `categories.id` |
|---|---|
| `(01) Short Content.` | `shortform` + `tiktok` |
| `(02) Clinic Reels.` | `clinic` |
| `(03) Commercial & Film.` | `commercial` + `film` |
| `(04) Motion Graphic.` | `motion` |
| `(05) Graphic Design.` | `graphics` |

## 1. เพิ่มวิดีโอใหม่ (YouTube / YouTube Shorts / Google Drive / TikTok)
เปิดไฟล์ `portfolio-data.js` แล้วเลื่อนไปหาหมวดที่ต้องการ (`clinic`, `shortform`, `commercial`, `film`, `motion`, `tiktok`) จากนั้น **แปะลิงก์ไว้บรรทัดบนสุด** ของ `items` เพื่อให้งานใหม่ขึ้นก่อนได้เลย:

```js
items: [
  "https://youtu.be/ลิงก์คลิปใหม่", // <-- แค่แปะบรรทัดนี้!
  // ...งานเดิม
]
```

ถ้าอยากตั้งชื่อโปรเจกต์เองด้วย (ไม่บังคับ):
```js
{ url: "https://youtu.be/ลิงก์คลิปใหม่", title: "คลิปเปิดตัวสินค้า X", tag: "Commercial" },
```

## 2. เพิ่มภาพกราฟิก / Ads ใหม่
- **แบบลิงก์ Google Drive:** แปะ `https://drive.google.com/thumbnail?id=<FILE_ID>&sz=w1200` ในหมวด `graphics`
- **แบบไฟล์ภาพในเครื่อง:** โยนไฟล์ `.png` / `.jpg` ลงโฟลเดอร์ `assets/` แล้วใส่ `"assets/ชื่อภาพ.png"` ในหมวด `graphics`

> ถ้ารูป Google Drive โหลดช้า/ติด rate limit เว็บจะถอยไปใช้ภาพจาก `lh3.googleusercontent.com` แล้วจึงโชว์ "Swiss Paper Tile" สำรองแทน — ไม่มีช่องดำหรือไอคอนรูปแตก

## 3. เปลี่ยนคลิป Showreel หรือลิงก์ติดต่อ
แก้ได้ทันทีที่ด้านบนสุดของไฟล์ `portfolio-data.js` ตรงส่วน `studio`:
- `showreelUrl`: เปลี่ยนลิงก์วิดีโอไฮไลต์ (ปุ่ม `Watch Showreel`)
- `facebookUrl` / `messengerUrl`: ลิงก์ Facebook Page / Messenger (ปุ่ม `Facebook Page ↗`, `Messenger ↗` และปุ่ม `Copy Link`)

## 4. อัปขึ้น GitHub Pages
```bash
git add .
git commit -m "Update portfolio works"
git push origin main
```
รอประมาณ 1 นาที หน้าเว็บ GitHub Pages จะอัปเดตอัตโนมัติค่ะ
