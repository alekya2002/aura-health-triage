import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';

export default function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm Pear AI. Describe your symptoms and I'll help you find a specialist.", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add User Message
    const newMessages = [...messages, { id: Date.now(), text: input, sender: 'user' }];
    setMessages(newMessages);
    setInput('');

    // Simulate "Generative UI" after 1 second
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Based on your symptoms, I recommend a consultation with a Cardiologist.", 
        sender: 'ai',
        isSpecial: true // This triggers the "Clinical Card"
      }]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pear Care AI</Text>
      </View>

      <ScrollView style={styles.chatArea}>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
            <Text style={msg.sender === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
            
            {/* THIS IS THE "GENERATIVE UI" PART PEAR CARE WANTS TO SEE */}
            {msg.isSpecial && (
              <View style={styles.doctorCard}>
                <Text style={styles.cardTitle}>Match Found: Dr. Smith</Text>
                <Text style={styles.cardSub}>Cardiology • 4.9 Stars</Text>
                <TouchableOpacity style={styles.bookButton} onPress={() => alert('Booking System Logic Ready!')}>
                  <Text style={styles.bookText}>Instant Book</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.inputContainer}>
          <TextInput 
            style={styles.input} 
            value={input} 
            onChangeText={setInput} 
            placeholder="Type your symptoms..."
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 20, backgroundColor: '#FFF', borderBottomWidth: 1, borderColor: '#EEE', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#10B981' }, // Pear Green
  chatArea: { flex: 1, padding: 15 },
  bubble: { padding: 12, borderRadius: 15, marginBottom: 10, maxWidth: '85%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#10B981' },
  aiBubble: { alignSelf: 'flex-start', backgroundColor: '#E5E7EB' },
  userText: { color: '#FFF' },
  aiText: { color: '#1F2937' },
  inputContainer: { flexDirection: 'row', padding: 15, backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#EEE' },
  input: { flex: 1, height: 40, backgroundColor: '#F3F4F6', borderRadius: 20, paddingHorizontal: 15 },
  sendButton: { marginLeft: 10, justifyContent: 'center' },
  sendButtonText: { color: '#10B981', fontWeight: 'bold' },
  // Generative UI Card Styling
  doctorCard: { backgroundColor: '#FFF', borderRadius: 10, padding: 15, marginTop: 10, borderWidth: 1, borderColor: '#10B981' },
  cardTitle: { fontWeight: 'bold', fontSize: 16 },
  cardSub: { color: '#6B7280', marginVertical: 4 },
  bookButton: { backgroundColor: '#10B981', padding: 8, borderRadius: 5, marginTop: 5, alignItems: 'center' },
  bookText: { color: '#FFF', fontWeight: '600' }
});