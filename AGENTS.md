# 仓库指南

## 项目结构与模块组织

当前仓库为空。添加代码时，请保持目录结构简单且可预测：

- `src/` 用于应用或库的源代码。
- `tests/` 用于自动化测试，并尽量对应 `src/` 的结构。
- `assets/` 用于图片、测试夹具、示例数据等静态文件。
- `docs/` 用于设计说明、架构决策和贡献者文档。

优先使用小而聚焦的模块。不要将生成输出、缓存和构建产物提交到版本控制中。

## 构建、测试与开发命令

目前尚未定义构建或测试命令。添加工具链时，请在此处和相关配置中记录准确命令。

适用时可添加以下示例：

- `npm install` 安装 JavaScript 依赖。
- `npm test` 运行测试套件。
- `npm run build` 生成生产构建产物。
- `make test` 在存在 `Makefile` 时运行项目检查。

每个工作流尽量只保留一个主要命令，避免贡献者猜测入口。

## 编码风格与命名约定

遵循所引入语言和框架的惯例。在工具链建立之前，建议使用：

- JavaScript、TypeScript、JSON、YAML 和 Markdown 使用 2 空格缩进。
- 使用描述性文件名，例如 `user-service.ts`、`api_client.py` 或 `README.md`。
- 使用清晰的函数名和变量名，表达行为或领域含义。

在首次加入实际代码时添加格式化和 lint 配置，并保持格式化自动化。

## 测试指南

目前尚未配置测试框架。新增功能时应同时添加测试，并选择与项目技术栈匹配的框架。

推荐约定：

- 将测试放在 `tests/` 下，或与源文件相邻，并使用 `*.test.ts`、`*.spec.ts` 或 `test_*.py` 等命名。
- 覆盖正常行为、边界情况和回归修复。
- 保持测试夹具精简，并将可复用样本放在 `tests/fixtures/` 下。

## 提交与拉取请求指南

当前目录还不是 Git 仓库，因此没有可参考的既有提交约定。建立历史后，请遵循项目中已有的风格。

在此之前，请使用简洁的祈使式提交信息，例如：

- `Add initial project structure`
- `Implement user import validation`
- `Fix configuration parsing error`

拉取请求应包含简短摘要、测试说明、相关 issue 链接；涉及 UI 变更时，还应附截图或录屏。

## 安全与配置提示

不要提交密钥、API key、本地凭据或特定机器配置。需要配置时，请使用被忽略的环境文件，例如 `.env.local`，并提供带说明的示例文件，例如 `.env.example`。

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read
`specs/001-agent-chat/plan.md`.
<!-- SPECKIT END -->
