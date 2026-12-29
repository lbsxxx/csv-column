# csv-column

一个 CSV 指定列值频次统计工具：读取 CSV 文件，统计指定列中每个值的出现次数，并按值首次出现的顺序逐行输出 `值 次数`。解析时支持带引号的字段，包括引号内的逗号、换行以及用双引号转义的引号。

## 用法

运行 `main.ts`，传入 CSV 文件路径和列索引（从 0 开始）：

```bash
main.ts <input.csv> <column-index>
```

例如统计第 3 列（索引为 `2`）的取值频次：

```bash
main.ts data.csv 2
```

## make.fun 悬赏

本项目对应 make.fun 悬赏：[First to pass: CSV column count](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
