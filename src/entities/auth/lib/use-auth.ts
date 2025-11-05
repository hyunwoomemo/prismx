import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import { request } from '../../../shared/lib/axios';
import { tempIsLoggedInAtom } from '../model/atom';
import { LoginDto } from '../model/type';

export const useAuth = () => {
  const queryClient = useQueryClient();

  const [tempIsLoggedIn, setTempIsLoggedIn] = useAtom(tempIsLoggedInAtom);

  const login = useMutation({
    mutationFn: (data: LoginDto) => request.post('/api/auth/login', data),
    onSuccess: e => {
      if (e.success) {
        AsyncStorage.setItem('token', e.DATA.toekn);
        AsyncStorage.setItem('refresh_token', e.DATA.refreshToken);
        queryClient.invalidateQueries({ queryKey: ['me'] });
        //TODO show toast
      }
    },
    onError: e => {
      console.log('Login Error:: ', e);
      //TODO show toast
    },
  });

  const tempLogin = () => {
    setTempIsLoggedIn(true);
  };

  const logout = () => {
    AsyncStorage.removeItem('token');
    AsyncStorage.removeItem('refresh_token');
  };

  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: () => request.get('/api/auth/me'),
  });

  return {
    login,
    logout,
    me,
    isLoggedIn: !!me,
    tempIsLoggedIn,
    tempLogin,
  };
};
