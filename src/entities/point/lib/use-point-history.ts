import { useState } from 'react';
import { toYearMonth } from '../../../shared/utils/date-format';
import { dummyPointHistory } from '../model/dummy';
import { IPointHistory } from '../model/type';

export const usePointHistory = () => {
  const [pointHistory, setPointHistory] = useState([...dummyPointHistory]);

  const sectionData = [];

  // data 날짜별 가공
  const data = pointHistory.reduce(
    (acc: Record<string, IPointHistory[]>, cur: IPointHistory) => {
      const date = toYearMonth(cur.createdAt);

      if (!acc[date]) {
        acc[date] = [];
      }

      acc[date].push(cur);

      return acc;
    },
    {},
  );

  // 섹션데이터 생성
  for (const date in data) {
    sectionData.push({ title: date, data: data[date] });
  }

  // 총 포인트 계산
  const totalPoints = sectionData.reduce((total, section) => {
    return (
      total +
      section.data.reduce((sectionTotal, item) => sectionTotal + item.amount, 0)
    );
  }, 0);

  // 포인트 추가 함수
  const addPoint = (pointData: Omit<IPointHistory, 'id' | 'createdAt'>) => {
    const newPoint: IPointHistory = {
      ...pointData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    setPointHistory(prev => [newPoint, ...prev]);
  };

  return { data: sectionData, totalPoints, addPoint };
};
