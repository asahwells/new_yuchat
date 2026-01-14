import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';
import ToxicityModal from '../components/ToxicityModal';

// Dummy data for initial chat
const INITIAL_MESSAGES = [
  { id: '1', text: 'Hey there! Welcome to YUchat.', sender: 'system', time: '10:00 AM' },
  { id: '2', text: 'This is a safe space for conversations.', sender: 'system', time: '10:01 AM' },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const router = useRouter();

  useEffect(() => {
    // Wake up the server
    const wakeServer = async () => {
      try {
        await fetch('https://asahwells-toxic-comment.hf.space/');
        console.log('Server wake-up call sent');
      } catch (error) {
        console.error('Error waking server:', error);
      }
    };
    wakeServer();
  }, []);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);

    try {
      const response = await fetch('https://asahwells-toxic-comment.hf.space/api/check-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Toxicity check response:', data);

      // Check status based on user requirement
      const isToxic = data.status === 'rejected';

      if (isToxic) {
        setIsModalVisible(true);
      } else {
        const newMessage = {
          id: Date.now().toString(),
          text: inputText,
          sender: 'user',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, newMessage]);
        setInputText('');
        // Scroll to bottom
        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
      }
    } catch (error) {
      console.error('Error checking toxicity:', error);
      // Fallback: Message is sent if API fails (or you can choose to block/alert)
      alert("Could not verify message content. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={tw`flex-row ${isUser ? 'justify-end' : 'justify-start'} mb-4 px-4`}>
        <View
          style={tw`max-w-[80%] p-4 rounded-2xl ${
            isUser 
              ? 'bg-green-600 rounded-tr-none' 
              : 'bg-[#2a2a2a] rounded-tl-none'
          }`}
        >
          <Text style={tw`text-white text-base`}>{item.text}</Text>
          <Text style={tw`text-gray-400 text-xs mt-1 text-right`}>{item.time}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-[#121212]`}>
      {/* Header */}
      <View style={tw`flex-row items-center p-4 border-b border-gray-800 bg-[#121212]`}>
        <View style={tw`w-10 h-10 bg-gray-700 rounded-full justify-center items-center mr-3`}>
          <Text style={tw`text-white font-bold text-lg`}>YU</Text>
        </View>
        <View>
          <Text style={tw`text-white font-bold text-lg`}>YUchat Community</Text>
          <Text style={tw`text-green-500 text-xs`}>Online</Text>
        </View>
      </View>

      {/* Chat Area */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={tw`py-4`}
        style={tw`flex-1`}
      />

      {/* Input Area */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
      >
        <View style={tw`flex-row items-center p-4 bg-[#1e1e1e] border-t border-gray-800`}>
          <TextInput
            style={tw`flex-1 bg-[#2a2a2a] text-white p-3 rounded-full mr-3 text-base`}
            placeholder="Type a message..."
            placeholderTextColor="#888"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity 
            onPress={handleSend}
            disabled={isLoading || !inputText.trim()}
            style={tw`${isLoading ? 'opacity-50' : 'opacity-100'} bg-green-600 w-12 h-12 rounded-full justify-center items-center`}
          >
            {isLoading ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <Ionicons name="send" size={24} color="white" />
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Toxicity Modal */}
      <ToxicityModal 
        visible={isModalVisible} 
        onClose={() => setIsModalVisible(false)} 
      />
    </SafeAreaView>
  );
}
