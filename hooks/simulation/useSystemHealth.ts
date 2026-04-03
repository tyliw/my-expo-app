import { useState } from 'react';
import { AIPrediction, SensorData } from '../../types';

const DEFAULT_PREDICTION: AIPrediction = {
  status: 'NORMAL',
  title: 'ระบบทำงานปกติ',
  description: 'เซ็นเซอร์ทุกจุดทำงานปกติ ไม่พบความผิดปกติของสภาพอากาศ',
  confidence: 99,
  timestamp: new Date(),
};


type LogCallback = (type: 'CRITICAL' | 'WARNING' | 'INFO', msg: string, val: string) => void;

export const useSystemHealth = () => {
  const [aiPrediction, setAiPrediction] = useState<AIPrediction>(DEFAULT_PREDICTION);

  const analyzeSystemHealth = (
    prev: SensorData, 
    current: SensorData, 
    onLog?: LogCallback 
  ) => {
    // const moistureDelta = current.soilMoisture - prev.soilMoisture;
    // ลบ const rand = Math.random(); ออก

    // --- 1. CRITICAL CONDITIONS ---
    // เนื่องจากเราใช้ Sinewave ขาขึ้น ค่า Delta จะบวกเสมอ เราเช็คแค่ว่ามันพุ่งแรงไหม
    // แต่ถ้า Sinewave รอบเร็ว Delta จะสูงเองโดยธรรมชาติ
    // if (moistureDelta > 5) { // ปรับ Threshold ให้เข้ากับความเร็ว Sinewave
    //   const title = '⛈️ แจ้งเตือนภัยธรรมชาติ';
    //   const desc = `ความชื้นพุ่งสูง (+${moistureDelta.toFixed(1)}%) ระบบระบายน้ำกำลังทำงาน`;
      
    //   setAiPrediction({
    //     status: 'CRITICAL',
    //     title: title,
    //     description: desc,
    //     confidence: 98,
    //     timestamp: new Date()
    //   });

    //   if (onLog) onLog('CRITICAL', title, `Moisture +${moistureDelta.toFixed(1)}%`);
    //   return; 
    // } 

    // --- 2. WARNING CONDITIONS ---
    // ทำงานทันทีที่ค่า Temp เกิน (ซึ่งจะเกิดขึ้นแน่นอนตามรอบ Cycle)
    if (current.temp > 38) {
      const title = '🔥 แจ้งเตือนความร้อนสูง';
      setAiPrediction({
        status: 'WARNING',
        title: title,
        description: 'อุณหภูมิสูงกว่า 38°C เสี่ยงต่อการผสมเกสร',
        confidence: 95,
        timestamp: new Date()
      });
      // Log เมื่อเพิ่งข้ามเส้นมา (Edge detection)
      if (onLog && prev.temp <= 38) onLog('WARNING', title, `${current.temp.toFixed(1)}°C`);
      return;
    }

    // ... (Logic อื่นๆ ลบ Random Gate ออกให้หมด) ...

    // --- 3. NORMAL CONDITIONS ---
    // ถ้าไม่เข้าเงื่อนไขข้างบน ให้ Reset เป็น Normal เสมอ
    // setAiPrediction({
    //     status: 'NORMAL',
    //     title: '✅ ระบบทำงานปกติ',
    //     description: 'ค่า Sensor วนตามรอบ Cycle ที่กำหนด',
    //     confidence: 100,
    //     timestamp: new Date()
    // });
  };

  return { aiPrediction, analyzeSystemHealth };
};