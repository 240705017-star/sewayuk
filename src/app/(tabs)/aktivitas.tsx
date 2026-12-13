import { useEffect, useState } from 'react';
import { View, Text, FlatList, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import StatusBadge from '@/components/StatusBadge';
import { BARANG, formatRupiah } from '@/data/barang';
import { StatusBooking, useBooking } from '@/context/BookingContext';
import { useBarangSaya } from '@/context/BarangSayaContext';
import { tambahHari, formatTanggalPendek } from '@/utils/tanggal';
import { colors, fonts, radius } from '@/constants/theme';

type Tab = 'menyewa' | 'disewakan';
type Filter = 'Semua' | StatusBooking;
const FILTER: Filter[] = ['Semua', 'Menunggu', 'Disetujui', 'Berjalan', 'Selesai'];

export default function Aktivitas() {
  const { bookings } = useBooking();
  const { barangSaya } = useBarangSaya();
  const params = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<Tab>(params.tab === 'disewakan' ? 'disewakan' : 'menyewa');

  useEffect(() => {
    if (params.tab === 'disewakan') setTab('disewakan');
  }, [params.tab]);

  const [filter, setFilter] = useState<Filter>('Semua');

  const data = bookings.filter((b) => filter === 'Semua' || b.status === filter);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Aktivitas</Text>
      </View>

      <View style={styles.segment}>
        {(['menyewa', 'disewakan'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.segItem, tab === t && styles.segAktif]}
            onPress={() => setTab(t)}
            activeOpacity={0.8}
          >
            <Text style={[styles.segText, tab === t && styles.segTextAktif]}>
              {t === 'menyewa' ? 'Menyewa' : 'Disewakan'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'menyewa' ? (
        <>
          <View style={styles.chipsWrap}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
              {FILTER.map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.chip, filter === f && styles.chipAktif]}
                  onPress={() => setFilter(f)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.chipText, filter === f && styles.chipTextAktif]}>{f}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <FlatList
            data={data}
            keyExtractor={(b) => b.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <EmptyState
                icon="receipt-outline"
                title={filter === 'Semua' ? 'Belum ada aktivitas' : `Tidak ada yang ${filter.toLowerCase()}`}
                text="Pengajuan sewa yang kamu buat akan muncul di sini."
                actionLabel={filter === 'Semua' ? 'Cari Barang' : undefined}
                onAction={filter === 'Semua' ? () => router.push('/barang') : undefined}
              />
            }
            renderItem={({ item: b }) => {
              const barang = BARANG.find((x) => x.id === b.barangId);
              const mulai = new Date(b.mulai);
              return (
                <TouchableOpacity
                  style={styles.card}
                  activeOpacity={0.9}
                  onPress={() => router.push({ pathname: '/aktivitas/[id]', params: { id: b.id } })}
                >
                  <View style={styles.thumb}>
                    <Ionicons name={barang?.ikon ?? 'cube-outline'} size={28} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1, gap: 3 }}>
                    <Text style={styles.nama} numberOfLines={1}>{barang?.nama ?? 'Barang'}</Text>
                    <Text style={styles.tanggal}>
                      {formatTanggalPendek(mulai)} - {formatTanggalPendek(tambahHari(mulai, b.durasi))} · {b.durasi} hari
                    </Text>
                    <Text style={styles.total}>Rp {formatRupiah(b.total)}</Text>
                  </View>
                  <StatusBadge status={b.status} />
                </TouchableOpacity>
              );
            }}
          />
        </>
      ) : (
        <FlatList
          data={barangSaya}
          keyExtractor={(b) => b.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="storefront-outline"
              title="Belum ada barang yang disewakan"
              text="Sewakan barang yang jarang kamu pakai dan dapatkan penghasilan tambahan."
              actionLabel="Sewakan Barang"
              onAction={() => router.push('/sewakan')}
            />
          }
          renderItem={({ item: b }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => router.push({ pathname: '/barang/[id]', params: { id: b.id } })}
            >
              <View style={styles.thumb}>
                {b.foto ? (
                  <Image source={{ uri: b.foto }} style={{ width: '100%', height: '100%', borderRadius: radius.sm }} />
                ) : (
                  <Ionicons name={b.ikon} size={28} color={colors.primary} />
                )}
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.nama} numberOfLines={1}>{b.nama}</Text>
                <Text style={styles.tanggal}>Tersedia untuk disewa</Text>
                <Text style={styles.total}>Rp {formatRupiah(b.harga)}/hari</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 20, paddingVertical: 16 },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary },
  segment: {
    flexDirection: 'row', marginHorizontal: 20, backgroundColor: '#DDE3FA',
    borderRadius: radius.md, padding: 4,
  },
  segItem: { flex: 1, height: 36, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  segAktif: { backgroundColor: colors.surface },
  segText: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted },
  segTextAktif: { fontFamily: fonts.semibold, color: colors.primary },
  chipsWrap: { height: 56, justifyContent: 'center' },
  chips: { paddingHorizontal: 20, gap: 8, alignItems: 'center' },
  chip: {
    paddingHorizontal: 16, height: 34, borderRadius: 17, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  chipAktif: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted },
  chipTextAktif: { color: '#fff' },
  list: { paddingHorizontal: 20, paddingBottom: 24, gap: 12 },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface,
    borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 12,
  },
  thumb: {
    width: 56, height: 56, borderRadius: radius.sm, backgroundColor: '#E6EAFA',
    alignItems: 'center', justifyContent: 'center',
  },
  nama: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  tanggal: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  total: { fontFamily: fonts.bold, fontSize: 12, color: colors.primary },
});
