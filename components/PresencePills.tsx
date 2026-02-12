
import React, { useMemo } from 'react';
import { CastMember } from '../types';
import { getPeekingUrlForAvatar, getSelfieUrlForAvatar } from '../services/bitmojiService';
import TypingBubble from './TypingBubble';

interface Props {
  participants: CastMember[];
  typingParticipantIds: string[];
  activeParticipantIds: string[]; // Participants who are "Arrived" and colored
  isKeyboardCropped?: boolean;
}

const PresencePills: React.FC<Props> = ({ participants, typingParticipantIds, activeParticipantIds, isKeyboardCropped = false }) => {
  const sortedParticipants = useMemo(() => {
    const active = activeParticipantIds
      .filter(id => participants.some(p => p.id === id))
      .map(id => participants.find(p => p.id === id)!);
    
    const inactive = participants.filter(p => !activeParticipantIds.includes(p.id));

    return [...active, ...inactive];
  }, [participants, activeParticipantIds]);

  return (
    <div className={`flex flex-wrap items-end justify-start gap-1.5 px-3 mb-2.5 select-none pointer-events-none transition-all duration-300 ${isKeyboardCropped ? 'pl-[66px]' : 'px-3'}`}>
      {sortedParticipants.map((member) => {
        const isTyping = typingParticipantIds.includes(member.id);
        const hasArrived = activeParticipantIds.includes(member.id);
        const pillColor = hasArrived ? (member.color || '#33B5FF') : '#CCCCCC';

        const avatarUrl = isTyping 
          ? getSelfieUrlForAvatar(member.bitmojiAvatarId) 
          : getPeekingUrlForAvatar(member.bitmojiAvatarId);

        return (
          <div 
            key={member.id} 
            className="relative flex flex-col items-center transition-all duration-700 ease-in-out"
            style={{ 
              // Mask the bottom edge perfectly while allowing 100px overflow at the top and 60px on sides for the Bitmoji/TypingBubble
              clipPath: 'inset(-100px -60px 0px -60px)' 
            }}
          >
            {/* The Peeking Container */}
            <div className="relative w-[68px] h-[40px] overflow-visible">
              
              <div 
                className={`absolute left-0 w-full h-[120px] flex flex-col justify-end z-0 transition-all duration-500 ease-out`} 
                style={{ 
                  bottom: '0px',
                  opacity: hasArrived ? 1 : 0,
                  transform: hasArrived ? 'translateY(0)' : 'translateY(40px)',
                  transitionDelay: hasArrived ? '0.2s' : '0s'
                }}
              >
                <div 
                  className={`w-full transition-all duration-500 ease-out flex justify-center ${
                    isTyping ? 'translate-y-[8px] scale-110' : 'translate-y-[0px] scale-100'
                  }`}
                >
                  <img 
                    src={avatarUrl} 
                    className="w-full object-contain" 
                    alt="Participant Bitmoji" 
                  />
                </div>
              </div>

              {/* Typing Bubble - Adjust the position here for height and offset */}
              {hasArrived && (
                <TypingBubble 
                  visible={isTyping}
                  className="absolute bottom-[28px] left-[32px] z-30" 
                />
              )}
            </div>

            {/* Pill */}
            <div 
              className="bg-white border-[2px] px-2 py-1 rounded-full z-10 min-w-[68px] flex items-center justify-center shadow-sm relative transition-colors duration-500"
              style={{ 
                borderColor: pillColor,
                transitionDelay: hasArrived ? '0s' : '0.2s'
              }}
            >
              <span 
                className="text-[9.5px] font-black uppercase tracking-[0.02em] snap-font-bold leading-none truncate transition-colors duration-500"
                style={{ 
                  color: pillColor,
                  transitionDelay: hasArrived ? '0s' : '0.2s'
                }}
              >
                {member.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PresencePills;
