import React, { useRef, useState } from 'react';

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from '../../entities/auth/lib/use-auth';
import { Button, Input, Screen, Text } from '../../shared/ui/components';

const LoginScreen = () => {
  const passwordRef = useRef<TextInput>(null);

  const [values, setValues] = useState<{ id: string; password: string }>({
    id: '',
    password: '',
  });

  const handleChangeValue = (type: 'id' | 'password', value: string) => {
    setValues(prev => ({ ...prev, [type]: value }));
  };

  const handleLogin = () => {
    tempLogin();
  };

  // hook
  const { tempLogin } = useAuth();

  return (
    <Screen padding={0}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardContainer}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          style={styles.keyboardContainer}
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Text size={32} weight="bold" color="#1a1a1a">
                  PRISMX
                </Text>
                <View style={styles.logoBadge}>
                  <Text size={10} weight="bold" color="#4f46e5">
                    BETA
                  </Text>
                </View>
              </View>
              <Text size={16} color="#6b7280" style={styles.subtitle}>
                평범한 소비를 특별한 혜택으로 바꾸는 서비스
              </Text>
            </View>

            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Input
                  onChangeText={(text: string) => handleChangeValue('id', text)}
                  value={values.id}
                  placeholder="아이디를 입력하세요"
                  style={styles.input}
                  onSubmitEditing={() => passwordRef?.current?.focus()}
                />
                <Input
                  ref={passwordRef}
                  onChangeText={(text: string) =>
                    handleChangeValue('password', text)
                  }
                  value={values.password}
                  placeholder="비밀번호를 입력하세요"
                  style={styles.input}
                  secureTextEntry
                />
              </View>

              <Button
                title="로그인"
                variant="primary"
                disabled={!values.id || !values.password}
                onPress={handleLogin}
              />

              <View style={styles.optionsContainer}>
                <TouchableOpacity>
                  <Text size={14} color="#6b7280">
                    비밀번호 찾기
                  </Text>
                </TouchableOpacity>
                <View style={styles.divider} />
                <TouchableOpacity>
                  <Text size={14} color="#6b7280">
                    회원가입
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.socialContainer}>
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text size={12} color="#9ca3af" style={styles.dividerText}>
                  또는
                </Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.socialButtons}>
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={() => tempLogin()}
                >
                  <Text size={14} weight={500} color="#1a1a1a">
                    👾 테스트 계정으로 계속하기
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  container: {
    // flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 40,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoBadge: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 24,
  },
  formContainer: {
    paddingVertical: 20,
    minHeight: 200,
  },
  inputContainer: {
    gap: 16,
    marginBottom: 32,
  },
  input: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    fontSize: 16,
    backgroundColor: '#f9fafb',
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    gap: 16,
  },
  divider: {
    width: 1,
    height: 12,
    backgroundColor: '#d1d5db',
  },
  socialContainer: {
    paddingTop: 20,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e5e7eb',
  },
  dividerText: {
    paddingHorizontal: 16,
  },
  socialButtons: {
    gap: 12,
  },
  socialButton: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
});
