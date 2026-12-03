import SignupForm from '@/features/signup-form/signup-form';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const logo = require('../../assets/images/logo/logo.png');

export default function Signup() {
  return (
    <SafeAreaView className="flex-1 bg-bgPrimary">
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          contentContainerClassName="grow px-6 py-10"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center gap-4">
            <Image
              source={logo}
              style={{ width: 64, height: 64 }}
              accessibilityLabel="Logo do Fluxo"
            />
            <Text className="text-3xl font-bold tracking-tight text-textPrimary">Fluxo</Text>
          </View>

          <SignupForm />

          <View className="mt-6 flex-row items-center justify-center">
            <Text className="text-sm text-textSecondary">Já tem uma conta? </Text>
            <Link href="/login" replace asChild>
              <Pressable hitSlop={8}>
                <Text className="text-sm font-semibold text-textPrimary">Entrar</Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
