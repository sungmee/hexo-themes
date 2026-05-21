# Hexo Themes

一个 Hexo 博客主题合集，包含多款精心设计的主题。

## 主题列表

| 主题 | 简介 | 特色 |
|------|------|------|
| [lxooo](lxooo) | 旅行博客主题 | 导航菜单、Google Maps、音乐编码、友情链接、随机文章 |
| [moka](moka) | 简洁清新主题 | 多语言、Flickr/Instagram 小工具、Disqus、Fancybox |
| [p2](p2) | 轻量简洁主题 | 分类映射导航、彩色标签云、可配置侧栏 |
| [sungmee](sungmee) | 个人作品集主题 | 作品展示、Google Analytics、响应式设计 |

## 使用方式

```bash
cd your-hexo-site

# 克隆整个仓库
git clone https://github.com/sungmee/hexo-themes.git themes

# 或仅使用单个主题（以 p2 为例）
git clone https://github.com/sungmee/hexo-themes.git themes/temp
cp -r themes/temp/p2 themes/p2
rm -rf themes/temp
```

然后在 Hexo 根目录 `_config.yml` 中设置：

```yaml
theme: 主题名称
```

各主题的详细安装和配置说明请参阅对应目录下的 `README.md`。

## 许可证

所有主题均基于 [MIT](LICENSE) 许可证开源。
