
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Loader2 } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";

interface ParallaxSectionProps {
  imageUrl: string;
  caption: string;
  hasSound?: boolean;
}

// Audio Utilities
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const ParallaxSection: React.FC<ParallaxSectionProps> = ({ imageUrl, caption, hasSound }) => {
  const [isAudioLoading, setIsAudioLoading] = useState(false);

  const playAngrySound = async () => {
    if (isAudioLoading) return;
    setIsAudioLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: 'Produce a cute, soft, slightly frustrated female "ummmmmm" sound.' }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Puck' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const audioBuffer = await decodeAudioData(decode(base64Audio), audioCtx, 24000, 1);
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        source.start();
      }
    } catch (error) {
      console.error("Failed to play sound:", error);
    } finally {
      setIsAudioLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)", y: 100 }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(20px)", y: -100 }}
      transition={{ 
        duration: 2.2, 
        ease: [0.16, 1, 0.3, 1],
        opacity: { duration: 1.5 },
        scale: { duration: 2.5 }
      }}
      viewport={{ once: false, amount: 0.2 }}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div 
        initial={{ scale: 1.5, opacity: 0 }}
        whileInView={{ scale: 1.15, opacity: 0.25 }}
        transition={{ duration: 5, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-fixed bg-center bg-cover saturate-[0.4] contrast-125 brightness-[0.4]"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/95 z-1" />

      <motion.div 
        className="relative z-10 text-center px-8 md:px-12 max-w-3xl bg-black/60 backdrop-blur-[60px] p-16 md:p-28 rounded-[5rem] border border-white/5 shadow-[0_0_150px_rgba(0,0,0,1)]"
      >
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.4 }}
          className="text-3xl md:text-5xl font-serif text-slate-200 mb-14 leading-[1.4] tracking-tight italic font-light"
        >
          {caption}
        </motion.h2>
        
        {hasSound && (
          <motion.button
            onClick={playAngrySound}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(191, 149, 63, 0.15)' }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-4 mx-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[10px] uppercase tracking-[0.4em] font-light transition-all duration-700"
          >
            {isAudioLoading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Volume2 className="w-3 h-3 opacity-60" />
            )}
            <span>Her Sound</span>
          </motion.button>
        )}

        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "10rem", opacity: 0.3 }}
          transition={{ duration: 2.5, delay: 1.5 }}
          className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent mx-auto mt-16" 
        />
      </motion.div>
    </motion.div>
  );
};
