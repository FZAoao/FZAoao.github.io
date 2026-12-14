"use strict";
const translations = {
  "en": {
    "a11y.skip": "Skip to content",
    "nav.about": "About",
    "nav.projects": "Projects",
    "hero.email": "Contact me",
    "about.mottoV": "Keep it simple",
    "stack.title": "Stack",
    "stack.node": "Backends, APIs, tools and automation in JavaScript.",
    "stack.python": "Fast ideas, data wrangling and practical utilities.",
    "stack.java": "Structured projects, application development, OOP.",
    "stack.c": "Low-level logic, memory and system-oriented thinking.",
    "stack.csharp": "Enterprise apps, Unity games and the .NET ecosystem.",
    "stack.rust": "Memory-safe systems code, fast tools, concurrency.",
    "stack.vue": "Interfaces, interactions and frontend applications.",
    "tools.title": "Tools",
    "tools.vscode": "Daily editor for frontend, scripts, Node.js and fast experiments.",
    "tools.idea": "IDE for Java projects, engineering workflows and large codebases.",
    "footer.top": "Back to top",
    "lead": "I build and run CubeXMC, a Minecraft server, and S3API, a relay for AI requests.",
    "work": "Projects I run",
    "cube.desc": "A Minecraft world for players to build in together.",
    "api.desc": "A relay that forwards requests to AI APIs.",
    "desk": "At my workbench",
    "intro": "I write backend services and frontend interfaces, and look after a community server.",
    "contact": "Get in touch",
    "role": "Developer",
    "cube.kind": "Minecraft server",
    "api.kind": "API relay",
    "paper.section": "Research",
    "paper.authors": "FZAoao; CubeX Maintenance Team, CubeX Research Institute",
    "paper.desc": "Who takes part in conversations, and who comes back? This study uses 366,196 public messages from CubeX to examine how in-game authority relates to player interaction and return.",
    "paper.read": "Read the paper",
    "paper.format": "English PDF, 23 pages"
  },
  "zh": {
    "a11y.skip": "跳到正文",
    "nav.about": "关于",
    "nav.projects": "项目",
    "hero.email": "联系我",
    "about.mottoV": "把事情做简单",
    "stack.title": "技术栈",
    "stack.node": "用 JavaScript 写服务端、接口、工具与自动化脚本。",
    "stack.python": "快速实现想法、处理数据、写实用小工具。",
    "stack.java": "结构化项目、应用开发与面向对象编程。",
    "stack.c": "理解底层逻辑、内存与贴近系统的思考方式。",
    "stack.csharp": "企业级应用、Unity 游戏与 .NET 生态。",
    "stack.rust": "内存安全的系统编程、高性能工具与并发。",
    "stack.vue": "网页界面、交互效果与前端应用。",
    "tools.title": "工具",
    "tools.vscode": "用于前端、脚本、Node.js 与日常快速开发。",
    "tools.idea": "用于 Java 项目、工程化开发与大型代码结构管理。",
    "footer.top": "回到顶部",
    "lead": "我运营 Minecraft 服务器 CubeXMC，也开发和维护 AI 接口中转服务 S3API。",
    "work": "我运营的项目",
    "cube.desc": "一个让玩家一起建造的 Minecraft 世界。",
    "api.desc": "连接 AI 接口，转发应用发出的请求。",
    "desk": "我的工作台",
    "intro": "我写后端服务和前端界面，也维护社区服务器。",
    "contact": "联系我",
    "role": "开发者",
    "cube.kind": "Minecraft 服务器",
    "api.kind": "API 中转",
    "paper.section": "论文",
    "paper.authors": "FZAoao；CubeX 研究院维护组",
    "paper.desc": "谁参与了社区对话，又有哪些玩家会回来？这项研究分析了 CubeX 的 366,196 条公开消息，考察游戏内权限与玩家互动、回访之间的关系。",
    "paper.read": "阅读论文",
    "paper.format": "英文 PDF，23 页"
  },
  "ja": {
    "a11y.skip": "本文へスキップ",
    "nav.about": "概要",
    "nav.projects": "作品",
    "hero.email": "連絡する",
    "about.mottoV": "シンプルに",
    "stack.title": "技術",
    "stack.node": "JavaScript でサーバ・API・ツール・自動化を作ります。",
    "stack.python": "素早い試作・データ処理・実用ツールに。",
    "stack.java": "構造化プロジェクト・アプリ開発・OOP に。",
    "stack.c": "低レイヤの論理・メモリ・システム寄りの思考に。",
    "stack.csharp": "業務アプリ・Unity ゲーム・.NET 生態系に。",
    "stack.rust": "メモリ安全なシステム開発・高速ツール・並行処理に。",
    "stack.vue": "Web 画面・インタラクション・フロントアプリに。",
    "tools.title": "道具",
    "tools.vscode": "フロント・スクリプト・Node.js・高速な試作の常用エディタ。",
    "tools.idea": "Java プロジェクト・大規模開発のための IDE。",
    "footer.top": "頂へ戻る",
    "lead": "Minecraft サーバーの CubeXMC と、AI API 中継サービスの S3API を運営しています。",
    "work": "運営しているプロジェクト",
    "cube.desc": "仲間と一緒に建築を楽しむ Minecraft の世界。",
    "api.desc": "アプリからのリクエストを AI API に転送する中継サービス。",
    "desk": "私の作業台",
    "intro": "バックエンドとフロントエンドを開発し、コミュニティサーバーを運営しています。",
    "contact": "お問い合わせ",
    "role": "開発者",
    "cube.kind": "Minecraft サーバー",
    "api.kind": "API 中継",
    "paper.section": "論文",
    "paper.authors": "FZAoao、CubeX 研究院メンテナンスチーム",
    "paper.desc": "誰が会話に参加し、誰が再びサーバーを訪れるのか。CubeX の公開メッセージ 366,196 件を分析し、ゲーム内の権限とプレイヤーの交流・再訪の関係を調べました。",
    "paper.read": "論文を読む",
    "paper.format": "英語 PDF、23 ページ"
  }
};
const root = document.documentElement;
const buttons = document.querySelectorAll('[data-lang]');
const themeButton = document.querySelector('[data-theme-toggle]');
const codes = { en: 'en', zh: 'zh-CN', ja: 'ja' };
const themeNames = { en: ['Switch to dark theme', 'Switch to light theme'], zh: ['切换深色模式', '切换浅色模式'], ja: ['ダークモードにする', 'ライトモードにする'] };
const title = { en: 'Developer & Creator', zh: '开发者', ja: '開発者' };
function readPreference(key) { try { return localStorage.getItem(key); } catch { return null; } }
function savePreference(key, value) { try { localStorage.setItem(key, value); } catch { /* The page also works without storage. */ } }
let lang = readPreference('site-lang-v2');
if (!Object.hasOwn(codes, lang)) lang = navigator.language?.split('-')[0];
if (!Object.hasOwn(codes, lang)) lang = 'en';
let theme = readPreference('site-theme');
if (theme !== 'light' && theme !== 'dark') theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
function display() {
  root.lang = codes[lang]; root.dataset.theme = theme;
  document.title = `FZAoao — ${title[lang]}`;
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = translations[lang][el.dataset.i18n];
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  themeButton.title = themeNames[lang][Number(theme === 'dark')];
  themeButton.setAttribute('aria-label', themeButton.title);
}
for (const button of buttons) button.addEventListener('click', () => { lang = button.dataset.lang; savePreference('site-lang-v2', lang); display(); });
themeButton.addEventListener('click', () => { theme = theme === 'light' ? 'dark' : 'light'; savePreference('site-theme', theme); display(); });
document.getElementById('year').textContent = new Date().getFullYear();
display(); root.classList.add('interactive');
