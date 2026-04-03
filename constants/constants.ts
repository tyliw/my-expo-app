// constants.ts

export const RICE_STAGES = [
  { id: 'seedling', label: 'ระยะกล้า (Seedling)', days: [0, 20], idealWater: 5 },
  { id: 'tillering', label: 'ระยะแตกกอ (Tillering)', days: [21, 60], idealWater: 10 },
  { id: 'panicle', label: 'ระยะตั้งท้อง (Panicle)', days: [61, 90], idealWater: 15 },
  { id: 'flowering', label: 'ระยะออกดอก (Flowering)', days: [91, 105], idealWater: 5 },
  { id: 'grain', label: 'ระยะสร้างเมล็ด (Grain Filling)', days: [106, 120], idealWater: 2 },
];

export const PEST_RISKS = {
  seedling: [{ name: 'หอยเชอรี่', severity: 'HIGH', action: 'ดักจับ/ใช้กากชา' }],
  tillering: [
    { name: 'เพลี้ยไฟ', severity: 'HIGH', action: 'พ่นสารชีวภาพ' },
    { name: 'โรคไหม้', severity: 'HIGH', action: 'ลดปุ๋ย N/ฉีดไตรโคเดอร์มา' },
  ],
  panicle: [{ name: 'หนอนกอข้าว', severity: 'HIGH', action: 'ใช้แตนเบียน' }],
  flowering: [{ name: 'เพลี้ยกระโดดสีน้ำตาล', severity: 'HIGH', action: 'ระบายน้ำออกทันที' }],
  grain: [{ name: 'นก/หนู', severity: 'HIGH', action: 'ทำหุ่นไล่กา/กับดัก' }],
};

export const LEAF_ANALYSIS_RULES = {
  lowNitrogen: {
    color: 'สีเหลืองซีด (Pale Yellow)',
    diagnosis: 'ขาดธาตุไนโตรเจน (N)',
    recommendation: 'ใส่ปุ๋ยยูเรีย (46-0-0) อัตรา 10-15 กก./ไร่ เพื่อเร่งสีเขียวและการเจริญเติบโต',
    riskLevel: 'WARNING',
  },
  highNitrogen: {
    color: 'สีเขียวเข้มจัด (Dark Green)',
    diagnosis: 'ได้รับไนโตรเจนมากเกินไป',
    recommendation: 'งดใส่ปุ๋ย N ชั่วคราว เฝ้าระวังโรคใบไหม้เนื่องจากต้นข้าวอ่อนแอ',
    riskLevel: 'INFO',
  },
  phosphorusDeficiency: {
    color: 'สีม่วงอมแดง (Reddish Purple)',
    diagnosis: 'ขาดธาตุฟอสฟอรัส (P)',
    recommendation: 'ใส่ปุ๋ยสูตร (16-20-0) หรือ (18-46-0) เพื่อช่วยการแตกราก',
    riskLevel: 'WARNING',
  },
  blastDisease: {
    name: 'โรคไหม้ (Rice Blast)',
    symptoms: 'แผลรูปตาหรือรูปกระสวย สีน้ำตาล ขอบสีเหลือง',
    cause: 'เชื้อรา (มักเกิดเมื่อความชื้นสูง + ไนโตรเจนสูง)',
    action: 'ฉีดพ่นสารไตรไซคลาโซล และลดระดับน้ำในนาเล็กน้อย',
    riskLevel: 'HIGH',
  },
};

