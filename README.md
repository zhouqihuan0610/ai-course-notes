# 人工智能导论课程笔记

这是一个无需构建、可直接部署到 GitHub Pages 的中文静态网站。

## 内容

- `index.html`：交互式网页版课程笔记和个人笔记工作台
- `styles.css`：页面样式与打印版式
- `app.js`：笔记编辑、本地保存、搜索、备份和页面交互
- `notes/artificial-intelligence-course.md`：可编辑、可导出的 Markdown 笔记
- 实践课一：从配置电脑开始，把 DeepSeek API Key 安全接入 Codex，并验证“你好”回复
- 实践课二：从注册 GitHub 开始，用 Codex 制作课程笔记并发布到 GitHub Pages

两节实践课同时包含在网页与可下载的 Markdown 笔记中。教程只使用占位符和环境变量名，不包含真实 API Key 或个人配置。

## 添加自己的笔记

1. 打开网页，在“个人笔记工作台”中点击“新建笔记”。
2. 填写标题、分类、标签和正文，然后点击“保存笔记”。
3. 笔记会自动保存在当前浏览器中，可以继续编辑、搜索、分类和删除。
4. 使用“导出 Markdown”生成可提交到仓库的笔记文件。
5. 使用“导出备份”保存 JSON 完整备份，换设备后可通过“导入备份”恢复。

个人笔记保存在浏览器 `localStorage` 中。GitHub Pages 是静态网站，不能自动把网页里新增的内容写回 GitHub 仓库；若要在不同设备间自动同步，需要使用数据库、云存储或带登录后台的服务。

## 在 GitHub Pages 发布

1. 在 GitHub 创建仓库，例如 `ai-course-notes`。
2. 把本目录全部文件推送到仓库的 `main` 分支。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. 选择 `main` 分支和 `/ (root)` 目录，然后保存。
6. 等待部署完成，网址通常是：

```text
https://<你的GitHub用户名>.github.io/ai-course-notes/
```

如果仓库名是 `<用户名>.github.io`，网站地址则是：

```text
https://<用户名>.github.io/
```
