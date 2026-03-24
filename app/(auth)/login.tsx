import AppButton from "@/components/AppButton";
import AppInput from "@/components/AppInput";
import { colors } from "@/constants/colors";
import { getUser, saveSession } from "@/utils/storage";
import { validateLogin } from "@/utils/validation";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// await deleteUser(); // Clear existing user data for testing purposes. Remove this in production.

export default function LoginScreen() {
 const router = useRouter();
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
  const [error, setError] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

const handleLogin = async () => {
  const validationErrors = validateLogin(email, password);
  setError(validationErrors);

  if (Object.keys(validationErrors).length === 0) {
    setIsLoading(true);

    try {
      const user = await getUser();

      if (!user || user.email !== email || user.password !== password) {
        Alert.alert("Error", "Invalid email or password.");
        return;
      }

      const sessionToken = `${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 15)}`;

      await saveSession({
        Token: sessionToken,
        email: email,
        timestamp: new Date().toISOString(),
      });

      Alert.alert("Success", "Logged in successfully!");

      setEmail("");
      setPassword("");

      router.replace("/");

    } catch (err) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }
};

  const handleSignupNavigation = () => {
    router.push("/(auth)/signup");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Please log in to your account</Text>
      <View style={styles.form}>
        <AppInput
          
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          error={error.email}
        />
        <AppInput
          
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          error={error.password}
          secureTextEntry
        />
      </View>
      {isLoading ? (
  <ActivityIndicator size="large" color={colors.primary} />
) : (
  <AppButton
    title="Log In"
    onPress={handleLogin}
  />
)}

      <View style={styles.signupContainer}>
        <Text style={styles.signupText}>Don't have an account? </Text>
        <TouchableOpacity>
          <Text style={styles.signupLink} onPress={handleSignupNavigation}>
            Sign Up
          </Text>
        </TouchableOpacity>
      </View>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    paddingHorizontal: 30,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    marginBottom: 24,
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 32,
  },
  form: {
    marginBottom: 24,
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  signupText: {
    fontSize: 14,
    color: colors.text,
  },
  signupLink: {
    fontSize: 14,
    color: colors.primary || '#007AFF',
    fontWeight: "600",
  },
  spinner: {
  marginTop: 10,
}


});
