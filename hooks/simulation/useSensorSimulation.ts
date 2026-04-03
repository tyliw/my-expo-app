// useSensorSimulation.ts
import { useState, useRef, useEffect } from 'react';
import { GrowthData, SensorData } from '../../types';
import { useFarmContext } from 'contexts/FarmContext';
// import { useFarmContext } from '../contexts/FarmContext'; // <--- Import useFarmContext

// Define Callback Type
type LogCallback = (type: 'CRITICAL' | 'WARNING' | 'INFO', msg: string, val: string) => void;

const DEFAULT_SENSOR_DATA: SensorData = {
  temp: 28,
  humidity: 60,
  waterLevel: 5,
  ph: 5.5,
  nitrogen: 2,
  phosphorus: 18,
  potassium: 110,
  timestamp: new Date(),
};

// เพิ่มค่าคงที่สำหรับอัตราการเปลี่ยนแปลง (cm/tick)
const WATER_CHANGE_RATE = {
  // PUMP_IN: 1, // ปั๊มน้ำเข้า
  // DRAIN_OUT: 2, // ระบายน้ำออก
  // EVAPORATION: 0.05, // การระเหย/ซึม
  PUMP_IN: 1, // ปั๊มน้ำเข้า
  DRAIN_OUT: 2, // ระบายน้ำออก
  EVAPORATION: 0, // การระเหย/ซึม
};

