# AI 副业图谱 · TOMOAI

**在线直接浏览：https://nekoinekoi.github.io/ai-side-hustle-atlas/**

不用下载、不用安装、不用本地起服务，浏览器打开上面的网址就能看。首屏可扫码领取三天体验卡。

直达页面里的各个板块：

- [先弄懂：什么是 AI 副业](https://nekoinekoi.github.io/ai-side-hustle-atlas/#basics)
- [按现实条件找方向](https://nekoinekoi.github.io/ai-side-hustle-atlas/#profiles)
- [全部 30 个方向 · 难度标尺](https://nekoinekoi.github.io/ai-side-hustle-atlas/#atlas)
- [匿名收入记录](https://nekoinekoi.github.io/ai-side-hustle-atlas/#records)
- [口径与边界说明](https://nekoinekoi.github.io/ai-side-hustle-atlas/#boundaries)
- [三天体验卡](https://nekoinekoi.github.io/ai-side-hustle-atlas/#trial)

## 这个站是什么

给刚接触 AI 副业的人看的公开基础科普看板。这里只回答四个问题：某个方向叫什么、最基础的玩法是什么、适合什么人、前期要投入什么（钱、设备账号、每天时间）。每个方向按难度评 ★ 到 ★★★★★，默认从低到高排。不含操作步骤，不是教程，不承诺任何收入。

## 页面上能做什么

- 零基础说明：用三句话解释 AI 副业是什么
- 按现实条件找方向：零基础零预算、时间少、不愿露脸、有职业积累、愿意公开表达、有客户或本地资源，点一下就筛
- 全部项目图谱：支持按难度、每天时间、启动资金、关键词筛选，支持按难度 / 时间 / 名称排序，点条目展开基础玩法与前期投入
- 收入记录：全部用 A、B、C、D 等匿名代号，不出现姓名、账号和时间，成功与 0 成交一并列出
- 口径说明：GMV、佣金、阅读量、集体成绩分别是什么边界

## 维护数据

`data/atlas.js` 中的 `window.ATLAS` 是站点全部数据：

- `profiles`：六类现实条件
- `projects`：方向清单，`stars` 为难度星级（1–5）
- `cases`：匿名收入记录
- `boundaries` / `tiers`：口径说明与分档说明

新增方向时按现有字段补齐即可，页面会自动按星级归组。提交到 `main` 后在线页面自动更新。

## 免责

页面中的收入数字均为特定条件下的个案，不构成收益承诺或可复现预期。平台规则、类目准入与工具版本会变化，动手前请自行核对。
