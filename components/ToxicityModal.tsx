import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import tw from 'twrnc';

interface ToxicityModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function ToxicityModal({ visible, onClose }: ToxicityModalProps) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={tw`flex-1 justify-center items-center bg-black/70`}>
        <View style={tw`w-10/12 bg-[#1e1e1e] rounded-2xl p-6 border border-red-500/30 items-center`}>
          <View style={tw`w-16 h-16 bg-red-500/10 rounded-full items-center justify-center mb-4`}>
            <Text style={tw`text-3xl`}>⚠️</Text>
          </View>
          
          <Text style={tw`text-white text-xl font-bold mb-2 text-center`}>
            Toxic Content Detected
          </Text>
          
          <Text style={tw`text-gray-400 text-center mb-6 leading-5`}>
            Our system has flagged this message as potential toxicity. Please revise your message to maintain a safe environment.
          </Text>

          <TouchableOpacity
            style={tw`bg-red-500 w-full py-3 rounded-xl items-center`}
            onPress={onClose}
          >
            <Text style={tw`text-white font-bold text-lg`}>Edit Message</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
