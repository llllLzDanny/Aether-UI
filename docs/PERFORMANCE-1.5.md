# Aether UI 1.5.0 · Chromium 渲染线程采样

日期：2026-12-09（本地开发构建，未发布）

环境：Mac 本地 Chrome 158.0.8127.108，headless，1440×900，使用 DevTools Performance.getMetrics。
每个场景等待动画稳定后采样一次约 2 秒；未连接真实来客后台；不含系统级 CPU/GPU 利用率。

| 场景 | 实际时间 ms | Renderer Task ms | Script ms | Layout | Recalc Style | JS Heap MiB | CDP Nodes |
|---|---:|---:|---:|---:|---:|---:|---:|
| 展开待机 | 2002 | 3.10 | 0 | 0 | 0 | 2.12 | 571 |
| 悬浮球待机 | 2001 | 0.45 | 0 | 0 | 0 | 2.15 | 571 |
| 10,000 条固定行高队列从顶部滚动到底部 | 2008 | 262.43 | 50.91 | 120 | 240 | 4.69 | 5493 |

CDP Nodes 是渲染进程节点统计，可能包含未回收的离屏节点，不能等同于队列实际挂载行数。另有独立测试验证视口挂载行数受限、自动高度队列能够到达最后一项。单次样本受浏览器、机器负载和调度影响，不作为跨版本提升比率或帧率保证。

复现：
```sh
AETHER_PLAYWRIGHT=/absolute/path/to/playwright-core/index.mjs AETHER_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run test:profile
```

后续：真实后台/有头 Chrome 多次采样，Chrome tracing 或系统工具单独验证 GPU，建立固定硬件基线。
