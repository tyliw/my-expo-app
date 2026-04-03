import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface NPKSensorCardProps {
  n: number;
  p: number;
  k: number;
  onPress: () => void;
}

export const NPKSensorCard: React.FC<NPKSensorCardProps> = ({ n, p, k, onPress }) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="w-[48%] h-36 bg-white rounded-2xl p-4 shadow-sm border-l-4 border-l-amber-700"
    >
      {/* Header */}
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center">
          <View className="w-10 h-10 rounded-full items-center justify-center mr-3 bg-amber-100">
            <MaterialCommunityIcons name="grass" size={24} color="#b45309" />
          </View>
          <View>
            <Text className="text-gray-500 text-xs font-medium">ธาตุอาหารรวม</Text>
          </View>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />
      </View>

      {/* Grid 3 ช่อง แสดงค่า N-P-K */}
      <View className="flex-row justify-between divide-x divide-gray-100">
        
        {/* N - Nitrogen */}
        <View className="flex-1 items-center px-1">
          <Text className="text-green-600 font-bold text-lg">{n}</Text>
          <Text className="text-gray-400 text-[10px] uppercase font-bold">N </Text>
          <Text className="text-gray-300 text-[9px] mt-1">ppm</Text>
        </View>

        {/* P - Phosphorus */}
        <View className="flex-1 items-center px-1">
          <Text className="text-blue-600 font-bold text-lg">{p}</Text>
          <Text className="text-gray-400 text-[10px] uppercase font-bold">P</Text>
          <Text className="text-gray-300 text-[9px] mt-1">ppm</Text>
        </View>

        {/* K - Potassium */}
        <View className="flex-1 items-center px-1">
          <Text className="text-orange-600 font-bold text-lg">{k}</Text>
          <Text className="text-gray-400 text-[10px] uppercase font-bold">K</Text>
          <Text className="text-gray-300 text-[9px] mt-1">ppm</Text>
        </View>

      </View>
    </TouchableOpacity>
  );
};