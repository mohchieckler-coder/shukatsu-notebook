# 浏览器端的日语语音转写

此目录随站点同源提供。日语录音在独立 Web Worker 中通过单线程 WebAssembly 转写。首次转写的静态资源约 103 MB，其中 8 份模型、配置和 WASM 文件共 101,273,920 字节。页面可预先下载这 8 份文件，随后再按需加载 JavaScript。浏览器可能因存储策略或剩余空间清理缓存。

模型只生成草稿。日语同音词、固有名词、数字、嘈杂环境和不同口音都可能影响结果。请对照自己的回答核对文字。

## 模型

- [Xenova/whisper-base，固定修订 64da5728](https://huggingface.co/Xenova/whisper-base/tree/64da57285918e20ea79ea5c88eed7197933abaa8) 提供多语言 Whisper Base 的量化 ONNX 文件、分词器和配置。模型卡标注 Apache-2.0，附 [Apache 2.0 许可](licenses/Apache-2.0.txt)。`whisper-base-q8/` 下 7 个文件保持上游原样。
- 原始模型为 [OpenAI Whisper Base](https://huggingface.co/openai/whisper-base)。另附 [OpenAI Whisper MIT 许可](licenses/Whisper.txt)。

## 执行环境

- [Hugging Face Transformers.js 3.8.1](https://www.npmjs.com/package/@huggingface/transformers/v/3.8.1)，[Apache 2.0 许可](licenses/Apache-2.0.txt)。`transformers.min.js` 来自该包的 `dist/`，仅去除末尾的 source map 引用。npm 发布包 SHA-256 为 `207714c36765b87accfd9b7b0672c3505805af97140990e0d9f8ac6e3cd5471e`。
- 该发行包内含 [Hugging Face Jinja](https://www.npmjs.com/package/@huggingface/jinja) 组件，附 [MIT 许可](licenses/Jinja.txt)。
- 该发行包内含 Microsoft ONNX Runtime Web 和 Common。两个 `ort-wasm-simd-threaded.jsep` 文件与 Transformers.js 发行包一致。其依赖为 [onnxruntime-web 1.22.0-dev.20250409-89f8206ba4](https://www.npmjs.com/package/onnxruntime-web/v/1.22.0-dev.20250409-89f8206ba4)，附 [MIT 许可](licenses/ONNXRuntime.txt) 和 [上游第三方声明](licenses/ONNXRuntime-ThirdPartyNotices.txt)。

## 缓存与校验

`worker.js` 列出了 8 个静态资源的相对路径、文件大小和 SHA-256。资源仅通过白名单中的同源 GET 请求获取，下载和缓存读取均会校验，失效文件单独重取。浏览器缓存不可用时，转写可以临时加载模型。音频和转写文字不会写入这个资源缓存。本目录不包含远程推理端点。
