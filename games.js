/* รายการเกมและสื่อ · id = ชื่อไฟล์ (ไม่มี .html)
   scored:true = เก็บคะแนน 0–100 เข้าตาราง · false = สื่อประกอบ ไม่เก็บคะแนน
   ลบหรือสลับลำดับบรรทัดได้ตามต้องการ */
window.QC_GAMES = [
  {id:"coq-manager",        ch:1,  name:"ผู้จัดการโรงงาน 12 เดือน",           note:"ต้นทุนคุณภาพ P A IF EF", scored:true},
  {id:"coq-manager-v2",     ch:1,  name:"ผู้จัดการโรงงาน ภาคเอาตัวรอด",        note:"COQ กับต้นทุนแฝง", scored:true},
  {id:"quality-market",     ch:1,  name:"ตลาดนัดมิติคุณภาพ",                  note:"8 มิติของ Garvin และนิยามคุณภาพ", scored:true},
  {id:"qc-qa-qm",           ch:1,  name:"งานนี้ของใคร QC QA QM",              note:"โครงสร้างการบริหารคุณภาพ", scored:true},
  {id:"coq-receipts",       ch:1,  name:"ลิ้นชักใบเสร็จ COQ",                  note:"หัวข้อ 1.4", scored:true},
  {id:"quality-timeline",   ch:1,  name:"โรงกลึงข้ามกาลเวลา",                 note:"สื่อหัวข้อ 1.5 พร้อมคำถาม 9 ข้อ", scored:true},
  {id:"red-bead",           ch:2,  name:"ลูกปัดแดงของ Deming",                 note:"แก้ที่ระบบ ไม่ใช่ที่คน", scored:true},
  {id:"gurus-shaft",        ch:2,  name:"เพลาเส้นเดียว 4 มุมมองคุณภาพ",        note:"สื่อประกอบ", scored:false},
  {id:"taguchi-loss",       ch:2,  name:"ราคาของความคลาดเคลื่อน (Taguchi)",   note:"สื่อประกอบ หัวข้อ 2.2", scored:false},
  {id:"sony-two-factories", ch:2,  name:"โรงงาน Sony สองแห่ง",                 note:"สื่อกรณีศึกษา ใช้อภิปรายในห้อง", scored:false},
  {id:"pdca-lathe",         ch:2,  name:"วงล้อ PDCA โรงกลึง",                  note:"หัวข้อ 2.3", scored:true},
  {id:"iso-7-principles",   ch:2,  name:"ผู้ตรวจประเมิน 7 หลักการ",             note:"หัวข้อ 2.4", scored:true},
  {id:"qc7-detective",      ch:3,  name:"นักสืบโรงกลึง: คดีของเสียพุ่ง",        note:"เครื่องมือ QC 7 อย่าง", scored:true},
  {id:"my-check-sheet",     ch:3,  name:"ใบตรวจสอบของฉัน",                    note:"ใบตรวจสอบ พาเรโต แบ่งชั้น", scored:true},
  {id:"stats-for-machinists",ch:4, name:"สถิติฉบับช่างกลึง",                   note:"สื่ออธิบาย", scored:false},
  {id:"graph-clinic",       ch:4,  name:"นักวิเคราะห์กราฟคุณภาพ",                note:"เลือกและอ่านกราฟ", scored:true},
  {id:"calc-room",          ch:4,  name:"ห้องคำนวณโรงกลึง",                    note:"คำนวณ R k h · r · UCL LCL", scored:true},
  {id:"qcc-leader",         ch:4,  name:"หัวหน้ากลุ่มคิวซี",                    note:"QC Story 7 ขั้นกับ PDCA", scored:true},
  {id:"basic-stats",        ch:5,  name:"สถิติง่ายนิดเดียว",                   note:"สื่อปูพื้น", scored:false},
  {id:"defect-oracle",      ch:5,  name:"หมอดูของเสีย",                       note:"ปกติ ทวินาม ปัวสอง", scored:true},
  {id:"false-alarm",        ch:6,  name:"ยามเฝ้าแผนภูมิ",                      note:"α β ARL", scored:true},
  {id:"lathe-spc",          ch:7,  name:"เครื่องกลึงจำลอง X̄–R",                note:"แผนภูมิ X̄–R", scored:true},
  {id:"lathe-spc-v2",       ch:8,  name:"เครื่องกลึง SPC ภาคนักสืบ",            note:"อ่านสัญญาณและหาสาเหตุ", scored:true},
  {id:"inspection-station", ch:9,  name:"หัวหน้าสถานีตรวจ",                    note:"แผนภูมิ p np c u", scored:true},
  {id:"msa-lab",            ch:10, name:"ห้องแล็บนักวัด",                      note:"MSA Gauge R&R", scored:true},
  {id:"coq-manager-20y",    ch:14, name:"โรงงานเพลา 20 ปี",                   note:"บูรณาการทั้งรายวิชา", scored:true}
];
