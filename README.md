# Wenbo Xie (谢文博) · Academic Homepage

个人学术主页源码，部署于 GitHub Pages：<https://xwb2006.github.io>

## 目录结构

```text
xwb2006.github.io/
├── index.html          # 页面结构
├── styles.css          # 视觉样式（支持亮/暗色切换、移动端适配与打印模式）
├── app.js              # 交互渲染逻辑（中英切换、筛选、BibTeX 复制）
├── data.js             # 所有中英文内容配置（日常维护只需修改此文件）
├── assets/
│   └── avatar.jpeg     # 个人头像
├── .nojekyll           # 禁用 Jekyll 构建，确保纯静态秒级部署
└── README.md
```

## 日常如何维护

1. **修改个人信息、经历、动态**：直接编辑 `data.js` 对应字段即可。
2. **添加新发表的论文（自动支持作者高亮、摘要展开、BibTeX 一键复制）**：
   打开 `data.js`，在 `publications.items` 数组中添加一条论文对象（文件内已留好完整注释示例）。
3. **添加 Google Scholar / ORCID / CV PDF 链接**：
   将简历 PDF 放入 `assets/cv.pdf`，然后在 `data.js` 的 `profile.links` 中取消注释对应条目即可。

## 本地预览

在项目目录中运行：

```bash
python -m http.server 8080
```

然后访问 <http://localhost:8080> 即可预览。
