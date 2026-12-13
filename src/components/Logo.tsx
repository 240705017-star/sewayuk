import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '@/constants/theme';

type Props = { size?: number; nameSize?: number; tagline?: string };

export default function Logo({ size = 48, nameSize = 22, tagline }: Props) {
  return (
    <View style={styles.row}>
      <View style={[styles.mark, { width: size, height: size, borderRadius: size * 0.28 }]}>
        <Text style={[styles.markText, { fontSize: size * 0.42 }]}>SY</Text>
      </View>
      <View>
        <Text style={[styles.name, { fontSize: nameSize }]}>SewaYuk</Text>
        {tagline ? <Text style={styles.tagline}>{tagline}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  mark: { backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  markText: { color: '#fff', fontFamily: fonts.bold },
  name: { color: colors.primary, fontFamily: fonts.bold },
  tagline: { color: colors.primary, fontFamily: fonts.medium, fontSize: 11 },
});
