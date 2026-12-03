import Feather from '@expo/vector-icons/Feather';
import { Link, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import { colors } from '@/constants/colors';
import SignupForm from '@/features/signup-form/signup-form';

export default function Signup() {
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/login'));

  return (
    <AuthScreen>
      <Pressable
        onPress={goBack}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Voltar"
        className="h-10 w-10 items-center justify-center rounded-full bg-bgTertiary active:opacity-70"
      >
        <Feather name="chevron-left" size={20} color={colors.textPrimary} />
      </Pressable>

      <View className="mb-8 mt-8 gap-2">
        <Text className="text-3xl font-extrabold tracking-tight text-textPrimary">Criar conta</Text>
        <Text className="text-sm text-textTertiary">
          Categorias padrão são criadas automaticamente.
        </Text>
      </View>

      <SignupForm />

      <View className="mt-5 flex-row items-center justify-center">
        <Text className="text-sm text-textTertiary">Já tem conta? </Text>
        <Link href="/login" replace asChild>
          <Pressable hitSlop={8}>
            <Text className="text-sm font-semibold text-textPrimary underline">Entrar</Text>
          </Pressable>
        </Link>
      </View>
    </AuthScreen>
  );
}
