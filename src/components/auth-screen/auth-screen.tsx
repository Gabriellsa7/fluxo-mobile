import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AuthScreenProps {
  children: ReactNode;
}

/**
 * Estrutura comum das telas de login e cadastro: área segura, teclado sem cobrir os campos
 * e conteúdo que ocupa a tela inteira (para o botão ficar no rodapé).
 */
export function AuthScreen({ children }: AuthScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-bgSecondary">
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          contentContainerClassName="grow px-6 pb-6 pt-8"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
