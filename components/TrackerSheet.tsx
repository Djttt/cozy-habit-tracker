import React from 'react';
import { TrackerConfig, THEMES, Language, TRANSLATIONS } from '../types';
import { Sparkles, Trophy, Calendar, Quote, Heart } from 'lucide-react';

interface TrackerSheetProps {
  config: TrackerConfig;
  lang?: Language;
  onDayClick?: (index: number) => void;
}

// Map accent colors to their Tailwind classes
const COLOR_THEMES: Record<string, any> = {
  orange: {
    border: 'border-orange-300',
    gridBorder: 'border-orange-200',
    accent: 'bg-orange-100',
    accentText: 'text-orange-900',
    highlight: 'bg-orange-50/50',
    icon: 'text-orange-500',
    trophy: 'text-[#5D5745]'
  },
  amber: {
    border: 'border-amber-300',
    gridBorder: 'border-amber-200',
    accent: 'bg-amber-100',
    accentText: 'text-amber-900',
    highlight: 'bg-amber-50/50',
    icon: 'text-amber-500',
    trophy: 'text-amber-700'
  },
  emerald: {
    border: 'border-emerald-300',
    gridBorder: 'border-emerald-200',
    accent: 'bg-emerald-100',
    accentText: 'text-emerald-800',
    highlight: 'bg-emerald-50/50',
    icon: 'text-emerald-500',
    trophy: 'text-emerald-800'
  },
  blue: {
    border: 'border-sky-300',
    gridBorder: 'border-sky-200',
    accent: 'bg-sky-100',
    accentText: 'text-sky-900',
    highlight: 'bg-sky-50/50',
    icon: 'text-sky-500',
    trophy: 'text-sky-800'
  },
  rose: {
    border: 'border-rose-300',
    gridBorder: 'border-rose-200',
    accent: 'bg-rose-100',
    accentText: 'text-rose-900',
    highlight: 'bg-rose-50/50',
    icon: 'text-rose-500',
    trophy: 'text-rose-800'
  },
  violet: {
    border: 'border-violet-300',
    gridBorder: 'border-violet-200',
    accent: 'bg-violet-100',
    accentText: 'text-violet-900',
    highlight: 'bg-violet-50/50',
    icon: 'text-violet-500',
    trophy: 'text-violet-800'
  },
  stone: {
    border: 'border-stone-400',
    gridBorder: 'border-stone-300',
    accent: 'bg-stone-200',
    accentText: 'text-stone-800',
    highlight: 'bg-stone-100/50',
    icon: 'text-stone-600',
    trophy: 'text-stone-700'
  }
};

const FONT_CLASSES = {
  serif: 'font-serif',
  sans: 'font-sans',
  hand: 'font-hand'
};

