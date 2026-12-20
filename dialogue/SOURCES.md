# 日语语义追问

本站使用 [hotchpotch/static-embedding-japanese](https://huggingface.co/hotchpotch/static-embedding-japanese/tree/95b3d9c80a7ccf604e2b5daee7b1b3eed6b1a9d3) 的日语静态句向量模型。[MIT 许可证](LICENSE.txt)随附。

- ja.q8 取自 0_StaticEmbedding/model.safetensors。原始 SHA-256 为 f0c60b3d2952fb89e67a063ac4aa558ff4b02facaac5fd674d637b9e2c52ccca。保留基础词表对应的 32702 行、1024 维，逐行以最大绝对值除以 127 得到缩放系数，存为 little-endian float32 数组，后接按行排列的有符号 int8 向量。
- tokens.json 取自同目录 tokenizer.json 的 Unigram 词表。源文件 SHA-256 为 833add01c9eb44e78ffb2d9195caace320de0fcf64d1f4d95bc541b6e30a9fc9。分词得分保留五位小数。
- match.js 在当前浏览器中分词、计算归一化的句向量，并对手帖自带的日语追问进行匹配。结合词语、否定和已问问题过滤，置信度不足时使用规则追问。匹配存在偏差，请结合语境理解问题。

缓存只包含静态模型资源。语音、回答和回答向量不写入该缓存。
