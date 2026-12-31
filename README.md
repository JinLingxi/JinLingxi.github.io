# 吴梓帆（槿灵兮）个人网站

完整解压，双击 index.html 即可在现代浏览器中浏览。所有阅读功能使用本地资源。GitHub Pages 可直接部署本目录，无需安装工具或构建。

## 文件结构

- index.html、courses.html、works.html、modeling.html、projects.html、about.html 为六个主页面。
- lesson-0.html 到 lesson-6.html 是导论和六讲。book.html 为全书，preface.html 为序言目录。series.html 与 review.html 对应两份宣传 PDF，paper.html 为 HiMCM 脱敏论文。
- july-01 至 july-08 和 fall-01 至 fall-15 为七年级初联学生讲义。ex-、hw-、test- 前缀分别标识练习或测验、作业和暑期两套附加测试。秋季第 15 讲有两种期末测试排版，无独立作业。foundation.html 仅含强基资料前四页，已去除联系信息。invitational.html 为北京邀请赛题解。
- olympiad.html 为北京女奥几何集训的 18 页课堂笔记。课表按原表顺序重排，只保留吴梓帆的署名。原始课表包含师生名单，请勿上传。
- linear.html 为线性代数第三章，basic.html 和 advanced.html 为必修一基础与培优练习册。exam-年份.html 和 answer-年份.html 对应三套数圈试卷和答案，可在阅读器内切换。
- site.js 开头的 catalog 保存标题、页数、章节跳转及各文档分块数量。summer.html 为新高三暑期培优讲义。阅读页支持单列、双列，以及逐页和连续滚动。可用方向键翻页、输入页码、缩放与打开对应 PDF。
- reader 目录的 JS 文件是按需加载的 PDF 数据和 PDF.js 运行文件，不能省略。为兼容离线双击浏览，PDF 用 Base64 分块存储。每份文件的各块数据按编号从 0 依次拼接，解码后即为对应 PDF。读者可以在阅读页右上角打开。阅读器使用 Mozilla PDF.js 5.6.205，许可见 reader/PDFJS-LICENSE.txt。
- style.css 控制全站样式。geometry.js 控制首页的单叶双曲面。site.js 包含 AutoTikz 空间模型、图形示例与阅读器的交互逻辑。assets 目录包含书封、课件目录封面与已打码的证书。字体为 Noto Serif CJK SC 子集，许可见 assets/noto-serif-license.txt。

## 发布前

强基节选原件标有「内部资料／请勿外传」，公开部署前请先确认这四页的展示许可。网站含完整扫描书、授课材料与已遮挡姓名和队号的学生论文及保留英文姓氏和校名的证书，公开后访客可以保存这些资料。请确认公开范围及出版、学生作品的授权。不要把原始证书、未打码论文、简历或登录资料传入公开仓库。

原仓库已有 Hexo 内容，建议先在独立分支预览。保留相对目录和 .nojekyll，确认旧站文章和域名配置后再决定是否切换 Pages 发布源。无需再上传独立预览文件。
