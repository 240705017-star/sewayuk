import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import { AuthProvider } from '@/context/AuthContext';
import { FavoritProvider } from '@/context/FavoritContext';
import { BookingProvider } from '@/context/BookingContext';
import { BarangSayaProvider } from '@/context/BarangSayaContext';
import { ChatProvider } from '@/context/ChatContext';

export default function RootLayout() {
  const [loaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!loaded) return null;

  return (
    <AuthProvider>
      <FavoritProvider>
        <BookingProvider>
          <BarangSayaProvider>
            <ChatProvider>
              <StatusBar style="dark" />
              <Stack screenOptions={{ headerShown: false }} />
            </ChatProvider>
          </BarangSayaProvider>
        </BookingProvider>
      </FavoritProvider>
    </AuthProvider>
  );
}
