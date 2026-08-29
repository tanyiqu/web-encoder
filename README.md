# Web Encoder

一个完全本地运行的浏览器扩展，用于常见文本编码、解码和 MD5 摘要计算。项目采用一套基于 Manifest V3 的 WebExtensions 代码，可在 Chrome、Edge 等 Chromium 浏览器及支持 Manifest V3 的 Firefox 中使用。

## 功能

- Base64 编码与解码（UTF-8）
- Base32 编码与解码（RFC 4648、UTF-8、带标准 `=` 填充）
- URL 编码、解码，以及“全部字符”URL 编码
- Unicode 转义与 HTML 数字实体转换
- MD5 摘要计算（不可逆，因此界面会禁用解码按钮）
- 转换异常、无结果复制与复制失败的明确提示
- Aurora 本地主题：明亮渐变背景、靛蓝操作按钮、统一的输入控件，以及本地渲染的算法下拉菜单

所有转换及界面样式均在扩展本地资源中执行和加载，不读取当前网页内容，也不发送网络请求。

## 使用方法

1. 在目标浏览器的“加载已解压的扩展”页面，选择项目根目录（包含 `manifest.json`）。
2. 打开扩展弹窗，输入待处理文本并选择算法。
3. 点击“编码”或“解码”；结果会显示在只读输出框中。
4. 点击“复制结果”复制输出。MD5 是单向摘要，不能解码。

## 开发与验证

项目不依赖构建步骤；所有浏览器共用项目根目录中的同一份代码与 manifest。

可使用 Node.js 执行算法回归测试：

```powershell
node tests/algorithms.test.js
```

测试覆盖 Base32 RFC 4648 标准向量、中文/emoji 往返、URL 全字符编码和非法 URL 输入。

## 项目结构

```text
manifest.json  跨浏览器的 Manifest V3 扩展清单
pages/         扩展弹窗页面
js/            算法实现与弹窗交互逻辑
css/           弹窗样式
_locales/      扩展名称与说明的本地化文本
tests/      无依赖的 Node.js 算法回归测试
progress.md 当前项目进展、关键决策和后续待办
```

## 发布

发布前请至少执行算法测试，并分别在 Chrome/Edge 和 Firefox 中以“加载已解压的扩展”方式进行一次手动冒烟测试。发布版本号、页面底部版本文案和唯一的 `manifest.json` 版本号应保持一致。

扩展已发布至[微软 Edge 扩展商店](https://microsoftedge.microsoft.com/addons/detail/webencoder/amoflfjdfpdoahipnkfcjibhjnhebldl)以及[火狐附加组件商店](https://addons.mozilla.org/zh-CN/firefox/addon/web-encoder/)。
