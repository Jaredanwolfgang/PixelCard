---
theme: ../../templates/tsinghua/theme
layout: cover
class: course-cover
title: 大数据系统基础（B）论文分享
---

# 大数据系统基础（B）论文分享

<div class="paper-subtitles">
  <h2>Belfast · 推测式共享日志与预定排序</h2>
  <h2>Ursa · 面向 Kafka 的湖仓原生流式引擎</h2>
</div>

<p class="team">汇报组员</p>
<p class="members">黄熙涵　林建豪　黄嘉桢　张赓远　肖翊成</p>

<!--
讲者 A · 约 20 秒。今天我们讲 Belfast 和 Ursa 两篇论文。先看 Belfast。假设你刚刷完一笔卡，风控程序要给这笔支付打分。记录明明已经存好了，程序为什么还得等？
-->

---
layout: section
class: paper-divider
---

# Belfast：推测式共享日志与预定排序

<p class="paper-kicker">论文一 · OSDI 2025</p>

<p class="paper-en">Low End-to-End Latency atop a Speculative Shared Log with Fix-Ante Ordering</p>

<p class="paper-thesis">核心问题：分片数据已经持久化，下游计算为何还要干等全局排序？</p>

<!--
过渡页（约 10 秒）。先看第一篇发表在 OSDI 2025 的 Belfast，它关注的是共享日志里全局排序推迟下游计算的问题。
-->

---
layout: default
class: belfast
clicks: 2
---

# 一笔支付已经写稳，风控程序还在等什么？

<p class="section-label">背景与原理</p>

<BelfastTiming :step="$clicks" />

<SlideCurrentNo class="folio" />

<!--
讲者 A · 55 秒
银行每秒收到很多笔支付，记录会写到不同分片。风控程序按日志里的先后顺序，逐笔更新账户的累计支出。这笔支付已经存好了，可隔壁分片也收到了交易。哪一笔排在前面，还要等排序层来定。

点到“确定顺序”。Scalog 要等各个分片把写稳的记录数报上来，排序层才能定下这一批的全局顺序。点到“计算并输出”。现在风控程序才收到这笔支付，开始打分。所以用户等了两段时间，前一段等排序，后一段等计算。论文关心的是从记录产生，到应用能拿结果去做事，一共要多久。
-->

---
layout: default
class: belfast
clicks: 2
---

# Belfast 让风控程序先算起来

<p class="section-label">背景与原理</p>

<BelfastTiming speculative :step="$clicks" />

<SlideCurrentNo class="folio" />

<!--
讲者 A · 65 秒
还是刚才那笔支付。它一写稳，Belfast 就给出一个预测的位置，先把记录交给风控程序。这个“先交付、后确认”的接口，论文叫 SpecLog。

点到“两边同时做”。注意绿色条的起点往左移了。排序层在核对顺序，风控程序也在算分。这段等待原来是空的，现在可以用来做事。点到“确认结果”。如果实际顺序和预测一致，分数算完就能用来发告警。如果分数先算完，就把它暂存到确认到来。

只看这两段时间，原来要把排序和计算的耗时加起来。预测正确、两边同时开工时，大致等到较慢的一边做完就行。那分片怎么知道这笔支付大概排在哪儿？我们一起数一遍。
-->

---
layout: default
class: belfast
clicks: 2
---

# Fix-Ante 怎样算出这笔支付排第 7？

<p class="section-label">背景与原理</p>

<BelfastQuota :step="$clicks" />

<SlideCurrentNo class="folio" />

<!--
讲者 A · 90 秒
假设这笔支付是 S2 在第二轮收到的第一条记录。要算它的位置，S2 得知道前面有多少条。作者想了个办法，各分片先约好每轮各报几条，这个数就叫配额。这里 S1 报一条，S2 和 S3 各报两条。同一轮里按分片编号排。

看第一行，S1 拿走位置 1，S2 接着拿 2 和 3，S3 拿 4 和 5。点到第二轮。大家先自己找一下，这笔支付应该落在哪一格？点到最后一步。前一轮用完五格，第二轮的 S1 又占了第 6 格，所以下一格、也就是第 7 格，留给 S2。S2 手里有配额表，在本地就能算出这个答案。

要是 S1 这轮没有支付怎么办？它可以用一条空记录占位，下游读到就跳过。如果一下来了三笔，就先报配额内的那一笔，其余留到后面的报告。负载长期变化时，配额可以在约定的窗口边界调整。这一页用的是同一窗口内的两轮。
-->

---
layout: default
class: belfast
---

# 风险分数算出来了，什么时候能发告警？

<p class="section-label">背景与原理</p>

<div class="pair">
<div>

## 等确认时

把分数暂存在应用里，也记下这次更新改了哪些状态。告警先留在系统里。

</div>
<div>

## 收到正式顺序后

位置猜对了，就可以用这个分数。猜错了，就撤销受影响的更新，按正式顺序重新计算。

</div>
</div>

<p class="takeaway">上游也要等到排序层确认这条记录的位置，才会收到写入成功的答复。</p>

<SlideCurrentNo class="folio" />

<!--
讲者 A · 40 秒
算出高风险和发出告警是两件事。分数算错了可以重算，短信一旦发出去就收不回来了。所以应用要能撤销还没确认的更新。如果整个分片出了故障，实际顺序偏离预测，应用就退回上一次确认的位置，再按正确顺序往下算。写入端也要等正式顺序确定才能回复成功。

现在请我的搭档接着讲。我们知道程序能提前开工了，那用户到底能早多久拿到结果？
-->

---
layout: default
class: belfast
---

# 作者怎样量出提前计算省下的时间？

