// import React from 'react';
// import { View, Text, Image } from 'react-native';
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { VisionAnalysis } from '../types';

// interface VisionCardProps {
//   data: VisionAnalysis;
// }

// export const VisionCard: React.FC<VisionCardProps> = ({ data }) => {
  
//   // กำหนด Style ตามประเภทสิ่งที่เจอ
//   const getCardStyle = () => {
//     switch (data.type) {
//       case 'DISEASE':
//         return { 
//           border: 'border-red-200', 
//           bg: 'bg-red-50', 
//           icon: 'bacteria', 
//           color: '#DC2626', // Red
//           title: 'ตรวจพบโรคพืช' 
//         };
//       case 'PEST':
//         return { 
//           border: 'border-orange-200', 
//           bg: 'bg-orange-50', 
//           icon: 'bug', 
//           color: '#EA580C', // Orange
//           title: 'ตรวจพบแมลงศัตรูพืช' 
//         };
//       case 'NUTRIENT':
//         return { 
//           border: 'border-yellow-200', 
//           bg: 'bg-yellow-50', 
//           icon: 'leaf', 
//           color: '#CA8A04', // Yellow/Gold
//           title: 'วิเคราะห์ธาตุอาหารทางใบ' 
//         };
//       default: // NORMAL
//         return { 
//           border: 'border-emerald-200', 
//           bg: 'bg-white', 
//           icon: 'eye-check', 
//           color: '#059669', // Emerald
//           title: 'AI Vision: ปกติ' 
//         };
//     }
//   };

//   const style = getCardStyle();

//   return (
//     <View className={`rounded-2xl p-4 mb-4 border-2 shadow-sm ${style.border} ${style.bg}`}>
      
// {/* Header */}
//       <View className="flex-row justify-between items-center mb-3">
        
//         <View className="flex-row items-center gap-2">
//           <MaterialCommunityIcons
//             name="camera-iris"
//             size={20}
//             // color={isDanger ? "#ef4444" : "#059669"}
//           />
//           <Text className="font-bold text-gray-700">AI Pest Vision (CNN)</Text>
//         </View>

//         {/* {isDanger && (
//           <View className="bg-red-500 px-2 py-1 rounded">
//             <Text className="text-white text-[10px] font-bold">
//               THREAT DETECTED
//             </Text>
//           </View>
//         )} */}
//       </View>

//       {/* Detail Content */}
//       <View className="ml-1">
//         {/* <Text className="text-gray-600 text-sm mb-2 leading-5">
//            <Text className="font-semibold">อาการ: </Text>
//            {data.details}
//         </Text> */}

//         {/* Recommendation Section (ถ้าไม่ใช่ Normal) */}
//         {data.type !== 'NORMAL' && (
//           <View className="items-center justify-center py-2">
//             <MaterialCommunityIcons name="shield-check" size={40} color="#059669" />
//             <Text className="text-emerald-600 font-semibold mt-2">
//               No pests or diseases detected.
//             </Text>
//             <Text className="text-gray-500 text-[10px] italic">
//               Scanning field via CCTV/Drone...
//             </Text>
//           </View>
//         )}
//       </View>
//     </View>
//   );
// };

import React from 'react';
import { View, Text, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { VisionAnalysis } from '../types';

interface VisionCardProps {
  data: VisionAnalysis;
}

export const VisionCard: React.FC<VisionCardProps> = ({ data }) => {
  
  // กำหนด Style ตามประเภทสิ่งที่เจอ
  const getCardStyle = () => {
    switch (data.type) {
      case 'DISEASE':
        return { 
          border: 'border-red-200', 
          bg: 'bg-red-50', 
          icon: 'bacteria', 
          color: '#DC2626', // Red
          title: 'ตรวจพบโรคพืช' 
        };
      case 'PEST':
        return { 
          border: 'border-red-200', 
          bg: 'bg-red-50', 
          icon: 'bug', 
          color: '#DC2626', // Orange
          title: 'ตรวจพบแมลงศัตรูพืช' 
        };
      case 'NUTRIENT':
        return { 
          border: 'border-orange-200', 
          bg: 'bg-orange-50', 
          icon: 'leaf', 
          color: '#EA580C', // Orange
          title: 'วิเคราะห์ธาตุอาหารทางใบ' 
        };
      default: // NORMAL
        return { 
          border: 'border-emerald-200', 
          bg: 'bg-white', 
          icon: 'eye-check', 
          color: '#059669', // Emerald
          title: 'AI Vision: ปกติ' 
        };
    }
  };

  const style = getCardStyle();

  return (
    <View className={`rounded-2xl p-4 mb-6 border-2 shadow-sm ${style.border} ${style.bg}`}>
      
      {/* Header */}
      <View className="flex-row justify-between items-center mb-3">
        <View className="flex-row items-center gap-2">
          <View className={`p-2 rounded-full bg-white`}>
            <MaterialCommunityIcons name={style.icon as any} size={24} color={style.color} />
          </View>
          <View>
            <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              {style.title}
            </Text>
            <Text className={`text-lg font-bold`} style={{ color: style.color }}>
              {data.label}
            </Text>
          </View>
        </View>
        
        {/* Confidence Badge */}
        <View className="bg-white/60 px-2 py-1 rounded border border-gray-100">
           <Text className="text-[10px] text-gray-500 font-medium">
             Confidence: {data.confidence}%
           </Text>
        </View>
      </View>

      {/* Detail Content */}
      <View className="ml-1">
        <Text className="text-gray-600 text-sm mb-2 leading-5">
           <Text className="font-semibold">อาการ: </Text>
           {data.details}
        </Text>

        {/* Recommendation Section (ถ้าไม่ใช่ Normal) */}
        {data.type !== 'NORMAL' && (
          <View className="mt-2 bg-white p-3 rounded-xl border border-gray-100 flex-row gap-3">
             <MaterialCommunityIcons name="clipboard-pulse" size={20} color={style.color} />
             <View className="flex-1">
                <Text className="text-xs font-bold text-gray-500 mb-1">คำแนะนำ (Action Plan)</Text>
                <Text className="text-sm font-semibold text-gray-800">
                  {data.actionRequired}
                </Text>
             </View>
          </View>
        )}
      </View>
    </View>
  );
};