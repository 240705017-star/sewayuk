import { useEffect, useRef, useState } from 'react';
import {
  View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import { BARANG, formatRupiah } from '@/data/barang';
import { useChat } from '@/context/ChatContext';
import { formatJam } from '@/utils/tanggal';
import { colors, fonts, radius } from '@/constants/theme';

export default function RuangChat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { percakapan, kirim, tandaiDibaca } = useChat();
  const insets = useSafeAreaInsets();
  const [teks, setTeks] = useState('');
  const listRef = useRef<FlatList>(null);

  const p = percakapan.find((x) => x.id === id);
  const barang = BARANG.find((b) => b.id === p?.barangId);
  const jumlahPesan = p?.pesan.length ?? 0;

  // Tandai sudah dibaca saat ruang chat dibuka dan saat ada pesan baru
  useEffect(() => {
    if (id) tandaiDibaca(id);
  }, [id, jumlahPesan]);

  if (!p) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <Header title="Chat" />
        <Text style={styles.kosong}>Percakapan tidak ditemukan.</Text>
      </SafeAreaView>
    );
  }

  const inisial = p.pemilik.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();

  const kirimPesan = () => {
    kirim(p.id, teks);
    setTeks('');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={20} color={colors.primary} />
        </TouchableOpacity>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{inisial}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.nama} numberOfLines={1}>{p.pemilik}</Text>
          <Text style={styles.sub}>Pemilik barang</Text>
        </View>
      </View>

      {barang ? (
        <View style={styles.produk}>
          <View style={styles.thumb}>
            <Ionicons name={barang.ikon} size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.produkNama} numberOfLines={1}>{barang.nama}</Text>
            <Text style={styles.produkHarga}>Rp {formatRupiah(barang.harga)}/hari</Text>
          </View>
          <TouchableOpacity
            style={[styles.bookBtn, !barang.tersedia && { opacity: 0.4 }]}
            disabled={!barang.tersedia}
            onPress={() => router.push({ pathname: '/booking/[id]', params: { id: barang.id } })}
          >
            <Text style={styles.bookText}>Booking</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={listRef}
          data={p.pesan}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.pesan}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item: m }) => {
            const saya = m.dari === 'saya';
            return (
              <View style={[styles.bubble, saya ? styles.bubbleSaya : styles.bubblePemilik]}>
                <Text style={[styles.teks, saya && styles.teksSaya]}>{m.teks}</Text>
                <Text style={[styles.jam, saya && styles.jamSaya]}>{formatJam(new Date(m.waktu))}</Text>
              </View>
            );
          }}
        />

        <View style={[styles.inputBar, { paddingBottom: insets.bottom + 8 }]}>
          <TextInput
            style={styles.input}
            value={teks}
            onChangeText={setTeks}
            placeholder="Tulis pesan..."
            placeholderTextColor={colors.placeholder}
            multiline
          />
          <TouchableOpacity
            style={[styles.send, !teks.trim() && { opacity: 0.5 }]}
            disabled={!teks.trim()}
            onPress={kirimPesan}
          >
            <Ionicons name="send" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  kosong: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, paddingVertical: 12 },
  back: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border,
  },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.semibold, fontSize: 13, color: '#fff' },
  nama: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  sub: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  produk: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 20, padding: 10,
    backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
  },
  thumb: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#E6EAFA', alignItems: 'center', justifyContent: 'center' },
  produkNama: { fontFamily: fonts.medium, fontSize: 12, color: colors.text },
  produkHarga: { fontFamily: fonts.bold, fontSize: 12, color: colors.primary },
  bookBtn: { backgroundColor: colors.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 7 },
  bookText: { fontFamily: fonts.semibold, fontSize: 11, color: '#fff' },
  pesan: { paddingHorizontal: 20, paddingVertical: 14, gap: 8 },
  bubble: { maxWidth: '80%', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 9 },
  bubbleSaya: { alignSelf: 'flex-end', backgroundColor: colors.primary, borderBottomRightRadius: 4 },
  bubblePemilik: {
    alignSelf: 'flex-start', backgroundColor: colors.surface, borderBottomLeftRadius: 4,
    borderWidth: 1, borderColor: colors.border,
  },
  teks: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 19, color: colors.text },
  teksSaya: { color: '#fff' },
  jam: { fontFamily: fonts.regular, fontSize: 9, color: colors.placeholder, alignSelf: 'flex-end', marginTop: 3 },
  jamSaya: { color: '#C9D3EE' },
  inputBar: {
    flexDirection: 'row', alignItems: 'flex-end', gap: 10, paddingHorizontal: 16, paddingTop: 10,
    backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border,
  },
  input: {
    flex: 1, maxHeight: 100, minHeight: 42, backgroundColor: colors.bg, borderRadius: 21,
    paddingHorizontal: 16, paddingTop: 11, paddingBottom: 11, fontFamily: fonts.regular, fontSize: 13, color: colors.text,
  },
  send: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
