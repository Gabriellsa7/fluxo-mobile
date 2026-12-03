/**
 * Paleta do Fluxo, baseada no design da versão web (Gabriellsa7/fluxo).
 *
 * Fonte única das cores do app:
 * - no código:    contentStyle: { backgroundColor: colors.bgPrimary }
 * - no Tailwind:  className="bg-bgPrimary text-textPrimary border-borderPrimary"
 *
 * Este arquivo também é importado pelo tailwind.config.ts, por isso deve usar
 * apenas imports relativos (sem o alias "@/").
 */
export const colors = {
  // Marca / ações principais
  primary: '#0b0b0b',
  onPrimary: '#ffffff',

  // Fundos
  bgPrimary: '#ededed', // fundo das telas (canvas)
  bgSecondary: '#ffffff', // cards, modais, inputs (surface)
  bgTertiary: '#f4f4f4', // áreas neutras, skeletons (muted)

  // Textos
  textPrimary: '#0b0b0b', // títulos e texto principal (ink)
  textSecondary: '#3f3f46', // texto de apoio (ink-2)
  textTertiary: '#8a8a8f', // legendas e placeholders (ink-3)
  textDisabled: '#b9b9be', // texto desabilitado (ink-4)

  // Bordas
  borderPrimary: '#e7e7e7', // divisores e contornos (line)

  // Feedback
  success: '#16a34a', // receitas, valores positivos (pos)
  successSoft: '#dcfce7',
  danger: '#dc2626', // despesas, erros, atrasos (neg)
  dangerSoft: '#fee2e2',
  warning: '#d97706', // alertas de limite e vencimentos (warn)
  warningSoft: '#fef3c7',
  info: '#2563eb', // informações e links (info)
  infoSoft: '#dbeafe',

  transparent: 'transparent',
} as const;

export type ColorName = keyof typeof colors;
