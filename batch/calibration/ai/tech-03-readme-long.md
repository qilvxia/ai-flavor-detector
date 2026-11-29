# LogLens —— 轻量级日志分析平台

LogLens 是一款面向中小团队的日志收集与分析平台，提供日志采集、存储、检索、告警一站式能力，帮助你快速定位线上问题。

## 特性

- **开箱即用**：单二进制部署，五分钟完成搭建，无需依赖外部组件
- **高性能检索**：基于倒排索引的全文检索，十亿级日志秒级响应
- **灵活告警**：支持关键词、阈值、同比突变等多种告警规则
- **低资源占用**：默认配置下内存占用低于 512MB，适合小规格服务器

## 架构概览

系统由四个核心组件构成：

```
Agent → Gateway → Ingester → Store
                      ↓
                   Querier
```

- **Agent**：部署在业务机器上，负责日志采集与本地缓冲
- **Gateway**：接入层，负责鉴权、限流与路由
- **Ingester**：写入层，负责日志解析、索引构建与内存缓冲
- **Querier**：查询层，负责检索执行与结果聚合

各组件均可独立水平扩展，通过服务发现自动组网。

## 快速开始

### 1. 下载安装

```bash
curl -LO https://example.com/loglens/latest.tar.gz
tar -xzf latest.tar.gz && cd loglens
```

### 2. 启动服务

```bash
./loglens server --config config.yaml
```

启动后访问 `http://localhost:5600` 即可进入控制台。

### 3. 部署采集端

在业务机器上运行：

```bash
./loglens agent --server http://your-server:5600 --path /var/log/app/*.log
```

Agent 支持断点续传与本地缓存，网络中断后恢复上传，确保日志不丢失。

## 配置说明

主要配置项如下：

| 配置项 | 说明 | 默认值 |
|---|---|---|
| `server.port` | 服务监听端口 | 5600 |
| `storage.retention` | 日志保留天数 | 30 |
| `storage.path` | 数据存储目录 | ./data |
| `auth.enabled` | 是否开启认证 | true |

## 告警规则

告警规则通过 YAML 配置：

```yaml
rules:
  - name: error-rate-alert
    type: threshold
    query: level:ERROR
    window: 5m
    threshold: 100
    notify:
      - webhook: https://example.com/hook
```

规则支持变量模板，可以在通知内容中引用查询结果与上下文字段，便于值班人员快速了解情况。

## 性能参考

在 4C8G 的服务器上，单节点写入能力约为 50,000 条/秒，查询 P95 延迟 800ms（扫描 1 亿条）。通过增加 Ingester 与 Store 节点，写入能力可线性扩展。

## 路线图

- 支持 tracing 与 metrics 数据融合分析
- 提供 SSO 与细粒度 RBAC
- 增加异常检测能力，自动发现日志模式变化

## 参与贡献

欢迎提交 Issue 与 Pull Request。提交代码前请确保通过本地测试与代码规范检查。

## License

Apache 2.0
