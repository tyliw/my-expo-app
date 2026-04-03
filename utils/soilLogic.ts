// utils/soilLogic.ts

/**
 * ฟังก์ชันช่วยคำนวณปุ๋ย
 * @param currentPpm ค่าที่วัดได้จากเซนเซอร์
 * @param targetPpm ค่าเป้าหมายที่ควรจะเป็น
 * @param grade สูตรปุ๋ยตัวหน้าถุง (เช่น 46, 20, 60)
 * @returns ปริมาณปุ๋ยที่ต้องใส่ (กก./ไร่)
 */
const calculateFertilizer = (currentPpm: number, targetPpm: number, grade: number): string => {
  // 1. หาค่าส่วนต่าง (Deficit) ว่าขาดไปเท่าไหร่
  const deficitPpm = Math.max(0, targetPpm - currentPpm);

  // 2. แปลง ppm เป็น "ปริมาณธาตุอาหารที่ต้องการ (กก.)"
  // สมมติ Factor 0.5 (เช่น ขาด 10 ppm -> ต้องการเนื้อปุ๋ย 5 กก.)
  const conversionFactor = 0.5; 
  const nutrientNeededKg = deficitPpm * conversionFactor;

  if (nutrientNeededKg <= 0) return '0';

  // 3. เข้าสมการ: (ธาตุอาหารที่ต้องการ * 100) / ตัวเลขหน้ากระสอบ
  const fertilizerAmount = (nutrientNeededKg * 100) / grade;

  return fertilizerAmount.toFixed(2); // ทศนิยม 2 ตำแหน่ง
};

export const analyzeSoilCondition = (n: number, p: number, k: number) => {
  // --- 1. Logic Nitrogen (N) ---
  // Target N ประมาณ 25 ppm | ใช้ปุ๋ย 46-0-0 (Grade 46)
  let nResult = {
    status: 'NORMAL',
    message: 'ปกติ (10-20 ppm)',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    icon: 'check-circle',
    score: 0,
  };

  if (n > 20) {
    nResult = {
      status: 'HIGH',
      message: 'N สูงเกินไป (เสี่ยงล้ม/โรคลง) งดใส่ปุ๋ยยูเรีย',
      color: 'text-red-500',
      bgColor: 'bg-red-100',
      icon: 'alert-circle',
      score: 2,
    };
  } else if (n < 10) {
    // คำนวณปุ๋ย N
    const amount = calculateFertilizer(n, 20, 46);
    nResult = {
      status: 'LOW',
      message: `N ต่ำเกินไป แนะนำปุ๋ยสูตร (46-0-0) จำนวน ${amount} กก./ไร่`,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      icon: 'arrow-up-bold-circle',
      score: n < 10 ? 2 : 1, // ถ้าต่ำกว่า 10 ให้ score สูง
    };
  }

  // --- 2. Logic Phosphorus (P) ---
  // Target P ประมาณ 20 ppm | ใช้ปุ๋ย 16-20-0 (Grade 20)
  let pResult = {
    status: 'NORMAL',
    message: 'ปกติ (10-20 ppm)',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    icon: 'check-circle',
    score: 0,
  };

  if (p > 30) {
    pResult = {
      status: 'HIGH',
      message: 'P สูงเกินไป (ดินตรึงธาตุอาหารอื่น) งดใส่ปุ๋ย P',
      color: 'text-red-500',
      bgColor: 'bg-red-100',
      icon: 'alert-circle',
      score: 1,
    };
  } else if (p < 15) {
    // คำนวณปุ๋ย P (ใช้สูตร 16-20-0 ตัวกลางคือ 20)
    const amount = calculateFertilizer(p, 20, 20);
    const severity = p < 8 ? 'ต่ำมาก!' : 'ค่อนข้างต่ำ';
    
    pResult = {
      status: p < 8 ? 'LOW' : 'WARNING',
      message: `P ${severity} แนะนำปุ๋ยสูตร (16-20-0) จำนวน ${amount} กก./ไร่`,
      color: p < 8 ? 'text-orange-600' : 'text-yellow-600',
      bgColor: p < 8 ? 'bg-orange-100' : 'bg-yellow-100',
      icon: p < 8 ? 'arrow-up-bold-circle' : 'alert',
      score: p < 8 ? 2 : 1,
    };
  }

  // --- 3. Logic Potassium (K) ---
  // Target K ประมาณ 90 ppm | ใช้ปุ๋ย 0-0-60 (Grade 60)
  let kResult = {
    status: 'NORMAL',
    message: 'ปกติ (80-100 ppm)',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    icon: 'check-circle',
    score: 0,
  };

  if (k < 60) {
    // คำนวณปุ๋ย K (ใช้สูตร 0-0-60 ตัวท้ายคือ 60)
    const amount = calculateFertilizer(k, 80, 60);
    kResult = {
      status: 'CRITICAL',
      message: `K วิกฤต! (เสี่ยงโรค/เมล็ดลีบ) แนะนำสูตร (0-0-60) จำนวน ${amount} กก./ไร่`,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      icon: 'alert-decagram',
      score: 2,
    };
  } else if (k >= 60 && k < 80) {
    // ต่ำเล็กน้อย Target 90
    const amount = calculateFertilizer(k, 80, 60);
    kResult = {
      status: 'WARNING',
      message: `K ต่ำ แนะนำปุ๋ยสูตร (0-0-60) จำนวน ${amount} กก./ไร่`,
      color: 'text-orange-500',
      bgColor: 'bg-orange-100',
      icon: 'shaker-outline',
      score: 1,
    };
  }

  return { n: nResult, p: pResult, k: kResult };
};