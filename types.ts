export type GrowthStageID = 'seedling' | 'tillering' | 'panicle' | 'flowering' | 'grain';

export interface GrowthData {
  currentDay: number;      // วันที่ปลูก (1-120)
  stageLabel: string;      // ชื่อระยะ (เช่น ระยะแตกกอ)
  stageId: GrowthStageID;
  progress: number;        // ความคืบหน้า (0.0 - 1.0)
}

export interface PestDetection {
  detected: boolean;
  name: string;            // ชื่อโรค/แมลง
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  timestamp: Date;
  actionRequired: string;  // คำแนะนำการแก้ไข
}

export interface SensorData {
  temp: number;
  humidity: number;
  // soilMoisture: number;
  waterLevel: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  timestamp: Date;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  type: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  value: string;
}

export interface AIPrediction {
  status: 'NORMAL' | 'WARNING' | 'CRITICAL';
  title: string;
  description: string;
  confidence: number; // % ความมั่นใจของ AI
  timestamp: Date;
}

export type VisionType = 'PEST' | 'DISEASE' | 'NUTRIENT' | 'NORMAL';

export interface VisionAnalysis {
  detected: boolean;
  type: VisionType;
  label: string;           // ชื่อสิ่งที่เจอ เช่น "เพลี้ยไฟ", "โรคไหม้", "ใบเหลือง"
  confidence: number;      // % ความมั่นใจ
  severity: 'NORMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  details: string;         // รายละเอียดอาการ
  actionRequired: string;  // คำแนะนำ (ยา, ปุ๋ย NPK)
  timestamp: Date;
}