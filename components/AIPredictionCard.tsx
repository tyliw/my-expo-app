import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AIPrediction } from '../types';

interface AIPredictionCardProps {
  prediction: AIPrediction;
}

export const AIPredictionCard: React.FC<AIPredictionCardProps> = ({ prediction }) => {
  // กำหนดสี Theme ตามสถานะ
  const getTheme = () => {
    switch (prediction.status) {
      case 'CRITICAL':
        return { bg: 'bg-red-100', border: 'border-red-200', textTitle: 'text-red-800', textDesc: 'text-red-700', icon: 'alert-octagram' };
      case 'WARNING':
        return { bg: 'bg-amber-100', border: 'border-amber-200', textTitle: 'text-amber-800', textDesc: 'text-amber-800', icon: 'weather-lightning-rainy' };
      default:
        return { bg: 'bg-green-800', border: 'border-green-900', textTitle: 'text-white', textDesc: 'text-green-50', icon: 'robot-outline' };
    }
  };

  const theme = getTheme();
  const isDarkBg = prediction.status === 'NORMAL';

  return (
    <View className={`${theme.bg} rounded-2xl p-5 mb-6 shadow-sm ${theme.border}`}>
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
            <MaterialCommunityIcons 
                name={theme.icon as any} 
                size={24} 
                color={isDarkBg ? "#fff" : "#991B1B"} 
            />
            <Text className={`${theme.textTitle} text-base font-bold ml-2`}>
                {prediction.title}
            </Text>
        </View>
        <View className="bg-white/20 px-2 py-1 rounded-lg">
            <Text className={`${isDarkBg ? 'text-white' : 'text-gray-800'} text-xs font-bold`}>
                Confidence: {prediction.confidence}%
            </Text>
        </View>
      </View>
      
      <Text className={`${theme.textDesc} text-sm leading-6`}>
        &quot;{prediction.description}&quot;
      </Text>

      {/* Timestamp indicator */}
      <View className="mt-3 flex-row justify-end">
        <Text className={`text-xs ${isDarkBg ? 'text-green-200' : 'text-gray-500'}`}>
            Updated: {prediction.timestamp.toLocaleTimeString()}
        </Text>
      </View>
    </View>
  );
};