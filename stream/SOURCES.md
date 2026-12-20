# 日语实时识别组件

- [vosk-browser 0.0.8](https://www.npmjs.com/package/vosk-browser/v/0.0.8) 由 Ciaran O’Reilly 发布，采用 Apache 2.0。上游代码见 [ccoreilly/vosk-browser](https://github.com/ccoreilly/vosk-browser)。已按 npm 的 SHA-512 校验 [发布包](https://registry.npmjs.org/vosk-browser/-/vosk-browser-0.0.8.tgz)。校验值为 `df9MuChirUGKxP/+4k8tBV6hJOic8IRdJXv64+ET0Ue5CddOzLZINiHOWCka765gBzHJWNtQKgaYakS0FXZIJA==`。
- 本站修改了 `vosk.js` 的 Worker 加载方式。将原发布包内嵌的 Worker 解码为同目录的静态脚本 `vosk-worker.js`，代码内容不变。Worker 内含 WebAssembly 版 Vosk 运行库。发布包内还包含 [uuid 9.0.0](https://github.com/uuidjs/uuid/tree/v9.0.0) 的代码，MIT 许可证见 `LICENSE-uuid.txt`。
- [Alpha Cephei 的 Vosk 日语模型](https://alphacephei.com/vosk/models) 中的 [vosk-model-small-ja-0.22](https://alphacephei.com/vosk/models/vosk-model-small-ja-0.22.zip) 采用 Apache 2.0。下载文件的 SHA-256 为 `efa092d280153a77615e9e0c7d7283e93e600de3d19d3bec686c57ef19d52eac`。按浏览器库要求改为 `model/` 顶层目录，重新封装为 `ja-0.22.tar.gz`，未修改模型内容。封装后 SHA-256 为 `209800a640676ce634996c9c27f2561a853ccf39be12d9a212bf03e768f6d18c`。
- [Apache 2.0 许可证](https://www.apache.org/licenses/LICENSE-2.0) 副本见 `LICENSE.txt`。

`tap.js` 接收浏览器内单声道音频，每 40 毫秒传送一帧。首次准备会从本站加载模型，解压后的模型存放于当前来源的 IndexedDB。录音帧在本机内存中处理，识别模块不将录音或转写保存到数据库。
