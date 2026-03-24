import AppButton from "@/components/AppButton";
import AppInput from "@/components/AppInput";
import { colors } from "@/constants/colors";
import { getUser, saveUser } from "@/utils/storage";
import { validateSignup } from "@/utils/validation";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// Removed incorrect import statement. All necessary imports are already present above.


export default function Signup() {

  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

 const handleSignup = async () => {
  const validationErrors = validateSignup(name, email, password, confirmPassword);
  setError(validationErrors);

  if (Object.keys(validationErrors).length === 0) {
    setIsLoading(true);

    try {
      const existingUser = await getUser();

      if (existingUser && existingUser.email === email) {
        Alert.alert("Error", "This account already exists. Please log in.");
        router.replace("/(auth)/login");
        return;
      }

      await saveUser({
        name: name,
        email: email,
        password: password,
      });

      Alert.alert("Success", "Account created successfully!");

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      router.replace("/(auth)/login");

    } catch (err) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }
};
  return (
<View style={styles.container}>
  <Text style={styles.title}>Create Account</Text>

  <View style={styles.inputGroup}>
    <Text style={styles.label}>Full Name</Text>
    <AppInput
      value={name}
      onChangeText={setName}
      error={error.name}
    />
  </View>

  <View style={styles.inputGroup}>
    <Text style={styles.label}>Email</Text>
    <AppInput
      value={email}
      onChangeText={setEmail}
      error={error.email}
    />
  </View>

  <View style={styles.inputGroup}>
    <Text style={styles.label}>Password</Text>
    <AppInput
      value={password}
      onChangeText={setPassword}
      error={error.password}
      secureTextEntry={true}
    />
  </View>

  <View style={styles.inputGroup}>
    <Text style={styles.label}>Confirm Password</Text>
    <AppInput
      value={confirmPassword}
      onChangeText={setConfirmPassword}
      error={error.confirmPassword}
      secureTextEntry={true}
    />
  </View>

  <AppButton
    title={isLoading ? "Signing Up..." : "Sign Up"}
    onPress={handleSignup}
    disabled={isLoading}
  />

  <View style={styles.loginLinkContainer}>
    <Text style={styles.logLinkText}>Already have an account? </Text>
    <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
      <Text style={styles.linkLink}>Log In</Text>
    </TouchableOpacity>
  </View>
</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
    justifyContent: "flex-start",
    paddingTop: 60, 
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
    color: "#222",
  },

   input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,   // makes rounded box
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },

   errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 4,
  },

  inputGroup: {
    marginBottom: 5,
    borderColor: "#ccc",
    borderRadius: 12,   // makes rounded box
    padding: 1,
    fontSize: 16,
    backgroundColor: "#fff",
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
    color: "#444",
  },

  loginLinkContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },

  logLinkText: {
    fontSize: 14,
    color: "#666",
  },

  linkLink: {
    fontSize: 16,
    color: colors.primary || "#007AFF",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});