export const VISION_RULES = {
  // 1. กลุ่มธาตุอาหาร (Nutrients)
  nutrient: {
    lowN: {
      label: 'ใบสีเหลืองซีด (Low Nitrogen)',
      details: 'ใบข้าวมีสีเหลืองกระจายทั่ว ขาดคลอโรฟิลล์ พืชสังเคราะห์แสงได้น้อย',
      advice: 'ขาดธาตุ N: แนะนำใส่ปุ๋ยยูเรีย (46-0-0) อัตรา 10-15 กก./ไร่',
      severity: 'WARNING',
    },
    highN: {
      label: 'ใบเขียวเข้มจัด (High Nitrogen)',
      details: 'ได้รับไนโตรเจนมากเกินไป ใบอวบน้ำ ผนังเซลล์บาง เสี่ยงต่อโรค',
      advice: 'N สูงเกินไป: งดใส่ปุ๋ยชั่วคราว และเฝ้าระวังโรคเชื้อรา',
      severity: 'WARNING',
    },
    lowP: {
      label: 'ใบสีม่วงอมแดง (Low Phosphorus)',
      details: 'ขอบใบมีสีม่วง ลำต้นแคระแกร็น รากไม่เดิน',
      advice: 'ขาดธาตุ P: แนะนำใส่ปุ๋ยสูตร 16-20-0 หรือ 18-46-0',
      severity: 'WARNING',
    },
  },
  // 2. กลุ่มโรคพืช (Diseases)
  disease: {
    blast: {
      label: 'โรคไหม้ (Rice Blast)',
      details: 'พบแผลรูปกระสวยสีน้ำตาลตรงกลางสีเทาที่ใบ',
      advice: 'ฉีดพ่นสารไตรไซคลาโซล / ลดระดับน้ำ / งดปุ๋ย N',
      severity: 'CRITICAL',
    },
    blight: {
      label: 'โรคขอบใบแห้ง (Blight)',
      details: 'ขอบใบแห้งเป็นสีขาวหรือฟางข้าว ลามจากปลายใบ',
      advice: 'ระบายน้ำออก / ใช้สารคอปเปอร์ไฮดรอกไซด์',
      severity: 'HIGH',
    },
  },
};

export const THRESHOLDS = {
  soilMoisture: { min: 40, max: 80 }, // %
  waterLevel: { min: 0, max: 20 },
  temp: { min: 20, max: 35 }, // Celsius
  ph: { min: 5.5, max: 7.5 }, // pH
  nitrogen: { min: 10, max: 20 }, 
  phosphorus: { min: 10, max: 20 },
  potassium: { min: 80, max: 100 },
};

