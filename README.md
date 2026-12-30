# AI 副业图谱 · TOMOAI

<!-- TOMOAI:LANG:BEGIN -->
**中文** · [English](README.en.md)
<!-- TOMOAI:LANG:END -->

**在线直接浏览：https://nekoinekoi.github.io/ai-side-hustle-atlas/**

不用下载、不用安装、不用本地起服务，浏览器打开上面的网址就能看。本地预览可直接打开 index.html。

直达页面里的各个板块：

- [按自己的情况找方向](https://nekoinekoi.github.io/ai-side-hustle-atlas/#profiles)
- [全部 100 个方向 · 难度标尺](https://nekoinekoi.github.io/ai-side-hustle-atlas/#atlas)

## 这个站是什么

给刚接触 AI 副业的人看的公开基础科普看板。这里回答四个问题：某个方向叫什么、最基础的玩法是什么、适合什么人、前期要投入什么（钱、设备账号、每天时间）。每个方向按难度评 ★ 到 ★★★★★，默认从低到高排。

## 页面上能做什么

- 按自己的情况找方向：选一句符合自己情况的话，再按时间、启动资金和难度筛选
- 全部项目图谱：支持按难度、每天时间、启动资金、关键词筛选，支持按难度 / 时间 / 名称排序，点条目展开基础玩法与前期投入

## 维护数据

`data/atlas.js` 中的 `window.ATLAS` 是站点全部数据：

- `profiles`：十种个人情况和偏好，一个项目可以属于多类
- `projects`：方向清单，`stars` 为难度星级（1–5）
- `tiers`：分档说明。

搜「海外」可查看 12 个海外补充案例。`result` 展示月度或年度金额。标有「测算」的数字是示例，单价和业务量由编辑设定，计算依据见 estimate 字段，鼠标悬停也可查看。其余为收录的个案，月均和年均按原记录周期折算。个案不代表普遍收入，销售额不等于个人利润。

新增方向时按现有字段补齐即可，页面会自动按星级归组。提交到 `main` 后在线页面自动更新。

## 免责

星级只反映起步难度，预算和时间为估算。平台规则、类目准入与工具版本会变化，动手前请自行核对。

<!-- TOMOAI:FOOTER:BEGIN -->
---

## 关于作者与许可

我是智井（TOMOAI），AI 自媒体博主，运营微信公众号「智井AI」与同名视频号，内容以 AI 工具测评和实战方法为主。

本项目及 TOMOAI 其他开放项目**仅供个人学习与自用，禁止商用**（包括但不限于销售、出租、集成进付费产品、对外提供有偿服务、在商业环境中使用）。第三方依赖、工具与素材遵循各自许可。完整条款见 [LICENSE](LICENSE)。

<div align="center">

| 微信公众号 · 智井AI | 微信视频号 · 智井AI |
| :---: | :---: |
| <img src="assets/brand/wechat-public-account.png" alt="智井AI 公众号二维码" width="220" /> | <img src="assets/brand/video-channel.png" alt="智井AI 视频号二维码" width="220" /> |

扫码关注，获取 AI 工具测评与实战更新。项目对你有帮助，可以给个 Star。

[@NEKOINEKOI](https://github.com/NEKOINEKOI) · 智井AI · TOMOAI

</div>
<!-- TOMOAI:FOOTER:END -->
