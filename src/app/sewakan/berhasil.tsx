import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Button from '@/components/Button';
import { BARANG, KATEGORI, formatRupiah } from '@/data/barang';
import { colors, fonts, radius } from '@/constants/theme';

export default function BarangBerhasilDiposting() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = BARANG.find((b) => b.id === id);
  const kategori = KATEGORI.find((k) => k.slug === item?.kategori);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.ring}>
          <View style={styles.check}>
            <Ionicons name="checkmark" size={44} color="#fff" />
          </View>
        </View>

        <Text style={styles.title}>Barang Berhasil Diposting!</Text>
        <Text style={styles.sub}>Barangmu sekarang bisa ditemukan dan diajukan sewa oleh pengguna lain.</Text>

        {item ? (
          <View style={styles.card}>
            <View style={styles.thumb}>
              {item.foto ? (
                <Image source={{ uri: item.foto }} style={styles.foto} />
              ) : (
                <Ionicons name={item.ikon} size={30} color={colors.primary} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nama} numberOfLines={2}>{item.nama}</Text>
              <Text style={styles.harga}>Rp {formatRupiah(item.harga)}/hari</Text>
              <Text style={styles.kategori}>{kategori?.nama ?? item.kategori}</Text>
            </View>
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.actions}>
        <Button
          title="Lihat Barang yang Kusewakan"
          onPress={() => router.replace({ pathname: '/(tabs)/aktivitas', params: { tab: 'disewakan' } })}
        />
        <Button title="Kembali ke Home" variant="outline" onPress={() => router.replace('/(tabs)/home')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 24, paddingTop: 48, paddingBottom: 16, alignItems: 'center' },
  ring: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#DDE3FA', alignItems: 'center', justifyContent: 'center' },
  check: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary, marginTop: 22, textAlign: 'center' },
  sub: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 19, color: colors.muted, textAlign: 'center', marginTop: 6, maxWidth: 280 },
  card: {
    alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface,
    borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 12, marginTop: 24,
  },
  thumb: {
    width: 72, height: 72, borderRadius: radius.md, backgroundColor: '#E6EAFA',
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  foto: { width: '100%', height: '100%' },
  nama: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  harga: { fontFamily: fonts.bold, fontSize: 13, color: colors.primary, marginTop: 2 },
  kategori: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted, marginTop: 2 },
  actions: { gap: 12, paddingHorizontal: 24, paddingBottom: 16 },
});
