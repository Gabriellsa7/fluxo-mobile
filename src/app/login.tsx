import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import LoginForm from '@/features/login-form/login-form';

const logo = require('../../assets/images/logo/logo.png');

export default function Login() {
  return (
    <AuthScreen>
      <View className="flex-row items-center gap-2">
        <Image source={logo} style={{ width: 36, height: 36 }} accessibilityLabel="Logo do Fluxo" />
        <Text className="text-2xl font-extrabold tracking-tight text-textPrimary">
          fluxo<Text className="text-success">.</Text>
        </Text>
      </View>

      <View className="mb-8 mt-12 gap-2">
        <Text className="text-4xl font-extrabold leading-tight tracking-tight text-textPrimary">
          Bem-vindo{'\n'}de volta
        </Text>
        <Text className="text-sm text-textTertiary">Entre para acompanhar suas finanças.</Text>
      </View>

      <LoginForm />

      <View className="mt-5 flex-row items-center justify-center">
        <Text className="text-sm text-textTertiary">Não tem conta? </Text>
        <Link href="/signup" replace asChild>
          <Pressable hitSlop={8}>
            <Text className="text-sm font-semibold text-textPrimary underline">Criar conta</Text>
          </Pressable>
        </Link>
      </View>
    </AuthScreen>
  );
}
