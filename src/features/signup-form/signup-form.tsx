import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Pressable, Text, View } from 'react-native';

import { TextField } from '@/components/text-field';

import { PasswordStrengthMeter } from './components/password-strength-meter';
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

  const password = useWatch({ control, name: 'password' });

  const onSubmit = (data: SignupFormData) => {
    console.log(data);
  };

  const submit = handleSubmit(onSubmit);

  return (
    <View className="flex-1">
      <View className="gap-5">
        <Controller
          control={control}
          name="name"
          render={({ field: { ref, onChange, onBlur, value } }) => (
            <TextField
              ref={ref}
              label="Nome"
              icon="user"
              error={errors.name?.message}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Seu nome"
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              onSubmitEditing={() => setFocus('email')}
            />
          )}
        />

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

        <View className="gap-3">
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
                placeholder="Mínimo de 8 caracteres"
                secureTextEntry
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="done"
                onSubmitEditing={() => submit()}
              />
            )}
          />
          <PasswordStrengthMeter password={password} />
        </View>
      </View>

      <View className="mt-auto pt-10">
        <Pressable
          onPress={() => submit()}
          disabled={isSubmitting}
          className="h-14 items-center justify-center rounded-2xl bg-primary active:opacity-80 disabled:opacity-50"
        >
          <Text className="text-base font-semibold text-onPrimary">
            {isSubmitting ? 'Criando conta...' : 'Criar conta'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
