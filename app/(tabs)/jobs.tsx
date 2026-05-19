import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Jobs() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Jobs</Text>
      <Text style={styles.subtitle}>Find opportunities that match your skills</Text>

      {/* Job Card */}
      <TouchableOpacity style={styles.card}>
        <Text style={styles.jobTitle}>Frontend Developer</Text>
        <Text style={styles.company}>Google • Remote</Text>
        <Text style={styles.salary}>$80k - $120k</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.jobTitle}>Backend Developer</Text>
        <Text style={styles.company}>Amazon • Hybrid</Text>
        <Text style={styles.salary}>$90k - $140k</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.jobTitle}>UI/UX Designer</Text>
        <Text style={styles.company}>Apple • On-site</Text>
        <Text style={styles.salary}>$70k - $110k</Text>
      </TouchableOpacity>
    </ScrollView>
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
  },
  subtitle: {
    color: "#9ca3af",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  jobTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  company: {
    color: "#9ca3af",
    marginTop: 4,
  },
  salary: {
    color: "#10b981",
    marginTop: 6,
    fontWeight: "bold",
  },
});