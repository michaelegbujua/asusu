import { useCallback, useState, useEffect } from "react";

interface TTSOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
}

export const useTTS = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setIsSupported(true);
      
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        setAvailableVoices(voices);
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const getVoiceForLanguage = useCallback((langCode: string): SpeechSynthesisVoice | null => {
    // Try to find a voice for the specific language
    const exactMatch = availableVoices.find(v => v.lang.toLowerCase().startsWith(langCode.toLowerCase()));
    if (exactMatch) return exactMatch;

    // Fallback to English if target language not available
    const englishVoice = availableVoices.find(v => v.lang.startsWith("en"));
    return englishVoice || null;
  }, [availableVoices]);

  const speak = useCallback((text: string, options: TTSOptions = {}) => {
    if (!isSupported || !text) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to get appropriate voice
    const voice = getVoiceForLanguage(options.lang || "en");
    if (voice) {
      utterance.voice = voice;
    }

    utterance.rate = options.rate || 0.85; // Slightly slower for learning
    utterance.pitch = options.pitch || 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [isSupported, getVoiceForLanguage]);

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isSupported]);

  return {
    speak,
    stop,
    isSpeaking,
    isSupported,
  };
};

// Language code mapping for African languages
export const getLanguageCode = (languageName: string): string => {
  const languageMap: Record<string, string> = {
    "igbo": "ig",
    "yoruba": "yo", 
    "zulu": "zu",
    "hausa": "ha",
    "swahili": "sw",
    "amharic": "am",
  };
  
  return languageMap[languageName.toLowerCase()] || "en";
};
