
import React from 'react';
import { SystemConfig } from '../types';

interface Props {
  config: SystemConfig;
}

// Using high-fidelity assets for system status bar components
const WIFI_ICON_URL = "https://raw.githubusercontent.com/truls-dev/images/main/wifi.png";
const BATTERY_ICON_URL = "https://raw.githubusercontent.com/truls-dev/images/main/battery.100.png";
const SIGNAL_BARS_URL = "https://raw.githubusercontent.com/truls-dev/images/main/signalbarsblack.png";

const StatusBar: React.FC<Props> = ({ config }) => {
  return (
    <div className="relative flex items-center h-11 px-5 w-full bg-white select-none">
      {/* Left Group: Signal Bars and Carrier Label */}
      <div className="flex items-center gap-1 z-10">
        <div className="flex items-center h-full">
          <img 
            src={SIGNAL_BARS_URL} 
            alt="Signal" 
            className="h-[11px] w-auto object-contain brightness-0 translate-y-[-0.5px]" 
          />
        </div>
        <span className="keyboard-font text-[14px] font-semibold text-black tracking-tight leading-none ml-0.5">
          {config.carrier}
        </span>
      </div>

      {/* Center: System Time (Absolute Centered) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="keyboard-font text-[15px] font-semibold text-black leading-none tracking-[-0.3px]">
          {config.time}
        </span>
      </div>

      {/* Right Group: WiFi and Battery Icons */}
      <div className="flex-1 flex justify-end items-center gap-1.5 z-10">
        <div className="flex items-center">
          <img 
            src={WIFI_ICON_URL} 
            alt="WiFi" 
            className="h-[12px] w-auto object-contain" 
          />
        </div>
        <div className="flex items-center">
          <img 
            src={BATTERY_ICON_URL} 
            alt="Battery" 
            className="h-[11.5px] w-auto object-contain" 
          />
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
