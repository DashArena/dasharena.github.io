**English** · [简体中文](README.zh-CN.md)

# DashArena

**[Enter the Live Arena](https://dasharena.github.io/#arena)** · [Local preview and analytics](PREVIEW.md)

Try 38 blind comparisons across six tasks. Change a filter, open a chart, then vote. The reveal shows the original DashJudge decision and the models behind the two designs. Share a pair to see whether a colleague agrees.

**DashArena: Benchmarking LLMs on Interactive Analytic Dashboard Generation**

**AAAI 2027** &nbsp; · &nbsp; Xiaotong Wang, Dazhen Deng &nbsp; · &nbsp; Zhejiang University

[Read the paper](https://arxiv.org/abs/2608.10567) · [Code](https://github.com/xtitx0327/DashArena) · [Dataset](https://huggingface.co/datasets/xiaotongwang/DashArena) · [DashJudge-8B](https://huggingface.co/xiaotongwang/DashJudge-8B)

**Which dashboard would you trust with your next decision?** Try two comparisons from DashArena. Pick a design from the opening screens, check what happened in the browser, then see whether DashJudge made the same choice.

## 01  ·  Finding a place to stay in Athens

You want to compare listings by district and room type. Can you narrow the search and still see how the options differ?

| A | B |
|:---:|:---:|
| [![athens A](assets/examples/athens/candidate_a/initial.png)](assets/examples/athens/candidate_a/initial.png) | [![athens B](assets/examples/athens/candidate_b/initial.png)](assets/examples/athens/candidate_b/initial.png) |

[Brief](assets/examples/athens/generation_task.md) · [Replay A](assets/examples/athens/candidate_a/trajectory_report.json) · [Replay B](assets/examples/athens/candidate_b/trajectory_report.json)

<details>
<summary>Reveal the choice and reasoning</summary>

**A · Claude Opus 4.6.** Its district and room filters worked across a three-tab design. B (Grok 4.3) responded to some inputs, but several chart areas stayed empty.

[Read the full comparison](assets/examples/athens/judge.json)

</details>

## 02  ·  Managing a delivery fleet

One dashboard responds to more of the proposed actions. The other offers a closer look at driver workloads. Which would help a dispatcher plan the next shift?

| A | B |
|:---:|:---:|
| [![cargo A](assets/examples/cargo/candidate_a/initial.png)](assets/examples/cargo/candidate_a/initial.png) | [![cargo B](assets/examples/cargo/candidate_b/initial.png)](assets/examples/cargo/candidate_b/initial.png) |

[Brief](assets/examples/cargo/generation_task.md) · [Replay A](assets/examples/cargo/candidate_a/trajectory_report.json) · [Replay B](assets/examples/cargo/candidate_b/trajectory_report.json)

<details>
<summary>Reveal the choice and reasoning</summary>

**B · GLM-5.2.** Four of its nine actions had no visible effect, compared with one of seven in A (DeepSeek V4 Pro). The judge still preferred B for its driver comparisons and fleet utilization calendar.

[Read the full comparison](assets/examples/cargo/judge.json)

</details>

## From two comparisons to 234 tasks

![From a human dashboard to an analysis brief, generated designs, browser replay and pairwise evaluation](assets/figures/pipeline_final.png)

We start with human-authored Tableau dashboards and give models the underlying tables and an analytical goal. Each model builds a dashboard and proposes actions. A browser replays those actions so the judge can see how the design behaves.

On 99 comparisons with a human majority, access to replay evidence raised DashJudge’s agreement from **71.7% to 79.8%**. Explore the [anonymous votes](https://github.com/xtitx0327/DashArena/blob/main/records/votes.jsonl) or compare the [main results](assets/figures/main_results.pdf).

The [example index](assets/examples/manifest.json) connects each gallery pair to the randomized leaderboard run. Match by model name because the display order can change.