export const TrackerSheet: React.FC<TrackerSheetProps> = ({ config, lang = 'zh', onDayClick }) => {
  const baseTheme = THEMES[config.theme];
  const colorTheme = COLOR_THEMES[config.accentColor] || COLOR_THEMES.orange;
  const fontClass = FONT_CLASSES[config.fontFamily] || 'font-sans';
  const t = TRANSLATIONS[lang];

  const daysArray = Array.from({ length: config.duration }, (_, i) => i);

  // Optimized grid columns to prevent rows from becoming too tall
  // 14 days: 7 cols x 2 rows
  // 21 days: 7 cols x 3 rows
  // 30/31 days: 8 cols x 4 rows
  const getGridCols = (count: number) => {
    if (count <= 14) return 'grid-cols-7';
    if (count <= 21) return 'grid-cols-7';
    return 'grid-cols-8'; // 4 rows
  };

  const isCompact = config.duration > 21;

  const getCellLabel = (index: number) => {
    if (config.showDates && config.startDate) {
      try {
        const [year, month, day] = config.startDate.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        date.setDate(date.getDate() + index);
        return `${date.getMonth() + 1}/${date.getDate()}`;
      } catch (e) {
        return (index + 1).toString();
      }
    }
    return (index + 1).toString();
  };

  return (
    <div
      className={`w-full h-full p-8 md:p-10 flex flex-col relative overflow-hidden transition-colors duration-300 ${baseTheme.bg} ${baseTheme.text} ${fontClass}`}
      style={{ boxSizing: 'border-box' }}
    >
      {/* Background Image Layer */}
      {config.backgroundImage && (
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `url(${config.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: config.backgroundOpacity,
            mixBlendMode: 'multiply' // Helps integrate with the theme color nicely
          }}
        />
      )}

      {/* Decorative corners - Adjusted z-index to be above bg image */}
      <div className={`absolute top-5 left-5 w-6 h-6 border-t-4 border-l-4 rounded-tl-lg ${colorTheme.border} opacity-50 z-10`}></div>
      <div className={`absolute top-5 right-5 w-6 h-6 border-t-4 border-r-4 rounded-tr-lg ${colorTheme.border} opacity-50 z-10`}></div>
      <div className={`absolute bottom-5 left-5 w-6 h-6 border-b-4 border-l-4 rounded-bl-lg ${colorTheme.border} opacity-50 z-10`}></div>
      <div className={`absolute bottom-5 right-5 w-6 h-6 border-b-4 border-r-4 rounded-br-lg ${colorTheme.border} opacity-50 z-10`}></div>

      {/* Header Section */}
      <header className={`flex justify-between items-end ${isCompact ? 'mb-4' : 'mb-6'} border-b-2 border-dashed border-opacity-40 pb-3 relative z-10 ${colorTheme.border}`} style={{ borderColor: 'currentColor' }}>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-wide flex items-center gap-3">
            <Sparkles className={`w-6 h-6 md:w-8 md:h-8 opacity-70 ${colorTheme.icon}`} />
            {config.title || t.sheet_defaultTitle}
          </h1>
          <p className="mt-1 text-base md:text-lg opacity-80 italic">
            {t.sheet_defaultSubtitle}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center justify-end gap-2 text-lg md:text-xl font-medium">
            <Calendar className={`w-5 h-5 ${colorTheme.icon}`} />
            <span>{t.sheet_target} {config.duration} {t.sheet_days}</span>
          </div>
          {(config.startDate || config.name) && (
            <div className="flex flex-col items-end opacity-70 mt-1 text-xs md:text-sm">
              {config.startDate && <span>{t.sheet_startDate} {config.startDate}</span>}
              {config.name && <span>{t.sheet_challenger} {config.name}</span>}
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <div className={`flex-grow flex flex-col ${isCompact ? 'gap-4' : 'gap-5'} relative z-10`}>

        {/* Goal & Description Box */}
        <div className={`rounded-xl ${isCompact ? 'p-4 min-h-[120px]' : 'p-5 min-h-[140px]'} border ${colorTheme.gridBorder} ${colorTheme.highlight} flex flex-row ${isCompact ? 'gap-4' : 'gap-5'} bg-opacity-80 backdrop-blur-[2px]`}>
          <div className="flex-1 flex flex-col">
            <h3 className={`font-bold uppercase tracking-wider text-xs md:text-sm opacity-60 mb-2 flex items-center gap-2 ${colorTheme.accentText}`}>
              <Heart className="w-4 h-4" /> {t.sheet_descTitle}
            </h3>
            <p className="text-lg md:text-xl leading-relaxed flex-grow">
              {config.challengeDescription || t.sheet_defaultDesc}
            </p>
          </div>

          {config.showQuote && (
            <div className="w-1/3 border-l-2 border-dashed border-opacity-30 pl-5 flex flex-col justify-center" style={{ borderColor: 'currentColor' }}>
              <Quote className={`w-5 h-5 opacity-30 mb-2 ${colorTheme.icon}`} />
              <p className="italic opacity-80 text-sm leading-relaxed">
                "{config.quoteText || t.sheet_defaultQuote}"
              </p>
            </div>
          )}
        </div>

        {/* The Grid */}
        <div className={`grid ${getGridCols(config.duration)} ${isCompact ? 'gap-2' : 'gap-3'} content-start`}>
          {daysArray.map((i) => (
            <div
              key={i}
              onClick={() => onDayClick && onDayClick(i)}
              className={`${isCompact ? 'aspect-[1.6/1]' : 'aspect-[1.5/1]'} rounded-lg border-2 ${colorTheme.gridBorder} bg-white bg-opacity-60 backdrop-blur-sm flex flex-col relative group transition-all ${onDayClick ? 'cursor-pointer hover:bg-white/80 hover:shadow-sm' : ''}`}
            >
              {/* Date Label */}
              <div className="p-2 pb-0 flex justify-between items-start">
                <span className="text-base font-bold opacity-40 ml-1">{getCellLabel(i)}</span>
              </div>

              {/* Milestone Text Area */}
              <div className="flex-grow px-3 py-1 overflow-hidden">
                {config.milestones[i] && (
                  <p className="text-[10px] md:text-xs leading-tight opacity-90 whitespace-pre-line break-words">
                    {config.milestones[i]}
                  </p>
                )}
              </div>

              {/* Check Circle */}
              <div className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 ${colorTheme.gridBorder} opacity-30`}></div>
            </div>
          ))}
        </div>

        {/* Footer: Summary & Reward */}
        <div className={`grid grid-cols-2 gap-6 mt-auto ${isCompact ? 'h-26' : 'h-28'}`}>
          <div className={`rounded-xl border-2 border-dashed ${colorTheme.gridBorder} p-4 relative bg-white/20 backdrop-blur-sm`}>
            {/* Use theme bg to cover border line */}
            <h3 className={`absolute -top-3 left-4 px-2 ${baseTheme.bg} text-sm font-bold opacity-70 flex items-center gap-1`}>
              {t.sheet_summaryTitle}
            </h3>
            <div className="w-full h-full flex flex-col justify-end gap-5">
              <div className={`border-b ${colorTheme.gridBorder} opacity-30 w-full`}></div>
              <div className={`border-b ${colorTheme.gridBorder} opacity-30 w-full mb-2`}></div>
            </div>
          </div>

          <div className={`rounded-xl border ${colorTheme.gridBorder} ${colorTheme.accent} bg-opacity-70 p-4 flex items-center gap-4 backdrop-blur-sm`}>
            <div className={`p-3 rounded-full bg-white bg-opacity-60 shrink-0`}>
              <Trophy className={`w-6 h-6 md:w-8 md:h-8 ${colorTheme.trophy}`} />
            </div>
            <div className="overflow-hidden">
              <h3 className={`font-bold uppercase text-xs tracking-wider opacity-60 ${colorTheme.accentText} truncate`}>
                {t.sheet_rewardTitle}
              </h3>
              <div className="text-lg md:text-xl mt-1 leading-tight line-clamp-2">
                {config.challengeReward || t.sheet_defaultReward}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
