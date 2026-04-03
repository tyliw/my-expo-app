import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// รับ Props: ข้อมูลปุ๋ย (data) และ ฟังก์ชันกด (onPress)
export const FertilizerCard = ({ data, onPress }: { data: any, onPress: () => void }) => {
  // if (!data) return null;

  // Helper สี
  const getThemeColor = (theme: string) => {
    switch (theme) {
      case 'emerald': return { bg: 'bg-emerald-100', text: 'text-emerald-800', icon: '#059669' };
      case 'blue': return { bg: 'bg-blue-100', text: 'text-blue-800', icon: '#2563EB' };
      case 'amber': return { bg: 'bg-orange-100', text: 'text-orange-800', icon: '#D97706' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-800', icon: '#475569' };
    }
  };

  const colors = getThemeColor(data.theme);

  // --- กรณี 1: ถึงเวลาใส่ปุ๋ย (Active) -> เป็นปุ่มกดได้ ---
  if (data.active) {
    return (
      <TouchableOpacity 
        onPress={onPress}
        className={`mb-4 flex-row items-center justify-between rounded-2xl p-4 ${colors.bg} shadow-sm`}
      >
        <View className="flex-row items-center gap-3">
          <View className="rounded-full bg-white p-2">
            <MaterialCommunityIcons name={data.icon} size={24} color={colors.icon} />
          </View>
          <View>
             <Text className="text-xs font-medium text-gray-500">แนะนำปุ๋ย (Day {data.day})</Text>
             <Text className={`text-lg font-bold ${colors.text}`}>{data.title}</Text>
             <Text className="text-xs text-gray-500">แตะเพื่อดูสูตรและวิธีใส่</Text>
          </View>
        </View>
        
        {/* Arrow Icon indicates clickability */}
        <MaterialCommunityIcons name="chevron-right-circle" size={28} color={colors.icon} style={{ opacity: 0.6 }} />
      </TouchableOpacity>
    );
  }

  // --- กรณี 2: รอรอบถัดไป (Waiting) -> แสดงเฉยๆ กดไม่ได้ ---
  if (data.next) {
    return (
      <View className="mb-4 flex-row items-center justify-between rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">
         <View className="flex-row items-center gap-3">
            <MaterialCommunityIcons name="calendar-clock" size={24} color="#94A3B8" />
            <View>
                <Text className="font-semibold text-gray-600">รอบปุ๋ยถัดไป: {data.next}</Text>
                <Text className="text-xs text-gray-400">อีก {data.daysLeft} วัน จะถึงกำหนดใส่ปุ๋ย</Text>
            </View>
         </View>
      </View>
    );
  }

  return null;
};