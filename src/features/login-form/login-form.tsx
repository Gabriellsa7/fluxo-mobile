import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, View } from 'react-native';

import { TextField } from '@/components/text-field';

import { loginSchema, type LoginFormData } from './constants/schema';

export default function LoginForm() {
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = (data: LoginFormData) => {
    console.log(data);
  };

  const submit = handleSubmit(onSubmit);

  return (
    <View className="flex-1">
      <View className="gap-5">
        <Controller
          control={control}
          name="email"
          render={({ field: { ref, onChange, onBlur, value } }) => (
            <TextField
              ref={ref}
              label="E-mail"
              icon="mail"
              error={errors.email?.message}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="voce@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              onSubmitEditing={() => setFocus('password')}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { ref, onChange, onBlur, value } }) => (
            <TextField
              ref={ref}
              label="Senha"
              icon="lock"
              error={errors.password?.message}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Sua senha"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
              textContentType="password"
              returnKeyType="done"
              onSubmitEditing={() => submit()}
            />
          )}
        />
      </View>

      <View className="mt-auto pt-10">
        <Pressable
          onPress={() => submit()}
          disabled={isSubmitting}
          className="h-14 items-center justify-center rounded-2xl bg-primary active:opacity-80 disabled:opacity-50"
        >
          <Text className="text-base font-semibold text-onPrimary">
            {isSubmitting ? 'Entrando...' : 'Entrar'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
