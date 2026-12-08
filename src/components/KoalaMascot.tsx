import React, { useId } from 'react';

interface KoalaIconProps {
  className?: string;
}

export const KoalaHeadIcon: React.FC<KoalaIconProps> = ({ className = 'w-9 h-9' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`kh-fur-${uid}`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#DCD7EC" />
          <stop offset="65%" stopColor="#B8B1CE" />
          <stop offset="100%" stopColor="#948CAE" />
        </radialGradient>
        <radialGradient id={`kh-ear-${uid}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#F6F2FF" />
          <stop offset="100%" stopColor="#DFD5F6" />
        </radialGradient>
        <linearGradient id={`kh-jacket-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8E6DE0" />
          <stop offset="100%" stopColor="#4D347F" />
        </linearGradient>
      </defs>
      {/* Ears */}
      <circle cx="17" cy="30" r="14" fill={`url(#kh-fur-${uid})`} stroke="#4D347F" strokeWidth="1.8" />
      <circle cx="17" cy="31" r="8.2" fill={`url(#kh-ear-${uid})`} />
      <circle cx="63" cy="30" r="14" fill={`url(#kh-fur-${uid})`} stroke="#4D347F" strokeWidth="1.8" />
      <circle cx="63" cy="31" r="8.2" fill={`url(#kh-ear-${uid})`} />
      {/* Puffer Collar */}
      <path
        d="M21 63C21 56 29 53 40 53C51 53 59 56 59 63L56 71C51 74 29 74 24 71L21 63Z"
        fill={`url(#kh-jacket-${uid})`}
        stroke="#3D2768"
        strokeWidth="1.8"
      />
      {/* Head */}
      <ellipse cx="40" cy="40" rx="23" ry="20.5" fill={`url(#kh-fur-${uid})`} stroke="#4D347F" strokeWidth="1.8" />
      {/* Blush */}
      <ellipse cx="25" cy="45.5" rx="4.5" ry="2.6" fill="#F9A8D4" opacity="0.72" />
      <ellipse cx="55" cy="45.5" rx="4.5" ry="2.6" fill="#F9A8D4" opacity="0.72" />
      {/* Eyes */}
      <circle cx="29.5" cy="38.5" r="3.4" fill="#241B3D" />
      <circle cx="28.4" cy="37.3" r="1.2" fill="#FFFFFF" />
      <circle cx="50.5" cy="38.5" r="3.4" fill="#241B3D" />
      <circle cx="49.4" cy="37.3" r="1.2" fill="#FFFFFF" />
      {/* Nose */}
      <ellipse cx="40" cy="42.5" rx="4.7" ry="6" fill="#322552" />
      <ellipse cx="38.7" cy="40.2" rx="1.6" ry="2" fill="#FFFFFF" opacity="0.35" />
      {/* Smile */}
      <path d="M36.2 50.8C38.4 52.8 41.6 52.8 43.8 50.8" stroke="#322552" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const FindMyKOLLogo: React.FC<LogoProps> = ({ variant = 'dark', size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#241B3D]';
  const accentColor = variant === 'light' ? 'text-[#E9E1FA]' : 'text-[#7654C8]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <KoalaHeadIcon className={iconSize} />
      <span className={`font-display font-bold tracking-tight ${textSize} ${textColor}`}>
        FindMy<span className={accentColor}>KOL</span>
      </span>
    </span>
  );
};

export const KoalaHeroIllustration: React.FC<{ className?: string }> = ({ className = 'w-full max-w-[380px]' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 360 320" fill="none" className={className} role="img" aria-label="Maskot koala FindMyKOL mengenakan jaket puffer ungu menggunakan laptop">
      <defs>
        <radialGradient id={`hl-fur-${uid}`} cx="40%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#DFDAEE" />
          <stop offset="60%" stopColor="#B9B1CE" />
          <stop offset="100%" stopColor="#9289AB" />
        </radialGradient>
        <radialGradient id={`hl-ear-${uid}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FBF9FF" />
          <stop offset="100%" stopColor="#DFD4F6" />
        </radialGradient>
        <linearGradient id={`hl-puffer-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9575E6" />
          <stop offset="50%" stopColor="#7654C8" />
          <stop offset="100%" stopColor="#4D347F" />
        </linearGradient>
        <linearGradient id={`hl-puffer-hi-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A98DF0" />
          <stop offset="100%" stopColor="#6D4BBF" />
        </linearGradient>
        <linearGradient id={`hl-laptop-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFEAFF" />
          <stop offset="100%" stopColor="#BDB2DE" />
        </linearGradient>
        <radialGradient id={`hl-shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4D347F" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4D347F" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="184" cy="292" rx="128" ry="18" fill={`url(#hl-shadow-${uid})`} />

      {/* Koala Ears */}
      <circle cx="132" cy="96" r="36" fill={`url(#hl-fur-${uid})`} stroke="#4D347F" strokeWidth="2.5" />
      <circle cx="132" cy="99" r="21" fill={`url(#hl-ear-${uid})`} />
      <circle cx="246" cy="96" r="36" fill={`url(#hl-fur-${uid})`} stroke="#4D347F" strokeWidth="2.5" />
      <circle cx="246" cy="99" r="21" fill={`url(#hl-ear-${uid})`} />

      {/* Puffer Jacket Body */}
      <path
        d="M112 225C108 182 135 160 189 160C243 160 270 182 266 225L258 274C254 282 124 282 120 274L112 225Z"
        fill={`url(#hl-puffer-${uid})`}
        stroke="#3A2566"
        strokeWidth="2.5"
      />
      {/* Puffer Jacket Baffle Lines */}
      <path d="M121 206C150 214 228 214 257 206" stroke="#3A2566" strokeWidth="2" strokeOpacity="0.45" />
      <path d="M116 236C148 244 230 244 262 236" stroke="#3A2566" strokeWidth="2" strokeOpacity="0.45" />
      {/* Zipper */}
      <line x1="189" y1="168" x2="189" y2="262" stroke="#3A2566" strokeWidth="2.2" strokeOpacity="0.55" />

      {/* Puffer Collar */}
      <path
        d="M133 166C133 151 154 146 189 146C224 146 245 151 245 166C245 178 220 183 189 183C158 183 133 178 133 166Z"
        fill={`url(#hl-puffer-hi-${uid})`}
        stroke="#3A2566"
        strokeWidth="2.4"
      />

      {/* Koala Head */}
      <ellipse cx="189" cy="112" rx="56" ry="49" fill={`url(#hl-fur-${uid})`} stroke="#4D347F" strokeWidth="2.5" />
      {/* Fluffy head tuft */}
      <path d="M179 65C184 57 191 58 193 64C198 59 204 62 201 67" stroke="#4D347F" strokeWidth="2.2" strokeLinecap="round" fill="#D5CFE6" />

      {/* Pink Blush Cheeks */}
      <ellipse cx="152" cy="127" rx="11" ry="6.5" fill="#F9A8D4" opacity="0.72" />
      <ellipse cx="226" cy="127" rx="11" ry="6.5" fill="#F9A8D4" opacity="0.72" />

      {/* Eyes */}
      <circle cx="163" cy="109" r="7.5" fill="#241B3D" />
      <circle cx="160.5" cy="106.5" r="2.6" fill="#FFFFFF" />
      <circle cx="165.5" cy="111.5" r="1.1" fill="#FFFFFF" opacity="0.65" />

      <circle cx="215" cy="109" r="7.5" fill="#241B3D" />
      <circle cx="212.5" cy="106.5" r="2.6" fill="#FFFFFF" />
      <circle cx="217.5" cy="111.5" r="1.1" fill="#FFFFFF" opacity="0.65" />

      {/* Koala Nose */}
      <ellipse cx="189" cy="118" rx="11.5" ry="15" fill="#2F234F" />
      <ellipse cx="185.8" cy="112" rx="3.8" ry="5.2" fill="#FFFFFF" opacity="0.28" />

      {/* Friendly Smile */}
      <path d="M180 138C185 143 193 143 198 138" stroke="#2F234F" strokeWidth="2.6" strokeLinecap="round" />

      {/* Left & Right Puffer Sleeves holding Laptop */}
      <path
        d="M114 195C94 205 90 232 106 244C120 254 139 245 145 232"
        fill={`url(#hl-puffer-hi-${uid})`}
        stroke="#3A2566"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M264 195C284 205 288 232 272 244C258 254 239 245 233 232"
        fill={`url(#hl-puffer-hi-${uid})`}
        stroke="#3A2566"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Chubby Paws */}
      <ellipse cx="122" cy="242" rx="13" ry="10" fill={`url(#hl-fur-${uid})`} stroke="#4D347F" strokeWidth="2" />
      <ellipse cx="256" cy="242" rx="13" ry="10" fill={`url(#hl-fur-${uid})`} stroke="#4D347F" strokeWidth="2" />

      {/* Cute Chubby Feet */}
      <ellipse cx="132" cy="276" rx="19" ry="12" fill={`url(#hl-fur-${uid})`} stroke="#4D347F" strokeWidth="2.2" />
      <ellipse cx="246" cy="276" rx="19" ry="12" fill={`url(#hl-fur-${uid})`} stroke="#4D347F" strokeWidth="2.2" />

      {/* Laptop in front */}
      <g transform="translate(88, 212) rotate(-4)">
        {/* Laptop Base */}
        <path d="M14 68H154L168 78H2L14 68Z" fill="#9D92C4" stroke="#4D347F" strokeWidth="2" strokeLinejoin="round" />
        {/* Laptop Lid */}
        <rect x="14" y="4" width="136" height="66" rx="10" fill={`url(#hl-laptop-${uid})`} stroke="#4D347F" strokeWidth="2.2" />
        {/* Mini Koala Badge on Laptop Lid */}
        <circle cx="82" cy="37" r="14" fill="#FFFFFF" fillOpacity="0.85" stroke="#7654C8" strokeWidth="1.5" />
        <circle cx="75" cy="33" r="4" fill="#A39DBE" />
        <circle cx="89" cy="33" r="4" fill="#A39DBE" />
        <ellipse cx="82" cy="38" rx="6.5" ry="5.5" fill="#B8B1CE" />
        <ellipse cx="82" cy="38.5" rx="1.8" ry="2.3" fill="#2F234F" />
      </g>
    </svg>
  );
};

export const KoalaPortrait: React.FC<{ className?: string; variant?: 'waving' | 'friendly' | 'sleepy' }> = ({
  className = 'w-28 h-28',
  variant = 'friendly',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 180 175" fill="none" className={className} role="img" aria-label="Maskot koala FindMyKOL">
      <defs>
        <radialGradient id={`kp-fur-${uid}`} cx="42%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#DFDAEE" />
          <stop offset="65%" stopColor="#B8B1CE" />
          <stop offset="100%" stopColor="#9289AB" />
        </radialGradient>
        <radialGradient id={`kp-ear-${uid}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FBF9FF" />
          <stop offset="100%" stopColor="#DFD4F6" />
        </radialGradient>
        <linearGradient id={`kp-puffer-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9575E6" />
          <stop offset="55%" stopColor="#7654C8" />
          <stop offset="100%" stopColor="#4D347F" />
        </linearGradient>
      </defs>

      {/* Ears */}
      <circle cx="46" cy="58" r="24" fill={`url(#kp-fur-${uid})`} stroke="#4D347F" strokeWidth="2.2" />
      <circle cx="46" cy="60" r="14" fill={`url(#kp-ear-${uid})`} />
      <circle cx="134" cy="58" r="24" fill={`url(#kp-fur-${uid})`} stroke="#4D347F" strokeWidth="2.2" />
      <circle cx="134" cy="60" r="14" fill={`url(#kp-ear-${uid})`} />

      {/* Waving Arm if waving */}
      {variant === 'waving' && (
        <g>
          <path
            d="M44 128C24 114 20 90 32 80C41 72 54 83 56 98"
            fill={`url(#kp-puffer-${uid})`}
            stroke="#3A2566"
            strokeWidth="2.2"
          />
          <circle cx="34" cy="76" r="10" fill={`url(#kp-fur-${uid})`} stroke="#4D347F" strokeWidth="2" />
        </g>
      )}

      {/* Puffer Jacket Torso */}
      <path
        d="M42 135C42 112 62 100 90 100C118 100 138 112 138 135L133 162C125 167 55 167 47 162L42 135Z"
        fill={`url(#kp-puffer-${uid})`}
        stroke="#3A2566"
        strokeWidth="2.2"
      />
      <path d="M47 132C68 138 112 138 133 132" stroke="#3A2566" strokeWidth="1.8" strokeOpacity="0.45" />
      <line x1="90" y1="108" x2="90" y2="164" stroke="#3A2566" strokeWidth="2" strokeOpacity="0.5" />

      {/* Puffer Collar */}
      <path
        d="M52 104C52 94 67 90 90 90C113 90 128 94 128 104C128 113 111 116 90 116C69 116 52 113 52 104Z"
        fill="#8969DC"
        stroke="#3A2566"
        strokeWidth="2"
      />

      {/* Head */}
      <ellipse cx="90" cy="68" rx="40" ry="35" fill={`url(#kp-fur-${uid})`} stroke="#4D347F" strokeWidth="2.2" />

      {/* Pink Cheeks */}
      <ellipse cx="64" cy="78" rx="7.5" ry="4.5" fill="#F9A8D4" opacity="0.72" />
      <ellipse cx="116" cy="78" rx="7.5" ry="4.5" fill="#F9A8D4" opacity="0.72" />

      {/* Eyes */}
      {variant === 'sleepy' ? (
        <>
          <path d="M66 67C69 70 74 70 77 67" stroke="#241B3D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M103 67C106 70 111 70 114 67" stroke="#241B3D" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="71.5" cy="66" r="5.5" fill="#241B3D" />
          <circle cx="69.8" cy="64.2" r="1.9" fill="#FFFFFF" />
          <circle cx="108.5" cy="66" r="5.5" fill="#241B3D" />
          <circle cx="106.8" cy="64.2" r="1.9" fill="#FFFFFF" />
        </>
      )}

      {/* Nose */}
      <ellipse cx="90" cy="73" rx="8" ry="10.5" fill="#2F234F" />
      <ellipse cx="87.8" cy="69" rx="2.6" ry="3.5" fill="#FFFFFF" opacity="0.28" />

      {/* Mouth */}
      <path d="M84 87C87.5 90.5 92.5 90.5 96 87" stroke="#2F234F" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};
