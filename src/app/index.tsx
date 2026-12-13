import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { colors } from '@/constants/theme';

// Layar pertama: kalau sesi lama masih berlaku langsung ke Home, kalau tidak ke onboarding.
export default function Index() {
  const { user, siap } = useAuth();

  if (!siap) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return <Redirect href={user ? '/(tabs)/home' : '/(auth)/onboarding'} />;
}
