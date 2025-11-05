import React, { useRef, useState } from 'react';
import { SectionList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Spacer, Text } from '../../../shared/ui/components';
import { usePointHistory } from '../lib/use-point-history';
import PointHistoryItem from './point-history-item';

const PointHistory = () => {
  const { data, totalPoints, addPoint } = usePointHistory();
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;

    if (!isScrolled && scrollY > 120) {
      // 아래로 스크롤할 때: 120px 이상에서 변경
      setIsScrolled(true);
    } else if (isScrolled && scrollY < 80) {
      // 위로 스크롤할 때: 80px 이하에서 변경
      setIsScrolled(false);
    }
  };

  const scrollRef = useRef<SectionList>(null);

  const handleAddPoint = () => {
    // 적립 시 추가된 적립 아이템으로 이동
    scrollRef.current?.scrollToLocation({
      sectionIndex: 0,
      animated: true,
      itemIndex: 0,
    });

    const pointRewards = [
      {
        title: '출석 체크 보상',
        description: '매일 출석 체크 완료',
        amount: 100,
        type: 'attendance',
      },
      {
        title: '미션 완료 보상',
        description: '일일 미션 완료',
        amount: 200,
        type: 'mission',
      },
      {
        title: '결제 리워드',
        description: '온라인 결제 적립',
        amount: 150,
        type: 'purchase',
      },
      {
        title: '리뷰 작성 보상',
        description: '상품 리뷰 작성 완료',
        amount: 300,
        type: 'review',
      },
      {
        title: '이벤트 참여',
        description: '특별 이벤트 참여 적립',
        amount: 500,
        type: 'event',
      },
    ];

    const randomReward =
      pointRewards[Math.floor(Math.random() * pointRewards.length)];
    addPoint(randomReward);
  };

  return (
    <View style={styles.container}>
      {!isScrolled && (
        <View style={styles.defaultHeader}>
          <Text size={28} weight="bold" color="#1a1a1a">
            포인트 내역
          </Text>
          <Text size={15} color="#6b7280">
            누적된 포인트를 확인해보세요
          </Text>
        </View>
      )}

      {isScrolled && (
        <View style={styles.stickyHeader}>
          <View style={styles.headerLeft}>
            <Text size={20} weight="bold" color="#1a1a1a">
              포인트 내역
            </Text>
          </View>
          <View style={styles.headerRight}>
            <Text size={13} color="#6b7280">
              총 포인트
            </Text>
            <Text size={18} weight="bold" color="#111827">
              {totalPoints.toLocaleString()}P
            </Text>
          </View>
        </View>
      )}

      <SectionList
        ref={scrollRef}
        contentContainerStyle={styles.list}
        sections={data}
        keyExtractor={(item, index) => item.id + index}
        renderItem={PointHistoryItem}
        stickySectionHeadersEnabled={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        ListHeaderComponent={
          <>
            <Spacer vertical={20} />

            {!isScrolled ? (
              <View style={styles.totalPointsCard}>
                <Text size={14} color="#999">
                  총 적립 포인트
                </Text>
                <Text size={24} weight="bold" color="#333">
                  {totalPoints.toLocaleString()}P
                </Text>
              </View>
            ) : (
              <Spacer vertical={120} />
            )}
          </>
        }
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text size={14} weight={600} color="#374151">
              {title}
            </Text>
          </View>
        )}
        ListFooterComponent={<Spacer vertical={120} />}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.stickyBottomButton}>
        <TouchableOpacity style={styles.earnButton} onPress={handleAddPoint}>
          <Text size={16} weight="bold" color="#fff">
            + 포인트 적립하기
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PointHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  defaultHeader: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  stickyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,

    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  totalPointsCard: {
    padding: 20,
    // marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    alignItems: 'center',
  },
  list: {
    paddingHorizontal: 16,
  },
  sectionHeader: {
    paddingVertical: 16,
    paddingTop: 24,
  },
  stickyBottomButton: {
    position: 'absolute',
    bottom: 20,
    // left: 0,
    right: 0,
    padding: 20,
  },
  earnButton: {
    paddingVertical: 16,
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#4f46e5',
    padding: 16,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});
