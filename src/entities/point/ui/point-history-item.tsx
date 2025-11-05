import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { navigate } from '../../../shared/lib/navigationService';
import { Text } from '../../../shared/ui/components';
import { toHourMinute } from '../../../shared/utils/date-format';
import { IPointHistory } from '../model/type';

interface PointHistoryItemProps {
  item: IPointHistory;
}

const PointHistoryItem = ({ item }: PointHistoryItemProps) => {
  const getPointIcon = (type: string) => {
    switch (type) {
      case 'purchase':
        return '🛍️';
      case 'event':
        return '🎉';
      case 'review':
        return '⭐';
      case 'referral':
        return '👥';
      case 'attendance':
        return '📅';
      case 'mission':
        return '🎯';
      default:
        return '🙂';
    }
  };

  const getCategoryBg = (type: string) => {
    switch (type) {
      case 'purchase':
        return '#eff6ff';
      case 'event':
        return '#fef3e2';
      case 'review':
        return '#ecfdf5';
      case 'referral':
        return '#f0f9ff';
      case 'attendance':
        return '#fffbeb';
      case 'mission':
        return '#fdf2f8';
      default:
        return '#f9fafb';
    }
  };

  return (
    <TouchableOpacity
      onPress={() => navigate('PointDetailScreen')}
      style={styles.item}
      activeOpacity={0.7}
    >
      <View style={styles.leftContent}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: getCategoryBg(item.type) },
          ]}
        >
          <Text size={20}>{getPointIcon(item.type)}</Text>
        </View>
        <View style={styles.textContent}>
          <Text weight="bold" size={16} color="#111827">
            {item.title}
          </Text>
          <Text size={13} color="#6b7280" style={styles.description}>
            {item.description}
          </Text>
        </View>
      </View>
      <View style={styles.rightContent}>
        <Text weight="bold" color={'#059669'} size={16}>
          +{item.amount.toLocaleString()}
        </Text>
        <Text size={12} color="#9ca3af" style={styles.timeText}>
          {toHourMinute(item.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default PointHistoryItem;

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 8,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContent: {
    flex: 1,
  },
  description: {
    marginTop: 2,
    lineHeight: 18,
  },
  rightContent: {
    alignItems: 'flex-end',
    gap: 4,
  },
  timeText: {
    fontSize: 12,
  },
});
