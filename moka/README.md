# moka

一款简洁清新的 Hexo 博客主题，支持多语言和社交媒体小工具。

## 简介

moka 是一款注重阅读体验的 Hexo 主题，支持多语言（中文/英文）、多种侧栏小工具，并集成了 Flickr 和 Instagram 图片展示功能。

## 功能特性

- 多语言支持（简体中文 / English）
- Flickr 和 Instagram 图片小工具
- Disqus 评论系统
- Fancybox 图片灯箱
- 推荐文章功能
- 搜索功能
- 标签云
- 文章导航（上下篇）
- 文章分享
- 相关文章推荐
- 分类与标签页面
- Stylus 样式预处理

## 安装

```bash
cd your-hexo-site
git clone https://github.com/sungmee/hexo-themes.git themes/moka
```

或直接将 `moka` 目录复制到博客的 `themes` 目录下。

## 使用

修改 Hexo 根目录下的 `_config.yml`：

```yaml
theme: moka
```

## 配置

编辑 `themes/moka/_config.yml`：

```yaml
menu:
  Home: /
  Archives: /archives

widgets:
  - flickr
  - instagram

# Flickr 配置
flickr:
  limit: 4
  id: 你的Flickr ID

# Instagram 配置
instagram:
  limit: 4
  get: tagged
  tagName: permaculture
  clientId: 你的Client ID

# Disqus 评论
disqus_shortname: 你的短域名
```

## 许可证

[MIT](LICENSE)
