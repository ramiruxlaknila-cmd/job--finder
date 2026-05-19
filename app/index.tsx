import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Logo / Brand */}
      <Text style={styles.logo}>JobFinder</Text>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.title}>
          Find Your Dream Job{"\n"}Easily & Fast 🚀
        </Text>

        <Text style={styles.subtitle}>
          Discover thousands of job opportunities from top companies and start
          your career journey today.
        </Text>
      </View>

      {/* Illustration (optional placeholder) */}
      <View style={styles.illustrationBox}>
        <Text style={styles.illustrationText}>💼 📊 🚀</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/(auth)/register")}
        >
          <Text style={styles.primaryText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/(auth)/login")}
        >
          <Text style={styles.secondaryText}>I already have an account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 25,
    justifyContent: "space-between",
  },

  logo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#3b82f6",
    marginTop: 20,
  },

  hero: {
    marginTop: 40,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    lineHeight: 40,
  },

  subtitle: {
    color: "#9ca3af",
    marginTop: 15,
    fontSize: 14,
    lineHeight: 22,
  },

  illustrationBox: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    padding: 30,
    backgroundColor: "#111827",
    borderRadius: 20,
  },

  illustrationText: {
    fontSize: 40,
  },

  buttonContainer: {
    marginBottom: 30,
  },

  primaryButton: {
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  primaryText: {
    color: "#fff",
    fontWeight: "bold",
  },

  secondaryButton: {
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#374151",
  },

  secondaryText: {
    color: "#9ca3af",
  },
});