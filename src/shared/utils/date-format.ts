const padStart = (text: string) => {
  return text.padStart(2, '0');
};

export const toYearMonth = (date: string) => {
  const year = new Date(date).getFullYear();
  const month = new Date(date).getMonth() + 1;
  const day = padStart(String(new Date(date).getDate()));

  return `${year}년 ${month}월 ${day}일`;
};

export const toHourMinute = (date: string) => {
  const hour = padStart(String(new Date(date).getHours()));
  const minute = padStart(String(new Date(date).getMinutes()));

  return `${hour}:${minute}`;
};
