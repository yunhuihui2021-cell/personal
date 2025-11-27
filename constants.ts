import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "周运徽",
  title: "资深前端开发工程师 | 11年经验",
  summary: "拥有11年前端开发经验的资深工程师，具备极客精神与卓越的技术架构能力。轻度代码洁癖，追求极致的代码质量与开发效率。精通 Vue 生态与前端工程化（Vite/Webpack），在微前端（Qiankun）架构落地、企业级组件库建设及复杂业务系统（SaaS、医疗、工作流）开发方面有深厚积累。擅长推动技术团队的框架演进，具备丰富的团队管理、绩效评估及技术指导经验，善于沟通与分享。",
  contact: {
    phone: "156-5514-0883",
    location: "安徽·合肥",
    experience: "11年工作经验",
    github: "github.com/yhZhouYh"
  },
  skills: [
    {
      category: "架构与工程化",
      items: ["Micro-frontends (Qiankun)", "Webpack/Vite", "Monorepo", "CI/CD Pipeline", "Unplugin Development"]
    },
    {
      category: "技术栈",
      items: ["Vue 2/3 Source Code", "TypeScript", "Pinia/Vuex", "RxJS", "TailwindCSS/UnoCSS", "Node.js (Puppeteer)"]
    },
    {
      category: "多端开发",
      items: ["UniApp", "WeChat Mini-program", "H5 Hybrid", "Responsive Layouts", "Mobile Performance Optimization"]
    },
    {
      category: "综合能力",
      items: ["团队管理与建设", "技术评审 (Code Review)", "架构设计", "性能优化", "敏捷开发"]
    }
  ],
  workHistory: [
    {
      company: "合肥微讯",
      role: "前端开发工程师 (核心骨干)",
      period: "2023.03 - 至今",
      description: [
        "负责核心工作流业务系统的开发与重构，优化现有系统架构，显著提升了系统的稳定性与运行效率。",
        "设计并实现后端配置式开发模块（Low-code思路），通过JSON配置驱动界面生成，大幅提升了业务迭代的灵活性与可维护性。",
        "主导业务组件库的封装与开发，设计高效的复用组件，统一UI规范，将前端开发效率提升约30%。"
      ]
    },
    {
      company: "ZOOM",
      role: "前端开发工程师",
      period: "2022.05 - 2023.02",
      description: [
        "负责全球化SaaS管理后台的业务开发，严格遵循国际化标准，编写高质量、可维护的业务代码。",
        "负责客户端相关核心组件的维护与优化，解决复杂交互场景下的性能瓶颈。",
        "封装易用性组件，推行模块化开发模式，有效降低了业务模块间的耦合度。"
      ]
    },
    {
      company: "卫宁健康",
      role: "前端开发组长",
      period: "2019.09 - 2022.05",
      description: [
        "担任住院项目前端负责人，负责组员绩效评定、任务分配及日常技术会议，定期组织代码评审与技术分享会。",
        "主导“住院护士站”项目的微前端架构升级（基于Qiankun），成功集成临床、执行、护理等多个业务子系统，实现巨石应用的解耦。",
        "负责项目架构优化与通用基础设施建设，开发了本地调试插件与资源集成工具，解决了跨团队协作的痛点。"
      ]
    },
    {
      company: "时光流影 (TimeFace)",
      role: "Web前端 / 移动端组长",
      period: "2015.07 - 2019.09",
      description: [
        "负责公司活动运营平台的搭建与维护，主导PC端与移动端核心业务的开发工作。",
        "构建微信生态开发流程，主导H5相关通用应用的架构设计与构建。",
        "担任移动端开发组长，带领团队完成多款高流量H5产品及混合应用的交付。"
      ]
    }
  ],
  projects: [
    {
      name: "标品后管与零售小程序体系",
      role: "架构设计 / 核心开发",
      period: "2023.08 - 2023.12",
      techStack: ["Vue3", "TypeScript", "Pinia", "UniApp", "Ant Design"],
      description: "一套服务于咖啡、茶饮及零售行业的SaaS后台管理系统及配套C端小程序。",
      achievements: [
        "封装通用业务组件（表格、弹窗）及自定义Hooks/指令，大幅减少重复代码。",
        "基于 Unplugin 开发 Ant Design Icon 按需加载插件，优化打包体积，提升加载速度。",
        "编写小程序 CI/CD 插件 (mini-ci)，实现了一键构建与上传版本，自动化发布流程。"
      ]
    },
    {
      name: "CCI 客服管理系统",
      role: "前端负责人",
      period: "2022.05 - 2023.02",
      techStack: ["Vue全家桶", "Puppeteer", "Unplugin"],
      description: "集成于公司管理平台的子系统，用于管理客服界面配置及功能监控。",
      achievements: [
        "利用 Puppeteer 实现本地自动化登录验证，解决了微前端环境下的本地调试鉴权难题。",
        "基于 Unplugin 实现 Icon 组件的自动化引入，提升了开发体验。"
      ]
    },
    {
      name: "微前端住院护士站",
      role: "技术负责人",
      period: "2020.03 - 2022.05",
      techStack: ["Qiankun", "Vue", "Webpack", "Micro-frontend"],
      description: "基于乾坤微前端框架的大型医疗信息系统，集成物品、临床、执行、记录等多个业务模块。",
      achievements: [
        "设计主应用与子应用的通信机制与资源共享策略，开发 `ipt-utils` 调试工具。",
        "解决跨团队开发中的样式隔离与依赖冲突问题，统一了前端工程规范。"
      ]
    },
    {
      name: "时代书房 / H5小说阅读器",
      role: "核心开发者",
      period: "2018.05 - 2018.08",
      techStack: ["Vue", "CSS3 Columns", "H5 Pay"],
      description: "基于Vue全家桶的高性能H5阅读器，支持复杂排版与交互。",
      achievements: [
        "使用 CSS3 Columns 多栏布局实现流畅的仿真翻页效果，支持字号/颜色/背景的高度自定义。",
        "集成了微信与支付宝支付功能，实现了阅读进度的本地与云端同步。"
      ]
    },
    {
      name: "照片书预览系统",
      role: "前端开发",
      period: "2017.01 - 2017.03",
      techStack: ["Vue", "Turn.js", "Image Processing"],
      description: "移动端个性化照片书编辑与预览项目。",
      achievements: [
        "基于 Turn.js 实现逼真的3D翻书动效。",
        "实现了图片上传、裁剪、编辑及实时预览功能，优化了移动端的大图渲染性能。"
      ]
    }
  ],
  education: [
    {
      school: "巢湖学院",
      degree: "本科",
      major: "计算机科学与技术",
      period: "2009 - 2013"
    }
  ],
  certificates: [
    "大学英语六级 (CET-6) - 能够熟练阅读英文技术文档"
  ]
};