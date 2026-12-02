import React from 'react';
import { motion } from 'motion/react';
import { BIRTHDAY_CONFIG } from '../../config/birthdayConfig';

export type SceneName =
  | 'skyline-duo'
  | 'police-salute'
  | 'hug-open'
  | 'gujarati-lesson'
  | 'skincare-lesson'
  | 'alarm-lesson'
  | 'clipboard-lesson'
  | 'starry-night'
  | 'nick-charming'
  | 'skyline-walk'
  | 'final-embrace'
  | 'mini-nick';

interface CharacterArtProps {
  scene: SceneName;
  className?: string;
  isActive?: boolean;
}

const OverrideImage: React.FC<{ src: string; alt: string; className?: string }> = ({
  src,
  alt,
  className = '',
}) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    referrerPolicy="no-referrer"
    className={`h-full w-full rounded-2xl object-cover shadow-md ${className}`}
  />
);

/** Reusable Bunny Head (Judy-inspired) */
const BunnyHead: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  blush?: boolean;
  headband?: boolean;
  wink?: boolean;
}> = ({ cx, cy, scale = 1, blush = true, headband = false, wink = false }) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    <ellipse
      cx="-11"
      cy="-38"
      rx="7"
      ry="22"
      transform="rotate(-10 -11 -38)"
      fill="#A9A9A5"
      stroke="#18283E"
      strokeWidth="1.8"
    />
    <ellipse cx="-11" cy="-37" rx="3.5" ry="15" transform="rotate(-10 -11 -37)" fill="#E8A6A6" />
    <ellipse
      cx="11"
      cy="-38"
      rx="7"
      ry="22"
      transform="rotate(10 11 -38)"
      fill="#A9A9A5"
      stroke="#18283E"
      strokeWidth="1.8"
    />
    <ellipse cx="11" cy="-37" rx="3.5" ry="15" transform="rotate(10 11 -37)" fill="#E8A6A6" />
    <ellipse cx="0" cy="0" rx="22" ry="19" fill="#D9D9D5" stroke="#18283E" strokeWidth="1.8" />
    <ellipse cx="0" cy="5" rx="16" ry="12" fill="#F8F4E9" />
    {headband && (
      <path
        d="M-21 -9 Q0 -19 21 -9 Q20 -3 0 -10 Q-20 -3 -21 -9 Z"
        fill="#F28C28"
        stroke="#18283E"
        strokeWidth="1.4"
      />
    )}
    <circle cx="-8" cy="-3" r="3.6" fill="#243C59" />
    <circle cx="-9" cy="-4.2" r="1.2" fill="#FFFFFF" />
    {wink ? (
      <path d="M4 -3 Q8 -7 12 -3" stroke="#18283E" strokeWidth="2" strokeLinecap="round" fill="none" />
    ) : (
      <>
        <circle cx="8" cy="-3" r="3.6" fill="#243C59" />
        <circle cx="7" cy="-4.2" r="1.2" fill="#FFFFFF" />
      </>
    )}
    <ellipse cx="0" cy="3" rx="3" ry="2" fill="#E8A6A6" />
    <path d="M-5 7 Q0 12 5 7" stroke="#18283E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    {blush && (
      <>
        <ellipse cx="-13" cy="4" rx="4" ry="2.2" fill="#E8A6A6" opacity="0.65" />
        <ellipse cx="13" cy="4" rx="4" ry="2.2" fill="#E8A6A6" opacity="0.65" />
      </>
    )}
  </g>
);

