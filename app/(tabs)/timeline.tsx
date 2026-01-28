import { FlatList, Text, View } from "react-native";

const mockData = [
  { id: "1", title: "Call with Acme", date: "Jan 20" },
  { id: "2", title: "Meeting notes", date: "Jan 18" },
];

export default function TimelineScreen() {
  return (
    <View className="flex-1 bg-black px-4 pt-6">
      <Text className="text-white text-xl font-bold mb-4">Timeline</Text>

      <FlatList
        data={mockData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="bg-zinc-900 p-4 rounded-lg mb-3">
            <Text className="text-white font-medium">{item.title}</Text>
            <Text className="text-zinc-400 text-sm">{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}
