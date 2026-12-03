import { zodResolver } from '@hookform/resolvers/zod';

import { colors } from '@/constants/colors';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, TextInput, View } from 'react-native';
import { signupFormSchema, type SignupFormData } from './constants/schema';

export default function SignupForm() {
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = (data: SignupFormData) => {
    console.log(data);
  };

  const submit = handleSubmit(onSubmit);

  return (
    <View className="mt-10 gap-4">
      <View className="gap-1.5">
        <Text className="text-sm font-medium text-textSecondary">Nome</Text>
        <Controller
          control={control}
          name="name"
          render={({ field: { ref, onChange, onBlur, value } }) => (
            <TextInput
              ref={ref}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Seu nome"
              placeholderTextColor={colors.textTertiary}
              keyboardType="default"
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              onSubmitEditing={() => setFocus('email')}
              className={`h-12 rounded-xl border bg-bgSecondary px-4 text-base text-textPrimary ${
                errors.name ? 'border-danger' : 'border-borderPrimary'
              }`}
            />
          )}
        />
        {errors.name && <Text className="text-sm text-danger">{errors.name.message}</Text>}
      </View>
      <View className="gap-1.5">
        <Text className="text-sm font-medium text-textSecondary">E-mail</Text>
        <Controller
          control={control}
          name="email"
          render={({ field: { ref, onChange, onBlur, value } }) => (
            <TextInput
              ref={ref}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="voce@email.com"
              placeholderTextColor={colors.textTertiary}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              onSubmitEditing={() => setFocus('password')}
              className={`h-12 rounded-xl border bg-bgSecondary px-4 text-base text-textPrimary ${
                errors.email ? 'border-danger' : 'border-borderPrimary'
              }`}
            />
          )}
        />
        {errors.email && <Text className="text-sm text-danger">{errors.email.message}</Text>}
      </View>
      <View className="gap-1.5">
        <Text className="text-sm font-medium text-textSecondary">Senha</Text>
        <Controller
          control={control}
          name="password"
          render={({ field: { ref, onChange, onBlur, value } }) => (
            <TextInput
              ref={ref}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Sua senha"
              placeholderTextColor={colors.textTertiary}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="done"
              onSubmitEditing={() => submit()}
              className={`h-12 rounded-xl border bg-bgSecondary px-4 text-base text-textPrimary ${
                errors.password ? 'border-danger' : 'border-borderPrimary'
              }`}
            />
          )}
        />
        {errors.password && <Text className="text-sm text-danger">{errors.password.message}</Text>}
      </View>
      <Pressable
        onPress={() => submit()}
        disabled={isSubmitting}
        className="mt-2 h-12 items-center justify-center rounded-xl bg-primary active:opacity-80 disabled:opacity-50"
      >
        <Text className="text-base font-semibold text-onPrimary">
          {isSubmitting ? 'Criando conta...' : 'Criar conta'}
        </Text>
      </Pressable>
    </View>
  );
}
