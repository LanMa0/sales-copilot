# Sales Copilot

面向销售人员的纯前端销售副驾驶，第一阶段内置车险话术。支持客户异议识别、销售教练、话术 CRUD、历史记录、OCR 导入、语音输入与播报，以及 OpenAI / Gemini / DeepSeek 配置。

## 本地运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

## GitHub Pages

项目已包含 `.github/workflows/deploy.yml`。推送到 GitHub 的 `main` 分支后，在仓库 `Settings → Pages → Source` 中选择 `GitHub Actions`。路由使用 `HashRouter`，刷新子页面不会 404。

## 数据与 API Key

知识库、最近 1000 条分析记录及 API 配置保存在当前浏览器 `localStorage`。纯前端应用无法真正隐藏 API Key；公开部署时不要在代码中写死共享密钥。默认“本地”引擎无需任何 Key 即可工作。

OCR 在浏览器本地运行，首次识别需要加载中文识别模型。默认知识库已经人工录入并保留了两张原始图片的完整文字内容。
