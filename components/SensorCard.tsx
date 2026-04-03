import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native'; // เพิ่ม TouchableOpacity
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  threshold?: { min: number; max: number };
  onPress?: () => void; // เพิ่ม prop นี้
}

export const SensorCard = ({
  title,
  value,
  unit,
  icon,
  color,
  threshold,
  onPress,
}: SensorCardProps) => {
  let status = 'Normal';
  let isAlert = false;

  if (threshold) {
    if (value < threshold.min) {
      status = 'Low';
      isAlert = true;
    } else if (value > threshold.max) {
      status = 'High';
      isAlert = true;
    }
  }

  const statusColorClass = !isAlert ? 'text-green-600' : 'text-red-500';
  const displayColor = !isAlert ? color : '#ef4444';

  // เปลี่ยน View นอกสุดเป็น TouchableOpacity
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      className="w-[48%] h-36 rounded-xl border-l-4 bg-white p-4 shadow-sm"
      style={{ borderLeftColor: displayColor }}>
      <View className="mb-2 flex-row items-center">
        <MaterialCommunityIcons name={icon} size={24} color={displayColor} />
        <Text className="ml-2 flex-1 text-xs text-gray-400" numberOfLines={1}>
          {title}
        </Text>
        <MaterialCommunityIcons name="information-outline" size={14} color="#9CA3AF" />
      </View>

      <Text className="text-2xl font-bold text-gray-800">
        {value.toFixed(1)} <Text className="text-xs font-normal text-gray-400">{unit}</Text>
      </Text>

      <View className="mt-1 flex-row items-center justify-between">
        <Text className={`text-xs font-semibold ${statusColorClass}`}>{status}</Text>
      </View>
    </TouchableOpacity>
  );
};
