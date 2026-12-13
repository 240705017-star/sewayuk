import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius } from '@/constants/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'light' | 'outline';
  icon?: IconName;
  disabled?: boolean;
};

export default function Button({ title, onPress, variant = 'primary', icon, disabled }: Props) {
  const textColor = variant === 'primary' ? '#fff' : colors.primary;
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled}
      onPress={onPress}
      style={[styles.base, styles[variant], disabled && { opacity: 0.5 }]}
    >
      <View style={styles.content}>
        {icon ? <Ionicons name={icon} size={18} color={textColor} /> : null}
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: { height: 48, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: colors.primary },
  light: { backgroundColor: colors.surface },
  outline: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  content: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  text: { fontFamily: fonts.semibold, fontSize: 14 },
});
