import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '@hooks/useTheme';

const ChartsScreen: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const { colors, spacing, typography } = useTheme();

  const periods = [
    { id: 'day', label: 'Day' },
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
    { id: 'year', label: 'Year' },
  ];

  const stats = [
    { label: 'Total Distance', value: '156.2 km', icon: 'straighten', color: colors.primary },
    { label: 'Total Time', value: '24h 32m', icon: 'timer', color: colors.success },
    { label: 'Avg Speed', value: '6.4 km/h', icon: 'speed', color: colors.warning },
    { label: 'Calories', value: '8,420', icon: 'local-fire-department', color: colors.error },
  ];

  const chartData = [
    { day: 'Mon', distance: 5.2, time: 45 },
    { day: 'Tue', distance: 3.8, time: 32 },
    { day: 'Wed', distance: 7.1, time: 58 },
    { day: 'Thu', distance: 4.5, time: 38 },
    { day: 'Fri', distance: 6.3, time: 52 },
    { day: 'Sat', distance: 8.2, time: 68 },
    { day: 'Sun', distance: 2.1, time: 18 },
  ];

  const renderStatCard = (stat: any) => (
    <View key={stat.label} style={[styles.statCard, { backgroundColor: colors.surface }]}>
      <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
        <Icon name={stat.icon} size={24} color={stat.color} />
      </View>
      <View style={styles.statContent}>
        <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
      </View>
    </View>
  );

  const renderChartBar = (data: any, index: number) => {
    const maxDistance = Math.max(...chartData.map(d => d.distance));
    const barHeight = (data.distance / maxDistance) * 100;
    
    return (
      <View key={index} style={styles.chartBarContainer}>
        <View style={[styles.chartBar, { height: `${barHeight}%`, backgroundColor: colors.primary }]} />
        <Text style={[styles.chartLabel, { color: colors.textSecondary }]}>{data.day}</Text>
        <Text style={[styles.chartValue, { color: colors.text }]}>{data.distance}km</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Analytics</Text>
          <TouchableOpacity onPress={() => {}} style={styles.shareButton}>
            <Icon name="share" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.id}
              style={[
                styles.periodButton,
                selectedPeriod === period.id && { backgroundColor: colors.primary }
              ]}
              onPress={() => setSelectedPeriod(period.id)}
            >
              <Text style={[
                styles.periodText,
                { color: selectedPeriod === period.id ? 'white' : colors.textSecondary }
              ]}>
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {stats.map(renderStatCard)}
        </View>

        {/* Chart */}
        <View style={[styles.chartContainer, { backgroundColor: colors.surface }]}>
          <Text style={[styles.chartTitle, { color: colors.text }]}>Distance Overview</Text>
          <View style={styles.chartContent}>
            {chartData.map(renderChartBar)}
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.activitiesContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activities</Text>
          
          <View style={[styles.activityItem, { backgroundColor: colors.surface }]}>
            <View style={[styles.activityIcon, { backgroundColor: colors.primary + '20' }]}>
              <Icon name="directions-run" size={24} color={colors.primary} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>Morning Run</Text>
              <Text style={[styles.activityDetails, { color: colors.textSecondary }]}>
                5.2km • 32:15 • Today
              </Text>
            </View>
            <View style={styles.activityStats}>
              <Text style={[styles.activityStat, { color: colors.primary }]}>6.4 km/h</Text>
            </View>
          </View>

          <View style={[styles.activityItem, { backgroundColor: colors.surface }]}>
            <View style={[styles.activityIcon, { backgroundColor: colors.success + '20' }]}>
              <Icon name="directions-walk" size={24} color={colors.success} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>Evening Walk</Text>
              <Text style={[styles.activityDetails, { color: colors.textSecondary }]}>
                2.1km • 18:42 • Yesterday
              </Text>
            </View>
            <View style={styles.activityStats}>
              <Text style={[styles.activityStat, { color: colors.success }]}>4.2 km/h</Text>
            </View>
          </View>

          <View style={[styles.activityItem, { backgroundColor: colors.surface }]}>
            <View style={[styles.activityIcon, { backgroundColor: colors.warning + '20' }]}>
              <Icon name="directions-bike" size={24} color={colors.warning} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>Bike Ride</Text>
              <Text style={[styles.activityDetails, { color: colors.textSecondary }]}>
                12.5km • 45:20 • 2 days ago
              </Text>
            </View>
            <View style={styles.activityStats}>
              <Text style={[styles.activityStat, { color: colors.warning }]}>16.8 km/h</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  shareButton: {
    padding: 8,
  },
  periodSelector: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  periodText: {
    fontSize: 14,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    minWidth: '45%',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  chartContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 12,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  chartContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
    gap: 8,
  },
  chartBarContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  chartBar: {
    width: '80%',
    borderRadius: 4,
    marginBottom: 8,
  },
  chartLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  chartValue: {
    fontSize: 10,
  },
  activitiesContainer: {
    marginHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  activityDetails: {
    fontSize: 14,
    marginTop: 2,
  },
  activityStats: {
    alignItems: 'flex-end',
  },
  activityStat: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ChartsScreen;
