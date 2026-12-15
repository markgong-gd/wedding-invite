# 婚礼电子请帖

> 基于 [heejin-hwang/mobile-wedding-invitation](https://github.com/heejin-hwang/mobile-wedding-invitation)（MIT）改造的中文版：
> 韩文汉化、Kakao 地图换成静态地图 + 高德/百度跳转、移除 Firebase、微信分享补 og 标签、字体换中文衬线、
> 改成 **6 屏全屏滑动**。

**纯静态 React 站点**，构建后是几个 HTML/CSS/JS/图片文件，不需要服务器、不需要小程序。

---

## 一、先跑起来看效果

需要 Node.js 18+。

```bash
npm install
npm run dev        # 打开 http://localhost:5173
```

构建：

```bash
npm run build      # 产物在 dist/
npm run preview    # 本地预览构建产物
```

> 在电脑上看请帖时，按 F12 打开开发者工具，切到手机尺寸（390×844）再看，排版才准。

---

## 二、改你自己的内容

几乎所有信息都集中在两个地方。

### 1) `src/data.json` —— 全部文字信息

```jsonc
{
  "greeting": {
    "title": "沈砚清 💍 苏晚棠\n我们结婚啦！",     // 首屏标题，\n 换行
    "message": "我们结婚啦。\n\n...",             // 邀请正文
    "host": {
      "groom": { "name": "沈砚清", "relation": "之子",
                 "parents": [{"relation":"父亲","name":"沈明远"}, ...] },
      "bride": { ... }
    },
    "eventDetail": "2027年5月20日（星期四）11:58\n杭州 · 湖畔厅 · 西湖国宾馆"  // 日期+地点
  },
  "hostInfo": [ ... ],     // 礼金页的两个折叠块：新郎方 / 新娘方
  "mapInfo": {
    "address1": "...", "address2": "...",
    "amap": "...", "baiduMap": "...",        // 两个地图按钮的跳转链接
    "lat": 30.2394137, "lon": 120.1291445    // 静态地图用的坐标
  },
  "locationInfo": [ ... ], // 地铁 / 停车等文字说明
  "emojis": [ ... ]        // 点爱心撒的 emoji
}
```

**改礼金账号**时注意两处：`hostInfo[].accountInfo[].account`（显示用）之外，
`AccountWrap.tsx` 里的复制按钮复制的是 `account` 变量，会自动跟着变，不用另改。

### 2) `index.html` —— 标题与分享卡片

```html
<title>沈砚清 &amp; 苏晚棠 · 婚礼邀请函</title>
<meta name="description" content="2027年5月20日（星期四）· 杭州 · 湖畔厅 · 西湖国宾馆">
<meta property="og:image" content="https://markgong-gd.github.io/wedding-invite/thumbnail.jpg">
```

当前 `og:url` / `og:image` 已指向 GitHub Pages 地址；以后换域名时把这两行一起改掉。
**这一步是微信转发卡片能显示缩略图的关键**，不换的话卡片可能是空白图。

### 3) 换照片

| 位置 | 用途 | 说明 |
|---|---|---|
| `src/assets/images/01.jpg` ~ `12.jpg` | 相册 | 建议 3:4 竖图、1280×1920；换完在 `Images.ts` 里确认尺寸 |
| `src/assets/images/05.jpg` | 首屏主图 | 上面那张拱门情侣照 |
| `public/thumbnail.jpg` | 微信转发缩略图 | 建议 1:1 方图，640×640 |
| `public/background.png` | 整页边框 | 原来那套手绘边框，换掉会改变整体风格 |
| `public/favicon.png` | 标签页图标 | 32×32 |

图片压缩一下（单张 200 KB 内），4G 打开才不卡。

### 4) 换地图

坐标改了以后，重新生成静态地图：

```bash
python3 tools/make-map.py                    # 读取 src/data.json 里的 lat/lon
python3 tools/make-map.py 30.2394137 120.1291445 16   # 或直接指定
```

脚本会用 OpenStreetMap 瓦片拼一张 `public/map.png`，不依赖任何 API key。
同时记得改 `mapInfo.amap` / `mapInfo.baiduMap` 两个跳转链接。

### 5) 换音乐？—— 这个版本没有背景音乐

原项目也没有自动播放的 BGM（韩式请帖通常不自动响），只有点爱心的 confetti 动画。
如果要加，最简单的办法是在 `index.html` 的 `<body>` 里放一个
`<audio src="/bgm.mp3" loop>`，再加一个右上角的播放按钮；
注意微信会拦截自动播放，必须由用户点击触发。

---

## 三、部署（任选其一）

### 方案 A：Vercel（最快，有免费额度）

1. 把改好的项目推到你的 GitHub 仓库；
2. 打开 [vercel.com](https://vercel.com)，用 GitHub 登录，Import 这个仓库；
3. 框架会自动识别为 Vite，Build Command 留 `npm run build`，Output Directory 留 `dist`；
4. 点 Deploy，几十秒后得到 `https://xxx.vercel.app` 的地址。

**注意**：`vercel.app` 在国内部分网络环境下访问不稳定。婚礼请帖建议再加一个方案 B。

### 方案 B：腾讯云开发 CloudBase 静态托管（国内最稳）

1. 微信扫码登录 [腾讯云](https://cloud.tencent.com/) → 开通「云开发 CloudBase」→ 新建环境；
2. 本地执行 `npm run build`，把生成的 `dist/` 文件夹传到「静态网站托管」；
3. 得到 `https://xxx.tcloudbaseapp.com` 的地址，**默认域名不用备案**，微信里可直接打开。

> 如果你用 `vercel` 部署后觉得慢，就换这个。两个都部署一份、把快的那条链接发出去也行。

### 方案 C：自己的服务器 / 对象存储

`dist/` 里全是静态文件，丢到任何支持 HTTPS 的地方都行。**必须是 HTTPS**，
微信里 `http://` 链接容易被提示「非官方网页」或直接打不开。

---

## 四、让微信里的分享卡片好看

微信抓取分享卡片时读的是页面的 `og:` 标签（不是像浏览器那样读 `og:image` 之外的东西）：

- `og:title` → 卡片标题
- `og:description` → 卡片描述
- `og:image` → 卡片缩略图（**必须是完整 URL**，相对路径微信不认）

所以上面第二步的域名替换一定要做。可以自测：把链接发给微信文件传输助手，
看卡片标题和缩略图是否正确。

另外：微信对链接的有效性检查比较严，如果带了敏感词（比如"结婚请帖"被误判），
可以在链接后面加个参数（如 `?from=wechat`）换个 URL 试试。

---

## 五、页面结构（一屏一页，不是长条滚动）

整个请帖是 **6 屏全屏滑动**，上滑一次翻一屏，右侧有 6 个指示点。

```
第 1 屏  封面   主图 + 名字 + 日期地点 + 「上滑查看」提示
第 2 屏  诚邀   邀请正文 + 双方父母姓名 + 添加到日历
第 3 屏  相册   12 张缩略图（点开全屏 + 手势缩放）+「查看更多」
第 4 屏  礼金   新郎方 / 新娘方两个折叠块，账号一键复制
第 5 屏  婚礼地点  地址 + 静态地图 + 高德/百度跳转 + 地铁停车说明
第 6 屏  写给我们  留言表单 —— 纯静态站点没有后端，改成「复制祝福发给新人」
```

### 这套滑动是怎么做的

- 用 CSS 的 `scroll-snap-type: y mandatory` + 每屏 `scroll-snap-align: start`，
  也就是原生滚动吸附。**没有用 swiper 之类的库**，也没有用 JS 监听 touch 手动翻页。
- 这样做的原因：微信内置浏览器里 JS 翻页容易和页面自带的橡皮筋效果打架，
  会出现「滑一下不动」或回弹；用原生滚动，惯性和回弹都是手机系统行为，最稳。
- **每屏内容超出时（比如相册）页内还能上下滚**，不会被硬裁掉，滑到底后再继续翻下一屏。
- 进入一屏时会有一次淡入 + 上移的入场动画（`Wrapper` 里的 `.is-in`，0.7 秒）。
- 桌面浏览器预览时可以用 ↑ ↓ / PageUp PageDown 翻页；手机就是正常手指滑动。

如果想改成别的样式，几个入口：

| 想改什么 | 改哪里 |
|---|---|
| 一屏的高度 | `Wrapper.tsx` 里的 `height: 100%`（以及 `Container.tsx` 的 `height: 100dvh`） |
| 入场动画效果 | `Wrapper.tsx` 里 `Inner` 的 `opacity` / `transform` / `transition` |
| 指示点颜色、位置 | `ScrollPages.tsx` 的 `Dots` / `Dot` |
| 加一屏 / 删一屏 | `App.tsx` 里增减 `<Wrapper>`，指示点数量会自动跟着变 |
| 滚动吸附强度 | `ScrollPages.tsx` 的 `scroll-snap-type`，改成 `proximity` 会松一些 |
