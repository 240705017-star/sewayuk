import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import { KATEGORI } from '@/data/barang';
import { colors, fonts, radius } from '@/constants/theme';

export default function DetailKategori() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const kategori = KATEGORI.find((k) => k.slug === slug);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title={kategori?.nama ?? 'Kategori'} />
      <ScrollView contentContainerStyle={styles.list}>
        {kategori?.sub.map((s) => (
          <TouchableOpacity
            key={s.slug}
            style={styles.row}
            activeOpacity={0.8}
            onPress={() =>
              router.push({ pathname: '/barang', params: { kategori: kategori.slug, sub: s.slug } })
            }
          >
            <View style={styles.icon}>
              <Ionicons name={s.ikon} size={20} color={colors.primary} />
            </View>
            <Text style={styles.label}>{s.nama}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </TouchableOpacity>
        ))}
        {!kategori ? <Text style={styles.kosong}>Kategori tidak ditemukan.</Text> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  list: { padding: 20, gap: 10 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.surface,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 14,
  },
  icon: {
    width: 38, height: 38, borderRadius: 10, backgroundColor: '#E6EAFA',
    alignItems: 'center', justifyContent: 'center',
  },
  label: { flex: 1, fontFamily: fonts.medium, fontSize: 14, color: colors.text },
  kosong: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, textAlign: 'center' },
});
