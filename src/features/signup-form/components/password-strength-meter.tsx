import { Text, View } from 'react-native';

import {
  getPasswordStrength,
  PASSWORD_STRENGTH_LABELS,
  type PasswordStrength,
} from '../constants/password-strength';

const BAR_COUNT = 4;

const FILLED_BAR_CLASS: Record<PasswordStrength, string> = {
  0: 'bg-borderPrimary',
  1: 'bg-danger',
  2: 'bg-warning',
  3: 'bg-success',
  4: 'bg-success',
};

interface PasswordStrengthMeterProps {
  password: string;
}

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const strength = getPasswordStrength(password);

  return (
    <View className="gap-2">
      <View className="flex-row gap-1.5">
        {Array.from({ length: BAR_COUNT }, (_, index) => (
          <View
            key={index}
            className={`h-1 flex-1 rounded-full ${
              index < strength ? FILLED_BAR_CLASS[strength] : 'bg-borderPrimary'
            }`}
          />
        ))}
      </View>
      {strength > 0 && (
        <Text className="text-xs font-semibold text-textSecondary">
          {PASSWORD_STRENGTH_LABELS[strength]}
        </Text>
      )}
    </View>
  );
}
