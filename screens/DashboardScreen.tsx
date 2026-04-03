import React, { useEffect, useRef, useState } from 'react';
// 1. เพิ่ม TouchableWithoutFeedback เข้ามาใน import
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Header } from '../components/Header';
import { GrowthCard } from '../components/GrowthCard';
import { VisionCard } from '../components/VisionCard';
import { SensorCard } from '../components/SensorCard';
import { SystemLogs } from '../components/SystemLogs';

import { useSmartFarmSimulation } from '../hooks/useSmartFarmSimulation';
import { THRESHOLDS, SENSOR_INFO } from '../constants/constants';
import { AIPredictionCard } from 'components/AIPredictionCard';
import { NPKSensorCard } from 'components/NPKSensorCard';
import { useFarmContext } from 'contexts/FarmContext';
import { FertilizerCard } from 'components/FertilizerCard';
import { analyzeSoilCondition } from 'utils/soilLogic';
import { SoilAlertBanner } from 'components/SoilAlertBanner';


export default function DashboardScreen() {
  const { sensorData, growth, logs, aiPrediction, visionAnalysis } = useSmartFarmSimulation();

  const [modalVisible, setModalVisible] = useState(false);
  const [NPKmodalVisible, setNPKModalVisible] = useState(false);
  const [selectedSensorKey, setSelectedSensorKey] = useState<keyof typeof SENSOR_INFO | null>(null);
  const [fertilizerModalVisible, setFertilizerModalVisible] = useState(false);
  const [soilAnalysis, setSoilAnalysis] = useState<any>(null);
  const { isPumpOn, setPumpOn, isDrainOn, setDrainOn } = useFarmContext();
  const isAlertShowing = useRef(false);
  const handleOpenModal = (key: keyof typeof SENSOR_INFO) => {
    setSelectedSensorKey(key);
    setModalVisible(true);
  };

  const activeInfo = selectedSensorKey ? SENSOR_INFO[selectedSensorKey] : null;

  const getFertilizerAdvice = (currentDay: number) => {
    if (currentDay <= 5) {
      return {
        day: currentDay,
        title: 'ช่วงเตรียมดิน/รองพื้น',
        formula: '16-16-8',
        amount: '15–20 กก./ไร่',
        method: 'โรยให้ทั่วนาและไถคลุกดินเล็กน้อย',
        benefit: 'ต้นตั้งตัวดี รากแข็งแรง',
        active: true,
        theme: 'emerald',
        icon: 'sprout',
      };
    } else if (currentDay >= 20 && currentDay <= 30) {
      return {
        day: currentDay,
        title: 'ช่วงแตกกอ (Tillering)',
        formula: '46-0-0 (ยูเรีย)',
        amount: '10–15 กก./ไร่',
        method: 'แบ่งใส่เป็น 2 ครั้ง จะช่วยลดการสูญเสียไนโตรเจน',
        benefit: 'ใบเขียว โตเร็ว แตกกอเยอะ',
        active: true,
        theme: 'blue',
        icon: 'grass',
      };
    } else if (currentDay >= 45 && currentDay <= 55) {
      return {
        day: currentDay,
        title: 'ช่วงตั้งท้อง (Panicle)',
        formula: '12-24-12 หรือ 13-13-21',
        amount: '15–20 กก./ไร่',
        method: 'โรยรอบต้น ให้ไกลจากต้นตรง ๆ',
        benefit: 'เมล็ดเต็มน้ำหนักดี ลดข้าวลีบ',
        active: true,
        theme: 'amber',
        icon: 'flower-pollen',
      };
    }
    // Waiting states
    if (currentDay < 20) return { next: 'ช่วงแตกกอ', daysLeft: 20 - currentDay, active: false };
    if (currentDay < 45) return { next: 'ช่วงตั้งท้อง', daysLeft: 45 - currentDay, active: false };
    return { done: true, active: false };
  };

  // เรียกใช้ฟังก์ชัน
  const fertilizerData: any = getFertilizerAdvice(growth.currentDay);

  const getFertilizerModalTheme = (theme: string) => {
    switch (theme) {
      case 'emerald':
        return {
          title: 'text-emerald-700',
          boxBg: 'bg-emerald-50',
          boxBorder: 'border-emerald-200',
          buttonBg: 'bg-emerald-600',
          iconColor: '#059669', // Emerald-600
        };
      case 'blue':
        return {
          title: 'text-blue-700',
          boxBg: 'bg-blue-50',
          boxBorder: 'border-blue-200',
          buttonBg: 'bg-blue-600',
          iconColor: '#2563EB', // Blue-600
        };
      case 'amber':
        return {
          title: 'text-orange-700', // ใช้ orange แทน amber เพื่อให้สีสดชัดเจนเหมือนใน Card
          boxBg: 'bg-orange-50',
          boxBorder: 'border-orange-200',
          buttonBg: 'bg-orange-600',
          iconColor: '#ea580c', // Orange-600
        };
      default:
        return {
          title: 'text-gray-700',
          boxBg: 'bg-gray-50',
          boxBorder: 'border-gray-200',
          buttonBg: 'bg-gray-600',
          iconColor: '#4b5563',
        };
    }
  };

  const fTheme = getFertilizerModalTheme(fertilizerData.theme || 'default');

  const getWaterLevelThreshold = (stageLabel: string) => {
    switch (stageLabel) {
      case 'ระยะกล้า (Seedling)':
        return { min: 3, max: 5 };
      case 'ระยะแตกกอ (Tillering)':
        return { min: 5, max: 8 };
      case 'ระยะตั้งท้อง (Panicle)':
        return { min: 10, max: 15 };
      case 'ระยะสร้างเมล็ด (Grain Filling)':
        return { min: 0, max: 0 }; // ต้องแห้งสนิท (>0 คือแดง)
      default:
        return { min: 0, max: 20 }; // ค่า Default
    }
  };

  useEffect(() => {
    const { min, max } = getWaterLevelThreshold(growth.stageLabel);
    const currentWater = sensorData.waterLevel;

    // คำนวณค่ากลาง (Ideal Target) เพื่อใช้ปิดปั๊ม (ไม่ปิดทันทีที่แตะขอบ เพื่อกันค่าแกว่ง)
    const idealTarget = (min + max) / 2;

    // ============================================
    // ส่วนที่ 1: Auto-Stop (ปิดเองเมื่อค่าเหมาะสม)
    // ============================================

    // ถ้าปั๊มน้ำเข้าทำงานอยู่ และ น้ำสูงถึงค่ากลางแล้ว -> ปิดปั๊ม
    if (isPumpOn && currentWater >= idealTarget) {
      setPumpOn(false);
      // (Optional) อาจจะส่ง Toast บอก User ว่า "ระดับน้ำเหมาะสมแล้ว ปิดปั๊มอัตโนมัติ"
    }

    // ถ้าระบายน้ำออกทำงานอยู่ และ น้ำลดลงมาถึงค่ากลางแล้ว -> ปิดระบายน้ำ
    if (isDrainOn && currentWater <= idealTarget) {
      setDrainOn(false);
    }

    // ============================================
    // ส่วนที่ 2: Smart Alert (แจ้งเตือนเมื่อหลุดเกณฑ์)
    // ============================================

    // เช็คว่า Alert ค้างอยู่ไหม? ถ้าค้างอยู่ให้ return ออกไปเลย ไม่ต้อง Alert ซ้ำ
    if (isAlertShowing.current) return;

    // กรณี: น้ำต่ำเกินไป (Low Water)
    // เงื่อนไข: น้ำต่ำกว่า min AND ปั๊มยังไม่เปิด
    if (currentWater < min && !isPumpOn) {
      isAlertShowing.current = true; // ล็อกว่า Alert กำลังขึ้น

      Alert.alert(
        '⚠️ ระดับน้ำต่ำวิกฤต',
        `ระดับน้ำปัจจุบัน: ${currentWater} cm (ขั้นต่ำ: ${min})\nระบบแนะนำให้ "เปิดปั๊มน้ำเข้า"`,
        [
          {
            text: 'ไม่ทำรายการ',
            style: 'cancel',
            onPress: () => {
              isAlertShowing.current = false;
            }, // ปลดล็อกเมื่อกดปิด
          },
          {
            text: 'เปิดปั๊ม',
            onPress: () => {
              setPumpOn(true);
              if (isDrainOn) setDrainOn(false); // Safety: ปิดท่อระบายด้วยถ้ามันเปิดอยู่
              isAlertShowing.current = false; // ปลดล็อก
            },
          },
        ]
      );
    }

    // กรณี: น้ำสูงเกินไป (High Water)
    // เงื่อนไข: น้ำสูงกว่า max AND ท่อระบายยังไม่เปิด
    else if (currentWater > max && !isDrainOn) {
      isAlertShowing.current = true; // ล็อก

      Alert.alert(
        '⚠️ ระดับน้ำสูงวิกฤต',
        `ระดับน้ำปัจจุบัน: ${currentWater} cm (สูงสุด: ${max})\nระบบแนะนำให้ "ระบายน้ำออก"`,
        [
          {
            text: 'ไม่ทำรายการ',
            style: 'cancel',
            onPress: () => {
              isAlertShowing.current = false;
            },
          },
          {
            text: 'ระบายน้ำ',
            onPress: () => {
              setDrainOn(true);
              if (isPumpOn) setPumpOn(false); // Safety: ปิดปั๊มน้ำเข้าด้วย
              isAlertShowing.current = false;
            },
          },
        ]
      );
    }
  }, [sensorData.waterLevel, growth.stageLabel, isPumpOn, isDrainOn]); // Dependencies

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NORMAL':
        return '#16a34a'; // Green-600 (ปกติ)
      case 'HIGH':
        return '#ef4444'; // Red-500 (สูงเกิน)
      case 'CRITICAL':
        return '#dc2626'; // Red-600 (วิกฤต)
      case 'LOW':
        return '#ea580c'; // Orange-600 (ต่ำ)
      case 'WARNING':
        return '#d97706'; // Amber-600 (เตือน/ค่อนข้างต่ำ)
      default:
        return '#4b5563'; // Gray-600 (ค่า Default)
    }
  };

  // เมื่อกด Card ให้คำนวณค่าและเปิด Modal
  const handleOpenNPKModal = () => {
    const analysis = analyzeSoilCondition(
      sensorData.nitrogen,
      sensorData.phosphorus,
      sensorData.potassium
    );
    setSoilAnalysis(analysis);
    setNPKModalVisible(true);
  };

  return (
    <View className="bg-white">
      <SoilAlertBanner
        n={sensorData.nitrogen}
        p={sensorData.phosphorus}
        k={sensorData.potassium}
        onPress={handleOpenNPKModal} // กด Banner แล้วเปิด Modal รายละเอียดเลย
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Header />
        <GrowthCard data={growth} />
        <FertilizerCard data={fertilizerData} onPress={() => setFertilizerModalVisible(true)} />
        {/* <AIPredictionCard prediction={aiPrediction} /> */}

        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="chart-line" size={20} color="#059669" />
          <Text style={styles.sectionTitle}>Real-time Sensors</Text>
        </View>

        <View style={styles.grid}>
          <SensorCard
            title="ระดับน้ำในนา" // เปลี่ยนชื่อ
            value={sensorData.waterLevel} // เปลี่ยนค่าเป็น waterLevel
            unit="cm" // เปลี่ยนหน่วย
            icon="waves" // เปลี่ยนไอคอน (แนะนำ waves หรือ water)
            color="#0EA5E9" // สีฟ้า Sky Blue
            // Threshold อาจจะไม่ใส่ก็ได้ เพราะระดับน้ำเหมาะสมเปลี่ยนตามระยะ
            // หรือใส่ขอบเขตความปลอดภัยทั่วไป 0-20
            threshold={getWaterLevelThreshold(growth.stageLabel)}
            onPress={() => handleOpenModal('waterLevel')} // เรียก Modal ตัวใหม่
          />
          <SensorCard
            title="ค่า pH ดิน"
            value={sensorData.ph}
            unit="pH"
            icon="flask-outline"
            color="#A855F7"
            threshold={THRESHOLDS.ph}
            onPress={() => handleOpenModal('ph')}
          />
          <SensorCard
            title="อุณหภูมิ"
            value={sensorData.temp}
            unit="°C"
            icon="thermometer"
            color="#F97316"
            threshold={THRESHOLDS.temp}
            onPress={() => handleOpenModal('temp')}
          />
          <NPKSensorCard
            n={sensorData.nitrogen}
            p={sensorData.phosphorus}
            k={sensorData.potassium}
            onPress={handleOpenNPKModal}
          />
        </View>
        <VisionCard data={visionAnalysis} />

        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="history" size={20} color="#059669" />
          <Text style={styles.sectionTitle}>System Triggers (Log)</Text>
        </View>
        <SystemLogs logs={logs} />
      </ScrollView>

      {/* --- MODAL AREA (แก้ไขตรงนี้) --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        {/* 2. เปลี่ยน View เป็น TouchableOpacity เพื่อกดพื้นหลังแล้วปิด */}
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setModalVisible(false)}>
          {/* 3. ใช้ TouchableWithoutFeedback หุ้มเนื้อหาข้างใน เพื่อกันไม่ให้กดที่กล่องแล้ว Modal ปิด */}
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              {activeInfo && (
                <>
                  <View className="mb-4 flex-row items-center justify-between border-b border-gray-100 pb-2">
                    <Text className="flex-1 text-xl font-bold text-gray-800">
                      {activeInfo.title}
                    </Text>
                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                      <MaterialCommunityIcons name="close-circle" size={28} color="#9CA3AF" />
                    </TouchableOpacity>
                  </View>

                  <ScrollView>
                    <View className="mb-4 rounded-lg bg-blue-50 p-3">
                      <Text className="leading-6 text-gray-700">{activeInfo.description}</Text>
                    </View>

                    <Text className="mb-2 font-bold text-gray-800">ผลกระทบ:</Text>
                    <View className="mb-2 flex-row">
                      <MaterialCommunityIcons name="arrow-down-bold" size={20} color="#EF4444" />
                      <Text className="ml-2 flex-1 text-gray-600">
                        <Text className="font-semibold text-red-500">ต่ำเกินไป: </Text>
                        {activeInfo.lowImpact}
                      </Text>
                    </View>

                    <View className="mb-4 flex-row">
                      <MaterialCommunityIcons name="arrow-up-bold" size={20} color="#EF4444" />
                      <Text className="ml-2 flex-1 text-gray-600">
                        <Text className="font-semibold text-red-500">สูงเกินไป: </Text>
                        {activeInfo.highImpact}
                      </Text>
                    </View>

                    <View className=" rounded-lg p-3" style={{ backgroundColor: '#dcfce7' }}>
                      <View className="flex-1 text-sm font-medium text-green-800">
                        <Text>
                          <MaterialCommunityIcons
                            name="lightbulb-on-outline"
                            size={20}
                            color="#059669"
                          />{' '}
                          คำแนะนำ:
                        </Text>
                        <Text>{activeInfo.advice}</Text>
                      </View>
                    </View>
                  </ScrollView>
                </>
              )}
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </Modal>

      {/* --- MODAL 2: FERTILIZER DETAILS (อันใหม่ เพิ่มต่อท้าย) --- */}
      <Modal
        animationType="fade" // ลองเปลี่ยนเป็น slide เพื่อความรู้สึกต่างกัน
        transparent={true}
        visible={fertilizerModalVisible}
        onRequestClose={() => setFertilizerModalVisible(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setFertilizerModalVisible(false)}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              {/* Header Modal */}
              <View className="mb-4 flex-row items-center justify-between border-b border-gray-100 pb-2">
                <View className="flex-row items-center gap-2">
                  <MaterialCommunityIcons name={fertilizerData.icon} size={24} color="#334155" />
                  <Text className="text-xl font-bold text-gray-800">รายละเอียดการใส่ปุ๋ย</Text>
                </View>
                <TouchableOpacity onPress={() => setFertilizerModalVisible(false)}>
                  <MaterialCommunityIcons name="close-circle" size={28} color="#9CA3AF" />
                </TouchableOpacity>
              </View>

              {/* Content */}
              <ScrollView>
                <Text className="mb-2 text-center text-lg font-bold text-blue-600">
                  {fertilizerData.title}
                </Text>

                {/* กล่องสูตรปุ๋ย */}
                <View className="mb-4 items-center rounded-xl  bg-blue-50 p-4">
                  <Text className="mb-1 text-sm text-gray-500">สูตรปุ๋ยที่แนะนำ</Text>
                  <Text className="text-4xl font-black text-slate-800">
                    {fertilizerData.formula}
                  </Text>
                </View>

                {/* รายละเอียด */}
                <View className="space-y-4">
                  <View className="flex-row gap-3">
                    <View className="h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                      <MaterialCommunityIcons name="scale" size={20} color="#ea580c" />
                    </View>
                    <View className="flex-1">
                      <Text className="font-bold text-gray-700">ปริมาณ:</Text>
                      <Text className="text-gray-600">{fertilizerData.amount}</Text>
                    </View>
                  </View>

                  <View className="flex-row gap-3">
                    <View className="h-10 w-10 items-center justify-center rounded-full bg-green-100">
                      <MaterialCommunityIcons name="shovel" size={20} color="#16a34a" />
                    </View>
                    <View className="flex-1">
                      <Text className="font-bold text-gray-700">วิธีใส่:</Text>
                      <Text className="leading-5 text-gray-600">{fertilizerData.method}</Text>
                    </View>
                  </View>

                  <View className="flex-row gap-3">
                    <View className="h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                      <MaterialCommunityIcons name="star-face" size={20} color="#9333ea" />
                    </View>
                    <View className="flex-1">
                      <Text className="font-bold text-gray-700">ประโยชน์:</Text>
                      <Text className="leading-5 text-gray-600">{fertilizerData.benefit}</Text>
                    </View>
                  </View>
                </View>

                {/* ปุ่มปิดด้านล่าง */}
                <TouchableOpacity
                  className="mt-6 items-center rounded-xl bg-slate-800 p-3"
                  onPress={() => setFertilizerModalVisible(false)}>
                  <Text className="font-bold text-white">รับทราบ</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={NPKmodalVisible}
        onRequestClose={() => setNPKModalVisible(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setNPKModalVisible(false)}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              {/* Header */}
              <View className="mb-4 flex-row items-center justify-between gap-2 border-b border-gray-100 pb-2">
                {/* <MaterialCommunityIcons name="flask" size={24} color="#b45309" /> */}
                <Text className="text-xl font-bold text-gray-800">วิเคราะห์ธาตุอาหารดิน</Text>
                <TouchableOpacity onPress={() => setNPKModalVisible(false)}>
                  <MaterialCommunityIcons name="close-circle" size={28} color="#9CA3AF" />
                </TouchableOpacity>
              </View>

              {soilAnalysis ? (
                <View className="space-y-4">
                  {/* --- 1. Section: Nitrogen (N) --- */}
                  <View
                    className="mb-2 rounded-xl border-green-100 p-3"
                    style={{ backgroundColor: '#f0fdf4' }}>
                    <View className="mb-1 flex-row justify-between">
                      <Text className="font-bold">Nitrogen (N)</Text>
                      {/* แก้ไขตรงนี้: เรียก getStatusColor */}
                      <Text
                        className="font-bold"
                        style={{ color: getStatusColor(soilAnalysis.n.status) }}>
                        {sensorData.nitrogen} ppm
                      </Text>
                    </View>
                    <View className="flex-row items-start gap-2">
                      {/* แก้ไข Icon color */}
                      <MaterialCommunityIcons
                        name={soilAnalysis.n.icon}
                        size={20}
                        color={getStatusColor(soilAnalysis.n.status)}
                      />
                      {/* แก้ไข Text color (ใช้ style แทน className เพื่อความชัวร์ หรือใช้ className เดิมก็ได้ถ้า mapping ถูก) */}
                      <Text
                        className="flex-1 text-sm font-medium"
                        style={{ color: getStatusColor(soilAnalysis.n.status) }}>
                        {soilAnalysis.n.message}
                      </Text>
                    </View>
                  </View>

                  {/* --- 2. Section: Phosphorus (P) --- */}
                  <View className="mb-2 rounded-xl border-blue-100 bg-blue-50 p-3">
                    <View className="mb-1 flex-row justify-between">
                      <Text className="font-bold">Phosphorus (P)</Text>
                      {/* แก้ไขตรงนี้ */}
                      <Text
                        className="font-bold"
                        style={{ color: getStatusColor(soilAnalysis.p.status) }}>
                        {sensorData.phosphorus} ppm
                      </Text>
                    </View>
                    <View className="flex-row items-start gap-2">
                      <MaterialCommunityIcons
                        name={soilAnalysis.p.icon}
                        size={20}
                        color={getStatusColor(soilAnalysis.p.status)}
                      />
                      <Text
                        className="flex-1 text-sm font-medium"
                        style={{ color: getStatusColor(soilAnalysis.p.status) }}>
                        {soilAnalysis.p.message}
                      </Text>
                    </View>
                  </View>

                  {/* --- 3. Section: Potassium (K) --- */}
                  <View className="rounded-xl border-orange-100 bg-orange-50 p-3">
                    <View className="mb-1 flex-row justify-between">
                      <Text className="font-bold">Potassium (K)</Text>
                      {/* แก้ไขตรงนี้ */}
                      <Text
                        className="font-bold"
                        style={{ color: getStatusColor(soilAnalysis.k.status) }}>
                        {sensorData.potassium} ppm
                      </Text>
                    </View>
                    <View className="flex-row items-start gap-2">
                      <MaterialCommunityIcons
                        name={soilAnalysis.k.icon}
                        size={20}
                        color={getStatusColor(soilAnalysis.k.status)}
                      />
                      <Text
                        className="flex-1 text-sm font-medium"
                        style={{ color: getStatusColor(soilAnalysis.k.status) }}>
                        {soilAnalysis.k.message}
                      </Text>
                    </View>
                  </View>

                  <Text className="mt-2 text-center text-xs text-gray-400">
                    * ค่าที่แสดงเป็นค่า ppm (part per million) จากเซนเซอร์
                  </Text>
                </View>
              ) : (
                <Text>กำลังโหลดข้อมูล...</Text>
              )}
              <TouchableOpacity
                className="mt-6 items-center rounded-xl bg-slate-800 p-3"
                onPress={() => setNPKModalVisible(false)}>
                <Text className="font-bold text-white">ปิดหน้าต่าง</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

// Styles คงเดิม
const styles = StyleSheet.create({
  scrollContent: { padding: 16, paddingBottom: 40 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    width: '100%',
    maxWidth: 548,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
