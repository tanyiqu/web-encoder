# 项目进展

更新日期：2026-08-29

## 已完成的事项

- 修复 Base32：改为 RFC 4648 的 UTF-8 字节实现，支持标准 `=` 填充、中文和 emoji，并拒绝无效格式。
- 修复“URL（全部字符）”编码：按 UTF-8 字节生成 `%XX`，不再因 emoji 代理对抛出异常，也不再写入全局变量。
- 为所有转换增加统一的异常提示；无效 URL/Base32 等输入不会使弹窗脚本中断。
- MD5 被明确标注为不可逆摘要，选择它时禁用解码按钮。
- 用 `navigator.clipboard` 实现复制，并为旧浏览器保留 `execCommand` 回退；仅在成功后提示成功。
- 弹窗移除对 jQuery、Layui、Bootstrap、ClipboardJS、Toastr 和缺失 `cipher.js` 的运行时引用，改为原生 DOM 与自有 CSS。
- 改进可访问性：添加标题、输入/输出标签、只读结果框、焦点样式和状态直播区；外链加入 `noopener noreferrer`。
- Chrome manifest 接入中文本地化名称与说明；Firefox 移除未使用的 `activeTab` 权限并更新说明。
- 移除 Chrome 中仅输出日志、没有业务职责的后台 Service Worker 配置。
- 新增无依赖算法回归测试，并更新 README。
- 合并原有 `Chrome`（Manifest V3）与 `FireFox`（Manifest V2）目录：以原 Chrome 的 Manifest V3 实现作为唯一代码目录，保留两端共用的弹窗、算法和本地化资源，并删除旧目录。
- 算法回归测试改为直接读取根目录的共享算法文件；README 已更新为单目录加载与发布说明。

## 关键决策

- 使用项目根目录作为唯一扩展目录，避免双目录中的逻辑、资源和版本文案发生漂移；保留原有算法对象入口（如 `Base32A`、`URLA`），不改变弹窗功能。
- 旧的第三方静态文件暂不删除，只是弹窗不再引用它们；这样不会破坏可能存在的外部打包脚本，也让后续删除可以独立评审。
- 统一使用 Manifest V3 的 `action` 配置；发布 Firefox 前仍应在目标 Firefox 版本和附加组件商店校验 Manifest V3 兼容性。
- Base64 和 MD5 仍保留现有实现；MD5 仅作为摘要工具，不宣称可解密。
