import React from 'react';
import { TrackerConfig, Language, TRANSLATIONS, PRESET_IMAGES, ACCENT_COLORS, FONT_OPTIONS, LIBRARY_TRANSLATIONS } from '../types';
import { Printer, LayoutTemplate, Type, CalendarDays, Heart, Sparkles, Languages, Image as ImageIcon, Upload, Palette, BookOpen, Save } from 'lucide-react';

interface EditorSidebarProps {
    config: TrackerConfig;
    onChange: (newConfig: TrackerConfig) => void;
    onPrint: () => void;
    lang: Language;
    setLang: (lang: Language) => void;
    onOpenLibrary: () => void;
    onSaveToLibrary: () => void;
}

export const EditorSidebar: React.FC<EditorSidebarProps> = ({ config, onChange, onPrint, lang, setLang, onOpenLibrary, onSaveToLibrary }) => {
    const t = TRANSLATIONS[lang];
    const lt = LIBRARY_TRANSLATIONS[lang];

    const handleChange = (key: keyof TrackerConfig, value: any) => {
        onChange({ ...config, [key]: value });
    };

    const toggleLang = () => {
        setLang(lang === 'en' ? 'zh' : 'en');
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (reader.result) {
                    handleChange('backgroundImage', reader.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const inputClass = "w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg text-gray-900 focus:bg-white focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none transition-all placeholder:text-gray-400 shadow-sm hover:border-stone-400 hover:bg-white";

    return (
        <div className="w-full lg:w-96 bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col shadow-xl z-20 print:hidden">

            {/* Header with Lang Switch */}
            <div className="p-6 border-b border-gray-100 bg-orange-50/50 flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <LayoutTemplate className="w-6 h-6 text-orange-500" />
                        {t.appTitle}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">{t.appSubtitle}</p>
                </div>
                <button
                    onClick={toggleLang}
                    className="p-2 hover:bg-orange-100 rounded-full transition-colors text-orange-600"
                    title="Switch Language / 切换语言"
                >
                    <Languages className="w-5 h-5" />
                </button>
            </div>

            <div className="flex-grow p-6 space-y-8">

                {/* Section: Basics */}
                <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                        <Type className="w-4 h-4" /> {t.basicInfo}
                    </h3>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">{t.sheetTitle}</label>
                        <input
                            type="text"
                            value={config.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                            className={inputClass}
                            placeholder={t.sheetTitlePlaceholder}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">{t.challengerName}</label>
                        <input
                            type="text"
                            value={config.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className={inputClass}
                            placeholder={t.challengerNamePlaceholder}
                        />
                    </div>
                </div>

                {/* Section: Duration */}
                <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                        <CalendarDays className="w-4 h-4" /> {t.timeline}
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => handleChange('duration', 14)}
                            className={`px-2 py-2 rounded-lg text-sm font-medium border transition-all ${config.duration === 14 ? 'bg-orange-100 border-orange-400 text-orange-800 shadow-sm' : 'bg-white border-stone-200 text-gray-600 hover:bg-stone-50'}`}
                        >
                            {t.weeks2}
                        </button>
                        <button
                            onClick={() => handleChange('duration', 21)}
                            className={`px-2 py-2 rounded-lg text-sm font-medium border transition-all ${config.duration === 21 ? 'bg-orange-100 border-orange-400 text-orange-800 shadow-sm' : 'bg-white border-stone-200 text-gray-600 hover:bg-stone-50'}`}
                        >
                            {t.weeks3}
                        </button>
                        <button
                            onClick={() => handleChange('duration', 30)}
                            className={`px-2 py-2 rounded-lg text-sm font-medium border transition-all ${config.duration === 30 ? 'bg-orange-100 border-orange-400 text-orange-800 shadow-sm' : 'bg-white border-stone-200 text-gray-600 hover:bg-stone-50'}`}
                        >
                            {t.days30}
                        </button>
                        <button
                            onClick={() => handleChange('duration', 31)}
                            className={`px-2 py-2 rounded-lg text-sm font-medium border transition-all ${config.duration === 31 ? 'bg-orange-100 border-orange-400 text-orange-800 shadow-sm' : 'bg-white border-stone-200 text-gray-600 hover:bg-stone-50'}`}
                        >
                            {t.days31}
                        </button>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">{t.startDate}</label>
                        <div className="relative">
                            <input
                                type="date"
                                value={config.startDate}
                                onChange={(e) => handleChange('startDate', e.target.value)}
                                className={`${inputClass} cursor-pointer`}
                                style={{ colorScheme: 'light' }}
                            />
                        </div>

                        {/* Date Display Toggle */}
                        <div className="flex items-center gap-2 mt-2 pt-1">
                            <input
                                type="checkbox"
                                id="showDates"
                                checked={config.showDates}
                                onChange={(e) => handleChange('showDates', e.target.checked)}
                                disabled={!config.startDate}
                                className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500 disabled:opacity-50"
                            />
                            <label
                                htmlFor="showDates"
                                className={`text-sm ${!config.startDate ? 'text-gray-400' : 'text-gray-600'} select-none cursor-pointer`}
                            >
                                {t.showDates}
                            </label>
                        </div>
                    </div>
                </div>

                {/* Section: Content */}
                <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                        <Heart className="w-4 h-4" /> {t.motivation}
                    </h3>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">{t.challengeDescription}</label>
                        <textarea
                            value={config.challengeDescription}
                            onChange={(e) => handleChange('challengeDescription', e.target.value)}
                            className={`${inputClass} h-20 resize-none`}
                            placeholder={t.challengeDescPlaceholder}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">{t.completionReward}</label>
                        <input
                            type="text"
                            value={config.challengeReward}
                            onChange={(e) => handleChange('challengeReward', e.target.value)}
                            className={inputClass}
                            placeholder={t.rewardPlaceholder}
                        />
                    </div>

                    <div className="flex items-center gap-3 mt-4">
                        <input
                            type="checkbox"
                            id="showQuote"
                            checked={config.showQuote}
                            onChange={(e) => handleChange('showQuote', e.target.checked)}
                            className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500"
                        />
                        <label htmlFor="showQuote" className="text-sm font-medium text-gray-700 cursor-pointer">{t.showQuote}</label>
                    </div>

                    {config.showQuote && (
                        <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
                            <textarea
                                value={config.quoteText}
                                onChange={(e) => handleChange('quoteText', e.target.value)}
                                className={`${inputClass} h-20 resize-none text-sm italic`}
                                placeholder={t.quotePlaceholder}
                            />
                        </div>
                    )}
                </div>

                {/* Section: Background Image */}
                <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" /> {t.background}
                    </h3>

                    {/* Presets Grid */}
                    <div className="grid grid-cols-4 gap-2">
                        <button
                            onClick={() => handleChange('backgroundImage', '')}
                            className={`aspect-square rounded-md border-2 flex items-center justify-center text-xs text-gray-500 bg-stone-100 hover:bg-stone-200 transition-all ${!config.backgroundImage ? 'border-orange-500 ring-2 ring-orange-100' : 'border-transparent'}`}
                            title={t.bgNone}
                        >
                            <span className="text-[10px] font-medium">{t.bgNone}</span>
                        </button>
                        {PRESET_IMAGES.map((img) => (
                            <button
                                key={img.id}
                                onClick={() => handleChange('backgroundImage', img.url)}
                                className={`aspect-square rounded-md border-2 overflow-hidden relative transition-all group ${config.backgroundImage === img.url ? 'border-orange-500 ring-2 ring-orange-100' : 'border-transparent'}`}
                                title={img.label}
                            >
                                <img src={img.url} alt={img.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </button>
                        ))}
                    </div>

                    {/* Custom File Upload */}
                    <div className="space-y-2">
                        <div className="flex flex-col gap-1">
                            <label className="relative flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-stone-50 hover:border-orange-300 transition-colors bg-stone-50/50">
                                <div className="flex flex-col items-center gap-1 text-center">
                                    <Upload className="w-5 h-5 text-gray-400" />
                                    <span className="text-sm text-gray-600 font-medium">{t.bgUpload}</span>
                                    <span className="text-[10px] text-gray-400">{t.bgUploadHint}</span>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleFileUpload}
                                />
                            </label>
                        </div>
                    </div>

                    {/* Opacity Slider */}
                    {config.backgroundImage && (
                        <div className="space-y-2 pt-1">
                            <div className="flex justify-between text-xs text-gray-500">
                                <span>{t.bgOpacity}</span>
                                <span>{Math.round(config.backgroundOpacity * 100)}%</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.05"
                                value={config.backgroundOpacity}
                                onChange={(e) => handleChange('backgroundOpacity', parseFloat(e.target.value))}
                                className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                            />
                        </div>
                    )}
                </div>

                {/* Section: Style */}
                <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> {t.style}
                    </h3>

                    {/* Base Theme */}
                    <div className="grid grid-cols-3 gap-2">
                        <button
                            onClick={() => handleChange('theme', 'warm')}
                            className={`p-3 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${config.theme === 'warm' ? 'border-orange-400 bg-orange-50 shadow-sm' : 'border-transparent bg-stone-100 hover:bg-stone-200'}`}
                        >
                            <div className="w-6 h-6 rounded-full bg-[#FDF6E3] border border-stone-400 shadow-sm"></div>
                            <span className="text-xs font-medium text-gray-600">{t.themeCozy}</span>
                        </button>
                        <button
                            onClick={() => handleChange('theme', 'fresh')}
                            className={`p-3 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${config.theme === 'fresh' ? 'border-emerald-400 bg-emerald-50 shadow-sm' : 'border-transparent bg-stone-100 hover:bg-stone-200'}`}
                        >
                            <div className="w-6 h-6 rounded-full bg-slate-50 border border-emerald-400 shadow-sm"></div>
                            <span className="text-xs font-medium text-gray-600">{t.themeFresh}</span>
                        </button>
                        <button
                            onClick={() => handleChange('theme', 'minimal')}
                            className={`p-3 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${config.theme === 'minimal' ? 'border-gray-600 bg-gray-100 shadow-sm' : 'border-transparent bg-stone-100 hover:bg-stone-200'}`}
                        >
                            <div className="w-6 h-6 rounded-full bg-white border border-gray-400 shadow-sm"></div>
                            <span className="text-xs font-medium text-gray-600">{t.themeClean}</span>
                        </button>
                    </div>

                    {/* Accent Color */}
                    <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                            <Palette className="w-3 h-3" /> {t.accentColor}
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {ACCENT_COLORS.map(color => (
                                <button
                                    key={color.id}
                                    onClick={() => handleChange('accentColor', color.id)}
                                    className={`w-8 h-8 rounded-full ${color.tw} transition-transform hover:scale-110 ${config.accentColor === color.id ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                                    title={color.label}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Font Family */}
                    <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                            <Type className="w-3 h-3" /> {t.fontFamily}
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                            {FONT_OPTIONS.map(font => (
                                <button
                                    key={font.id}
                                    onClick={() => handleChange('fontFamily', font.id)}
                                    className={`px-2 py-2 text-xs border rounded-md transition-all ${config.fontFamily === font.id ? 'bg-gray-100 border-gray-400 text-gray-900' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                >
                                    <span className={font.id === 'serif' ? 'font-serif' : font.id === 'hand' ? 'font-hand text-sm' : 'font-sans'}>
                                        {font.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                </div>

            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 space-y-3">
                {/* Library Buttons */}
                <div className="flex gap-2">
                    <button
                        onClick={onOpenLibrary}
                        className="flex-1 py-2.5 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-xl font-medium flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                        <BookOpen className="w-4 h-4" />
                        {lt.openLibrary}
                    </button>
                    <button
                        onClick={onSaveToLibrary}
                        className="flex-1 py-2.5 bg-orange-100 hover:bg-orange-200 text-orange-700 border border-orange-300 rounded-xl font-medium flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                        <Save className="w-4 h-4" />
                        {lt.saveToLibrary}
                    </button>
                </div>

                {/* Print Button */}
                <button
                    onClick={onPrint}
                    className="w-full py-3 bg-stone-800 hover:bg-stone-700 text-white rounded-xl font-bold shadow-lg shadow-stone-200 flex items-center justify-center gap-2 transition-all active:scale-95 hover:shadow-xl"
                >
                    <Printer className="w-5 h-5" />
                    {t.printBtn}
                </button>
            </div>
        </div>
    );
};
