// ======= Portfolio Data (English + Japanese) =======

export interface ExperienceEntry {
  titleEN: string;
  titleJP: string;
  company: string;
  duration: string;
  highlightsEN: string[];
  highlightsJP: string[];
}

export interface ProjectEntry {
  titleEN: string;
  titleJP: string;
  descEN: string;
  descJP: string;
  tech: string[];
  featuresEN: string[];
  featuresJP: string[];
  color: string;
  icon: string;
}

export interface SkillCategory {
  nameEN: string;
  nameJP: string;
  skills: { name: string; level: number }[];
}

export interface CertEntry {
  titleEN: string;
  titleJP: string;
  issuer: string;
  icon: string;
}

export const personalInfo = {
  nameEN: "Anish S",
  nameJP: "アニッシュ S",
  taglineEN: "Turning raw data into meaningful insights.",
  taglineJP: "生データを意味のある洞察に変える。",
  subtitleEN: "Data Analyst | Power BI Developer | AI & ML Enthusiast",
  subtitleJP: "データアナリスト | Power BI 開発者 | AI & ML 愛好家",
  aboutEN: [
    "I am Anish S, a B.Tech Artificial Intelligence & Data Science student at Easwari Engineering College.",
    "My passion lies in transforming messy datasets into actionable insights.",
    "I enjoy working with Power BI, DAX, Power Query, Machine Learning, NLP, and Data Visualization.",
    "I believe that great dashboards are not about charts — they are about helping people make better decisions."
  ],
  aboutJP: [
    "私はアニッシュ S、イーシュワリ工科大学のB.Tech人工知能＆データサイエンスの学生です。",
    "私の情熱は、混沌としたデータセットを実用的な洞察に変えることにあります。",
    "Power BI、DAX、Power Query、機械学習、NLP、データビジュアライゼーションを楽しんでいます。",
    "優れたダッシュボードはチャートではなく、人々がより良い意思決定を行うためのものだと信じています。"
  ],
  email: "anishs.work2010@gmail.com",
  location: "Chennai, Tamil Nadu",
  locationJP: "チェンナイ、タミル・ナードゥ",
  linkedin: "https://www.linkedin.com/in/anish-s-459708306/",
  github: "https://github.com/anish-s",
  graduation: 2027,
};

export const stats = [
  { valueEN: "2+", valueJP: "2+", labelEN: "Industry Trainings", labelJP: "業界研修" },
  { valueEN: "3+", valueJP: "3+", labelEN: "Major Projects", labelJP: "主要プロジェクト" },
  { valueEN: "10+", valueJP: "10+", labelEN: "Technologies", labelJP: "技術" },
  { valueEN: "2027", valueJP: "2027", labelEN: "Graduation Batch", labelJP: "卒業年" },
];

export const experiences: ExperienceEntry[] = [
  {
    titleEN: "Business Intelligence Analyst Trainee",
    titleJP: "ビジネスインテリジェンスアナリスト研修生",
    company: "V-log",
    duration: "May 2025 – June 2025",
    highlightsEN: [
      "Developed Netflix Content Analytics Dashboard",
      "Built KPI reporting systems",
      "Performed large-scale data cleaning",
      "Created dynamic Power BI reports",
      "Developed custom DAX measures",
      "Designed executive dashboards"
    ],
    highlightsJP: [
      "Netflix コンテンツ分析ダッシュボードを開発",
      "KPIレポートシステムを構築",
      "大規模データクリーニングを実施",
      "動的Power BIレポートを作成",
      "カスタムDAXメジャーを開発",
      "エグゼクティブダッシュボードを設計"
    ]
  },
  {
    titleEN: "AI / ML Trainee",
    titleJP: "AI / ML 研修生",
    company: "Internz Learn",
    duration: "Sep 2024 – Oct 2024",
    highlightsEN: [
      "Built ML classification models",
      "Conducted feature engineering",
      "Performed cross-validation",
      "Worked with TensorFlow and Keras",
      "Developed structured ML workflows"
    ],
    highlightsJP: [
      "ML分類モデルを構築",
      "特徴エンジニアリングを実施",
      "交差検証を実行",
      "TensorFlowとKerasを使用",
      "構造化されたMLワークフローを開発"
    ]
  }
];

