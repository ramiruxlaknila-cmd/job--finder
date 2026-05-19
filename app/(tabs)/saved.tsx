import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Saved() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Saved Jobs</Text>

      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No saved jobs yet 📌</Text>
        <Text style={styles.subText}>
          Tap the bookmark icon on jobs to save them
        </Text>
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
  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 20,
  },
  emptyBox: {
    backgroundColor: "#111827",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  subText: {
    color: "#9ca3af",
    marginTop: 10,
    textAlign: "center",
  },
});