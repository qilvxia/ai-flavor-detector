# 用户中心 OpenAPI 文档

## 接口概述

用户中心对外提供统一的用户信息查询与更新能力，所有接口均遵循 RESTful 规范，数据格式为 JSON，字符编码为 UTF-8。

基础地址：`https://api.example.com/user-center/v1`

## 认证方式

系统采用 OAuth 2.0 客户端凭证模式。调用方需先向平台申请 `client_id` 与 `client_secret`，通过令牌接口获取 access_token，令牌有效期为 7200 秒。

```http
POST /oauth/token
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials&client_id=xxx&client_secret=xxx
```

令牌临近过期时，调用方应主动刷新。系统对同一 client 的令牌获取频率限制为 60 次/分钟。

## 接口详情

### 查询用户信息

**请求**

```http
GET /users/{userId}
Authorization: Bearer {access_token}
```

**路径参数**

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| userId | string | 是 | 用户唯一标识 |

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "userId": "u10086",
    "nickname": "示例用户",
    "status": "ACTIVE",
    "createdAt": "2025-06-01T10:30:00+08:00"
  }
}
```

### 批量查询

支持一次请求查询最多 100 个用户，超出上限将返回参数错误。批量接口通过逗号分隔的 userId 列表传入，响应中按请求顺序返回结果数组，不存在的用户以 null 占位。

### 更新用户资料

**请求**

```http
PUT /users/{userId}
Content-Type: application/json
```

请求体支持部分更新，仅传入需要修改的字段即可。昵称长度限制为 2-32 个字符，系统会对敏感词进行过滤。

## 错误码

| 错误码 | 含义 | 处理建议 |
|---|---|---|
| 40001 | 参数校验失败 | 检查请求参数格式与取值范围 |
| 40101 | 令牌无效或过期 | 重新获取 access_token |
| 40301 | 无权访问该资源 | 联系管理员开通权限 |
| 42901 | 触发限流 | 按指数退避策略重试 |
| 50001 | 服务内部错误 | 稍后重试，持续失败请反馈 |

## 限流策略

平台对接口调用实施分级限流：查询类接口 100 QPS/client，写入类接口 20 QPS/client。响应头中返回 `X-RateLimit-Remaining` 与 `X-RateLimit-Reset`，调用方可据此实现自适应限流。

## 最佳实践

建议调用方实现令牌本地缓存，避免频繁请求令牌接口；对于批量场景，优先使用批量接口以降低请求数量；网络请求应设置合理的超时时间（建议连接 1s、读取 3s），并实现有限次数的重试。

## 变更记录

- V1.2：批量查询接口上线，限流策略调整
- V1.1：新增用户状态字段
- V1.0：初始版本发布

如有接口相关问题，可通过开发者工单系统联系我们，工作日将在 24 小时内回复。
