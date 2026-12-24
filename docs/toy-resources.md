# 站外工具与探索资源测试版

这份清单为 `/toys/` 的站外精选测试版提供数据。页面只保存名称、用途和外部链接，不嵌入第三方运行时，也不预取外部内容。`scope: cn` 表示该链接以中国大陆简体中文用户为主要选择，`scope: global` 表示综合体验或官方覆盖范围更适合广泛用户，`scope: both` 表示同一链接同时提供简体中文入口和全球入口。`scope` 不等于网络可达性保证。

## 选品边界

- 工具优先解决明确任务。当前测试版覆盖在线修图、PDF 处理、流程图与白板。
- 探索优先提供可操作的科学、数学、太空或网页实验，而不是普通网址导航。
- 同一用途保留大陆简中与全球两个候选时，先列大陆选择，再列全球选择。两个入口实质相同则只保留一个。
- 需要上传文件的工具在卡片文案中说明云端处理或删除期限。没有证据时不写“安全”“私密”或“大陆可用”。
- 外部站点随时可能调整功能、登录和可达性。页面内容只做低频精选，失效链接由外链检查发现后再复核，不同步第三方目录。

## 2026-12-25 在线工具复核

把常见任务做到能保存或下载作为免费标准。仅能预览、限时试用、首次赠送额度或者需要会员才能去水印的流程，均不作为本次推荐依据。高级功能单独收费不影响基础用途的入选。大陆入口使用简中浏览器直连抽查，未登录或购买服务。只用临时生成的测试图案和单页 PDF，不上传用户文件。

| 用途 | 大陆简中 | 全球 |
| --- | --- | --- |
| 在线修图 | [图图修图免费说明](https://tutuedit.com/tools/free)列明本地工具不限次，免注册且不加水印。云端 AI 另有每日额度，登录后的作品可同步到云端。[改尺寸](https://tutuedit.com/tools/resize)测试把 120 × 80 的样图缩至 6 × 4，下载的 PNG 尺寸相符。 | [Photopea](https://www.photopea.com/) 支持在本机编辑图层，[保存说明](https://www.photopea.com/learn/opening-saving)列明 PSD 和图片导出方式。免费版有广告。实测从网页编辑器导出 120 × 80 的 PNG。 |
| PDF 处理 | [BentoPDF](https://www.bentopdf.com/zh/) 声明本地处理、无需注册、不限使用次数。实测在[合并页](https://www.bentopdf.com/zh/merge-pdf.html)选入两个单页文件，下载的合并结果为两页。 | [PDF24 FAQ](https://tools.pdf24.org/zh/faq)和[合并页](https://tools.pdf24.org/zh/merge-pdf)说明服务靠广告支持，免注册且不限次数。在线版需上传，本次核对到文件选择页，未把样本传给服务器。 |
| 流程图与白板 | [draw.io](https://www.drawio.com/docs/about/) 的独立网页编辑器免费，可选设备存储。[导出说明](https://www.drawio.com/docs/manual/export/export-diagram/)包含 PNG 和 SVG。链接直接选择设备模式和页面语言。实测在简中编辑器中绘图并下载了 PNG。 | [Excalidraw 价格页](https://plus.excalidraw.com/pricing)列出免费编辑器、本地文件和 PNG、SVG 导出。云端工作区是另售的 Plus 服务，免费白板不依赖其试用。用临时图形实测导出，模拟系统保存对话框，核对了浏览器生成的 PNG 文件头。 |

### 替换依据

- [美图设计室大陆套餐](https://www.designkit.cn/pricing)的免费版只覆盖部分智能工具，标准会员列有智能抠图、AI 消除等。未能确认此前推荐的操作都能反复免费完成。
- [WPS PDF 拆分页](https://pdf.wps.cn/split)同时出现无限次使用和会员专享合并拆分权益的说明，无法据此确认普通用户的免费范围。
- [ProcessOn 个人免费版](https://www.processon.com/upgrade)限九个文件、标清导图，未包含无水印导出权益。

### 探索

- [PhET 简体中文首页](https://phet.colorado.edu/zh_CN/)说明其提供免费的研究型科学和数学互动仿真。[项目简介](https://phet.colorado.edu/zh_CN/about)说明仿真使用 HTML5，并通过拖动、滑块和仪器控制反馈因果关系。其中文入口提供仿真分类，部分菜单仍混用繁体和英文。
- [GeoGebra 简体中文首页](https://www.geogebra.org/?lang=zh-CN)和[官方帮助](https://help.geogebra.org/hc/zh-cn/articles/10445800380957-GeoGebra%E5%B7%A5%E5%85%B7%E5%92%8C%E5%8A%9F%E8%83%BD-%E6%A6%82%E8%BF%B0)说明可以在线绘制函数、几何图形、三维对象、统计图和动态资源，许多功能无需账号。它有简体中文入口，因此标为 `both`。
- [NASA Eyes 官方入口](https://science.nasa.gov/eyes/)提供太阳系、系外行星和地球等互动可视化。NASA 的 [Eyes Kiosk 页面](https://eyes.nasa.gov/server/webpages/kiosks.html)列出这些可视化体验。当前没有确认简体中文界面，因此标为全球英文候选。

## 维护说明

大陆网络抽查与范围见 [测试版验收说明](toy-discovery.md)。本站只保留外部链接和自写的名称、说明。后续若用户报告某个链接无法访问，应先复核原站当前入口、语言和隐私说明，再决定更新或移除；不为外站建立代理、镜像或 API 依赖。