<p class="section-label">实验设计与结果</p>

| 想弄清什么 | 作者怎么测 |
| --- | --- |
| 记录早到，结果也会早出来吗？ | 在相同负载下跑 Scalog 和 Belfast，分别计时到交付和到结果可用。 |
| 省下的时间跟计算有多大关系？ | 固定 4 个分片，只改变下游处理一批记录所需的时间。 |
| 一个分片突然忙起来会怎样？ | 给 S1 加一波请求，对比 Belfast 开关 Lag-Fix 时的延迟。 |

<p class="conditions">CloudLab 每台机器配 10 核 CPU、64 GB 内存、25 Gb/s 网卡和 SATA SSD。每条记录 4 KB。</p>

<SlideCurrentNo class="folio" />

<!--
讲者 B · 45 秒
我先说作者怎么比。两套系统都跑在同样的 CloudLab 机器上，写入同样大小的记录。作者还改了 Scalog，让它和 Belfast 一样，由主副本报告已经写稳的记录。统计吞吐时只数真实记录，补进去的空记录不算。

接下来看三组实验。第一组用两只“秒表”，一只在记录交给应用时停，另一只等到应用能输出结果才停。第二组调整计算时长，看提前交付的好处什么时候最大。第三组让一个分片突然变忙，看确认会不会被拖住。
-->

---
layout: default
class: belfast
clicks: 1
---

# 记录更早送到，端到端平均少等约 38%

<p class="section-label">实验设计与结果</p>

<BelfastResults kind="overall" :step="$clicks" />

<SlideCurrentNo class="folio" />

<!--
讲者 B · 60 秒
先看绿色。横轴是两种负载，两分片每秒两万次操作，四分片每秒四万次。两组实验中，下游处理一批记录平均都要 1.5 毫秒。柱子表示 Scalog 的耗时除以 Belfast 的耗时。比如左边的 3.20，意思是 Scalog 要用 3.2 倍的时间，才能把记录送到下游。

点到“应用拿到结果”，看橙色。同样是两分片，端到端的比值只有 1.60。换成等待时间更直观，Belfast 用了原来的八分之五，也就是少等 37.5%。四分片的 1.63 也很接近。为什么两种柱子差这么多？记录到了以后，应用还要排队、计算，有时还得等排序确认。下一张图只改计算时长。
-->

---
layout: default
class: belfast
clicks: 2
---

# 下游每批多算一会儿，能多省多少时间？

<p class="section-label">实验设计与结果</p>

<BelfastResults kind="compute" :step="$clicks" />

<SlideCurrentNo class="folio" />

<!--
讲者 B · 55 秒
这次把分片数固定在四个，横轴只改每批计算时间。先看最左边，每批只算半毫秒，应用很快就算完了，可是顺序还没确认。这时 Scalog 和 Belfast 的耗时比是 1.17。

点中间的 1.5 毫秒。这时计算和排序差不多能一起做完，五组里这一组省得最多，比值是 1.63。再点最右边的 4 毫秒。这时顺序早就确认了，应用却还要接着算。计算占了大头，比值就回落到 1.30。可见省多少时间，得看这两段工作有多少能同时做。
-->

---
layout: default
class: belfast
clicks: 1
---

# S1 突然变忙，为什么要催 S2 报数？

<p class="section-label">实验设计与结果</p>

<BelfastResults kind="burst" :step="$clicks" />

<SlideCurrentNo class="folio" />

<!--
讲者 B · 65 秒
看左图的竖虚线。从这里开始，作者往 S1 突然加了一批请求。S1 很快就能凑满好几轮配额，连着报了好几次。S2 还按原来的速度报。排序层要等 S2 补上相应轮次，才能确认 S1 上那些已经算完的记录。浅橙色是关掉 Lag-Fix 的 Belfast，突发过后，延迟还高了一阵。绿色是完整版本，尖峰小得多。

点到右图。这张图的纵轴是报告编号，同一时刻谁的点高，谁就报得更靠前。蓝点先往上走，说明 S1 走在前面。排序层发现 S2 落后，就让它加快报告，记录不足时可以用空记录补齐。随后橙色方块追上来，排序层终于能确认积压的记录。提前算出来的结果这时才真正用得上。
-->

---
layout: default
class: belfast
---

# Belfast 把等排序的时间用来做计算

<p class="section-label">实验设计与结果</p>

<div class="pair">
<div>

## 对下游有什么好处？

分片按配额预测位置，应用可以提前开工。每批平均算 1.5 ms 时，两组实验的端到端延迟都下降了约 38%。

</div>
<div>

## 应用和写入端要付出什么？

应用要保留能撤销的中间状态，上游仍要等正式确认。在 10 分片实验中，Belfast 的写入延迟比 Scalog 高 5.8%。

</div>
</div>

<p class="bf-credit">作者还测试了扩缩容、慢分片、故障和三类应用。实机最多测到 10 个分片，40 分片的结果使用了仿真分片。</p>

<SlideCurrentNo class="folio" />

<!--
讲者 B · 45 秒
回到开头的风控程序。它现在能在等排序时先算分，等正式顺序到来，再决定能不能发告警。这个做法对“算一会儿才有结果、算错又能撤销”的应用尤其有用。刚才的实验里，每批平均算 1.5 毫秒时，端到端大约少等了 38%。

省下来的是下游的等待。上游写入还要等确认，十个分片时，写入延迟比 Scalog 高了 5.8%。作者在实机上测到十个分片，再用仿真分片扩到四十个。Belfast 就讲到这里，下面请同学来讲 Ursa。
-->

---
src: ./ursa.md
---
