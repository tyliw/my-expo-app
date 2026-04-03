import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// --- VLM Button Component ---
// หน้าที่: ปุ่ม Floating Action Button (FAB) สำหรับเปิดกล้อง
// จุดประสงค์: เป็น Entry point เข้าสู่ฟีเจอร์ Vision Language Model

interface VLMButtonProps {
  onPress?: () => void;
}

export const VLMButton = ({ onPress }: VLMButtonProps) => {
  return (
    <TouchableOpacity 
      className="absolute bottom-8 self-center bg-green-700 flex-row items-center py-3 px-6 rounded-full shadow-xl shadow-green-900/40 active:scale-95 transform transition-all"
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Ionicons name="camera" size={24} color="#fff" />
      <Text className="text-white font-bold ml-2 text-base">วิเคราะห์ใบข้าว (VLM)</Text>
    </TouchableOpacity>
  );
};