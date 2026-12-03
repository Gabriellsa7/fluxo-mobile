import Feather from '@expo/vector-icons/Feather';
import { type ComponentProps, type ComponentRef, type Ref, useState } from 'react';
import { Pressable, Text, TextInput, type TextInputProps, View } from 'react-native';

import { colors } from '@/constants/colors';

type FeatherIconName = ComponentProps<typeof Feather>['name'];

type TextFieldProps = TextInputProps & {
  label: string;
  icon: FeatherIconName;
  error?: string;
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

export function TextField({
  label,
  icon,
  error,
  secureTextEntry,
  ref,
  ...inputProps
}: TextFieldProps) {
  const [isHidden, setIsHidden] = useState(true);

  return (
    <View className="gap-2">
      <Text className="text-xs font-semibold text-textPrimary">{label}</Text>

      <View
        className={`h-12 flex-row items-center gap-3 rounded-xl border bg-bgTertiary px-4 ${
          error ? 'border-danger' : 'border-transparent'
        }`}
      >
        <Feather name={icon} size={16} color={colors.textSecondary} />

        <TextInput
          ref={ref}
          placeholderTextColor={colors.textTertiary}
          secureTextEntry={secureTextEntry && isHidden}
          className="h-full flex-1 text-sm text-textPrimary"
          {...inputProps}
        />

        {secureTextEntry && (
          <Pressable
            onPress={() => setIsHidden((hidden) => !hidden)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={isHidden ? 'Mostrar senha' : 'Ocultar senha'}
          >
            <Feather name={isHidden ? 'eye' : 'eye-off'} size={16} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>

      {error && <Text className="text-xs text-danger">{error}</Text>}
    </View>
  );
}
