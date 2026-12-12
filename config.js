/* ตั้งค่าระบบเก็บคะแนน · แก้ไฟล์นี้ไฟล์เดียว
   api   = ลิงก์ Web app ของ Apps Script (ลงท้ายด้วย /exec) ได้จากขั้นตอน Deploy ในคู่มือ
           ถ้ายังไม่ใส่ เกมจะเล่นได้ตามปกติแต่ไม่บันทึกคะแนน
   salt  = รหัสลับ ต้องตรงกับค่า SALT ในไฟล์ Code.gs
   allowGuest = true ให้มีปุ่ม "ทดลองเล่น ไม่บันทึกคะแนน" · false ต้องเลือกชื่อก่อนเล่นทุกครั้ง */
window.QC_CONFIG = {
  api: "https://script.google.com/macros/s/AKfycbxcOgLEQ3n9dIlltnHLLtw56f4NhjFR2ATGSz9KGJJwnNfTS3mt7rdQMCG91MeoM3euZg/exec",
  salt: "qc215-thanyaburi",
  course: "02-211-215 การควบคุมคุณภาพ",
  allowGuest: false
};
