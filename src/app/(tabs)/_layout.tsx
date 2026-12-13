import { Tabs, router } from 'expo-router';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconName } from '@/data/barang';
import { colors, fonts } from '@/constants/theme';

const tabIcon = (aktif: IconName, mati: IconName) =>
  function TabIcon({ color, focused }: { color: string; focused: boolean }) {
    return <Ionicons name={focused ? aktif : mati} size={22} color={color} />;
  };

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.placeholder,
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 10 },
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom + 6,
          paddingTop: 6,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: tabIcon('home', 'home-outline') }} />
      <Tabs.Screen name="favorit" options={{ title: 'Favorit', tabBarIcon: tabIcon('heart', 'heart-outline') }} />
      <Tabs.Screen
        name="tambah"
        options={{
          title: '',
          tabBarButton: () => (
            <View style={styles.fabWrap}>
              <TouchableOpacity style={styles.fab} activeOpacity={0.9} onPress={() => router.push('/sewakan')}>
                <Ionicons name="add" size={28} color="#fff" />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <Tabs.Screen name="aktivitas" options={{ title: 'Aktivitas', tabBarIcon: tabIcon('receipt', 'receipt-outline') }} />
      <Tabs.Screen name="profil" options={{ title: 'Profil', tabBarIcon: tabIcon('person', 'person-outline') }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  fabWrap: { flex: 1, alignItems: 'center' },
  fab: {
    width: 54, height: 54, borderRadius: 27, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', marginTop: -18,
    borderWidth: 4, borderColor: colors.surface, elevation: 6,
    shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 3 },
  },
});
