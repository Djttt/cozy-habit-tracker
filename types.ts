export interface TrackerConfig {
  title: string;
  name: string;
  startDate: string; // YYYY-MM-DD
  duration: number; // e.g., 14, 21, 30, 31
  challengeDescription: string;
  challengeReward: string;
  theme: 'warm' | 'fresh' | 'minimal';
  accentColor: 'orange' | 'emerald' | 'blue' | 'rose' | 'violet' | 'stone' | 'amber';
  fontFamily: 'sans' | 'serif' | 'hand';
  showQuote: boolean;
  quoteText: string;
  showDates: boolean;
  backgroundImage: string;
  backgroundOpacity: number;
  milestones: Record<number, string>;
}

export type Language = 'en' | 'zh';

export const ACCENT_COLORS = [
  { id: 'orange', label: 'Warm Orange', tw: 'bg-orange-400' },
  { id: 'amber', label: 'Honey Amber', tw: 'bg-amber-400' },
  { id: 'emerald', label: 'Fresh Green', tw: 'bg-emerald-400' },
  { id: 'blue', label: 'Calm Blue', tw: 'bg-sky-400' },
  { id: 'rose', label: 'Soft Rose', tw: 'bg-rose-400' },
  { id: 'violet', label: 'Mystic Violet', tw: 'bg-violet-400' },
  { id: 'stone', label: 'Minimal Stone', tw: 'bg-stone-500' },
] as const;

export const FONT_OPTIONS = [
  { id: 'sans', label: 'Modern Sans' },
  { id: 'serif', label: 'Elegant Serif' },
  { id: 'hand', label: 'Handwritten' },
] as const;

