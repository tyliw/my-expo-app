import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// --- Header Component ---
// หน้าที่: แสดงชื่อโครงการและข้อมูลสภาพอากาศ (Mockup)
// ใช้ใน: ส่วนบนสุดของ Dashboard

export const Header = () => {
  return (
    <View className="flex-row justify-between items-center mt-2 mb-6 ">
      <View>
        <Text className="text-2xl font-bold text-gray-800">Fact-Driven Paddy</Text>
        <Text className="text-sm text-gray-500">แปลงนาสาธิต ของประเทศ มทส.</Text>
      </View>
      
      {/* ส่วนแสดงสภาพอากาศ (Weather Badge) */}
      <View className="flex-row items-center bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100">
        <Ionicons name="partly-sunny" size={18} color="#F97316" />
        <Text className="ml-2 font-semibold text-orange-600 text-xs">32°C | ฝน 10%</Text>
      </View>
    </View>
  );
};