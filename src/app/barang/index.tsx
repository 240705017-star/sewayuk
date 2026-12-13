import { useState } from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import CardBarang from '@/components/CardBarang';
import { BARANG, KATEGORI } from '@/data/barang';
import { colors, fonts } from '@/constants/theme';

export default function DaftarBarang() {
  const params = useLocalSearchParams<{ kategori?: string; sub?: string }>();
  const { width } = useWindowDimensions();

  const [kat, setKat] = useState<string | null>(params.kategori ?? null);
  const [sub, setSub] = useState<string>(params.sub ?? 'semua');
  const [q, setQ] = useState('');

  const kategori = KATEGORI.find((k) => k.slug === kat);
  const subAktif = kategori?.sub.find((s) => s.slug === sub);
  const judul = subAktif && sub !== 'semua' ? subAktif.nama : kategori ? kategori.nama : 'Semua Barang';

  const data = BARANG.filter(
    (b) =>
      (!kat || b.kategori === kat) &&
      (sub === 'semua' || b.sub === sub) &&
      b.nama.toLowerCase().includes(q.trim().toLowerCase()),
  );

  const chips = kategori
    ? [
        { key: 'semua', label: 'Semua', aktif: sub === 'semua', onPress: () => setSub('semua') },
        ...kategori.sub
          .filter((s) => s.slug !== 'semua')
          .map((s) => ({ key: s.slug, label: s.nama, aktif: sub === s.slug, onPress: () => setSub(s.slug) })),
      ]
    : [
        { key: 'semua', label: 'Semua', aktif: true, onPress: () => {} },
        ...KATEGORI.map((k) => ({
          key: k.slug,
          label: k.nama,
          aktif: false,
          onPress: () => {
            setKat(k.slug);
            setSub('semua');
          },
        })),
      ];

  const gap = 12;
  const cardWidth = (width - 40 - gap) / 2;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title={judul} />

      <View style={styles.pad}>
        <SearchBar value={q} onChangeText={setQ} placeholder="Cari barang sewaan" />
      </View>

      <View style={styles.chipsWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {chips.map((c) => (
            <TouchableOpacity
              key={c.key}
              onPress={c.onPress}
              style={[styles.chip, c.aktif && styles.chipAktif]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, c.aktif && styles.chipTextAktif]}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap }}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <CardBarang item={item} width={cardWidth} />}
        ListEmptyComponent={
          <Text style={styles.kosong}>Barang tidak ditemukan. Coba kata kunci lain.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  pad: { paddingHorizontal: 20 },
  chipsWrap: { height: 52, justifyContent: 'center' },
  chips: { paddingHorizontal: 20, gap: 8, alignItems: 'center' },
  chip: {
    paddingHorizontal: 16, height: 34, borderRadius: 17, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  chipAktif: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted },
  chipTextAktif: { color: '#fff' },
  grid: { paddingHorizontal: 20, paddingBottom: 40, gap: 12 },
  kosong: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 40 },
});
