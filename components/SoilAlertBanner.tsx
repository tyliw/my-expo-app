// components/SoilAlertBanner.tsx
import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { analyzeSoilCondition } from '../utils/soilLogic'; // Import logic ที่เราแยกไว้

interface SoilAlertBannerProps {
  n: number;
  p: number;
  k: number;
  onPress: () => void; // กดเพื่อเปิด Modal รายละเอียด
}

export const SoilAlertBanner = ({ n, p, k, onPress }: SoilAlertBannerProps) => {
  const [visible, setVisible] = useState(false);
  const slideAnim = useMemo(() => new Animated.Value(-100), []); // เริ่มต้นซ่อนอยู่ข้างบน

  const analysis = analyzeSoilCondition(n, p, k);

  // หาปัญหาที่หนักที่สุด (Score สูงสุด)
  const alerts = [
    { name: 'Nitrogen', ...analysis.n },
    { name: 'Phosphorus', ...analysis.p },
    { name: 'Potassium', ...analysis.k },
  ].filter((item) => item.status !== 'NORMAL'); // เอาเฉพาะที่ไม่ปกติ

  // เรียงลำดับความสำคัญ Critical (2) มาก่อน Warning (1)
  const topAlert = alerts.sort((a, b) => b.score - a.score)[0];

  useEffect(() => {
    if (topAlert) {
      setVisible(true);
      // Animation เลื่อนลงมา
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        speed: 12,
        bounciness: 8,
      }).start();
    } else {
      // Animation เลื่อนกลับขึ้นไป
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }
  }, [topAlert, slideAnim]);

  if (!topAlert && !visible) return null;

  // กำหนดสีพื้นหลังตามความรุนแรง
  const bgColor = topAlert?.score === 2 ? 'bg-red-500' : 'bg-orange-500';

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ translateY: slideAnim }] },
      ]}
    >
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={onPress}
        className={`flex-row items-center justify-between p-4 py-3  mx-4  rounded-2xl ${bgColor}`}
      >
        <View className="flex-row items-center flex-1">
          <MaterialCommunityIcons name="alert-circle-outline" size={24} color="white" />
          <View className="ml-3">
            <Text className="text-white font-bold text-sm">
              ตรวจพบความผิดปกติของดิน!
            </Text>
            <Text className="text-white text-xs opacity-90">
              {topAlert?.name}: {topAlert?.message}
            </Text>
          </View>
        </View>
        
        <View className="bg-white/20 rounded-full p-1">
            <MaterialCommunityIcons name="chevron-right" size={20} color="white" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    // position: 'absolute',
    // top: 0,
    // left: 0,
    // right: 0,
    zIndex: 999, // ให้ลอยอยู่เหนือทุกอย่าง
    // elevation: 10,
    backgroundColor: "transparent",
  },
});