export const SENSOR_INFO = {
  soilMoisture: {
    title: 'ความชื้นในดิน (Soil Moisture)',
    description: 'ปริมาณน้ำที่มีอยู่ในช่องว่างระหว่างเม็ดดิน มีผลโดยตรงต่อรากข้าวในการดูดซึมอาหาร',
    lowImpact: 'รากพืชขาดน้ำ ข้าวใบม้วน เหี่ยวเฉา และอาจยืนต้นตายได้',
    highImpact: 'รากขาดออกซิเจน (Root Rot) รากเน่า พืชดูดอาหารไม่ได้ และเกิดโรคเชื้อราง่าย',
    advice: 'ควรรักษาระดับน้ำให้เหมาะกับระยะข้าว (เช่น ระยะแตกกอต้องการน้ำมาก)',
  },
  waterLevel: {
    title: 'ระดับน้ำในนาข้าว (Water Level)',
    description: 'การจัดการระดับน้ำให้เหมาะสมกับระยะการเติบโตของข้าว (Water Management) ช่วยควบคุมวัชพืช การแตกกอ และความสมบูรณ์ของเมล็ด',
    lowImpact: 'หญ้าขึ้นแซงข้าว (ระยะแรก), ข้าวแตกกอน้อย, เมล็ดลีบ (ระยะออกดอก)',
    highImpact: 'ต้นข้าวยืดตัวหนีน้ำจนล้มง่าย, รากเน่า, รถเกี่ยวลงนาไม่ได้ (ระยะเก็บเกี่ยว)',
    advice: `
    1. ระยะกล้า (0-30 วัน): 3-5 ซม. (คุมหญ้า)
    2. ระยะแตกกอ (30-60 วัน): สลับแห้ง-เปียก (แกล้งข้าวให้รากลึก)
    3. ระยะตั้งท้อง (60-90+ วัน): 10-15 ซม. (ห้ามขาดน้ำ!)
    4. ก่อนเก็บเกี่ยว (10-15 วันท้าย): 0 ซม. (ระบายน้ำออก)`,
  },
  ph: {
    title: 'ความเป็นกรด-ด่าง (pH)',
    description: 'ค่า pH บอกสภาพทางเคมีของดินที่มีผลต่อการละลายของธาตุอาหาร',
    lowImpact: '(ดินกรด/เปรี้ยว) ธาตุอาหารหลัก (N, P, K) ถูกตรึงไว้ พืชดูดไปใช้ไม่ได้ ข้าวโตช้า',
    highImpact: '(ดินด่าง/เค็ม) ขาดธาตุอาหารรอง ใบเหลืองซีด และผลผลิตลดลง',
    advice: 'หากดินเป็นกรดให้ใส่ปูนขาว หากเป็นด่างให้ใช้อินทรียวัตถุช่วยปรับสภาพ',
  },
  temp: {
    title: 'อุณหภูมิอากาศ (Temperature)',
    description: 'สภาพอากาศโดยรอบแปลงนา มีผลต่อการสังเคราะห์แสงและการผสมเกสร',
    lowImpact: 'ข้าวงันการเจริญเติบโต การดูดกินธาตุอาหารลดลง',
    highImpact: 'เกสรตัวผู้เป็นหมัน (Pollination Failure) เมล็ดลีบ ผลผลิตลดลงฮวบฮาบ',
    advice: 'หากร้อนจัดควรเพิ่มระดับน้ำในนาเพื่อช่วยระบายความร้อน',
  },
  npk: {
    title: 'ธาตุอาหารหลักรวม (N-P-K)',
    description:
      'ปริมาณธาตุอาหารสำคัญ: ไนโตรเจน(N) บำรุงใบ/ต้น, ฟอสฟอรัส(P) บำรุงราก, โพแทสเซียม(K) บำรุงรวงและภูมิต้านทาน',
    lowImpact: 'ขาด N: ต้นเหลืองแคระ, ขาด P: รากไม่เดินใบม่วง, ขาด K: เมล็ดลีบและเป็นโรคง่าย',
    highImpact: 'N มากเกิน: ข้าวบ้าใบ ต้นอ่อนแอ ล้มง่าย และเสี่ยงต่อโรคไหม้ระบาดรุนแรง',
    advice:
      'ระยะแตกกอเน้นปุ๋ย N เพื่อสร้างลำต้น, ระยะตั้งท้อง/ออกรวงให้เน้น P และ K เพื่อบำรุงเมล็ด',
  },
  nitrogen: {
    title: 'ธาตุอาหารไนโตรเจน (Nitrogen)',
    description: 'ธาตุอาหารหลักที่ช่วยในการเจริญเติบโตของลำต้นและใบ (สีเขียว)',
    lowImpact: 'ต้นแคระแกร็น ใบสีเหลืองซีด (Chlorosis) แตกกอน้อย',
    highImpact: 'ต้นข้าวเฝือใบ (บ้าใบ) ลำต้นอ่อนแอล้มง่าย และเสี่ยงต่อโรคไหม้',
    advice: 'ใส่ปุ๋ยยูเรียในช่วงระยะแตกกอ และลดปริมาณลงเมื่อเข้าสู่ระยะออกดอก',
  },
};



// ฟังก์ชันแปลงระดับความรุนแรง (Severity) -> ประเภท Log (LogType)
export const getLogTypeFromSeverity = (severity: string): 'CRITICAL' | 'WARNING' | 'INFO' => {
  switch (severity) {
    case 'CRITICAL':
    case 'HIGH':
      return 'CRITICAL'; // แดง
    case 'WARNING':
      return 'WARNING'; // ส้ม
    case 'LOW':
    case 'NORMAL':
    default:
      return 'INFO'; // ฟ้า/เขียว
  }
};

// ฟังก์ชันดึงสีตาม Severity (เอาไว้ใช้กับ Card หรือ UI อื่นๆ)
export const getColorFromSeverity = (severity: string) => {
  switch (severity) {
    case 'CRITICAL':
    case 'HIGH':
      return '#EF4444'; // Red-500
    case 'MEDIUM':
      return '#F97316'; // Orange-500
    case 'LOW':
      return '#3B82F6'; // Blue-500
    case 'NORMAL':
    default:
      return '#22C55E'; // Green-500
  }
};
