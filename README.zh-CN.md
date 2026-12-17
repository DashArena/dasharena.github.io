[English](README.md) · **简体中文**

# DashArena

**[进入互动体验](https://dasharena.github.io/?lang=zh#arena)** · [本地预览与统计](PREVIEW.md)

6 个任务、38 组盲评。试试筛选器，看看图表如何变化，再投出一票。揭晓后，你可以看到两边的模型身份和 DashJudge 当时的评判理由，也可以把同一组作品分享给同事。

**DashArena: Benchmarking LLMs on Interactive Analytic Dashboard Generation**

**AAAI 2027** &nbsp; · &nbsp; Xiaotong Wang, Dazhen Deng &nbsp; · &nbsp; Zhejiang University

[阅读论文](https://arxiv.org/abs/2608.10567) · [代码](https://github.com/xtitx0327/DashArena) · [数据集](https://huggingface.co/datasets/xiaotongwang/DashArena) · [DashJudge-8B](https://huggingface.co/xiaotongwang/DashJudge-8B)

**要据此做决定，你更信任哪一张仪表盘？** 下面有两组真实案例。先看首屏选一张，再翻看浏览器的操作记录，最后展开答案，看看 DashJudge 和你想得是否一样。

## 01  ·  在雅典找住处

想按街区和房型比较房源。缩小范围后，还能看出不同选择之间的差异吗？

| A | B |
|:---:|:---:|
| [![athens A](assets/examples/athens/candidate_a/initial.png)](assets/examples/athens/candidate_a/initial.png) | [![athens B](assets/examples/athens/candidate_b/initial.png)](assets/examples/athens/candidate_b/initial.png) |

[任务说明](assets/examples/athens/generation_task.md) · [回放记录 A](assets/examples/athens/candidate_a/trajectory_report.json) · [回放记录 B](assets/examples/athens/candidate_b/trajectory_report.json)

<details>
<summary>查看 DashJudge 的选择和理由</summary>

**A · Claude Opus 4.6。** A 用三个标签页组织信息，街区和房型筛选都能生效。B（Grok 4.3）虽然也能响应部分操作，但几处本该显示图表的区域始终空着。

[完整评判](assets/examples/athens/judge.json)

</details>

## 02  ·  给车队排班

一张仪表盘能响应更多操作，另一张把司机的工作量展示得更清楚。要排下一班车，你会选哪张？

| A | B |
|:---:|:---:|
| [![cargo A](assets/examples/cargo/candidate_a/initial.png)](assets/examples/cargo/candidate_a/initial.png) | [![cargo B](assets/examples/cargo/candidate_b/initial.png)](assets/examples/cargo/candidate_b/initial.png) |

[任务说明](assets/examples/cargo/generation_task.md) · [回放记录 A](assets/examples/cargo/candidate_a/trajectory_report.json) · [回放记录 B](assets/examples/cargo/candidate_b/trajectory_report.json)

<details>
<summary>查看 DashJudge 的选择和理由</summary>

**B · GLM-5.2。** B 的 9 次操作里有 4 次没有可见效果，A（DeepSeek V4 Pro）的 7 次操作中只有 1 次如此。考虑到 B 提供了更细致的司机对比和车队利用率日历，评判模型仍然选择了 B。

[完整评判](assets/examples/cargo/judge.json)

</details>

## 从两组比较到 234 个任务

![从人类原作提炼任务，生成仪表盘，回放操作并两两比较](assets/figures/pipeline_final.png)

我们从人类设计的 Tableau 仪表盘中提炼出分析目标，把目标和数据交给模型。模型自行设计仪表盘并提出操作步骤。浏览器逐步执行这些操作，让评判模型看到作品用起来究竟如何。

在 99 组形成了人类多数意见的比较中，交互证据让 DashJudge 与人类的一致率从 **71.7% 提升到 79.8%**。可以继续查看[匿名投票](https://github.com/xtitx0327/DashArena/blob/main/records/votes.jsonl)和[主要结果](assets/figures/main_results.pdf)。

[案例索引](assets/examples/manifest.json)记录了这两组作品在正式排行榜中的比较编号。展示顺序可能发生变化，请按模型名对照。
