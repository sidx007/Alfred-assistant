import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  generateMorningBriefing,
  generateNightDebrief,
  sendChatMessage,
  ChatMessage,
  BriefingParams,
} from '../services/aiService';

interface AIContextValue {
  briefingText: string | null;
  debriefText: string | null;
  isGeneratingBriefing: boolean;
  isGeneratingDebrief: boolean;
  chatMessages: ChatMessage[];
  isChatLoading: boolean;
  generateBriefing: (params: BriefingParams) => Promise<string>;
  generateDebrief: (dailyLog: object) => Promise<string>;
  sendMessage: (message: string, context?: string) => Promise<void>;
  clearChat: () => void;
}

const AIContext = createContext<AIContextValue>({
  briefingText: null,
  debriefText: null,
  isGeneratingBriefing: false,
  isGeneratingDebrief: false,
  chatMessages: [],
  isChatLoading: false,
  generateBriefing: async () => '',
  generateDebrief: async () => '',
  sendMessage: async () => {},
  clearChat: () => {},
});

export const AIContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [briefingText, setBriefingText] = useState<string | null>(null);
  const [debriefText, setDebriefText] = useState<string | null>(null);
  const [isGeneratingBriefing, setIsGeneratingBriefing] = useState(false);
  const [isGeneratingDebrief, setIsGeneratingDebrief] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const generateBriefing = useCallback(async (params: BriefingParams): Promise<string> => {
    setIsGeneratingBriefing(true);
    try {
      const text = await generateMorningBriefing(params);
      setBriefingText(text);
      return text;
    } finally {
      setIsGeneratingBriefing(false);
    }
  }, []);

  const generateDebrief = useCallback(async (dailyLog: object): Promise<string> => {
    setIsGeneratingDebrief(true);
    try {
      const text = await generateNightDebrief(dailyLog);
      setDebriefText(text);
      return text;
    } finally {
      setIsGeneratingDebrief(false);
    }
  }, []);

  const sendMessage = useCallback(async (message: string, context?: string): Promise<void> => {
    const userMsg: ChatMessage = { role: 'user', content: message };
    setChatMessages((prev) => {
      const updatedMessages = [...prev, userMsg];
      setIsChatLoading(true);
      sendChatMessage(updatedMessages, context)
        .then((response) => {
          const assistantMsg: ChatMessage = { role: 'assistant', content: response };
          setChatMessages([...updatedMessages, assistantMsg]);
        })
        .catch(() => {
          const errorMsg: ChatMessage = {
            role: 'assistant',
            content: 'PROTOCOL temporarily offline. Try again.',
          };
          setChatMessages([...updatedMessages, errorMsg]);
        })
        .finally(() => {
          setIsChatLoading(false);
        });
      return updatedMessages;
    });
  }, []);

  const clearChat = useCallback(() => {
    setChatMessages([]);
  }, []);

  return (
    <AIContext.Provider
      value={{
        briefingText,
        debriefText,
        isGeneratingBriefing,
        isGeneratingDebrief,
        chatMessages,
        isChatLoading,
        generateBriefing,
        generateDebrief,
        sendMessage,
        clearChat,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAIContext = (): AIContextValue => useContext(AIContext);
