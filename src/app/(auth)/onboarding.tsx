import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Logo from '@/components/Logo';
import Button from '@/components/Button';
import { colors, fonts } from '@/constants/theme';

export default function Onboarding() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.top}>
        <TouchableOpacity style={styles.help} hitSlop={10}>
          <Ionicons name="help" size={14} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.center}>
        <Logo size={56} nameSize={28} tagline="Cari Barang, Sewa Gampang" />

        {/* Ganti blok ini dengan ilustrasi dari Figma:
            <Image source={require('@/assets/images/onboarding.png')} style={styles.illustration} resizeMode="contain" /> */}
        <View style={styles.illustration}>
          <Ionicons name="phone-portrait-outline" size={120} color={colors.primary} />
        </View>

        <Text style={styles.caption}>Temukan barang yang kamu cari atau sewakan barangmu</Text>
      </View>

      <View style={styles.actions}>
        <Button title="Daftar Sekarang" onPress={() => router.push('/(auth)/daftar')} />
        <Button title="Masuk Ke Akun" variant="light" onPress={() => router.push('/(auth)/masuk')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 24 },
  top: { alignItems: 'flex-end', paddingTop: 8 },
  help: {
    width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 },
  illustration: {
    width: 240, height: 240, borderRadius: 120, backgroundColor: '#DDE3FA',
    alignItems: 'center', justifyContent: 'center',
  },
  caption: {
    fontFamily: fonts.medium, fontSize: 13, color: colors.primary, textAlign: 'center', maxWidth: 240,
  },
  actions: { gap: 12, paddingBottom: 16 },
});
