import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { GrowthData } from '../types';

export const GrowthCard: React.FC<{ data: GrowthData }> = ({ data }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="sprout" size={20} color="#047857" />
        <Text style={styles.title}>Rice Growth Stage</Text>
        <Text style={styles.dayBadge}>Day {data.currentDay}/120</Text>
      </View>
      
      <Text style={styles.stageName}>{data.stageLabel}</Text>
      
      {/* Progress Bar */}
      <View style={styles.track}>
        <View style={[styles.bar, { width: `${Math.min(data.progress * 100, 100)}%` }]} />
      </View>
      
      <View style={styles.labels}>
        <Text style={styles.label}>Seedling</Text>
        <Text style={styles.label}>Harvest</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ecfdf5', // Green 50
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  title: { flex: 1, marginLeft: 8, fontWeight: '600', color: '#065f46' },
  dayBadge: { backgroundColor: '#047857', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12, color: 'white', fontSize: 10, fontWeight: 'bold' },
  stageName: { fontSize: 18, fontWeight: 'bold', color: '#064e3b', marginBottom: 8 },
  track: { height: 6, backgroundColor: '#d1fae5', borderRadius: 3, overflow: 'hidden' },
  bar: { height: '100%', backgroundColor: '#059669' },
  labels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  label: { fontSize: 10, color: '#047857' }
});