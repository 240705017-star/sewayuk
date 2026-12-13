import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius } from '@/constants/theme';

type Props = {
  value: number;
  min?: number;
  max?: number;
  satuan?: string;
  onChange: (n: number) => void;
};

export default function Stepper({ value, min = 1, max = 30, satuan, onChange }: Props) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={[styles.btn, value <= min && styles.btnOff]}
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      >
        <Ionicons name="remove" size={18} color={colors.primary} />
      </TouchableOpacity>
      <Text style={styles.value}>
        {value}
        {satuan ? ` ${satuan}` : ''}
      </Text>
      <TouchableOpacity
        style={[styles.btn, value >= max && styles.btnOff]}
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      >
        <Ionicons name="add" size={18} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  btn: {
    width: 36, height: 36, borderRadius: radius.sm, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  btnOff: { opacity: 0.4 },
  value: { minWidth: 64, textAlign: 'center', fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
});
