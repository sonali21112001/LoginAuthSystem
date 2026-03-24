import { colors } from "@/constants/colors";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface Props {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
    error?: string;
}
export default function AppInput({ value, onChangeText, placeholder = '', secureTextEntry = false , error}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{placeholder}</Text> 
      <TextInput
        style={[styles.input, error && styles.errorborder]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { marginBottom: 12},
  label: {marginBottom: 4, fontWeight: 'bold'},
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
},
errorText: {
    color: colors.error,
    marginTop: 4,
    fontSize: 12,
},
errorborder: {
    borderColor: colors.error,
},
});