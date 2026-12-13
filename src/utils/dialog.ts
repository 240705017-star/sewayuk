import { Alert, Platform } from 'react-native';

// Alert.alert tidak menampilkan tombol di web, jadi dibedakan per platform.

export function konfirmasi(pesan: string, labelYa: string, onYa: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(pesan)) onYa();
  } else {
    Alert.alert('Konfirmasi', pesan, [
      { text: 'Batal', style: 'cancel' },
      { text: labelYa, style: 'destructive', onPress: onYa },
    ]);
  }
}

export function info(judul: string, pesan: string) {
  if (Platform.OS === 'web') window.alert(judul + '\n\n' + pesan);
  else Alert.alert(judul, pesan);
}
