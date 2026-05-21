# lxooo

一个专注于旅行与生活的 Hexo 博客主题。

## 简介

lxooo 是一款功能丰富的 Hexo 主题，最初为旅行博客"起风溏·家里有糖"设计。主题包含完整的博客导航、分类体系、Google Maps 集成、音乐播放器编码支持等多种特性。

## 功能特性

- 自定义导航菜单与底部导航
- Google Maps 集成（API 密钥可配置）
- 背景音乐编码加密支持
- 随机文章页面
- 友情链接（博客圈）
- 社交链接
- 文章/分类/标签展示
- 分页导航
- 侧边栏
- 响应式设计

## 安装

```bash
cd your-hexo-site
git clone https://github.com/sungmee/hexo-themes.git themes/lxooo
```

或直接将 `lxooo` 目录复制到博客的 `themes` 目录下。

## 使用

修改 Hexo 根目录下的 `_config.yml`：

```yaml
theme: lxooo
```

## 配置

编辑 `themes/lxooo/_config.yml`：

```yaml
# 站点标题
site_title: 起风溏·家里有糖
site_subtitle: 跟随我们的脚步去旅行，我们怀旧并创新着生活…
site_description: 这是一个专注旅行的原创博客

# 导航菜单
menu:
  首页: /
  足迹: /footprint
  游记: /categories/travel

# Google Maps API 密钥
google_maps_api_key: 你的密钥

# 背景音乐编码密钥
music_encoder_key: ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-
```

## 许可证

[MIT](LICENSE)
