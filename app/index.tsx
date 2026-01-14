import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, Text, View } from 'react-native';
import tw from 'twrnc';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/chat');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={tw`flex-1 bg-black justify-center items-center`}>
      <Image source={require('../assets/images/splash-icon.png')} resizeMode='contain' style={tw`w-32 h-32`} />
      <Text style={tw`text-white text-3xl font-bold italic`}>YUchat</Text>
      <Text style={tw`text-gray-400 text-sm mt-2`}>Connect securely</Text>
    </View>
  );
}
