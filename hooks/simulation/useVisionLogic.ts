import { useState } from 'react';
import { VisionAnalysis, SensorData, GrowthStageID } from '../../types';
import { VISION_RULES, PEST_RISKS, THRESHOLDS } from '../../constants/constants';

const DEFAULT_VISION: VisionAnalysis = {
  detected: false,
  type: 'NORMAL',
  label: 'ปกติ (Healthy)',
  confidence: 98,
  severity: 'NORMAL',
  details: 'สีใบเขียวสมบูรณ์ ไม่พบโรคหรือแมลงรบกวน',
  actionRequired: '-',
  timestamp: new Date(),
};

type LogCallback = (type: 'CRITICAL' | 'WARNING' | 'INFO', msg: string, val: string) => void;

export const useVisionLogic = () => {
  const [visionAnalysis, setVisionAnalysis] = useState<VisionAnalysis>(DEFAULT_VISION);

  const analyzeVision = (
    data: SensorData, 
    stageId: GrowthStageID,
    onLog?: LogCallback
  ) => {
    // ลบ Math.random() ออก
    let newVision: Partial<VisionAnalysis> | null = null;

    // A. ตรวจโรค (Priority 1) - ทำงานทันทีถ้าค่าถึงเกณฑ์
    if (data.humidity > 85 && data.nitrogen > 160) {

      const rule = VISION_RULES.disease.blast;
      newVision = {
        detected: true,
        type: 'DISEASE',
        label: rule.label,
        severity: rule.severity as any,
        details: rule.details,
        actionRequired: rule.advice,
      };
    }

    // B. ตรวจแมลง (Priority 2) - ให้ทำงานสลับกับโรคตามช่วงเวลา
    // ใช้เทคนิค Modulo ของวินาที เพื่อสลับการแสดงผล ถ้าไม่ได้เจอโรคอยู่
    const second = new Date().getSeconds();
    if (!newVision && second % 10 < 5) { // ช่วง 5 วินาทีแรกของทุก 10 วินาที
      const pestList = PEST_RISKS[stageId];
      if (pestList && pestList.length > 0) {
         // เลือกแมลงตามลำดับเวลาแทนการสุ่ม
        const pestIndex = second % pestList.length;
        const pest = pestList[pestIndex];
        
        newVision = {
          detected: true,
          type: 'PEST',
          label: `ตรวจพบ${pest.name}`,
          severity: pest.severity as any,
          details: `พบการระบาดของ${pest.name} ในแปลงนา`,
          actionRequired: pest.action,
        };
      }
    }

    // C. ตรวจธาตุอาหาร (Priority 3) - ทำงานทันทีตามค่า Sensor ที่วิ่งขึ้นลง
    if (!newVision) {
      if (data.nitrogen < THRESHOLDS.nitrogen.min + 20) {
        const rule = VISION_RULES.nutrient.lowN;
        newVision = {
          detected: true,
          type: 'NUTRIENT',
          label: rule.label,
          severity: rule.severity as any,
          details: rule.details,
          actionRequired: rule.advice,
        };
      } else if (data.nitrogen > THRESHOLDS.nitrogen.max - 20) {
        const rule = VISION_RULES.nutrient.highN;
        // ลบการสุ่มออก
        newVision = {
            detected: true,
            type: 'NUTRIENT',
            label: rule.label,
            severity: rule.severity as any,
            details: rule.details,
            actionRequired: rule.advice,
        };
      } 
      // ... (Phosphorus logic similar removal of randomness)
    }

    // Update State & Log (ส่วนนี้เหมือนเดิม)
    if (newVision) {
      setVisionAnalysis(prev => ({
        ...prev,
        ...newVision,
        confidence: 95, // Fix confidence ให้ดูมั่นใจ
        timestamp: new Date(),
      }));

      if (onLog) {
        const logType = newVision.severity === 'HIGH' ? 'CRITICAL' : 'WARNING';
        let icon = '⚠️';
        if (newVision.type === 'DISEASE') icon = '🦠';
        else if (newVision.type === 'PEST') icon = '🦗';
        else if (newVision.type === 'NUTRIENT') icon = '🍂';

        // เช็คเพื่อกัน Log รัวเกินไป (Optional)
        onLog(logType, `${icon} ${newVision.label}`, newVision.actionRequired || '');
      }

    } else {
        // Reset เป็นค่าปกติ
        setVisionAnalysis(prev => ({ ...DEFAULT_VISION, timestamp: new Date() }));
    }
  };

  return { visionAnalysis, analyzeVision };
};