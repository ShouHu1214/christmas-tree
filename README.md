# 圣诞记忆 · 3D 交互圣诞树

[打开圣诞树](https://shouhu1214.github.io/christmas-tree/) · [真机验收清单](ACCEPTANCE.md) · [上游项目](https://github.com/moleculemmeng020425/christmas-tree)

基于 moleculemmeng020425 的 **Grand Luxury Interactive 3D Christmas Tree**（上游提交 `78cc4e7`）改造。保留 React 18、Vite、Three.js、React Three Fiber、drei、MediaPipe 和原版素材，补充移动端操作、相册、画质管理与离线能力。原版配置为 15,000 个树叶粒子，新版高清档有 48,000 根独立松针。默认打开即成树。

## 在手机上使用

用 iOS Safari 16+ 或新版 Android Chrome 打开上方 HTTPS 链接，需支持 WebGL 2。建议首次连接 Wi-Fi，等待静态资源缓存完成。iPhone 可在 Safari 的分享菜单选择“添加到主屏幕”，Android 可在 Chrome 菜单选择“添加到主屏幕”或“安装应用”。

| 想做什么 | 操作 |
|---|---|
| 看不同角度 | 单指拖动，或用鼠标拖动 |
| 放大与复位 | 双指捏合或滚轮缩放，双击画面或点“复位” |
| 散开与聚合 | 点中间的按钮，或启用手势后张开手掌、握拳 |
| 换照片 | 点“相册 → 从相册添加照片”，可多选。点缩略图右上角删除，清空会恢复默认 |
| 修改文字和画质 | 点右上角设置，编辑标题和祝福。自动模式根据设备和帧率降档，也可手动选择流畅、均衡、高清 |
| 使用摄像头 | 点“开启手势”，允许前置摄像头。移动手掌调整视角。预览可以折叠，“关闭手势”会释放相机 |

开启后先让整个手掌和手腕进入画面。出现白色关节点和金色连线后，张开五指，看到“已张掌 · 散开”再握拳。初始树已聚合，先握拳不会改变树形。遇到旧版离线缓存，可直接打开[新版入口](https://shouhu1214.github.io/christmas-tree/latest.html)，同一浏览器中的相册和祝福保留。

相机小窗会提示等待授权、模型加载、未检测到手和当前手势。识别按独立时钟取帧，默认在 CPU 上处理缩小的画面，未发现手时交替检查全画面和画面中心。分类不明确时辅助判断手指弯曲程度，连续两帧一致才触发动作。

不授权相机仍可使用所有触屏交互。切到后台会释放摄像头、暂停场景，返回时仅在手势已开启的情况下尝试恢复。若系统阻止自动恢复，可重新点击开启。普通局域网 HTTP 地址一般无法启用摄像头或 Service Worker，本机开发可用 localhost。

## 自定义手势和形态

打开右上角的 **设置 → 手势设置**。初始仍是张掌散开、握拳聚合，其他手势没有绑定。可以逐项选择聚合、散开、复位视角、自定形态或未绑定。

- **自定形态** 支持 1 至 4 个字或符号。每个手势可单独设置图案，点“预览”就能看效果，无需开相机。图案显示时点底部“聚合”回到树形。能显示哪些符号取决于设备字体。
- **添加自定义手势** 可选择伸直的手指，其余手指弯曲。添加后还需为这行选择功能。自定义只判断单手的伸曲组合，手指方向和动态轨迹不参与匹配。与已有手势重合时，已绑定的自定义组合优先。
- 手势和图案自动保存在当前浏览器。可以删除单个自定义手势，或用“恢复默认手势”清除自定义内容并恢复原绑定。相册、祝福和画质设置保持不变。

## 画质和流畅度

点右上角设置可查看实时 FPS。建议手机先选自动模式。连续掉帧时会先缩小绘制分辨率，再按需降低画质。帧率稳定后会逐步恢复当前档位的分辨率。手动选择可锁定档位。

| 模式 | 松针 | 彩灯 | 像素比上限 | 照片图集最大边长 |
|---|---:|---:|---:|---:|
| 流畅 | 12,000 | 180 | 1 | 1,280 px |
| 均衡 | 24,000 | 300 | 1.4 | 1,792 px |
| 高清 | 48,000 | 400 | 2 | 3,072 px |

松针按 12 层枝条分布，针尖有渐变和高光。树顶星星采用立体切面，灯串和星芒局部发光，避免对整屏做模糊处理。相片动画、飘雪与聚散在 GPU 上计算。彩球、礼物和糖果合并为一批，使用面向相机的粒子着色。高清模式适合近看细节。

手势识别在支持的浏览器上使用独立的 Web Worker。上一个画面处理完成才会采集下一帧，避免堆积。若浏览器无法在后台线程运行模型，自动回到主线程识别。

## 照片和隐私

- **链接只分享公共网页。** 相册和文字按设备、浏览器与站点来源保存，不随链接同步。更换浏览器、清理网站数据、隐私浏览或系统回收空间可能使本地内容不可用，请保留原片。
- 导入时逐张使用浏览器原生解码及方向信息，把长边缩到最多 1200 像素，保存为 JPEG Blob 到 IndexedDB。不能解码的 HEIC 等文件会提示先转成 JPG 或 PNG。未新增图片转换依赖。
- 摄像头画面、用户照片均在本地处理，无上传接口。标题、祝福、显示偏好、手势绑定和图案存入 localStorage。不要把私人照片提交到公开仓库。
- 上游 `public/photos/` 的 32 个 JPG 文件内容相同，构建时按内容去重加载。保留原文件，默认稀疏挂饰。开启“经典密集挂饰”后流畅、均衡、高清分别展示 36、80、300 个挂饰。自定义照片多于当前可见数量时每 14 秒轮换一组。照片通过纹理图集批量绘制，替换时释放旧纹理。
- 所有手势模型、WASM、灯光和界面资源均由本站提供。核心离线缓存与手势资源分开，后者在后台按浏览器能力选择一个 WASM 版本，额外约 18 MB。缓存完成前断网或存储空间不足，手势可能暂时不可用。恢复联网后重试。更新后关闭旧标签页再打开可切换到新缓存。

## 开发和检查

建议使用 Node.js 22.18+ 或 24 与 npm。克隆仓库后在根目录执行下列命令。

```sh
npm ci
npm run dev
```

发布前执行以下检查。构建包含 TypeScript 类型检查，测试校验离线资源、相对路径、图标尺寸、手势模型摘要、指法判断和设置读取。

```sh
npm run lint
npm run build
npm test
npm run preview
```

Vite 使用相对路径，`dist/` 可以部署在站点根目录或 `/christmas-tree/`。Service Worker 仅在生产构建中注册。请通过 HTTP 服务检查，避免直接双击 HTML。3D 场景与手势依赖拆分加载，Three.js 场景包有体积提示。

## GitHub Pages 部署

当前仓库使用 `main` 保存源码，`gh-pages` 存放编译后的静态文件。无需后端、个人令牌文件或额外 npm 包。

1. 确认 `git remote -v` 的 origin 指向自己的仓库，Git 有写入权限，已配置提交者信息。如使用 GitHub CLI，可运行 `gh auth login` 和 `gh auth setup-git`。
2. 提交源码并推送到 main。按上面步骤构建和检查后执行 `npm run deploy`。脚本只将当前 dist 内容作为新提交推送到 origin 的 gh-pages 分支，不强制覆盖历史。
3. 首次发布在 GitHub 仓库的 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch → gh-pages → / (root) → Save**，启用 Enforce HTTPS。后续更新重新构建并运行部署脚本即可。[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 署名与资源

原作者 [moleculemmeng020425](https://github.com/moleculemmeng020425/christmas-tree)，上游 README 声明 **MIT License**，保留原署名及声明。原仓库没有单独的 LICENSE 文件。第三方组件、模型和照片遵循各自的许可与使用条件。

手势运行时取自锁文件中的 `@mediapipe/tasks-vision@0.10.22-rc.20250304`（Apache-2.0），[MediaPipe](https://github.com/google-ai-edge/mediapipe) 的 [Gesture Recognizer float16 v1 模型](https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task) 原样保存在 `public/vision/`。升级运行时时同步复制 npm 包 wasm 目录，并复测设备兼容性。

