# 个人主页修改速查

[打开网站](https://yuanchen-qiang.github.io/) · [查看源文件](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io) · [查看发布进度](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/actions)

在 GitHub 登录后，点下表的文件名，点右上角的铅笔，修改文字。点 **Preview** 检查文字，再点 **Commit changes…**，选 **Commit directly to the main branch** 并提交。GitHub 的 Preview 只预览文件，最终排版请看正式网站。

| 想改哪里 | 打开哪个文件 | 怎么改 |
| --- | --- | --- |
| About 的介绍、研究兴趣和个人经历 | [README.md](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/README.md) | 改对应段落。保留第一行 `# About Me`。 |
| Research 的助研、在研项目、论文和报告 | [Research Experiences.md](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/Research%20Experiences.md) | 用 ⌘F 或 Ctrl+F 找标题。`title` 是标题，`credit` 是署名和场合，`summary` 是简介，`file` 是附件名。标题自动斜体。 |
| Leadership 和读书会 | [leadership.md](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/leadership.md) | 改正文、课纲和报告链接。 |
| 侧栏身份、邮箱、LinkedIn 或默认模板 | [_config.yml](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/_config.yml) | 改 `position`、`institution`、`email`、`linkedin` 或 `appearance`。如果改了邮箱，记得同步改 About 正文和 CV。 |
| CV、论文、代码、幻灯片 | [files](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/tree/main/files) | 点 **Add file → Upload files** 上传同名文件并提交。文件名区分大小写。 |
| 头像 | [仓库首页](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io) | 用同名 `Profile.jpg` 覆盖根目录的照片。 |
| 导航和外观 | [default.html](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/_layouts/default.html) · [site.css](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/assets/site.css) | 前者改全站导航，后者改字体、颜色和间距。改文字时无需动这两处。 |

## 换成新版 CV

从 Overleaf 下载 PDF，改名为 **CV.pdf**，在 [files 目录上传](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/upload/main/files)。覆盖原文件后，首页和另外两页的 CV 会一起更新。[检查下载文件](https://yuanchen-qiang.github.io/files/CV.pdf)

## 加一篇论文或一次报告

1. 在 `files` 上传附件。建议用小写英文、数字和短横线命名。
2. 在 Research 文件的 `papers`、`replication` 或 `discussions` 下复制一条完整记录，从 `- id:` 开始，到下一条记录之前结束。保留缩进，把 `id` 换成新的短名称，填写标题、署名、简介和附件名。标题中有英文冒号时，把整段标题放进英文双引号。
3. 更新 `pages` 页数和 `refs` 出处。没有对应内容就删掉这些字段及其下属行。封面可选，在 [assets/covers](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/tree/main/assets/covers) 放一张与 `id` 同名的 JPG。换了旧 PDF 也要同步更新封面和页数。

## 比较三套版式

[绿色左栏](https://yuanchen-qiang.github.io/research/?theme=green) · [深蓝单栏](https://yuanchen-qiang.github.io/research/?theme=navy) · [酒红右栏](https://yuanchen-qiang.github.io/research/?theme=wine)

点链接只影响这次浏览。要全站切换，把 `_config.yml` 的 `appearance: green` 改为 `appearance: navy` 或 `appearance: wine`。提交后在 [Actions](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/actions) 等最新一次 Pages 发布变绿，再打开不带问号的[正式首页](https://yuanchen-qiang.github.io/)。

这个仓库是公开的。上传前先检查文件里的学号、手机号、电脑路径和 Notebook 输出，历史提交也可能保留这些信息。
