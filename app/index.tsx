import { colors } from "@/constants/colors";
import { deleteSession, getSession, getUser } from "@/utils/storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthAndLoadData();
  }, []);

  const checkAuthAndLoadData = async () => {
    try {
      const session = await getSession();
      if (!session) {
        router.replace("/(auth)/signup");
        return;
      }
      await fetchUserData();
    }
    catch (error) {
      console.error('Error during authentication check:', error);
      router.replace("/(auth)/signup");
    }
    finally {
      setIsLoading(false);
    }
  };
  

  const fetchUserData = async () => {
    try {
      const user = await getUser();
      if (user) {
        setUsername(user.name);
      }
    }
    catch (error) {
      console.error('Error fetching user:', error);
    }
  };




  const handleLogout = async () => {
    try {
      await deleteSession();
      router.replace("/(auth)/signup");

    }
    catch (error) {
      console.error('Error during logout:', error);
    }
  };
useEffect(() => {
  if (isLoading) {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }
}, [isLoading]);

if (isLoading) {
  return (
    <View style={styles.Container}>
      <ActivityIndicator size="large" color={colors.primary || '#007AFF'} />
    </View>
  );
}
  return (
    <View style={styles.Container}>
    <View style={styles.content}>
    <Text style={styles.welcomeText}>Welcome, {username}!</Text>
    <Text style={styles.messageText}>You have successfully logged in.</Text>
</View>
<TouchableOpacity style={styles.logoutButton}
 onPress={handleLogout}
 activeOpacity={0.8}
 >
  <Text style={styles.logoutButtonText}>Logout</Text>
</TouchableOpacity>
</View>

  );
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    paddingBottom: 32,
    justifyContent: "space-between",
  },
  content: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 24,
    textAlign: "center",
  },
  messageText: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 24,
    textAlign: "center",
  },
  logoutButton: {
    backgroundColor: colors.primary || '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});