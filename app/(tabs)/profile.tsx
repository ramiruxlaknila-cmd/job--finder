import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { auth } from "../../services/firebase";

export default function Profile() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/(auth)/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{auth.currentUser?.email}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Account Type</Text>
        <Text style={styles.value}>Job Seeker</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 15,
  },
  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  label: {
    color: "#9ca3af",
  },
  value: {
    color: "#fff",
    marginTop: 5,
    fontWeight: "bold",
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },
});