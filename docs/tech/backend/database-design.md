# 数据库设计规范

::: tip 标签
<span class="badge badge-blue">backend</span> <span class="badge badge-green">database</span>
:::

## 前言

良好的数据库设计是应用系统稳定运行的基石。本文总结了一套在实际项目中验证过的数据库设计规范，涵盖命名规范、字段设计、索引策略和分表方案。

## 正文

### 一、命名规范

#### 1.1 表名规范

- 统一使用小写字母，单词间用下划线分隔
- 表名使用复数形式，如 `users`、`order_items`
- 避免使用 MySQL 保留字

```sql
-- 推荐
CREATE TABLE user_profiles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

-- 不推荐
CREATE TABLE UserProfile (
  ID INT NOT NULL,
  CreateTime DATETIME
);
```

#### 1.2 字段命名

| 类型 | 命名规则 | 示例 |
|------|----------|------|
| 主键 | `id` 或 `表名_id` | `id` |
| 外键 | `关联表_id` | `user_id` |
| 创建时间 | `created_at` | `created_at` |
| 更新时间 | `updated_at` | `updated_at` |
| 是否删除 | `is_deleted` | `is_deleted` |
| 状态字段 | `status` | `status` |

### 二、字段设计原则

#### 2.1 选择合适的数据类型

```sql
-- 优先使用整型而非字符串作为主键
-- 优先使用 DECIMAL 存储金额
-- VARCHAR 长度按实际业务设定，避免过大

CREATE TABLE products (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL COMMENT '商品名称',
  price DECIMAL(10, 2) NOT NULL COMMENT '商品价格',
  stock INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '库存数量',
  status TINYINT UNSIGNED NOT NULL DEFAULT 1 COMMENT '状态：1-上架 0-下架',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_status_created (status, created_at)
) ENGINE=InnoDB COMMENT='商品表';
```

### 三、索引设计策略

::: tip 索引设计原则
1. 最左前缀原则：复合索引按查询频率排列字段
2. 选择性高的列优先创建索引
3. 避免冗余索引和重复索引
4. 定期分析慢查询日志优化索引
:::

```sql
-- 复合索引示例
CREATE INDEX idx_user_status_created 
ON orders(user_id, status, created_at);

-- 覆盖索引示例
CREATE INDEX idx_user_email_name 
ON users(email, username);
```

### 四、分库分表策略

```sql
-- 按用户 ID 分表示例
-- 用户订单表分为 16 张：orders_00 ~ orders_15
-- 分片键：user_id % 16

-- 查询时根据 user_id 路由到对应表
SELECT * FROM orders_05 WHERE user_id = 123456;
```

## 总结

数据库设计需要平衡规范化与查询性能：

1. **命名规范**保证团队协作效率
2. **字段设计**选择合适类型，预留扩展空间
3. **索引策略**遵循最左前缀，定期优化
4. **分表方案**在数据量增长前提前规划

::: details 延伸阅读
- [MySQL 官方文档 - 优化](https://dev.mysql.com/doc/refman/8.0/en/optimization.html)
- 《高性能 MySQL》
:::
