import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SystemLogs } from 'components/SystemLogs';
import { useSmartFarmSimulation } from 'hooks/useSmartFarmSimulation';
import { useFarmContext } from 'contexts/FarmContext';

const ControlItem = ({ icon, title, value, onValueChange, colorTheme }: any) => {
  // Mapping สีเพื่อให้ Tailwind เห็น Class name ชัดเจน (Dynamic string แบบ `bg-${color}-100` มักจะมีปัญหากับ NativeWind)
  const getColors = (theme: string) => {
    switch (theme) {
      case 'blue':
        return 'bg-blue-100';
      case 'orange':
        return 'bg-orange-100';
      case 'yellow':
        return 'bg-yellow-100';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <View className="mb-4 flex-row items-center justify-between rounded-xl bg-white p-4  shadow-sm">
      <View className="flex-row items-center gap-3">
        <View className={`rounded-full p-3 ${getColors(colorTheme)}`}>
          <MaterialCommunityIcons name={icon} size={24} color={value ? '#10B981' : '#64748B'} />
        </View>
        <Text className="text-lg font-semibold text-slate-700">{title}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#E2E8F0', true: '#A7F3D0' }}
        thumbColor={value ? '#10B981' : '#f4f3f4'}
      />
    </View>
  );
};

// --- หน้า Controls (สั่งงานด้วยมือ) ---
export const ControlScreen = () => {
  const { isPumpOn, setPumpOn, isDrainOn, setDrainOn } = useFarmContext();

  return (
    <View className="flex-1 bg-white p-5 pt-12">
      <Text className="mb-6 mt-2 text-2xl font-bold text-slate-800">Manual Control</Text>
      <ControlItem
        icon="water-pump"
        title="ปั๊มน้ำเข้า"
        value={isPumpOn} // ใช้ค่าจาก Context
        onValueChange={setPumpOn} // ใช้ฟังก์ชันจาก Context
        colorTheme="blue"
      />
      <ControlItem
        icon="water-pump-off" // แนะนำเปลี่ยน icon ให้ต่างกันนิดหน่อย
        title="ระบายน้ำออก"
        value={isDrainOn} // ใช้ค่าจาก Context
        onValueChange={setDrainOn} // ใช้ฟังก์ชันจาก Context
        colorTheme="orange" // เปลี่ยนสีให้แยกง่ายขึ้น
      />
      {/* <ControlItem
        icon="water-pump"
        title="ปั๊มน้ำเข้า"
        value={pump}
        onValueChange={setPump} // ส่ง function setPump โดยตรง
        colorTheme="blue"
      />
      <ControlItem
        icon="water-pump"
        title="ระบายน้ำออก"
        value={drainPump}
        onValueChange={setDrainPump} // ส่ง function setPump โดยตรง
        colorTheme="blue"
      /> */}
      {/* <View className="mt-6 rounded-lg border border-orange-100 bg-orange-50 p-4">
        <Text className="text-center text-orange-800">
          ⚠️ การสั่งงานด้วยมือจะระงับระบบ AI ชั่วคราว 1 ชม.
        </Text>
      </View> */}
    </View>
  );
};
// --- หน้า History (ประวัติ) ---
export const HistoryScreen = () => {
  const { logs } = useSmartFarmSimulation();
  return (
    <View className="flex-1 bg-white">
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text className="mb-6 mt-2  text-2xl font-bold text-slate-800 ">System Triggers (Log)</Text>
        <SystemLogs logs={logs} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContent: { padding: 16, paddingBottom: 40 },
});

// --- หน้า Settings (ตั้งค่า) ---
export const SettingsScreen = () => {
  const Menu = ({ icon, title, sub }: any) => (
    <TouchableOpacity className="mb-3 flex-row items-center rounded-xl bg-white p-4 shadow-sm">
      <View className="mr-4 rounded-lg bg-slate-100 p-2">
        <MaterialCommunityIcons name={icon} size={24} color="#475569" />
      </View>
      <View className="flex-1">
        <Text className="text-base font-semibold text-slate-800">{title}</Text>
        {sub && <Text className="text-xs text-slate-500">{sub}</Text>}
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color="#CBD5E1" />
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white p-5 pt-12">
      <Text className="mb-6 mt-2  text-2xl font-bold text-slate-800 ">Smart Farm Admin</Text>
      <Menu icon="wifi" title="Wi-Fi Connection" sub="Connected: Farm_WiFi_5G" />
      <Menu icon="bell-ring-outline" title="Notifications" sub="On (Critical Only)" />
      <Menu icon="tune" title="Threshold Settings" sub="Adjust moisture/temp limits" />
    </View>
  );
};
