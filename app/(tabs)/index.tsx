
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello 👋</Text>
        <Text style={styles.subGreeting}>Find your dream job today</Text>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search jobs, companies..."
          placeholderTextColor="#9ca3af"
          style={styles.searchInput}
        />
      </View>

      {/* CATEGORY FILTERS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categories}
      >
        {["Remote", "Design", "IT", "Marketing", "Finance"].map(
          (item, index) => (
            <TouchableOpacity key={index} style={styles.chip}>
              <Text style={styles.chipText}>{item}</Text>
            </TouchableOpacity>
          )
        )}
      </ScrollView>

      {/* FEATURED SECTION */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Jobs</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      {/* JOB CARDS */}
      <View style={styles.card}>
        <Text style={styles.jobTitle}>Frontend Developer</Text>
        <Text style={styles.company}>Google • Remote</Text>
        <Text style={styles.salary}>$80k - $120k / year</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.jobTitle}>UI/UX Designer</Text>
        <Text style={styles.company}>Apple • Hybrid</Text>
        <Text style={styles.salary}>$70k - $110k / year</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.jobTitle}>Backend Developer</Text>
        <Text style={styles.company}>Amazon • On-site</Text>
        <Text style={styles.salary}>$90k - $140k / year</Text>
      </View>

    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 15,
  },

  header: {
    marginTop: 20,
    marginBottom: 20,
  },

  greeting: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },

  subGreeting: {
    color: "#9ca3af",
    marginTop: 5,
  },

  searchBox: {
    backgroundColor: "#111827",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
  },

  searchInput: {
    color: "#fff",
    padding: 12,
  },

  categories: {
    marginBottom: 20,
  },

  chip: {
    backgroundColor: "#1f2937",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
  },

  chipText: {
    color: "#fff",
    fontSize: 13,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    marginTop: 10,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  seeAll: {
    color: "#3b82f6",
  },

  card: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 14,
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