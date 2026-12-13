import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Header from '@/components/Header';
import EmptyState from '@/components/EmptyState';
import { useChat } from '@/context/ChatContext';
import { waktuChat } from '@/utils/tanggal';
import { colors, fonts, radius } from '@/constants/theme';

type Filter = 'Semua' | 'Belum dibaca';

export default function DaftarChat() {
  const { percakapan } = useChat();
  const [filter, setFilter] = useState<Filter>('Semua');

  const data = percakapan.filter((p) => filter === 'Semua' || p.belumDibaca > 0);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title="Chat" />

      <View style={styles.chips}>
        {(['Semua', 'Belum dibaca'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.chip, filter === f && styles.chipAktif]}
            onPress={() => setFilter(f)}
            activeOpacity={0.8}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextAktif]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={data}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="chatbubbles-outline"
            title={filter === 'Semua' ? 'Belum ada percakapan' : 'Semua pesan sudah dibaca'}
            text="Mulai chat dengan pemilik dari halaman detail barang."
          />
        }
        renderItem={({ item: p }) => {
          const last = p.pesan[p.pesan.length - 1];
          const inisial = p.pemilik.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();
          return (
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.9}
              onPress={() => router.push({ pathname: '/chat/[id]', params: { id: p.id } })}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{inisial}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.nama} numberOfLines={1}>{p.pemilik}</Text>
                <Text style={[styles.preview, p.belumDibaca > 0 && styles.previewBaru]} numberOfLines={1}>
                  {last?.dari === 'saya' ? 'Kamu: ' : ''}{last?.teks}
                </Text>
              </View>
              <View style={styles.kanan}>
                <Text style={styles.waktu}>{last ? waktuChat(last.waktu) : ''}</Text>
                {p.belumDibaca > 0 ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{p.belumDibaca}</Text>
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  chips: { flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingBottom: 12 },
  chip: {
    paddingHorizontal: 16, height: 34, borderRadius: 17, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  chipAktif: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted },
  chipTextAktif: { color: '#fff' },
  list: { paddingHorizontal: 20, paddingBottom: 24, gap: 10 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12,
  },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.semibold, fontSize: 14, color: '#fff' },
  nama: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  preview: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 2 },
  previewBaru: { fontFamily: fonts.medium, color: colors.text },
  kanan: { alignItems: 'flex-end', gap: 6 },
  waktu: { fontFamily: fonts.regular, fontSize: 10, color: colors.placeholder },
  badge: {
    minWidth: 20, height: 20, borderRadius: 10, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5,
  },
  badgeText: { fontFamily: fonts.semibold, fontSize: 10, color: '#fff' },
});
