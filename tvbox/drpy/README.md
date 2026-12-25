# TVBox drpy2 / QuickJS 演示源

本目录用于跑通 **TVBox 加载 GitHub 公开 JS 源** 的完整流程，所有视频均为公开合法的测试流（Mux / Apple / W3Schools / Video.js / W3C）。

## 订阅地址

```text
https://raw.githubusercontent.com/yangxiaoge/tvbox_cust/master/tvbox/drpy/index.json
```

> 若电视端直连 GitHub 较慢，可加上代理前缀（如 `https://ghfast.top/`）。

## 目录说明

- `index.json`：TVBox 订阅配置，同时包含两个演示站点：
  - `演示源(drpy2)`：标准 `drpy2` 规则引擎（`libs/drpy2.min.js` + `js/demo_drpy.js`）
  - `演示源(QuickJS原生)`：零外部依赖的 FongMi/TV 原生 QuickJS ES Module 源（`demo_qjs.js`）
- `catalog.json`：演示片单数据（5 部公开测试影片，含 HLS 与 MP4 线路）
- `libs/`、`js/模板.js`：自 `hjdhnx/dr_py` 同步的 `drpy2` 运行依赖，避免相对路径 `import` 报错

## 替换为真实站点

1. 复制 `js/demo_drpy.js` 改名为你的站源名（例如 `js/mysite.js`）。
2. 修改 `rule.host`、`class_name`/`class_url` 以及 `推荐` / `一级` / `二级` / `搜索` / `lazy` 解析逻辑。
3. 在 `index.json` 中新增对应 `site` 条目并提交到 GitHub 即可生效（无需重新编译 jar）。
