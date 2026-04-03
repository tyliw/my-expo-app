// components/SystemLogs.tsx

import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LogEntry } from '../types';

interface SystemLogsProps {
  logs: LogEntry[];
}

export const SystemLogs = ({ logs }: SystemLogsProps) => {
  const getLogColor = (type: 'CRITICAL' | 'WARNING' | 'INFO') => {
    switch (type) {
      case 'CRITICAL': return 'bg-red-500';    // แดง: วิกฤต
      case 'WARNING':  return 'bg-orange-300'; // เหลือง: เตือน
      case 'INFO':     return 'bg-green-500';   // ฟ้า: ข้อมูลทั่วไป/ระดับต่ำ
      default:         return 'bg-gray-400';
    }
  };
  
  return (
    <View className='flex-1'>
      
      <View className="flex-1 bg-white rounded-xl p-4 min-h-[120px] shadow-sm border border-gray-100">
        
        {logs.length === 0 ? (
          <View className="flex-1 justify-center items-center opacity-50">
            <MaterialCommunityIcons name="check-circle-outline" size={40} color="#9CA3AF" />
            <Text className="text-gray-400 mt-2 text-sm">ระบบทำงานปกติ</Text>
          </View>
        ) : (
          logs.map((log) => (
            <View key={log.id} className="flex-row mb-3 border-b border-gray-100 pb-2 last:border-0">
              {/* แถบสีบอกระดับความรุนแรง */}
              <View className={`w-1 h-full rounded-full mr-3 ${getLogColor(log.type)}`} />
              
              <View className="flex-1">
                <Text className="text-[10px] text-gray-400 mb-0.5">
                  {log.timestamp.toLocaleTimeString('th-TH')}
                </Text>
                
                {/* ส่วนหัวข้อแจ้งเตือน */}
                <Text className="text-sm font-semibold text-gray-800">{log.message}</Text>

                {/* --- ส่วนที่เพิ่ม: แสดง Action การตอบสนองของระบบ --- */}
                {log.value && (
                  <Text className="text-xs text-blue-600 mt-1 bg-blue-50 self-start px-2 py-1 rounded">
                    {log.value}
                  </Text>
                )}
                
              </View>
            </View>
          ))
        )}
      </View>
    </View>
  );
};