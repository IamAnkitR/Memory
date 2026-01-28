import { Pressable, Text, TextInput, View } from "react-native";

export default function LoginScreen() {
  return (
    <View className="flex-1 justify-center px-6 bg-black">
      <Text className="text-white text-2xl font-bold mb-6">Welcome back</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#888"
        className="bg-zinc-900 text-white px-4 py-3 rounded-lg mb-4"
      />

      <Pressable className="bg-white py-3 rounded-lg">
        <Text className="text-black text-center font-semibold">Continue</Text>
      </Pressable>
    </View>
  );
}