export const useSensorSimulation = (onLog: LogCallback, growth: GrowthData) => {
  const { isPumpOn, isDrainOn, setPumpOn, setDrainOn } = useFarmContext(); // <--- ดึงสถานะปั๊ม/ระบายน้ำ และ Setter
  
  const [sensorData, setSensorData] = useState<SensorData>(DEFAULT_SENSOR_DATA);

  // ใช้ตัวนับจังหวะเวลาแทนการสุ่ม
  const tickRef = useRef(0);

  const phStatusRef = useRef<'NORMAL' | 'ACIDIC' | 'ALKALINE'>('NORMAL');
  const maxWaterLevelRef = useRef(DEFAULT_SENSOR_DATA.waterLevel); // <--- Ref สำหรับติดตามระดับน้ำสูงสุด (สำหรับ AWD)

  // ลบฟังก์ชัน calculateWaterLevel เดิมทิ้ง เพราะจะใช้ Logic Pump/Drain แทน
  
  // --- ส่วนคำนวณตัวเลขแบบ Oscillation (แกว่งตัวตามคาบเวลา) และ Logic น้ำสะสม ---
  const updateSensors = () => {
    setSensorData((prev) => {
      tickRef.current += 0.05;
      const t = tickRef.current;

      const cycle = (min: number, max: number, speed: number, offset: number) => {
        const amplitude = (max - min) / 2;
        const mid = (max + min) / 2;
        return mid + amplitude * Math.sin(t * speed + offset);
      };

      // *** 1. คำนวณระดับน้ำใหม่โดยอิงจากสถานะปั๊ม (Logic สะสมค่า) ***
      let newWaterLevel = prev.waterLevel;
      if (isPumpOn) {
        // ✅ ถ้าปั๊มเปิด: น้ำเพิ่มขึ้น
        newWaterLevel = prev.waterLevel + WATER_CHANGE_RATE.PUMP_IN;
      } else if (isDrainOn) {
        // ถ้าระบายน้ำออก: น้ำลดลง
        newWaterLevel = prev.waterLevel - WATER_CHANGE_RATE.DRAIN_OUT;
      } else {
        // ✅ ถ้าไม่มีอะไรทำงาน: น้ำลดลงเล็กน้อยจากการระเหย/ซึม
        newWaterLevel = prev.waterLevel - WATER_CHANGE_RATE.EVAPORATION;
      }

      // จำกัดระดับน้ำให้อยู่ในช่วง 0-20 cm
      newWaterLevel = parseFloat(Math.min(20, Math.max(0, newWaterLevel)).toFixed(1));

      // *** 2. อัปเดต Max Water Level สำหรับ AWD ***
      if (newWaterLevel > maxWaterLevelRef.current) {
        maxWaterLevelRef.current = newWaterLevel;
      }
      
      // การแกว่งตัวของค่าอื่นๆ คงเดิม
      return {
        ...prev,
        waterLevel: newWaterLevel, // <--- ใช้ค่าที่คำนวณจาก Pump/Drain
        temp: parseFloat(cycle(20, 42, 0.5, 0).toFixed(1)),
        humidity: parseFloat(cycle(30, 95, 0.8, 2).toFixed(1)),
        ph: parseFloat(cycle(3, 9, 0.3, 1).toFixed(1)),
        nitrogen: parseFloat(cycle(8, 27, 0.4, 0).toFixed(1)),
        phosphorus: parseFloat(cycle(12, 33, 0.3, 0).toFixed(1)),
        potassium: parseFloat(cycle(60, 120, 0.5, 0).toFixed(1)),
        timestamp: new Date(),
      };
    });
  };

  // --- ส่วนตรวจสอบเงื่อนไข (ปรับปรุง Logic น้ำ) ---
  useEffect(() => {
    const { waterLevel } = sensorData;
    let isWaterUnsafe = false;

    // === 1. Logic การแจ้งเตือนระดับน้ำตามระยะ (อ้างอิงจาก Dashboard) ===

    const getWaterThreshold = (stage: string) => {
        switch (stage) {
            case 'ระยะกล้า (Seedling)': return { min: 3, max: 5 };
            case 'ระยะแตกกอ (Tillering)': return { min: 4, max: 5 }; // <--- เน้นน้ำตื้น (AWD)
            case 'ระยะตั้งท้อง (Panicle)': return { min: 10, max: 15 };
            case 'ระยะสร้างเมล็ด (Grain Filling)': return { min: 0, max: 0 };
            default: return { min: 0, max: 20 };
        }
    };
    
    const { min, max } = getWaterThreshold(growth.stageLabel);

    // แจ้งเตือนเมื่อหลุดเกณฑ์ (ใช้ในกรณีที่ไม่ได้ทำผ่าน Alert ใน DashboardScreen)
    if (waterLevel > max && !isDrainOn) {
        onLog('WARNING', '🌊 ระดับน้ำสูงเกินพิกัด', `ระบายน้ำออก (${waterLevel} cm)`);
        isWaterUnsafe = true;
    } else if (waterLevel < min && !isPumpOn) {
        onLog('WARNING', '🌊 ระดับน้ำต่ำเกินพิกัด', `เปิดปั๊มน้ำ (${waterLevel} cm)`);
        isWaterUnsafe = true;
    }

    // === 2. Logic การแจ้งเตือน AWD สำหรับระยะแตกกอ (Tillering) ตามที่ร้องขอ ===
    if (growth.stageLabel === 'ระยะแตกกอ (Tillering)') {
        // เกณฑ์ "ถ้าลดลงมากกว่า 10 ซม. ใส่น้ำ"
        const waterDrop = maxWaterLevelRef.current - waterLevel;

        if (waterDrop > 10 && waterLevel < 4 && !isPumpOn) { // ตรวจสอบว่าลดลงเยอะ (เกิน 10), และต่ำกว่าเกณฑ์ AWD min
            onLog('CRITICAL', '⚠️ AWD: ดินแห้งวิกฤต', `น้ำลดลง ${waterDrop.toFixed(1)} cm (เปิดปั๊มน้ำอัตโนมัติ)`);
            setPumpOn(true); // <--- เปิดปั๊ม
            setDrainOn(false);
            maxWaterLevelRef.current = waterLevel; // รีเซ็ต Max Level เพื่อให้เริ่มนับใหม่เมื่อน้ำเข้า
            isWaterUnsafe = true;
        }
    }
    
    // *** Logic ปิดปั๊ม/ระบายน้ำเมื่อค่าเข้าสู่เกณฑ์ปกติ (หากไม่ถูก Dashboard จัดการไปก่อน) ***
    if (!isWaterUnsafe) {
        if (isPumpOn && waterLevel >= min + 1) { // ปิดปั๊มเมื่อสูงกว่า min + buffer
            setPumpOn(false);
        }
        if (isDrainOn && waterLevel <= max - 1) { // ปิดระบายน้ำเมื่อต่ำกว่า max - buffer
            setDrainOn(false);
        }
    }


    // === 3. Logic ค่า pH (คงเดิม) ===
    const { ph } = sensorData;

    if (ph < 5.5 && phStatusRef.current !== 'ACIDIC') {
      onLog('CRITICAL', '🧪 ดินเป็นกรดจัด (Acidic)', `pH ${ph.toFixed(1)} - ควรเติมปูนขาว`);
      phStatusRef.current = 'ACIDIC';
    } else if (ph > 7.5 && phStatusRef.current !== 'ALKALINE') {
      onLog('WARNING', '🧪 ดินเป็นด่าง (Alkaline)', `pH ${ph.toFixed(1)} - ควรใช้น้ำชะล้าง`);
      phStatusRef.current = 'ALKALINE';
    } else if (ph >= 5.5 && ph <= 7.5 && phStatusRef.current !== 'NORMAL') {
      onLog('INFO', '🧪 ค่า pH กลับสู่เกณฑ์ปกติ', `pH ${ph.toFixed(1)}`);
      phStatusRef.current = 'NORMAL';
    }
  }, [sensorData, growth.stageLabel, onLog, isPumpOn, isDrainOn, setPumpOn, setDrainOn]); // Dependencies

  return { sensorData, updateSensors };
};