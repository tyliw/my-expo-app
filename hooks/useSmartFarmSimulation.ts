import { useState, useEffect, useRef, useCallback } from 'react';
import { LogEntry } from '../types';
import { useSensorSimulation } from './simulation/useSensorSimulation';
import { useGrowthSimulation } from './simulation/useGrowthSimulation';
import { useVisionLogic } from './simulation/useVisionLogic';
import { useSystemHealth } from './simulation/useSystemHealth';

// Helper function for logs
const generateId = () => Math.random().toString(36).substr(2, 9);

export const useSmartFarmSimulation = () => {
  const [active, setActive] = useState(true);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // --- ปรับปรุงฟังก์ชัน addLog เพื่อป้องกัน Log ซ้ำ ---
  const addLog = useCallback((type: 'CRITICAL' | 'WARNING' | 'INFO', msg: string, val: string = '-') => {
    setLogs((prev) => {
      // 1. ตรวจสอบว่ามี Log ก่อนหน้าหรือไม่
      if (prev.length > 0) {
        const lastLog = prev[0];
        
        // 2. เช็คความซ้ำซ้อน: ถ้า Type, Message และ Value เหมือน Log ล่าสุดเป๊ะๆ
        // ให้คืนค่า prev เดิมกลับไปเลย (ไม่เพิ่ม Log ใหม่)
        if (lastLog.type === type && lastLog.message === msg && lastLog.value === val) {
          return prev;
        }
      }

      // 3. ถ้าไม่ซ้ำ ให้เพิ่ม Log ใหม่ตามปกติ และตัดให้เหลือ 20 รายการล่าสุด
      return [
        {
          id: generateId(),
          timestamp: new Date(),
          type,
          message: msg,
          value: val,
        },
        ...prev,
      ].slice(0, 20);
    });
  }, []);

  // Import Sub-hooks
  const { growth, updateGrowth } = useGrowthSimulation();
  const { sensorData, updateSensors } = useSensorSimulation(addLog, growth );
  const { visionAnalysis, analyzeVision } = useVisionLogic();
  const { aiPrediction, analyzeSystemHealth } = useSystemHealth();

  // เก็บค่า Sensor ก่อนหน้าเพื่อใช้เปรียบเทียบ
  const prevSensorRef = useRef(sensorData);

  // --- Main Loop ---
  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      // สั่งอัปเดต Sensor และ Growth (Data Generation)
      updateGrowth();
      updateSensors();
    }, 2000);

    return () => clearInterval(interval);
  }, [active, updateSensors, updateGrowth]);

  // --- Reaction Loop: เมื่อ Sensor เปลี่ยน ให้วิเคราะห์ผล ---
  useEffect(() => {
    if (!active) return;
    
    // 1. วิเคราะห์สุขภาพระบบ (ส่ง addLog เข้าไป)
    analyzeSystemHealth(prevSensorRef.current, sensorData, addLog);
    
    // 2. วิเคราะห์ Vision (ส่ง addLog เข้าไป)
    analyzeVision(sensorData, growth.stageId, addLog);

    // อัปเดต ref สำหรับรอบถัดไป
    prevSensorRef.current = sensorData;

  }, [sensorData]); // ทำงานทุกครั้งที่ Sensor เปลี่ยน

  return {
    sensorData,
    growth,
    visionAnalysis,
    aiPrediction,
    logs,
    active,
    setActive,
    addLog // Export เผื่อ UI อยาก Manual Log
  };
};