import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardTypeOptions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius } from '@/constants/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
type Props = {
  label: string;
  icon: IconName;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  prefix?: string;
  error?: string;
  autoCapitalize?: 'none' | 'words' | 'sentences';
};

export default function Input({
  label, icon, value, onChangeText, placeholder, secure, keyboardType, prefix, error, autoCapitalize = 'none',
}: Props) {
  const [hidden, setHidden] = useState(!!secure);

  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.field, !!error && styles.fieldError]}>
        {prefix ? (
          <View style={styles.prefix}>
            <Text style={styles.prefixText}>{prefix}</Text>
          </View>
        ) : (
          <Ionicons name={icon} size={18} color={colors.muted} style={styles.icon} />
        )}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
        {secure ? (
          <TouchableOpacity onPress={() => setHidden((h) => !h)} hitSlop={10} style={styles.eye}>
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.muted} />
          </TouchableOpacity>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { marginBottom: 14 },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary, marginBottom: 6 },
  field: {
    flexDirection: 'row', alignItems: 'center', height: 48, backgroundColor: colors.surface,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, overflow: 'hidden',
  },
  fieldError: { borderColor: colors.danger },
  icon: { marginLeft: 14 },
  prefix: { height: '100%', paddingHorizontal: 14, justifyContent: 'center', backgroundColor: colors.infoBg },
  prefixText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary },
  input: { flex: 1, height: '100%', paddingHorizontal: 12, fontFamily: fonts.regular, fontSize: 13, color: colors.text },
  eye: { paddingRight: 14 },
  error: { fontFamily: fonts.regular, fontSize: 11, color: colors.danger, marginTop: 4 },
});
