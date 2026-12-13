import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from '@/components/Button';
import { IconName } from '@/data/barang';
import { colors, fonts } from '@/constants/theme';

type Props = {
  icon: IconName;
  title: string;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
};

export default function EmptyState({ icon, title, text, actionLabel, onAction }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.circle}>
        <Ionicons name={icon} size={40} color={colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
      {actionLabel && onAction ? (
        <View style={styles.action}>
          <Button title={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingHorizontal: 32, paddingTop: 56 },
  circle: {
    width: 88, height: 88, borderRadius: 44, backgroundColor: '#DDE3FA',
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontFamily: fonts.semibold, fontSize: 15, color: colors.primary, marginTop: 16 },
  text: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: colors.muted, textAlign: 'center', marginTop: 4 },
  action: { alignSelf: 'stretch', marginTop: 20 },
});
