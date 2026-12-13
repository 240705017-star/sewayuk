import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { IconName } from '@/data/barang';
import { useAuth } from '@/context/AuthContext';
import { useBooking } from '@/context/BookingContext';
import { useFavorit } from '@/context/FavoritContext';
import { useBarangSaya } from '@/context/BarangSayaContext';
import { konfirmasi, info } from '@/utils/dialog';
import { colors, fonts, radius } from '@/constants/theme';

type MenuProps = { icon: IconName; label: string; onPress: () => void };

function Menu({ icon, label, onPress }: MenuProps) {
  return (
    <TouchableOpacity style={styles.menu} activeOpacity={0.8} onPress={onPress}>
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </TouchableOpacity>
  );
}

export default function Profil() {
  const { user, keluar } = useAuth();
  const { bookings } = useBooking();
  const { ids } = useFavorit();
  const { barangSaya } = useBarangSaya();

  const nama = user?.nama ?? 'Pengguna SewaYuk';
  const inisial = nama.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();

  const konfirmasiKeluar = () =>
    konfirmasi('Keluar dari akun? Kamu perlu masuk lagi untuk melanjutkan.', 'Keluar', () => {
      keluar();
      router.replace('/(auth)/onboarding');
    });

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Profil</Text>

        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{inisial}</Text>
          </View>
          <Text style={styles.nama}>{nama}</Text>
          {user?.kontak ? <Text style={styles.kontak}>{user.kontak}</Text> : null}
          <TouchableOpacity style={styles.editBtn} onPress={() => router.push('/profil/edit')}>
            <Ionicons name="create-outline" size={14} color={colors.primary} />
            <Text style={styles.editText}>Edit Profil</Text>
          </TouchableOpacity>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statAngka}>{barangSaya.length}</Text>
              <Text style={styles.statLabel}>Disewakan</Text>
            </View>
            <View style={styles.statGaris} />
            <View style={styles.stat}>
              <Text style={styles.statAngka}>{bookings.length}</Text>
              <Text style={styles.statLabel}>Pengajuan</Text>
            </View>
            <View style={styles.statGaris} />
            <View style={styles.stat}>
              <Text style={styles.statAngka}>{ids.length}</Text>
              <Text style={styles.statLabel}>Favorit</Text>
            </View>
          </View>
        </View>

        <Text style={styles.section}>Akun & Preferensi</Text>
        <View style={styles.group}>
          <Menu icon="person-outline" label="Informasi Pribadi" onPress={() => router.push('/profil/edit')} />
          <Menu
            icon="storefront-outline"
            label="Barang yang Kusewakan"
            onPress={() => router.push({ pathname: '/(tabs)/aktivitas', params: { tab: 'disewakan' } })}
          />
          <Menu icon="heart-outline" label="Favorit" onPress={() => router.push('/(tabs)/favorit')} />
          <Menu icon="notifications-outline" label="Notifikasi" onPress={() => router.push('/notifikasi')} />
        </View>

        <Text style={styles.section}>Bantuan & Informasi</Text>
        <View style={styles.group}>
          <Menu icon="help-circle-outline" label="Pusat Bantuan" onPress={() => info('Pusat Bantuan', 'Fitur ini belum tersedia.')} />
          <Menu icon="document-text-outline" label="Syarat & Ketentuan" onPress={() => info('Syarat & Ketentuan', 'Fitur ini belum tersedia.')} />
          <Menu
            icon="information-circle-outline"
            label="Tentang SewaYuk"
            onPress={() => info('SewaYuk', 'Versi 1.0.0\nCari Barang, Sewa Gampang.')}
          />
        </View>

        <TouchableOpacity style={styles.keluar} activeOpacity={0.8} onPress={konfirmasiKeluar}>
          <Ionicons name="log-out-outline" size={18} color={colors.danger} />
          <Text style={styles.keluarText}>Keluar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary, paddingVertical: 16 },
  card: {
    backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border,
    padding: 18, alignItems: 'center',
  },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.bold, fontSize: 26, color: '#fff' },
  nama: { fontFamily: fonts.bold, fontSize: 16, color: colors.text, marginTop: 12 },
  kontak: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 2 },
  editBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.infoBg,
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 7, marginTop: 12,
  },
  editText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
  stats: { flexDirection: 'row', alignSelf: 'stretch', marginTop: 18, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border },
  stat: { flex: 1, alignItems: 'center' },
  statAngka: { fontFamily: fonts.bold, fontSize: 18, color: colors.primary },
  statLabel: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  statGaris: { width: 1, backgroundColor: colors.border },
  section: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary, marginTop: 22, marginBottom: 8 },
  group: {
    backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, overflow: 'hidden',
  },
  menu: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 13 },
  menuIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: colors.infoBg, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontFamily: fonts.medium, fontSize: 13, color: colors.text },
  keluar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 48,
    borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: '#F0CACA', marginTop: 22,
  },
  keluarText: { fontFamily: fonts.semibold, fontSize: 14, color: colors.danger },
});