export const PRESET_IMAGES = [
  { id: 'mountain', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80', label: 'Persistence' }, // Mountain
  { id: 'study', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=2000&q=80', label: 'Focus' }, // Books/Study
  { id: 'road', url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=2000&q=80', label: 'Journey' }, // Road
  { id: 'plant', url: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=2000&q=80', label: 'Growth' }, // Minimal Plant
  { id: 'sunrise', url: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2000&q=80', label: 'Hope' }, // Sunrise
  { id: 'desk', url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=80', label: 'Work' }, // Workspace
];

export const TRANSLATIONS = {
  en: {
    appTitle: "Tracker Builder",
    appSubtitle: "Design your perfect habit sheet.",
    basicInfo: "Basic Info",
    sheetTitle: "Sheet Title",
    sheetTitlePlaceholder: "e.g. Morning Routine",
    challengerName: "Challenger Name",
    challengerNamePlaceholder: "Your Name",
    timeline: "Timeline",
    weeks2: "2 Weeks (14)",
    weeks3: "3 Weeks (21)",
    days30: "30 Days",
    days31: "31 Days",
    startDate: "Start Date (Optional)",
    showDates: "Show Calendar Dates",
    motivation: "Motivation",
    challengeDescription: "Challenge Description",
    challengeDescPlaceholder: "What is your goal? e.g., Read 20 pages...",
    completionReward: "Completion Reward",
    rewardPlaceholder: "e.g. A nice dinner, new book...",
    showQuote: "Show Motivational Quote",
    quotePlaceholder: "Custom quote...",
    style: "Style & Theme",
    themeCozy: "Cozy",
    themeFresh: "Fresh",
    themeClean: "Clean",
    accentColor: "Accent Color",
    fontFamily: "Font Family",
    background: "Background Image",
    bgOpacity: "Opacity",
    bgNone: "None",
    bgUpload: "Upload Image",
    bgUploadHint: "Recommended ratio ~1.4:1 (A4 Landscape)",
    printBtn: "Print / Save PDF",
    previewMode: "Preview Mode • A4 Landscape",

    // Milestones
    addMilestoneTitle: "Add Milestone",
    addMilestoneDesc: "Add a deadline or note for Day",
    milestonePlaceholder: "e.g. Project Due, Exam...",
    save: "Save",
    cancel: "Cancel",

    // Sheet Text
    sheet_target: "Target:",
    sheet_days: "Days",
    sheet_startDate: "Start Date:",
    sheet_challenger: "Challenger:",
    sheet_descTitle: "Challenge Description",
    sheet_summaryTitle: "Summary & Reflection",
    sheet_rewardTitle: "Completion Reward",
    sheet_defaultTitle: "My Habit Tracker",
    sheet_defaultSubtitle: "Making progress, one day at a time.",
    sheet_defaultDesc: "Write your specific goal here...",
    sheet_defaultReward: "Treat yourself to something nice!",
    sheet_defaultQuote: "Consistency is not about perfection. It is about simply refusing to give up."
  },
  zh: {
    appTitle: "打卡表生成器",
    appSubtitle: "设计你的专属习惯打卡页",
    basicInfo: "基本信息",
    sheetTitle: "表格标题",
    sheetTitlePlaceholder: "例如：早起打卡",
    challengerName: "挑战者姓名",
    challengerNamePlaceholder: "你的名字",
    timeline: "坚持时长",
    weeks2: "2 周 (14天)",
    weeks3: "3 周 (21天)",
    days30: "30 天",
    days31: "31 天",
    startDate: "开始日期 (可选)",
    showDates: "显示日历日期",
    motivation: "挑战动力",
    challengeDescription: "挑战说明",
    challengeDescPlaceholder: "你的目标是什么？例如：每天阅读20页...",
    completionReward: "完成奖励",
    rewardPlaceholder: "例如：吃顿大餐，买本新书...",
    showQuote: "显示励志语录",
    quotePlaceholder: "自定义语录...",
    style: "主题风格",
    themeCozy: "温馨",
    themeFresh: "清新",
    themeClean: "极简",
    accentColor: "主题色",
    fontFamily: "字体风格",
    background: "背景图片",
    bgOpacity: "不透明度",
    bgNone: "无背景",
    bgUpload: "上传本地图片",
    bgUploadHint: "推荐 A4 横向比例 (约 1.4:1)",
    printBtn: "打印 / 保存 PDF",
    previewMode: "预览模式 • A4 横向",

    // Milestones
    addMilestoneTitle: "添加节点事项",
    addMilestoneDesc: "为第",
    milestonePlaceholder: "例如：项目截止、考试、里程碑...",
    save: "保存",
    cancel: "取消",

    // Sheet Text
    sheet_target: "目标：",
    sheet_days: "天",
    sheet_startDate: "开始日期：",
    sheet_challenger: "挑战者：",
    sheet_descTitle: "挑战说明",
    sheet_summaryTitle: "总结与反思",
    sheet_rewardTitle: "挑战奖励",
    sheet_defaultTitle: "习惯打卡表",
    sheet_defaultSubtitle: "每天进步一点点",
    sheet_defaultDesc: "在这里写下你的具体目标...",
    sheet_defaultReward: "给自己一点小奖励吧！",
    sheet_defaultQuote: "坚持不是为了完美，而是为了不放弃。"
  }
};

// Base background themes
export const THEMES = {
  warm: {
    bg: 'bg-[#FDF6E3]', // Solarized light/cream
    text: 'text-stone-700',
  },
  fresh: {
    bg: 'bg-slate-50',
    text: 'text-slate-700',
  },
  minimal: {
    bg: 'bg-white',
    text: 'text-gray-900',
  }
};

// Library types for saved trackers
export interface SavedTracker {
  id: string;
  name: string;
  config: TrackerConfig;
  folderId: string | null; // null means root level
  createdAt: number;
  updatedAt: number;
  thumbnail?: string; // Optional base64 thumbnail
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null; // null means root level
  color: string;
  createdAt: number;
}

export interface LibraryState {
  trackers: SavedTracker[];
  folders: Folder[];
}

// Library translations
export const LIBRARY_TRANSLATIONS = {
  en: {
    library: "My Library",
    libraryDesc: "Your saved tracker templates",
    newFolder: "New Folder",
    folderName: "Folder Name",
    folderNamePlaceholder: "e.g. Work Habits",
    saveToLibrary: "Save to Library",
    saveAs: "Save As",
    trackerName: "Tracker Name",
    trackerNamePlaceholder: "e.g. Morning Routine Tracker",
    selectFolder: "Select Folder",
    rootFolder: "Root (No Folder)",
    openLibrary: "Open Library",
    closeLibrary: "Close Library",
    loadTracker: "Load",
    deleteTracker: "Delete",
    deleteFolder: "Delete Folder",
    renameFolder: "Rename",
    editTracker: "Edit",
    exportPdf: "Export PDF",
    print: "Print",
    confirmDelete: "Are you sure you want to delete this?",
    confirmDeleteFolder: "Delete this folder and all its contents?",
    noTrackers: "No saved trackers yet",
    noTrackersHint: "Design a tracker and save it to your library!",
    savedSuccess: "Saved successfully!",
    deletedSuccess: "Deleted successfully!",
    lastModified: "Last modified",
    created: "Created",
    back: "Back",
    allTrackers: "All Trackers",
    emptyFolder: "This folder is empty",
    save: "Save",
    cancel: "Cancel",
  },
  zh: {
    library: "我的打卡表库",
    libraryDesc: "已保存的打卡表模板",
    newFolder: "新建文件夹",
    folderName: "文件夹名称",
    folderNamePlaceholder: "例如：工作习惯",
    saveToLibrary: "保存到库",
    saveAs: "另存为",
    trackerName: "打卡表名称",
    trackerNamePlaceholder: "例如：早起打卡表",
    selectFolder: "选择文件夹",
    rootFolder: "根目录（无文件夹）",
    openLibrary: "打开打卡表库",
    closeLibrary: "关闭库",
    loadTracker: "加载",
    deleteTracker: "删除",
    deleteFolder: "删除文件夹",
    renameFolder: "重命名",
    editTracker: "编辑",
    exportPdf: "导出 PDF",
    print: "打印",
    confirmDelete: "确定要删除吗？",
    confirmDeleteFolder: "删除此文件夹及其所有内容？",
    noTrackers: "暂无保存的打卡表",
    noTrackersHint: "设计一个打卡表并保存到库中吧！",
    savedSuccess: "保存成功！",
    deletedSuccess: "删除成功！",
    lastModified: "最后修改",
    created: "创建于",
    back: "返回",
    allTrackers: "全部打卡表",
    emptyFolder: "此文件夹为空",
    save: "保存",
    cancel: "取消",
  }
};