export const projects: ProjectEntry[] = [
  {
    titleEN: "Netflix Content Analytics Dashboard",
    titleJP: "Netflix コンテンツ分析ダッシュボード",
    descEN: "Comprehensive Power BI dashboard analyzing Netflix's content library with interactive visualizations and KPI tracking.",
    descJP: "Netflixのコンテンツライブラリを分析する包括的なPower BIダッシュボード。",
    tech: ["Power BI", "Power Query", "DAX"],
    featuresEN: [
      "Genre analysis & distribution",
      "Release trend analysis",
      "KPI dashboards",
      "Interactive filtering",
      "Country-wise analytics"
    ],
    featuresJP: [
      "ジャンル分析と分布",
      "リリーストレンド分析",
      "KPIダッシュボード",
      "インタラクティブフィルタリング",
      "国別分析"
    ],
    color: "#FF3B3B",
    icon: "📊"
  },
  {
    titleEN: "Customer Complaint Classifier",
    titleJP: "顧客苦情分類器",
    descEN: "NLP-powered machine learning system that automatically categorizes customer complaints using text classification.",
    descJP: "テキスト分類を使用して顧客の苦情を自動的に分類するNLP駆動の機械学習システム。",
    tech: ["Python", "Scikit-learn", "TF-IDF", "Logistic Regression"],
    featuresEN: [
      "NLP pipeline",
      "Complaint categorization",
      "Text preprocessing",
      "Model evaluation"
    ],
    featuresJP: [
      "NLPパイプライン",
      "苦情分類",
      "テキスト前処理",
      "モデル評価"
    ],
    color: "#00F5FF",
    icon: "🤖"
  },
  {
    titleEN: "AI Farms",
    titleJP: "AIファーム",
    descEN: "Intelligent agriculture system using ML for crop recommendations with real-time weather data integration.",
    descJP: "リアルタイム気象データ統合によるML作物推奨を使用したインテリジェント農業システム。",
    tech: ["Python", "REST APIs", "Machine Learning"],
    featuresEN: [
      "Crop recommendation system",
      "Weather API integration",
      "Farmer-friendly recommendations",
      "Live data processing"
    ],
    featuresJP: [
      "作物推奨システム",
      "天気API統合",
      "農家向け推奨",
      "ライブデータ処理"
    ],
    color: "#FF66CC",
    icon: "🌾"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    nameEN: "Analytics & BI",
    nameJP: "分析 & BI",
    skills: [
      { name: "Power BI", level: 90 },
      { name: "Power Query", level: 85 },
      { name: "DAX", level: 85 },
      { name: "KPI Design", level: 80 },
      { name: "Dashboard Design", level: 88 },
    ]
  },
  {
    nameEN: "Programming",
    nameJP: "プログラミング",
    skills: [
      { name: "Python", level: 88 },
      { name: "SQL", level: 82 },
      { name: "Java", level: 70 },
      { name: "C++", level: 68 },
      { name: "C", level: 65 },
    ]
  },
  {
    nameEN: "AI & Machine Learning",
    nameJP: "AI & 機械学習",
    skills: [
      { name: "Scikit-learn", level: 82 },
      { name: "TensorFlow", level: 75 },
      { name: "Keras", level: 75 },
      { name: "Pandas", level: 88 },
      { name: "NumPy", level: 85 },
      { name: "NLP", level: 78 },
      { name: "OpenCV", level: 65 },
    ]
  },
  {
    nameEN: "Databases",
    nameJP: "データベース",
    skills: [
      { name: "MySQL", level: 80 },
      { name: "MongoDB", level: 72 },
    ]
  },
  {
    nameEN: "Cloud & Tools",
    nameJP: "クラウド & ツール",
    skills: [
      { name: "AWS", level: 70 },
      { name: "Git", level: 82 },
      { name: "Jupyter", level: 90 },
      { name: "VS Code", level: 92 },
      { name: "Excel", level: 85 },
    ]
  }
];

export const certifications: CertEntry[] = [
  {
    titleEN: "AWS Certified Cloud Practitioner",
    titleJP: "AWS認定クラウドプラクティショナー",
    issuer: "Amazon Web Services",
    icon: "☁️"
  },
  {
    titleEN: "MongoDB Developer Certification",
    titleJP: "MongoDB開発者認定",
    issuer: "MongoDB University",
    icon: "🍃"
  },
  {
    titleEN: "Object-Oriented Programming in Java",
    titleJP: "Javaオブジェクト指向プログラミング",
    issuer: "Coursera",
    icon: "☕"
  },
  {
    titleEN: "Programming in C++, Java & Python",
    titleJP: "C++、Java、Pythonプログラミング",
    issuer: "NPTEL / Online Certification",
    icon: "💻"
  }
];

export const navItems = [
  { id: "home", labelEN: "Home", labelJP: "ホーム" },
  { id: "about", labelEN: "About", labelJP: "紹介" },
  { id: "experience", labelEN: "Experience", labelJP: "経験" },
  { id: "projects", labelEN: "Projects", labelJP: "作品" },
  { id: "skills", labelEN: "Skills", labelJP: "技能" },
  { id: "certifications", labelEN: "Certs", labelJP: "資格" },
  { id: "ai", labelEN: "AI", labelJP: "AI" },
  { id: "contact", labelEN: "Contact", labelJP: "連絡" },
];
