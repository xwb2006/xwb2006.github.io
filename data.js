/**
 * Academic Homepage Configuration (Bilingual: EN / ZH)
 * ----------------------------------------------------
 * All personal info, research projects, publications, education, awards,
 * skills, and campus activities live in this single file.
 *
 * To add a new paper later, simply add an object to `publications.items`
 * (see the commented example below) — author highlighting, venue badges,
 * abstract toggle, and one-click BibTeX copy work automatically.
 */

window.SITE_DATA = {
  meta: {
    defaultLang: "en", // "en" or "zh"
    lastUpdated: {
      en: "December 2026",
      zh: "2026 年 12 月"
    }
  },

  ui: {
    nav: {
      about: { en: "About", zh: "简介" },
      news: { en: "News", zh: "动态" },
      research: { en: "Research", zh: "科研与项目" },
      publications: { en: "Publications", zh: "论文" },
      education: { en: "Education", zh: "教育" },
      honors: { en: "Honors", zh: "荣誉" },
      skills: { en: "Skills", zh: "技能" },
      activities: { en: "Activities", zh: "校园" }
    },
    headings: {
      about: { en: "About Me", zh: "个人简介" },
      interests: { en: "Research Interests", zh: "研究兴趣" },
      news: { en: "News & Highlights", zh: "近期动态" },
      research: { en: "Research & Projects", zh: "科研与项目经历" },
      publications: { en: "Publications & Preprints", zh: "学术论文与预印本" },
      education: { en: "Education", zh: "教育背景" },
      honors: { en: "Honors & Awards", zh: "荣誉奖项" },
      skills: { en: "Technical Skills", zh: "专业技能" },
      activities: { en: "Campus Leadership & Activities", zh: "校园经历" }
    },
    buttons: {
      copyEmail: { en: "Copy Email", zh: "复制邮箱" },
      emailCopied: { en: "Email copied to clipboard", zh: "邮箱已复制到剪贴板" },
      bibtexCopied: { en: "BibTeX copied to clipboard", zh: "BibTeX 已复制到剪贴板" },
      copyBibtex: { en: "Copy BibTeX", zh: "复制 BibTeX" },
      bibtex: { en: "BibTeX", zh: "BibTeX" },
      abstract: { en: "Abstract", zh: "摘要" },
      paper: { en: "Paper", zh: "论文" },
      arxiv: { en: "arXiv", zh: "arXiv" },
      code: { en: "Code", zh: "代码" },
      project: { en: "Project", zh: "主页" },
      slides: { en: "Slides", zh: "幻灯片" },
      cv: { en: "Download CV", zh: "下载简历" },
      showAllNews: { en: "Show all", zh: "展开全部" },
      showLessNews: { en: "Show less", zh: "收起" },
      all: { en: "All", zh: "全部" }
    },
    footer: {
      en: "Built with clean static HTML/CSS/JS",
      zh: "基于纯静态 HTML/CSS/JS 构建"
    }
  },

  profile: {
    name: {
      en: "Wenbo Xie",
      zh: "谢文博"
    },
    altName: {
      en: "谢文博",
      zh: "Wenbo Xie"
    },
    avatar: "assets/avatar.jpeg?v=2",
    role: {
      en: "B.Eng. Student in Artificial Intelligence (2024 Cohort)",
      zh: "人工智能专业 2024 级本科生"
    },
    affiliation: {
      en: "Renmin University of China",
      zh: "中国人民大学"
    },
    lab: {
      en: "Undergraduate Researcher, Gaoling School of AI",
      zh: "高瓴人工智能学院 · 本科科研成员"
    },
    location: {
      en: "Beijing, China",
      zh: "中国 · 北京"
    },
    seeking: {
      en: "Interests: Machine Learning · LLM Agents · AI Data & Evaluation · AI Product",
      zh: "求职与合作方向：机器学习 · 大模型 Agent · AI 数据与评测 · AI 产品"
    },
    email: "xwb20060920@outlook.com",
    links: [
      {
        id: "github",
        label: { en: "GitHub", zh: "GitHub" },
        url: "https://github.com/xwb2006",
        icon: "github"
      },
      {
        id: "research-portfolio",
        label: { en: "Research Portfolio", zh: "研究作品集" },
        url: "https://xwb2006.github.io/research/",
        icon: "portfolio"
      }
      // 以后有链接时取消下面注释即可自动显示：
      // {
      //   id: "scholar",
      //   label: { en: "Google Scholar", zh: "Google Scholar" },
      //   url: "https://scholar.google.com/citations?user=YOUR_ID",
      //   icon: "scholar"
      // },
      // {
      //   id: "orcid",
      //   label: { en: "ORCID", zh: "ORCID" },
      //   url: "https://orcid.org/0000-0000-0000-0000",
      //   icon: "orcid"
      // },
      // {
      //   id: "cv",
      //   label: { en: "CV (PDF)", zh: "个人简历" },
      //   url: "assets/cv.pdf",
      //   icon: "cv"
      // }
    ]
  },

  about: {
    paragraphs: {
      en: [
        "Undergraduate student in <strong>Artificial Intelligence</strong> (2024 Cohort) at <strong>Renmin University of China (RUC)</strong>; undergraduate researcher in <strong>Assoc. Prof. Yankai Lin's</strong> group at the <strong>Gaoling School of Artificial Intelligence (GSAI)</strong> since November 2025.",
        "Current research focuses on <strong>LLM Agents</strong>—covering memory lifecycle management, dependency repair under incomplete provenance, experience memory calibration with prefix-cache hierarchical routing, and rigorous evaluation & data auditing for interactive agent training environments.",
        "Work spans algorithmic foundations, data evaluation engineering, and interdisciplinary applications including mathematical modeling and <strong>AI for X (AI4X)</strong>. Open to <strong>research collaborations</strong> and <strong>internships</strong> in Machine Learning, AI Data & Evaluation Engineering, and AI Product."
      ],
      zh: [
        "<strong>中国人民大学人工智能专业</strong> 2024 级本科生。2025 年 11 月起加入<strong>高瓴人工智能学院林衍凯副教授</strong>科研团队担任课题组成员，开展大模型与智能体方向本科科研。",
        "研究聚焦 <strong>LLM Agent（大语言模型智能体）</strong>，涵盖 Agent 记忆生命周期管理与不完整依赖修复、面向交互式工具调用环境的经验记忆校准与前缀缓存分层路由，以及交互式训练环境的准入审查、验证器（Verifier/Oracle）契约与盲化数据审计。",
        "注重算法理论、数据评测工程与跨学科场景的落地结合（涵盖数学建模优化与 <strong>AI+跨学科（AI4X）</strong>探索）；欢迎<strong>机器学习、AI 数据与评测训练、AI 产品</strong>等方向的科研交流与实习机会。"
      ]
    },
    interests: [
      { en: "LLM Agents & Memory Systems", zh: "大模型 Agent 与记忆系统" },
      { en: "Prefix-Cache Routing & Calibration", zh: "经验校准与前缀缓存路由" },
      { en: "Agent Evaluation & Data Auditing", zh: "交互式评测与数据审计" },
      { en: "Machine Learning & Statistical Modeling", zh: "机器学习与统计建模" },
      { en: "Multimodal AI4X", zh: "多模态融合与 AI+跨学科" }
    ]
  },

  news: [
    {
      date: "2026.09",
      en: "Elected <strong>President of the AI Study Association</strong> at RUC, organizing ~10 AI tech outreach talks and recruiting nearly 400 new members across 2025–2026.",
      zh: "担任中国人民大学<strong>人工智能研学社社长</strong>，2026 年统筹组织近 10 场 AI 技术科普讲座，两届招新累计吸引近 400 名成员。"
    },
    {
      date: "2025.11",
      en: "Joined <strong>Assoc. Prof. Yankai Lin's</strong> research group at the Gaoling School of Artificial Intelligence, RUC, focusing on LLM Agent memory systems and interactive evaluation.",
      zh: "加入中国人民大学高瓴人工智能学院<strong>林衍凯副教授</strong>科研团队，开展 LLM Agent 记忆系统与交互式评测研究。"
    },
    {
      date: "2025.11",
      en: "Awarded the <strong>National Endeavor Scholarship</strong> and the <strong>\"Kweichow Moutai · Pillars of the Nation\" Talent Scholarship</strong>.",
      zh: "荣获 2025 年<strong>国家励志奖学金</strong>及<strong>“中国茅台·国之栋梁”本硕博优才计划奖学金</strong>。"
    },
    {
      date: "2025.09",
      en: "Won <strong>Beijing Second Prize</strong> in the 2025 Contemporary Undergraduate Mathematical Contest in Modeling (CUMCM).",
      zh: "获 2025 年<strong>全国大学生数学建模竞赛（高教社杯）北京市二等奖</strong>。"
    },
    {
      date: "2025.05",
      en: "Awarded <strong>Meritorious Winner (M Award)</strong> in the 2025 Interdisciplinary / Mathematical Contest in Modeling (MCM/ICM).",
      zh: "获 2025 年<strong>美国大学生数学建模竞赛（MCM/ICM）M 奖</strong>（Meritorious Winner）。"
    },
    {
      date: "2024.11",
      en: "Became Project Lead of <strong>AI4PSYC</strong> at Mingli College Innovation Lab, exploring NLP and multimodal fusion for objective psychological assessment.",
      zh: "担任明理书院创新实验室 <strong>AI4PSYC</strong> 项目负责人，探索自然语言处理与多模态融合在心理测评客观化中的应用。"
    }
  ],

  research: {
    categories: [
      { id: "all", label: { en: "All", zh: "全部" } },
      { id: "agent", label: { en: "LLM & Agents", zh: "大模型与 Agent" } },
      { id: "modeling", label: { en: "ML & Modeling", zh: "机器学习与建模" } },
      { id: "multimodal", label: { en: "AI4PSYC / Multimodal", zh: "AI+心理学 / 多模态" } }
    ],
    items: [
      {
        id: "gsai-agent-research",
        category: "agent",
        period: { en: "2025.11 – Present", zh: "2025.11 - 至今" },
        org: {
          en: "Gaoling School of Artificial Intelligence, RUC · Assoc. Prof. Yankai Lin's Group",
          zh: "高瓴人工智能学院 · 林衍凯副教授科研团队"
        },
        role: { en: "Undergraduate Researcher", zh: "课题组成员" },
        title: {
          en: "LLM Agent Memory Systems, Prefix-Cache Routing & Interactive Environment Auditing",
          zh: "大模型 Agent 记忆生命周期、前缀缓存分层路由与交互式环境审计"
        },
        badge: { en: "Ongoing Research", zh: "科研进行中" },
        metrics: [
          { en: "AppWorld Benchmark", zh: "AppWorld 工具调用环境" },
          { en: "Zero-Leakage Splits", zh: "零泄漏验证分区" },
          { en: "Verifier / Oracle Contracts", zh: "Verifier/Oracle 契约审计" }
        ],
        tracks: [
          {
            name: {
              en: "Agent Memory Lifecycle & Dependency Repair",
              zh: "Agent 记忆生命周期与依赖修复"
            },
            desc: {
              en: "Investigated stale memory reuse and error propagation after upstream source updates. Studied failure diagnosis, selective auditing, and budget-constrained repair mechanisms under incomplete dependency graphs (missing links, spurious edges, and version mismatches), and assisted in building an offline multi-strategy comparative evaluation framework.",
              zh: "聚焦来源更新后过时记忆复用与错误传播问题，研究不完整依赖（漏记、误连、版本错配）下的失效诊断、选择性审计与预算受限修复机制，协助搭建离线多策略对照评测框架。"
            }
          },
          {
            name: {
              en: "Experience Memory Calibration & Prefix-Cache Hierarchical Routing",
              zh: "经验记忆校准与前缀缓存分层路由"
            },
            desc: {
              en: "Targeted the AppWorld interactive tool-use benchmark to study experience coverage stratification, zero-data public feature routing, cross-model calibration, and positional effects in a \"shared core prefix + dynamic suffix retrieval\" architecture. Built zero-leakage validation partitions and a cost–effectiveness evaluation suite.",
              zh: "面向 AppWorld 工具调用环境，研究经验覆盖分层、零数据公开特征路由、跨模型校准及“核心共享前缀 + 动态后缀检索”位置效应，构建零泄漏验证分区与成本—效果评测体系。"
            }
          },
          {
            name: {
              en: "Interactive Training Environment Admission & Data Auditing",
              zh: "交互式训练环境准入与数据审计"
            },
            desc: {
              en: "Addressed cross-model and cross-framework selection bias and capability blind-spot hypotheses. Contributed to task specifications, Verifier/Oracle contracts, container image review standards, and blinded audit dictionaries, and helped design cross-model controlled experiments.",
              zh: "围绕跨模型、跨框架筛选偏差与能力盲区假设，参与制定任务规格、验证器（Verifier/Oracle）契约及容器镜像审查标准与盲化审计字典，协助设计跨模型对照实验方案。"
            }
          }
        ],
        tags: ["LLM Agents", "Memory Repair", "Prefix Caching", "AppWorld", "Verifier Auditing", "Docker"]
      },
      {
        id: "cumcm-2025",
        category: "modeling",
        period: { en: "2025.09", zh: "2025.09" },
        org: {
          en: "2025 CUMCM (Higher Education Press Cup)",
          zh: "高教社杯 · 2025 年全国大学生数学建模竞赛"
        },
        role: { en: "Lead Programmer & Co-Modeler", zh: "编程手 · 辅助建模" },
        title: {
          en: "Risk-Minimizing Clinical Timing Optimization & Imbalanced Anomaly Detection",
          zh: "面向无创产前检测的非线性风险最小化时点优化与不平衡异常检测"
        },
        badge: { en: "Beijing 2nd Prize", zh: "北京市二等奖" },
        metrics: [
          { en: "GAMM R² = 0.844", zh: "GAMM R² = 0.844" },
          { en: "MC σ = 0.2 wk", zh: "蒙特卡洛 σ = 0.2 周" },
          { en: "ROC-AUC = 0.7974", zh: "ROC-AUC = 0.7974" },
          { en: "Recall 90.10%", zh: "召回率 90.10%" }
        ],
        tracks: [
          {
            name: {
              en: "Nonlinear Modeling & Risk-Minimizing Breakpoint Search",
              zh: "特征筛选、非线性建模与鲁棒性验证"
            },
            desc: {
              en: "Cleaned and Z-score standardized 976 NIPT clinical records; upgraded from multiple linear regression (R² = 0.335, p < 0.001) to a 100-tree Random Forest (test R² = 0.5642, MSE = 0.4692). Designed risk-minimizing breakpoint search for multi-tier BMI stratification and solved optimal testing windows via GAMM (R² raised from 0.794 to 0.844 with multi-factor interactions; 1,000 Monte Carlo runs under ±2.0% noise yielded timing SD of just 0.2 weeks).",
              zh: "面向无创产前基因检测临床时点决策，完成 976 条样本清洗与 Z-score 标准化；从多元线性回归（R² = 0.335, p < 0.001）升级至 100 棵树随机森林（测试集 R² = 0.5642, MSE = 0.4692）。设计风险最小化断点搜索实现多级 BMI 分组并构建 GAMM 求解最优窗口，引入多因素交互后 R² 由 0.794 升至 0.844，经 1,000 次 ±2.0% 误差蒙特卡洛模拟时点标准差仅 0.2 周。"
            }
          },
          {
            name: {
              en: "Imbalanced Anomaly Detection & Automated Python Pipeline",
              zh: "不平衡异常检测与工程自动化流水线"
            },
            desc: {
              en: "Handled severe class imbalance (11% anomalies, 67/605) via SMOTE oversampling to 1:1 (674 samples). Combined significance filtering, Logistic Regression (ROC-AUC = 0.7974), and PR-curve threshold tuning (0.31) to achieve 90.10% Recall and 63.64% Precision. Packaged an end-to-end Python pipeline covering preprocessing, modeling, error simulation, and visualization.",
              zh: "针对异常仅占 11%（67/605）的不平衡样本，使用 SMOTE 过采样至 1:1（674 条），结合显著性筛选与 Logistic 回归（ROC-AUC = 0.7974），通过 PR 曲线将阈值调至 0.31，实现 Recall 90.10%、Precision 63.64%。构建覆盖清洗、建模、误差模拟与可视化的 Python 自动化流水线。"
            }
          }
        ],
        tags: ["Python", "GAMM", "Random Forest", "SMOTE", "Monte Carlo", "Scikit-learn"]
      },
      {
        id: "ai4psyc",
        category: "multimodal",
        period: { en: "2024.11 – 2025.09", zh: "2024.11 - 2025.09" },
        org: {
          en: "Mingli College Innovation Lab, RUC · AI4PSYC",
          zh: "中国人民大学明理书院创新实验室 · AI4PSYC"
        },
        role: { en: "Project Lead", zh: "项目负责人" },
        title: {
          en: "Objective AI-Driven Psychological Assessment & Multimodal Fusion Framework",
          zh: "AI 驱动的心理测评客观化流程与多模态心理数据融合分析框架"
        },
        badge: { en: "Interdisciplinary Lead", zh: "跨学科项目负责" },
        metrics: [
          { en: "Text + Audio + Physio", zh: "文本 + 语音 + 生理信号" },
          { en: "End-to-End Pipeline", zh: "端到端研究框架" }
        ],
        tracks: [
          {
            name: {
              en: "NLP Representation for Objective Psychological Assessment",
              zh: "AI 驱动心理测评客观化方案与 NLP 建模"
            },
            desc: {
              en: "Addressed high subjectivity in traditional psychological assessments by leading an interdisciplinary AI + Psychology team to design an end-to-end \"Questionnaire/Interview → Text Representation → Model Evaluation\" pipeline, leveraging pretrained language models to convert open-ended text into interpretable quantitative indicators.",
              zh: "针对传统心理测评主观性强等痛点，主导 AI + 心理学跨学科团队调研需求，设计“问卷/访谈采集 → 文本表征量化 → 模型评估”端到端研究框架，结合预训练语言模型对开放文本进行表征学习与标签量化，推动主观信息向可解释客观指标转化。"
            }
          },
          {
            name: {
              en: "Multimodal Data Governance & Cross-Modal Attention Fusion",
              zh: "多模态数据治理与跨模态融合设计"
            },
            desc: {
              en: "Established data collection, cleaning, and training specifications across text, speech, and physiological signals. Explored cross-modal attention fusion and feature alignment for psychological state recognition while unifying experimental design and quantitative evaluation protocols across disciplines.",
              zh: "围绕文本、语音及生理信号多源数据，主导制定采集清洗规范与训练流程，探索跨模态注意力融合与特征对齐在心理状态识别中的建模路径，并统筹跨专业排期、技术评审与量化评估口径统一。"
            }
          }
        ],
        tags: ["NLP", "Pretrained LMs", "Multimodal Fusion", "Cross-Modal Attention", "AI4PSYC"]
      }
    ]
  },

  publications: {
    highlightAuthors: ["Wenbo Xie", "谢文博"],
    emptyNotice: {
      title: {
        en: "Manuscripts & Working Papers in Preparation",
        zh: "学术论文与预印本正在撰写与推进中"
      },
      desc: {
        en: "Currently working on research manuscripts covering LLM Agent memory lifecycle & dependency repair, prefix-cache hierarchical routing, and interactive agent evaluation auditing at GSAI, RUC. Updates with arXiv links, code repositories, and BibTeX entries will appear here soon.",
        zh: "目前正在高瓴人工智能学院开展大模型 Agent 记忆生命周期与依赖修复、前缀缓存分层路由及交互式环境评测审计等方向研究，相关预印本、代码仓库与 BibTeX 引用信息将在投稿/公开后第一时间更新。"
      }
    },
    items: [
      /*
       * 【后续添加论文示例】直接取消注释并填入真实论文信息，页面会自动渲染：
       * - 作者列表中自动加粗你的姓名（Wenbo Xie / 谢文博）
       * - 会议/期刊徽章 + 论文 / arXiv / 代码 / 项目主页按钮
       * - 摘要展开/折叠 + 一键复制 BibTeX
       *
      {
        id: "xie2026agentmemory",
        year: 2026,
        title: "Selective Auditing and Budget-Constrained Dependency Repair for LLM Agent Memory",
        authors: ["Wenbo Xie", "Co-Author A", "Yankai Lin"],
        venue: { en: "Preprint / Under Review", zh: "预印本 / 在投" },
        venueTag: "Preprint 2026",
        abstract: {
          en: "Concise abstract of your paper...",
          zh: "论文简要中文摘要……"
        },
        links: {
          paper: "https://arxiv.org/pdf/xxxx.xxxxx",
          arxiv: "https://arxiv.org/abs/xxxx.xxxxx",
          code: "https://github.com/xwb2006/your-repo",
          project: ""
        },
        bibtex: `@article{xie2026agentmemory,
  title   = {Selective Auditing and Budget-Constrained Dependency Repair for LLM Agent Memory},
  author  = {Xie, Wenbo and Co-Author, A and Lin, Yankai},
  journal = {arXiv preprint arXiv:26xx.xxxxx},
  year    = {2026}
}`
      }
      */
    ]
  },

  education: [
    {
      school: {
        en: "Renmin University of China (RUC)",
        zh: "中国人民大学"
      },
      degree: {
        en: "B.Eng. in Artificial Intelligence (2024 Cohort)",
        zh: "人工智能 · 工学学士（2024 级）"
      },
      period: "2024.09 – 2028.06",
      location: { en: "Beijing, China", zh: "北京" },
      coursesLabel: { en: "Core Coursework", zh: "主修核心课程" },
      courses: [
        { en: "Machine Learning", zh: "机器学习" },
        { en: "Deep Learning", zh: "深度学习" },
        { en: "Reinforcement Learning", zh: "强化学习" },
        { en: "Natural Language Processing", zh: "自然语言处理" },
        { en: "Data Structures & Algorithms", zh: "数据结构与算法" },
        { en: "Probability & Mathematical Statistics", zh: "概率论与数理统计" }
      ]
    }
  ],

  honors: [
    {
      year: "2025",
      category: { en: "Scholarship", zh: "奖学金" },
      title: {
        en: "National Endeavor Scholarship",
        zh: "国家励志奖学金"
      },
      org: { en: "Ministry of Education of China", zh: "中华人民共和国教育部" }
    },
    {
      year: "2025",
      category: { en: "Scholarship", zh: "奖学金" },
      title: {
        en: "\"Kweichow Moutai · Pillars of the Nation\" Outstanding Talent Scholarship",
        zh: "“中国茅台·国之栋梁”本硕博优才计划奖学金"
      },
      org: { en: "China Youth Development Foundation / RUC", zh: "优才计划专项奖学金" }
    },
    {
      year: "2025",
      category: { en: "Competition", zh: "学科竞赛" },
      title: {
        en: "Meritorious Winner (M Award), MCM/ICM",
        zh: "美国大学生数学建模竞赛（MCM/ICM）M 奖"
      },
      org: { en: "COMAP", zh: "COMAP" }
    },
    {
      year: "2025",
      category: { en: "Competition", zh: "学科竞赛" },
      title: {
        en: "Beijing Second Prize, CUMCM",
        zh: "全国大学生数学建模竞赛北京市二等奖"
      },
      org: { en: "CSIAM", zh: "中国工业与应用数学学会" }
    },
    {
      year: "2025",
      category: { en: "University", zh: "校级荣誉" },
      title: {
        en: "University Merit Student & Outstanding Student Organization Leader",
        zh: "中国人民大学校级三好学生 · 优秀社团负责人"
      },
      org: { en: "Renmin University of China", zh: "中国人民大学" }
    }
  ],

  skills: [
    {
      title: {
        en: "AI Theory & LLM / Agent Paradigms",
        zh: "AI 核心理论与大模型 / Agent"
      },
      summary: {
        en: "Solid foundations in ML, DL, and RL; familiar with CNN, RNN, Transformer architectures, LLM fine-tuning/inference, agent memory management, prefix-cache hierarchical routing, and Verifier/Oracle evaluation.",
        zh: "扎实掌握机器学习、深度学习与强化学习理论，熟悉 CNN/RNN/Transformer 架构；深入理解 LLM 微调推理与交互式 Agent 范式，熟悉记忆管理、前缀缓存分层路由及 Verifier/Oracle 评测机制。"
      },
      tags: ["Transformer", "LLM Agents", "RL", "Memory Systems", "Verifier / Oracle"]
    },
    {
      title: {
        en: "Algorithmic & Deep Learning Engineering",
        zh: "算法工程与深度学习框架"
      },
      summary: {
        en: "Strong data structures & algorithms foundation; proficient in modular Python development for end-to-end modeling, feature engineering, hyperparameter tuning, and paper reproduction.",
        zh: "具备扎实的数据结构与算法基础，熟练使用 Python 模块化开发，能够独立完成模型搭建、特征工程、超参调优与论文复现。"
      },
      tags: ["Python", "PyTorch", "Scikit-learn", "NumPy", "Pandas", "Matplotlib / Seaborn"]
    },
    {
      title: {
        en: "Data Governance, Auditing & Evaluation",
        zh: "AI 数据治理、质量审计与评测工程"
      },
      summary: {
        en: "Experienced in text/multimodal cleaning, imbalanced learning (SMOTE), validity auditing, zero-leakage partitioning, badcase attribution, robustness testing, and reproducible Linux/Docker batch evaluation.",
        zh: "熟悉文本及多模态清洗、不平衡样本处理（SMOTE）、样本有效性审计与状态字典制定，具备零泄漏分区、Badcase 归因、鲁棒性检验及 Linux / Docker 固定镜像批量复测能力。"
      },
      tags: ["Linux", "Docker", "SMOTE", "Zero-Leakage Eval", "Badcase Analysis"]
    },
    {
      title: {
        en: "Collaboration & AI Product Execution",
        zh: "研发协作与 AI 产品落地"
      },
      summary: {
        en: "Proficient in Git, Feishu Projects, and Yuque; skilled at problem decomposition, evaluation rubric design, and interdisciplinary technical proposals bridging algorithms, data, and product delivery.",
        zh: "熟练使用 Git、飞书项目与语雀；具备面向 AI 场景的痛点拆解、需求与评测口径定义及跨学科方案撰写能力，高效衔接算法、数据与产品落地。"
      },
      tags: ["Git", "Feishu", "Yuque", "Eval Rubrics", "Technical Writing"]
    }
  ],

  activities: [
    {
      org: { en: "AI Study Association, RUC", zh: "中国人民大学 · 人工智能研学社" },
      role: { en: "President", zh: "社长" },
      period: { en: "2026.09 – Present", zh: "2026.09 - 至今" },
      bullets: {
        en: [
          "Led annual strategy, cross-department operations, and project review workflows across the student organization.",
          "Directed the 2025 and 2026 campus-wide \"Hundred Clubs\" recruitment campaigns, attracting nearly 400 new members.",
          "Organized ~10 AI science outreach talks in 2026, managing topic curation, speaker invitations, and event execution."
        ],
        zh: [
          "全面负责社团年度规划、日常运转与跨部门协作，完善活动立项、进度追踪与复盘机制。",
          "主导策划并落地 2025、2026 两届“百团大战”招新活动，累计吸引近 400 名新成员加入。",
          "2026 年统筹组织近 10 场 AI 技术科普讲座，全流程负责需求调研、嘉宾对接与现场执行。"
        ]
      }
    },
    {
      org: { en: "Xingyuekong Astronomy Society, RUC", zh: "中国人民大学 · 星月空天文社" },
      role: { en: "Core Member", zh: "核心骨干" },
      period: { en: "2024.11 – Present", zh: "2024.11 - 至今" },
      bullets: {
        en: [
          "Co-organized 2 outdoor stargazing expeditions in Mentougou and multiple on-campus telescope observation nights, handling logistics and astronomy outreach.",
          "Planned event workflows and multi-channel promotions for flagship activities such as the society's anniversary celebration."
        ],
        zh: [
          "参与策划并执行 2 次门头沟野外观星及多次校内观测活动，负责秩序维护、住宿交通协调及天文科普讲解。",
          "负责社团周年庆等品牌活动的流程规划与多渠道宣传推广，助力纳新与社群活跃。"
        ]
      }
    }
  ]
};
