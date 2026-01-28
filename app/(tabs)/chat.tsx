import { FlatList, Text, TextInput, View } from "react-native";

const messages = [
  { id: "1", role: "assistant", text: "What do you want to know?" },
];

export default function ChatScreen() {
  return (
    <View className="flex-1 bg-black px-4 pt-6">
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="bg-zinc-900 p-3 rounded-lg mb-2">
            <Text className="text-white">{item.text}</Text>
          </View>
        )}
      />

      <TextInput
        placeholder="Ask anything..."
        placeholderTextColor="#888"
        className="bg-zinc-900 text-white px-4 py-3 rounded-lg mt-2"
      />
    </View>
  );
}
