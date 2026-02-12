import React from 'react';
import { ChatConfig, CastMember } from '../types';
import { SNAP_ICONS } from '../constants';
import { getSelfieUrlForAvatar } from '../services/bitmojiService';

interface Props {
  config: ChatConfig;
  cast: CastMember[];
  isKeyboardCropped?: boolean;
}

const CALL_ICONS_URL = "https://raw.githubusercontent.com/truls-dev/images/main/sccicons.png";

const ChatHeader: React.FC<Props> = ({ config, cast, isKeyboardCropped = false }) => {
  const others = cast.filter(c => !c.isMe);
  const displayName = config.isGroup ? (config.groupName || others.map(o => o.name).join(', ')) : config.contactName;

  return (
    <div className="flex items-center justify-between px-2 pt-1 bg-white border-b border-gray-100 shadow-sm z-10 h-[56px] snap-font-regular">
      <div className={`flex items-center h-full max-w-[85%] transition-all duration-300 ${isKeyboardCropped ? 'pl-[66px] gap-0' : 'pl-0 gap-1'}`}>
        {!isKeyboardCropped && (
          <div className="text-gray-400 p-2 cursor-pointer hover:bg-gray-50 rounded-full transition scale-90">
            <SNAP_ICONS.Back />
          </div>
        )}
        
        {/* Alignment container for Avatar + Name */}
        <div className="flex items-center gap-2 h-full overflow-hidden">
            {/* Avatar Container */}
            <div className="relative w-11 h-full flex items-center justify-center shrink-0">
                {config.isGroup ? (
                  config.groupIconUrl ? (
                    // Custom Group Icon
                    <img 
                      src={config.groupIconUrl} 
                      alt="Group Icon" 
                      className="w-10 h-10 rounded-full object-cover shadow-sm"
                    />
                  ) : (
                    // Default Overlapping Bitmojis
                    <div className="relative w-full h-8 flex items-center">
                      {others[0] && (
                        <img 
                          src={getSelfieUrlForAvatar(others[0].bitmojiAvatarId)} 
                          className="w-8 h-8 rounded-full border-2 border-white absolute left-0 z-20 bg-gray-100 shadow-sm object-contain"
                          alt="Member 1"
                        />
                      )}
                      {(others[1] || others[0]) && (
                        <img 
                          src={getSelfieUrlForAvatar(others[1]?.bitmojiAvatarId || others[0].bitmojiAvatarId)} 
                          className="w-8 h-8 rounded-full border-2 border-white absolute right-0 z-10 bg-gray-50 shadow-sm object-contain"
                          alt="Member 2"
                        />
                      )}
                    </div>
                  )
                ) : (
                  // Individual bitmoji 1-on-1 - Uses Selfie URL
                  <div className="w-full h-full flex items-end justify-center overflow-visible">
                    {others[0] && (
                      <img 
                          src={getSelfieUrlForAvatar(others[0].bitmojiAvatarId)} 
                          alt="Avatar" 
                          className="w-full h-auto object-contain scale-[1.35] origin-bottom translate-y-[1px]"
                      />
                    )}
                  </div>
                )}
            </div>
            
            {/* Name Container */}
            <div className="flex flex-col justify-center h-full pt-[2px] overflow-hidden">
                <h1 className="snap-header-name text-[19px] text-gray-900 leading-none tracking-tight truncate">
                    {displayName}
                </h1>
            </div>
        </div>
      </div>
      
      {!isKeyboardCropped && (
        <div className="flex items-center pr-4 h-full">
          <img 
            src={CALL_ICONS_URL} 
            alt="Call and Video Icons" 
            className="h-[32px] w-auto object-contain cursor-pointer active:opacity-70 transition-opacity" 
          />
        </div>
      )}
    </div>
  );
};

export default ChatHeader;