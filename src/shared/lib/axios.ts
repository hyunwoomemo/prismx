import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

axios.defaults.baseURL = '';

axios.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('token ');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axios.interceptors.response.use(
  response => response,
  async error => {
    if (error.response) {
      const authError = error.response?.status === 401;

      if (authError) {
        // 토큰 만료 또는 인증 오류 처리

        const refreshToken = await AsyncStorage.getItem('refresh_token');

        if (!refreshToken) {
          return Promise.reject({
            ...error,
            message: '인증이 필요합니다. 다시 로그인해주세요.',
          });
        }

        // 인증 토큰 재발급
        try {
          const { data } = await axios.post('/api/auth/refresh', {
            refreshToken,
          });

          console.log('Token refreshed:', data);

          if (data.success) {
            const newToken = data.data.token;
            const newRefreshToken = data.data.refreshToken;

            await AsyncStorage.setItem('token', newToken);
            await AsyncStorage.setItem('refresh_token', newRefreshToken);

            error.config.headers.Autorization = `Bearer ${newToken}`;
            return axios.request(error.config);
          } else {
            return Promise.reject({
              message: '인증이 필요합니다. 다시 로그인해주세요.',
            });
          }
        } catch (err: any) {
          await AsyncStorage.removeItem('token');
          await AsyncStorage.removeItem('refresh_token');

          return Promise.reject({
            ...err,
            message: '인증이 필요합니다. 다시 로그인해주세요.',
          });
        }
      }

      const message =
        error.response.data?.message || `요청 실패 (${error.response.status})`;

      return Promise.reject({ ...error, message });
    } else if (error.request) {
      return Promise.reject({
        ...error,
        message: '서버 응답이 없습니다. 네트워크 상태를 확인해주세요.',
      });
    } else {
      return Promise.reject({
        ...error,
        message: '요청 설정 중 오류가 발생했습니다.',
      });
    }
  },
);

export const request = {
  get: (url: string, params?: Record<string, unknown>) =>
    axios.get(url, { params }).then(res => res.data),
  post: (url: string, data?: unknown, options?: Record<string, unknown>) =>
    axios.post(url, data, options).then(res => res.data),
  put: (url: string, data?: unknown) =>
    axios.put(url, data).then(res => res.data),
  delete: (url: string) => axios.delete(url).then(res => res.data),
};
