import React, { useState, useEffect, useRef } from 'react';
import { SNAP_ICONS } from '../constants';

interface Props {
  compositionText: string;
  isTyping: boolean;
  suggestedCustomojiUrl?: string | null;
  onCustomojiSelect?: () => void;
  onCompositionChange?: (text: string) => void;
  onSend?: () => void;
  isPlaybackMode?: boolean;
  isKeyboardCropped?: boolean;
}

const SCCB_EMPTY = "https://raw.githubusercontent.com/truls-dev/images/main/sccb_empty.png";
const SCCB_TEXT = "https://raw.githubusercontent.com/truls-dev/images/main/sccb_text.png";
const UPDOWN_ICON = "https://raw.githubusercontent.com/truls-dev/images/main/updown-removebg-preview.png";
const ACTION_ICONS = "https://raw.githubusercontent.com/truls-dev/images/main/twoicons.png";

const ChatInput: React.FC<Props> = ({ 
  compositionText, 
  isTyping, 
  suggestedCustomojiUrl, 
  onCustomojiSelect,
  onCompositionChange,
  onSend,
  isPlaybackMode = false,
  isKeyboardCropped = false
}) => {
  const [isImgLoaded, setIsImgLoaded] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (suggestedCustomojiUrl) {
      const img = new Image();
      img.src = suggestedCustomojiUrl;
      img.onload = () => setIsImgLoaded(true);
      img.onerror = () => setIsImgLoaded(false);
    } else {
      setIsImgLoaded(false);
    }
  }, [suggestedCustomojiUrl]);

  // Auto-resize textarea logic for manual mode
  useEffect(() => {
    if (textareaRef.current && !isPlaybackMode) {
      textareaRef.current.style.height = 'auto';
      const newHeight = Math.min(textareaRef.current.scrollHeight, 120);
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [compositionText, isPlaybackMode]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onCompositionChange) {
      onCompositionChange(e.target.value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (onSend && compositionText.trim()) {
        onSend();
      }
    }
  };

  const hasText = compositionText.length > 0;

  return (
    <div className={`bg-white py-2 pr-3 snap-font-regular border-t border-gray-50 relative transition-all duration-300 ${isKeyboardCropped ? 'pl-[66px]' : 'pl-3'}`}>
      <style>{`
        @keyframes stickerPopIn {
          0% { transform: scale(0.4) translateY(8px); opacity: 0; }
          60% { transform: scale(1.15) translateY(-2px); opacity: 1; }
          100% { transform: scale(1) translateY(0px); opacity: 1; }
        }
        .sticker-pop {
          animation: stickerPopIn 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
      <div className="flex items-end gap-2.5">
        {/* Dynamic Camera/Chat Button - Hidden in crop mode */}
        {!isKeyboardCropped && (
          <div className="flex-shrink-0 w-[38px] h-[38px] cursor-pointer active:scale-95 transition-all duration-200 mb-[2px] relative">
             {/* Camera Icon - Fades out and scales down */}
             <img 
              src={SCCB_EMPTY} 
              alt="Camera" 
              className={`absolute inset-0 w-full h-full object-contain transition-all duration-300 ease-in-out ${hasText ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`} 
             />
             {/* Chat Icon - Fades in and scales up */}
             <img 
              src={SCCB_TEXT} 
              alt="Send" 
              className={`absolute inset-0 w-full h-full object-contain transition-all duration-300 ease-in-out ${hasText ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} 
             />
          </div>
        )}
        
        {/* Input Pill */}
        <div className="flex-1 relative flex items-end bg-[#F2F3F5] rounded-[22px] pl-4 pr-1 min-h-[40px] h-auto py-2 gap-2 border border-transparent focus-within:bg-white focus-within:border-[#F2F3F5] transition-colors overflow-hidden">
            <div className="flex-1 min-w-0 relative self-center mb-[1px]">
                {!isPlaybackMode ? (
                  <textarea 
                    ref={textareaRef}
                    value={compositionText}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    rows={1}
                    placeholder={!isTyping ? "Send a chat" : ""}
                    className="w-full bg-transparent text-[17px] text-black font-normal outline-none placeholder-gray-400 resize-none leading-[1.25] block py-0.5 no-scrollbar"
                    spellCheck={false}
                    autoComplete="off"
                  />
                ) : (
                  /* Standard text flow with white-space: pre-wrap fixed the cursor wrapping issue */
                  <div className="w-full text-[17px] text-black font-normal leading-[1.25] py-0.5 break-words relative min-h-[22px] whitespace-pre-wrap">
                    {compositionText === '' && !isTyping ? (
                      <span className="text-gray-400 opacity-80 pointer-events-none">Send a chat</span>
                    ) : (
                      <>
                        {compositionText}
                        {isTyping && (
                          <span 
                            className="inline-block w-[2.2px] h-[18px] bg-[#FF0054] animate-pulse rounded-full translate-y-[3px] ml-[0.5px]"
                          />
                        )}
                      </>
                    )}
                  </div>
                )}
            </div>

            {/* Suffix Icon Container (Microphone / UpDown) */}
            <div className="relative w-9 h-8 flex items-center justify-center flex-shrink-0 overflow-hidden mb-[3px]">
                {/* Microphone: Slides left and fades out when typing */}
                <div className={`transition-all duration-300 ease-in-out absolute flex items-center justify-center ${hasText ? 'opacity-0 -translate-x-4 pointer-events-none' : 'opacity-100 translate-x-0'}`}>
                   <div className="text-gray-500 cursor-pointer">
                    <SNAP_ICONS.Microphone />
                   </div>
                </div>
                
                {/* UpDown Icon: Slides in from the right and fades in when typing */}
                <div className={`transition-all duration-400 ease-out absolute flex items-center justify-center ${hasText ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 pointer-events-none'}`}>
                   <img 
                    src={UPDOWN_ICON} 
                    alt="Up Down" 
                    className="w-[26px] h-auto object-contain cursor-pointer active:scale-90 transition-transform" 
                   />
                </div>
            </div>
        </div>

        {/* Action Group */}
        <div className="flex items-center gap-3 pr-1 mb-[9px] flex-shrink-0">
            {/* Sticker Suggestion Button */}
            <div 
              className="cursor-pointer relative w-[28px] h-[28px] flex items-center justify-center"
              onClick={isImgLoaded ? onCustomojiSelect : undefined}
            >
                {/* Default Emoji Icon - Matching dark grey of action icons */}
                <div 
                  className={`transition-all duration-300 transform ${isImgLoaded ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}
                  style={{ color: '#474A4F' }}
                >
                  <div className="active:scale-90 transition-transform">
                    <SNAP_ICONS.Stickers />
                  </div>
                </div>

                {/* Suggested Sticker Preview - with high-fidelity bounce + fade */}
                {suggestedCustomojiUrl && isImgLoaded && (
                  <div 
                    key={suggestedCustomojiUrl} // Key ensures re-animation on sticker swap
                    className="absolute w-[46px] h-[46px] flex items-center justify-center pointer-events-none sticker-pop"
                  >
                    <img 
                        src={suggestedCustomojiUrl} 
                        className="w-full h-full object-contain drop-shadow-md select-none" 
                        alt="Sticker Suggestion"
                    />
                  </div>
                )}
            </div>
            
            {!isKeyboardCropped && (
              <div className="cursor-pointer active:scale-95 transition-transform flex items-center">
                 <img 
                  src={ACTION_ICONS} 
                  alt="Gallery and Plus" 
                  className="h-[24px] w-auto object-contain" 
                 />
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ChatInput;