import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { ChatBar } from './ChatBar';
import { ChatMessage } from '../../services/aiService';

interface ChatScreenProps {
  messages: ChatMessage[];
  isLoading: boolean;
  accentColor?: string;
  onSend: (message: string) => void;
  onClose: () => void;
  context?: string;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  messages,
  isLoading,
  accentColor = '#3B82F6',
  onSend,
  onClose,
  context,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: accentColor }]}>PROTOCOL</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Text style={styles.closeText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.messageList}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.role === 'user' ? styles.userBubble : styles.assistantBubble,
              item.role === 'user' && { backgroundColor: accentColor + '22' },
            ]}
          >
            <Text style={[styles.bubbleText, item.role === 'user' && styles.userText]}>
              {item.content}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Ask PROTOCOL anything about today.</Text>
        }
        ListFooterComponent={
          isLoading ? (
            <View style={[styles.bubble, styles.assistantBubble]}>
              <Text style={styles.loadingDots}>• • •</Text>
            </View>
          ) : null
        }
      />

      <ChatBar
        onSend={(msg) => onSend(msg)}
        isLoading={isLoading}
        accentColor={accentColor}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 2,
  },
  closeBtn: {
    padding: 4,
  },
  closeText: {
    color: '#6B7280',
    fontSize: 15,
  },
  messageList: {
    padding: 16,
    gap: 12,
    flexGrow: 1,
  },
  bubble: {
    maxWidth: '85%',
    borderRadius: 16,
    padding: 12,
    marginVertical: 4,
  },
  userBubble: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#111118',
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    color: '#F9FAFB',
    fontSize: 15,
    lineHeight: 22,
  },
  userText: {
    color: '#E5E7EB',
  },
  emptyText: {
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
  loadingDots: {
    color: '#6B7280',
    fontSize: 18,
    letterSpacing: 4,
  },
});
