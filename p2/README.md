# p2

一款轻量简洁的 Hexo 博客主题，专注于内容阅读。

## 简介

p2 是一款轻量级的 Hexo 主题，设计风格简洁明快。主题支持分类映射导航、彩色标签云、灵活的侧栏小工具配置，适合个人博客使用。

## 功能特性

- 分类映射（category_map）导航支持
- 彩色标签云页面
- 专题页面（topic）模板
- 自定义页面模板
- 可配置的侧栏小工具（搜索、最新文章、最新评论、归档、分类、站点信息）
- 文章摘要展示
- 分页导航
- 标签与分类筛选

## 安装

```bash
cd your-hexo-site
git clone https://github.com/sungmee/hexo-themes.git themes/p2
```

或直接将 `p2` 目录复制到博客的 `themes` 目录下。

## 使用

修改 Hexo 根目录下的 `_config.yml`：

```yaml
theme: p2
```

如需使用分类菜单，在 Hexo 根目录 `_config.yml` 中配置 `category_map`：

```yaml
category_map:
  生活: life
  技术: tech
  旅行: travel
```

## 配置

编辑 `themes/p2/_config.yml`：

```yaml
# 侧栏小工具显示控制
sidebar:
  search: true          # 搜索
  recent_posts: true    # 最新文章
  recent_comments: true # 最新评论
  archives: true        # 归档
  categories: true      # 分类
  meta: true            # 站点信息
```

## 许可证

[MIT](LICENSE)