/** Reusable Fox Head (Nick-inspired) */
const FoxHead: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  expression?: 'smile' | 'smirk' | 'confused' | 'soft';
}> = ({ cx, cy, scale = 1, expression = 'smile' }) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    <path
      d="M-19 -14 L-24 -40 L-4 -22 Z"
      fill="#D66A32"
      stroke="#18283E"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M-18 -18 L-21 -34 L-8 -22 Z" fill="#F3E4CA" />
    <path
      d="M19 -14 L24 -40 L4 -22 Z"
      fill="#D66A32"
      stroke="#18283E"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M18 -18 L21 -34 L8 -22 Z" fill="#F3E4CA" />
    <path
      d="M-25 0 Q-22 -22 0 -22 Q22 -22 25 0 Q18 18 0 20 Q-18 18 -25 0 Z"
      fill="#D66A32"
      stroke="#18283E"
      strokeWidth="1.8"
    />
    <path d="M-23 3 Q-10 18 0 19 Q10 18 23 3 Q12 6 0 12 Q-12 6 -23 3 Z" fill="#F3E4CA" />
    {expression === 'smirk' ? (
      <>
        <path d="M-13 -4 Q-8 -7 -4 -4" stroke="#18283E" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <ellipse cx="-8.5" cy="-1.5" rx="2.6" ry="2.6" fill="#315A45" />
        <ellipse cx="8.5" cy="-2" rx="3.4" ry="3.2" fill="#315A45" />
        <circle cx="9.2" cy="-2.8" r="1.1" fill="#FFFFFF" />
      </>
    ) : expression === 'confused' ? (
      <>
        <path d="M-13 -8 L-4 -5" stroke="#18283E" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 -5 L13 -9" stroke="#18283E" strokeWidth="2" strokeLinecap="round" />
        <circle cx="-8.5" cy="-2" r="3" fill="#315A45" />
        <circle cx="8.5" cy="-2" r="3" fill="#315A45" />
      </>
    ) : (
      <>
        <circle cx="-8.5" cy="-3" r="3.4" fill="#315A45" />
        <circle cx="-7.5" cy="-4" r="1.1" fill="#FFFFFF" />
        <circle cx="8.5" cy="-3" r="3.4" fill="#315A45" />
        <circle cx="9.5" cy="-4" r="1.1" fill="#FFFFFF" />
      </>
    )}
    <ellipse cx="0" cy="5" rx="3.5" ry="2.4" fill="#18283E" />
    {expression === 'confused' ? (
      <path d="M-5 11 Q0 9 6 12" stroke="#18283E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    ) : expression === 'smirk' ? (
      <path d="M-4 10 Q3 14 9 8" stroke="#18283E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    ) : (
      <path d="M-6 10 Q0 15 6 10" stroke="#18283E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    )}
  </g>
);

export const CharacterArt: React.FC<CharacterArtProps> = ({
  scene,
  className = '',
  isActive = false,
}) => {
  const overrides = BIRTHDAY_CONFIG.characterArtworkOverrides;
  const overrideMap: Partial<Record<SceneName, string>> = {
    'skyline-duo': overrides.skylineDuo,
    'police-salute': overrides.policeSalute,
    'hug-open': overrides.hugOpen,
    'gujarati-lesson': overrides.gujaratiLesson,
    'skincare-lesson': overrides.skincareLesson,
    'alarm-lesson': overrides.alarmLesson,
    'clipboard-lesson': overrides.clipboardLesson,
    'starry-night': overrides.starryNight,
    'nick-charming': overrides.nickCharming,
    'skyline-walk': overrides.skylineWalk,
    'final-embrace': overrides.finalEmbrace,
  };

  const customImg = overrideMap[scene];
  if (customImg) {
    return <OverrideImage src={customImg} alt={`Judy and Nick - ${scene}`} className={className} />;
  }

  if (scene === 'mini-nick') {
    return (
      <svg viewBox="0 0 80 80" className={`h-14 w-14 ${className}`} aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#F3E4CA" stroke="#E9AD48" strokeWidth="2" />
        <FoxHead cx={40} cy={46} scale={0.95} expression="smile" />
      </svg>
    );
  }

  if (scene === 'skyline-duo') {
    return (
      <motion.svg
        viewBox="0 0 360 220"
        className={`w-full max-w-md ${className}`}
        initial={{ opacity: 0.95 }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Bunny officer and clever fox standing together against the night skyline"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#18283E" />
            <stop offset="100%" stopColor="#243C59" />
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="344" height="204" rx="22" fill="url(#skyGrad)" stroke="#E9AD48" strokeWidth="2" />
        <circle cx="295" cy="48" r="18" fill="#E9D5AD" opacity="0.9" />
        <rect x="28" y="90" width="36" height="122" rx="4" fill="#20354F" />
        <rect x="70" y="65" width="44" height="147" rx="4" fill="#1C2E46" />
        <rect x="250" y="80" width="42" height="132" rx="4" fill="#1C2E46" />
        <rect x="296" y="102" width="34" height="110" rx="4" fill="#20354F" />
        <rect x="78" y="78" width="6" height="8" fill="#E9AD48" opacity="0.85" />
        <rect x="92" y="78" width="6" height="8" fill="#F28C28" opacity="0.7" />
        <rect x="78" y="96" width="6" height="8" fill="#E9AD48" opacity="0.6" />
        <rect x="260" y="95" width="7" height="9" fill="#E9AD48" opacity="0.8" />
        <path d="M135 212 L145 142 L185 142 L195 212 Z" fill="#315A45" stroke="#18283E" strokeWidth="2" />
        <path d="M161 142 L169 142 L167 175 L163 175 Z" fill="#D66A32" />
        <FoxHead cx={165} cy={120} scale={1.08} expression="smirk" />
        <path d="M202 212 L210 150 L246 150 L254 212 Z" fill="#243C59" stroke="#18283E" strokeWidth="2" />
        <circle cx="238" cy="166" r="5" fill="#E9AD48" />
        <BunnyHead cx={228} cy={130} scale={1.05} />
        <path
          d="M196 86 C192 80 183 83 185 90 C187 95 196 101 196 101 C196 101 205 95 207 90 C209 83 200 80 196 86 Z"
          fill="#E8A6A6"
        />
      </motion.svg>
    );
  }

  if (scene === 'police-salute') {
    return (
      <motion.svg
        viewBox="0 0 280 230"
        className={`w-full max-w-xs ${className}`}
        animate={isActive ? { rotate: [0, -3, 3, 0], scale: [1, 1.06, 1] } : { y: [0, -4, 0] }}
        transition={{ duration: isActive ? 0.6 : 3.6, repeat: isActive ? 0 : Infinity }}
        aria-label="Officer Judy Hopps inspired bunny with stethoscope and badge"
      >
        <rect x="10" y="10" width="260" height="210" rx="24" fill="#243C59" stroke="#E9AD48" strokeWidth="2.5" />
        <circle cx="140" cy="115" r="82" fill="#F8F4E9" opacity="0.1" />
        <path d="M90 220 L102 145 L178 145 L190 220 Z" fill="#325073" stroke="#18283E" strokeWidth="2" />
        <path
          d="M118 145 C112 175 130 188 145 188 C160 188 172 172 162 145"
          stroke="#D9D9D5"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="145" cy="191" r="7" fill="#E9AD48" stroke="#18283E" strokeWidth="1.6" />
        <polygon
          points="164,160 168,168 176,169 170,175 172,183 164,179 156,183 158,175 152,169 160,168"
          fill="#E9AD48"
        />
        <motion.g animate={isActive ? { rotate: [-12, 6, 0] } : { rotate: 0 }} style={{ originX: '105px', originY: '155px' }}>
          <path
            d="M105 160 L82 128 L104 106"
            stroke="#A9A9A5"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </motion.g>
        <BunnyHead cx={140} cy={112} scale={1.35} wink={isActive} />
      </motion.svg>
    );
  }

  if (scene === 'hug-open') {
    return (
      <svg viewBox="0 0 340 210" className={`w-full max-w-md ${className}`} aria-label="Nick opening arms for Judy hug">
        <rect x="8" y="8" width="324" height="194" rx="24" fill="#F3E4CA" stroke="#D66A32" strokeWidth="2" />
        <motion.g animate={{ x: isActive ? 26 : 0 }} transition={{ type: 'spring', stiffness: 180 }}>
          <path d="M90 202 L100 132 L144 132 L154 202 Z" fill="#315A45" stroke="#18283E" strokeWidth="2" />
          <path d="M102 145 Q75 130 68 148" stroke="#D66A32" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path d="M142 145 Q172 135 186 144" stroke="#D66A32" strokeWidth="11" strokeLinecap="round" fill="none" />
          <FoxHead cx={122} cy={108} scale={1.08} expression="soft" />
        </motion.g>
        <motion.g animate={{ x: isActive ? -32 : 0 }} transition={{ type: 'spring', stiffness: 180 }}>
          <path d="M202 202 L210 142 L248 142 L256 202 Z" fill="#243C59" stroke="#18283E" strokeWidth="2" />
          <path d="M210 152 Q188 142 178 150" stroke="#A9A9A5" strokeWidth="10" strokeLinecap="round" fill="none" />
          <BunnyHead cx={229} cy={120} scale={1.04} />
        </motion.g>
        {isActive && (
          <motion.text
            x="170"
            y="55"
            textAnchor="middle"
            fontSize="26"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [1, 1.25, 1], opacity: 1 }}
          >
            ❤️❤️❤️
          </motion.text>
        )}
      </svg>
    );
  }

  if (scene === 'gujarati-lesson') {
    return (
      <svg viewBox="0 0 260 170" className={`w-full max-w-[240px] ${className}`} aria-label="Nick with notebook and Judy teaching Gujarati">
        <rect x="6" y="6" width="248" height="158" rx="18" fill="#F8F4E9" stroke="#E9AD48" strokeWidth="2" />
        <path d="M58 164 L66 112 L106 112 L114 164 Z" fill="#315A45" />
        <FoxHead cx={86} cy={92} scale={0.92} expression="confused" />
        <rect x="112" y="108" width="38" height="46" rx="4" fill="#F28C28" stroke="#18283E" strokeWidth="1.8" />
        <text x="131" y="128" textAnchor="middle" fontSize="9" fill="#18283E" fontWeight="bold">
          Jamvu!
        </text>
        <text x="131" y="142" textAnchor="middle" fontSize="8" fill="#18283E" textDecoration="line-through">
          Khavu
        </text>
        <path d="M164 164 L172 118 L206 118 L214 164 Z" fill="#243C59" />
        <BunnyHead cx={189} cy={98} scale={0.88} />
      </svg>
    );
  }

  if (scene === 'skincare-lesson') {
    return (
      <svg viewBox="0 0 260 170" className={`w-full max-w-[240px] ${className}`} aria-label="Judy with skincare headband and Nick learning skincare">
        <rect x="6" y="6" width="248" height="158" rx="18" fill="#F3E4CA" stroke="#E8A6A6" strokeWidth="2" />
        <path d="M56 164 L66 116 L104 116 L114 164 Z" fill="#243C59" />
        <BunnyHead cx={85} cy={95} scale={0.9} headband />
        <rect x="118" y="114" width="16" height="36" rx="4" fill="#E8A6A6" stroke="#18283E" strokeWidth="1.5" />
        <rect x="138" y="122" width="16" height="28" rx="4" fill="#E9AD48" stroke="#18283E" strokeWidth="1.5" />
        <path d="M162 164 L170 112 L210 112 L218 164 Z" fill="#315A45" />
        <FoxHead cx={190} cy={92} scale={0.92} expression="confused" />
      </svg>
    );
  }

  if (scene === 'alarm-lesson') {
    return (
      <svg viewBox="0 0 260 170" className={`w-full max-w-[240px] ${className}`} aria-label="Nick holding carrot alarm clock">
        <rect x="6" y="6" width="248" height="158" rx="18" fill="#243C59" stroke="#F28C28" strokeWidth="2" />
        <path d="M56 164 L64 112 L104 112 L112 164 Z" fill="#315A45" />
        <FoxHead cx={84} cy={92} scale={0.92} expression="smile" />
        <circle cx="132" cy="126" r="18" fill="#F28C28" stroke="#F8F4E9" strokeWidth="2" />
        <circle cx="132" cy="126" r="13" fill="#F8F4E9" />
        <path d="M132 126 L132 118 M132 126 L138 129" stroke="#18283E" strokeWidth="2" strokeLinecap="round" />
        <path d="M164 164 L172 116 L208 116 L216 164 Z" fill="#325073" />
        <BunnyHead cx={190} cy={96} scale={0.9} />
      </svg>
    );
  }

  if (scene === 'clipboard-lesson') {
    return (
      <svg viewBox="0 0 260 170" className={`w-full max-w-[240px] ${className}`} aria-label="Judy with clipboard and innocent Nick">
        <rect x="6" y="6" width="248" height="158" rx="18" fill="#F8F4E9" stroke="#315A45" strokeWidth="2" />
        <path d="M56 164 L64 118 L100 118 L108 164 Z" fill="#243C59" />
        <BunnyHead cx={82} cy={96} scale={0.9} />
        <rect x="114" y="106" width="34" height="44" rx="4" fill="#A94727" stroke="#18283E" strokeWidth="1.6" />
        <rect x="118" y="112" width="26" height="34" rx="2" fill="#F8F4E9" />
        <path d="M122 122 H140 M122 130 H136 M122 138 H138" stroke="#243C59" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M162 164 L170 112 L210 112 L218 164 Z" fill="#315A45" />
        <FoxHead cx={190} cy={92} scale={0.92} expression="smirk" />
      </svg>
    );
  }

  if (scene === 'starry-night') {
    return (
      <svg viewBox="0 0 340 200" className={`w-full max-w-md ${className}`} aria-label="Judy and Nick sitting together under a starry sky">
        <rect x="6" y="6" width="328" height="188" rx="22" fill="#18283E" stroke="#E9AD48" strokeWidth="2" />
        <circle cx="50" cy="40" r="2" fill="#E9D5AD" />
        <circle cx="95" cy="28" r="2.5" fill="#E9AD48" />
        <circle cx="150" cy="44" r="1.8" fill="#F8F4E9" />
        <circle cx="220" cy="30" r="2.2" fill="#E9AD48" />
        <circle cx="285" cy="50" r="16" fill="#E9D5AD" opacity="0.85" />
        <path d="M6 165 Q170 120 334 165 L334 194 L6 194 Z" fill="#243C59" />
        <path d="M122 166 L132 126 L164 126 L170 166 Z" fill="#315A45" />
        <FoxHead cx={148} cy={106} scale={0.92} expression="soft" />
        <path d="M174 166 L180 130 L210 130 L216 166 Z" fill="#243C59" />
        <BunnyHead cx={194} cy={112} scale={0.88} />
      </svg>
    );
  }

  if (scene === 'nick-charming') {
    return (
      <motion.svg
        viewBox="0 0 280 210"
        className={`w-full max-w-xs ${className}`}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Charming Nick Wilde inspired illustration"
      >
        <rect x="8" y="8" width="264" height="194" rx="24" fill="#243C59" stroke="#E9AD48" strokeWidth="2.5" />
        <circle cx="140" cy="105" r="78" fill="#E9AD48" opacity="0.14" />
        <path d="M90 202 L105 130 L175 130 L190 202 Z" fill="#315A45" stroke="#18283E" strokeWidth="2" />
        <path d="M134 130 L146 130 L143 175 L137 175 Z" fill="#D66A32" />
        <FoxHead cx={140} cy={104} scale={1.32} expression="smirk" />
        <text x="220" y="55" fontSize="20">
          ✨
        </text>
        <text x="45" y="65" fontSize="18">
          😏
        </text>
      </motion.svg>
    );
  }

  if (scene === 'skyline-walk') {
    return (
      <svg viewBox="0 0 360 200" className={`w-full max-w-md ${className}`} aria-label="Judy and Nick walking together toward Zootopia skyline">
        <defs>
          <linearGradient id="sunsetGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D66A32" />
            <stop offset="55%" stopColor="#E9AD48" />
            <stop offset="100%" stopColor="#F3E4CA" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="348" height="188" rx="22" fill="url(#sunsetGrad)" stroke="#243C59" strokeWidth="2" />
        <rect x="40" y="75" width="34" height="80" fill="#243C59" opacity="0.45" />
        <rect x="82" y="50" width="44" height="105" fill="#243C59" opacity="0.55" />
        <rect x="235" y="58" width="46" height="97" fill="#243C59" opacity="0.55" />
        <rect x="290" y="78" width="36" height="77" fill="#243C59" opacity="0.45" />
        <path d="M6 155 L354 155 L354 194 L6 194 Z" fill="#243C59" />
        <path d="M134 176 L142 126 L176 126 L184 176 Z" fill="#315A45" />
        <FoxHead cx={159} cy={106} scale={0.92} expression="smile" />
        <path d="M188 176 L194 132 L224 132 L230 176 Z" fill="#243C59" stroke="#F8F4E9" strokeWidth="1" />
        <BunnyHead cx={209} cy={112} scale={0.88} />
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 320 220"
      className={`w-full max-w-sm ${className}`}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
      aria-label="Judy and Nick embracing under golden stars"
    >
      <rect x="8" y="8" width="304" height="204" rx="24" fill="#18283E" stroke="#E9AD48" strokeWidth="2.5" />
      <circle cx="160" cy="115" r="76" fill="#E9AD48" opacity="0.16" />
      <path d="M108 212 L120 134 L164 134 L172 212 Z" fill="#315A45" />
      <FoxHead cx={140} cy={112} scale={1.06} expression="soft" />
      <path d="M158 212 L166 142 L208 142 L216 212 Z" fill="#243C59" />
      <BunnyHead cx={188} cy={120} scale={1.02} />
      <text x="160" y="54" textAnchor="middle" fontSize="24">
        ✨❤️
      </text>
    </motion.svg>
  );
};
