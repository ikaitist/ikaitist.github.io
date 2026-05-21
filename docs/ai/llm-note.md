# 大模型学习笔记

::: tip 标签
<span class="badge badge-blue">llm</span> <span class="badge badge-yellow">aigc</span>
:::

## 前言

大语言模型（LLM）正在重塑软件开发的范式。本文记录我在学习 LLM 过程中的核心知识点，包括 Transformer 架构原理、主流模型对比以及实际应用中的注意事项。

## 正文

### 一、Transformer 核心原理

Transformer 架构的核心是 **自注意力机制（Self-Attention）**，它允许模型在处理序列时关注输入的不同位置。

#### 1.1 注意力机制公式

```python
import torch
import torch.nn as nn
import math

class SelfAttention(nn.Module):
    def __init__(self, embed_size, heads):
        super().__init__()
        self.embed_size = embed_size
        self.heads = heads
        self.head_dim = embed_size // heads
        
        self.values = nn.Linear(embed_size, embed_size)
        self.keys = nn.Linear(embed_size, embed_size)
        self.queries = nn.Linear(embed_size, embed_size)
        self.fc_out = nn.Linear(embed_size, embed_size)
    
    def forward(self, values, keys, query, mask):
        N = query.shape[0]
        value_len, key_len, query_len = values.shape[1], keys.shape[1], query.shape[1]
        
        values = self.values(values).view(N, value_len, self.heads, self.head_dim)
        keys = self.keys(keys).view(N, key_len, self.heads, self.head_dim)
        queries = self.queries(query).view(N, query_len, self.heads, self.head_dim)
        
        # Attention Score: Q @ K^T / sqrt(d_k)
        energy = torch.einsum("nqhd,nkhd->nhqk", [queries, keys])
        
        if mask is not None:
            energy = energy.masked_fill(mask == 0, float("-1e20"))
        
        attention = torch.softmax(energy / math.sqrt(self.head_dim), dim=3)
        
        out = torch.einsum("nhql,nlhd->nqhd", [attention, values]).reshape(
            N, query_len, self.embed_size
        )
        
        return self.fc_out(out)
```

### 二、主流模型对比

| 模型 | 参数量 | 上下文长度 | 特点 | 适用场景 |
|------|--------|-----------|------|----------|
| GPT-4 | 未公开 | 128K | 推理能力强，多模态 | 复杂任务、代码生成 |
| Claude 3 | 未公开 | 200K | 长文本处理优秀 | 文档分析、阅读 |
| Llama 3 | 8B/70B | 8K | 开源可商用 | 私有化部署 |
| Qwen 2 | 7B/72B | 128K | 中文理解强 | 中文应用 |
| Gemini Pro | 未公开 | 1M | Google 生态集成 | 多模态应用 |

### 三、实际应用建议

#### 3.1 模型选择策略

```
┌─────────────────────────────────────┐
│  任务简单 + 预算有限  →  开源小模型    │
│  任务复杂 + 精度要求高 →  商业大模型   │
│  数据敏感 + 私有化需求 →  本地部署     │
│  长文档处理           →  长上下文模型  │
└─────────────────────────────────────┘
```

#### 3.2 API 调用最佳实践

```python
from openai import OpenAI

client = OpenAI()

# 使用流式输出提升体验
response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "你是一个技术文档助手"},
        {"role": "user", "content": "解释什么是 RAG"}
    ],
    stream=True,  # 启用流式输出
    temperature=0.7,  # 控制创造性
    max_tokens=1000
)

for chunk in response:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

### 四、RAG 基础架构

RAG（Retrieval-Augmented Generation）是目前最常见的 LLM 应用架构：

1. **文档加载** → 2. **文本分割** → 3. **向量化存储** → 4. **检索召回** → 5. **上下文生成**

## 总结

| 知识点 | 要点 |
|--------|------|
| 注意力机制 | Self-Attention 是 Transformer 的核心 |
| 模型选型 | 根据任务复杂度、预算、数据敏感度选择 |
| 应用架构 | RAG 是最实用的落地方案 |
| 工程优化 | 流式输出、缓存、批处理提升用户体验 |

::: details 学习资源推荐
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762) — Transformer 原论文
- [LLM University](https://cohere.com/llmu) — Cohere 的免费课程
- [Hugging Face Transformers](https://huggingface.co/docs/transformers) — 实践教程
:::

![LLM 应用架构图](/images/ai/llm-arch.png)
*RAG 典型应用架构*
