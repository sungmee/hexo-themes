# Sungmee

Sungmee 是一个简洁美观、响应式的 Hexo 个人作品集主题，基于 Edinburgh 主题修改定制。

### 主题安装

在 Hexo 站点根目录运行以下命令：

```bash
$ git clone https://github.com/sharvaridesai/hexo-theme-edinburgh themes/sungmee
```

然后将博客主配置 `_config.yml` 中的主题设置为 `sungmee`：

```yaml
theme: sungmee
```

### 主题配置

主题配置在 `themes/sungmee/_config.yml` 中：

```yaml
# Google Analytics Tracking ID
google_analytics:

# 默认作品封面图
default_cover_image: images/painted.jpeg
default_post_title: Portfolio Item
```

#### 头部菜单

菜单在博客根目录的 `_config.yml` 中配置：

```yaml
menu:
  关于: /about
  联系: /contact
  作品: /portfolio
```

#### Favicon

替换 `themes/sungmee/source/favicon/favicon.ico` 即可更换网站图标。

### 文章配置

每篇文章可在 [front-matter](https://hexo.io/docs/front-matter.html) 中设置额外信息：

```yaml
title: 我的作品
cover_image: /images/portfolio.jpg
```

### 许可证

MIT
