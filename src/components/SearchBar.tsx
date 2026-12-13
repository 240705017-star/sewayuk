import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius } from '@/constants/theme';

type Props = {
  value?: string;
  onChangeText?: (t: string) => void;
  placeholder?: string;
  onPress?: () => void; // kalau diisi, search bar hanya jadi tombol
};

export default function SearchBar({ value, onChangeText, placeholder = 'Cari barang sewaan', onPress }: Props) {
  const isi = (
    <View style={styles.box}>
      <Ionicons name="search-outline" size={18} color={colors.muted} />
      {onPress ? (
        <Text style={styles.placeholder}>{placeholder}</Text>
      ) : (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          autoCorrect={false}
        />
      )}
    </View>
  );
  return onPress ? <TouchableOpacity activeOpacity={0.8} onPress={onPress}>{isi}</TouchableOpacity> : isi;
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row', alignItems: 'center', gap: 10, height: 46, paddingHorizontal: 14,
    backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
  },
  placeholder: { fontFamily: fonts.regular, fontSize: 13, color: colors.placeholder },
  input: { flex: 1, height: '100%', fontFamily: fonts.regular, fontSize: 13, color: colors.text },
});
