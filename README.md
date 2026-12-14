# Disc Design · 盘面设计

Disc Design 是 **[DiscImageStudio](https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio)** 的配套盘面设计工具，由桌面端的「设计」页独立而来，现单独维护。网页版在保留原有排版功能的基础上，新增了魔棒抠图、边缘羽化、拼接优化、弧形文字和手写等实用编辑功能。

你可以在手机或电脑上设计盘面、预览反光效果并导出透明 PNG，再用 DiscImageStudio 调整影调、设置参数并完成刻录。

**[在线使用](https://yunoseng.github.io/disc-design/)** · **[下载离线版（index.html）](https://github.com/YunoSeng/disc-design/releases/latest/download/index.html)** · [体验示例](https://yunoseng.github.io/disc-design/?demo=1) · [使用指南](docs/usage.md)

> [!IMPORTANT]
> **当前版本只支持 PHILIPS DVD+R 4.7 GB（实测）。** 盘片规格固定在代码中，可写内半径约 24.16 mm，外半径约 57.88 mm。更改 PNG 分辨率不会改变盘片规格。后续版本计划开放其他盘片规格的选择。

![使用内置几何图案进行盘面排版的界面](docs/editor.png)

## 从设计到刻录

1. 打开在线版，或下载离线版后双击 `index.html`。想先熟悉操作，可以点击「体验示例」。示例模式不会读取或覆盖你的草稿。
2. 拖入、粘贴或选择图片。将重要内容放在两条虚线之间。可添加弧形文字、手写图层，也可裁剪、抠图、羽化和调整拼接线。
3. 点击「真实预览」，拖动盘面或开启「自动扫光」。反光效果根据手机手电筒斜射实盘的照片模拟，仅供参考。
4. 常规交付选择 **「下载盘面图」**。在 DiscImageStudio 中选择「PHILIPS DVD+R（实测）」，导入 `-burn.png`，保持居中、100% 缩放、0° 旋转。确认桌面端预览后再刻录。

| 下载选项 | 适用场景 |
| --- | --- |
| 下载盘面图 `-burn.png` | 按可写外半径确定取景比例，适合交给刻录方。 |
| 下载完整图 `-full.png` | 保留盘外可见素材，必要时会扩大取景范围。导入桌面端后请重新核对比例。 |

两种下载均为透明 PNG，默认 4096 × 4096，可选 8192 × 8192。高分辨率导出需要更多内存。

## 数据与隐私

图片、文字、手写、预览和 PNG 生成均由浏览器在本机处理。网页不上传设计素材，不依赖远程脚本、字体或统计服务。访问在线版时，托管服务会收到普通网页请求。

草稿通过 IndexedDB 保存。每个页面路径保留一份，清除浏览器数据或清空图层可能导致草稿丢失。不同设备、本地文件和在线站点之间不会自动同步。分发网页只需发送 `index.html`，请另行保存需要交付的 PNG。

## 托管与更新

- **在线版**由 [GitHub Pages](https://yunoseng.github.io/disc-design/) 托管，从 `main` 分支根目录自动部署，无需构建。
- **离线版**取自[最新发布版本](https://github.com/YunoSeng/disc-design/releases/latest)的 `index.html` 附件。在线版可能先于离线版更新。离线版升级时请重新下载文件。
- **自行托管**只需把 `index.html` 放到静态站点的发布目录。文件内含完整源码、样式和许可证，无需上传其他文件或个人素材。

## 来源和许可

本项目沿用上游的 **[GNU GPL 第 3 版或任何后续版本](LICENSE)**（`GPL-3.0-or-later`），不提供担保。重新分发修改版时，请保留适用的版权声明、许可证和修改说明，并按许可证提供对应源码。

- 上游版权声明为 `Copyright (c) 2026 Disc Image Studio contributors`。设计流程、盘片参数与坐标参考 [DiscImageStudio 的 1932c5e 提交](https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/tree/1932c5e8141656c5d66e8a410cd2cb85699d14c2)，详见[上游许可说明](https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/blob/1932c5e8141656c5d66e8a410cd2cb85699d14c2/LICENSE-NOTICE.md)。
- 网页版由 YunoSeng 和 Disc Design 贡献者于 2026 年 12 月 14 日整理发布。主要改动包括单文件浏览器界面、触控编辑、本地草稿、光照模拟和两种透明 PNG 导出。
- 艺术字预设的名称和视觉样式参考 [Wishwa](https://github.com/wishissue/wishwa)。网页不加载该项目的脚本或素材。
- 用户导入素材的权利归属不因使用本工具而改变。
