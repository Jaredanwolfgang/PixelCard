---
layout: section
class: paper-divider
---

# Ursa：一笔支付为什么要存两次？

<p class="paper-kicker">论文二 · PVLDB 2025</p>

<p class="paper-en">Ursa: A Lakehouse-Native Data Streaming Engine for Kafka</p>

<p class="paper-thesis">核心问题：仓库现在要发货，财务月底要对账——流与湖仓能否共用一份数据？</p>


<!--
45 秒。前面 Belfast 解决的是共享日志中「全局排序等待」的问题；第二篇 PVLDB 2025 的 Ursa 转向 Kafka 到湖仓的场景，关注「跨区复制与双份存储」。
假设订单 42 刚完成支付。仓库等这条消息发货；月底，财务会把它和成千上万笔支付一起算进报表。为了满足前一种需求，很多团队用 Kafka 记录并分发消息；为了满足后一种需求，又把同一批数据整理成表。Ursa 问的是：既然都是这些订单，能不能少搬一次、少存一份，同时让现有程序照常工作？

讲述节奏：先看仓库如何知道读到了哪一笔，再看财务需要什么，两条路径讲清后再看 Ursa。Ursa 部分约 10 分钟，留出时间在写入确认和两组读取进度处停顿。
-->

---
layout: default
class: belfast
clicks: 2
---

# 一笔支付，谁在什么时候需要它？

<p class="section-label">同一笔支付，从下单到月底对账</p>

<UrsaPaymentScene :step="$clicks" />

<p class="paper-source">订单与时间为教学示例。</p>

<SlideCurrentNo class="folio" />

<!--
约 45 秒。10 点，订单 42 付款成功，仓库系统正好在维护。支付服务可以先记下这件事，继续接单。五分钟后仓库恢复，从上次停下的地方读到这笔支付，就可以发货。
到了月底，财务想核对整月的支付和退款。仓库发完货，这条支付记录对财务仍然有用。同一件事只发生一次，不同系统却在不同时间需要它。这就是 Kafka 和 Ursa 共同面对的应用场景。
请区分两只钟：财务月底才查账；写入方能等多久收到确认，则取决于这条流水上最急的业务。如果支付请求在等确认，延迟就很重要；如果是独立采集的对账流水，允许多等一会儿，就有空间节省跨区流量。带着这个问题，先看仓库怎样从上次的位置续读。
-->

---
layout: default
class: belfast
clicks: 5
---

# Kafka 怎样存下订单 42，财务又何时能查到？

<p class="section-label">传统入湖路径　／　支付主题的一条分区日志</p>

<UrsaKafkaWritePath :step="$clicks" />

<p class="paper-source">高亮箭头跟随一笔支付，终点为 S3 上的表。</p>

<SlideCurrentNo class="folio" />

<!--
约 100 秒。支付主题可以分成多条流水，每条叫一个分区。图中只跟订单 42 在分区 0 走一次，灰色节点交代论文图 1 的部署背景。
① 找到分区。支付服务用订单号作键，按分区规则选中分区 0，把请求发给负责写这条流水的服务器 Broker 2。
② 追加日志。订单 42 写到末尾，得到位置 100。42 是业务订单号，100 是这条分区内的位置，叫 offset，其他分区独立编号。
③ 复制副本。指向 A、C 两区的箭头表示记录传输方向。只计正文，B 区每写 1 MB，两个跟随副本各拉取一份，共用约 2 MB 跨区流量。这让单区故障时仍有副本，也使高吞吐写入的流量费用上升。
④ 回复成功。这里设 acks=all，三份副本都在同步集合内，并满足最少同步副本数。跟随副本追上后，主副本确认写入。
⑤ 仓库续读。沿图中第五步的箭头，从 Broker 2 看向仓库。仓库刚读的是位置 100 的订单 42，仓库节点和财务连接器旁分别标有下次读取的位置。仓库和替财务搬数据的连接器属于两个消费者组，各自记住下次从哪里读。仓库处理完 100，把进度提交到 101；连接器仍能从 100 读取订单 42。只要记录在保留期内，读取它不会把它移走。
⑥ 搬入湖仓。看图中通往右下角湖仓表的箭头。连接器从 100 读出同一条订单，攒批写文件并提交湖仓表，此时财务才可以用 SQL 查到。连接器处理完成并提交读取进度后，下次从 101 读。翻页前请听众记住从 B 区去 A、C 两区的两条复制箭头。
-->

---
layout: default
class: belfast
---

# 每条流水都需要这么快的写入确认吗？

<p class="section-label">写入延迟、跨区容灾与带宽成本的取舍</p>

<div class="pair">

<div>

## 低延迟路径：支付请求等回复

- **诉求**：尽快收到确认，且单区故障不丢数据
- **代价**：三区副本同步，每写 **1 MB** 正文产生约 **2 MB** 跨区复制流量

</div>

<div>

## 成本优先路径：独立流水可攒批

- **前提**：允许稍晚收到确认（如独立采集的对账流水）
- **做法**：同区攒批写入对象存储，由存储层负责冗余，省去 broker 间跨区复制

</div>

</div>

<p class="takeaway">高吞吐下跨区复制成本线性放大：能否用适度攒批，换取更低带宽与存储开销？</p>
<p class="paper-source">1 MB → 2 MB 只计两个远端副本的正文，忽略协议开销和重试。</p>

<SlideCurrentNo class="folio" />

<!--
约 30 秒。请大家回想 B 区把同一条订单传到 A、C 两区的两支箭。多副本用于容灾，等待副本确认本身也有开销。持续写得越快，跨区复制就占用越多带宽；按传输量计费时，费用也随数据量上升。如果每笔支付都在等确认，低延迟的复制磁盘路径有价值。如果是独立采集的流水，能接受攒批的等待时间，我们就有了另一种写法。下一页看 Ursa 怎么走这条路。
-->

---
layout: default
class: belfast
clicks: 5
---

# Ursa 怎样存下订单 42，财务又何时能查到？

<p class="section-label">Ursa 入湖路径　／　跟随同一笔支付</p>

<UrsaOrderWritePath :step="$clicks" />

<p class="paper-source">图中采用对象存储 WAL 和 Ursa 托管表（SBT）。</p>

<SlideCurrentNo class="folio" />

<!--
约 80 秒。请听众看下方三个状态：位置有没有分配、支付服务有没有收到确认、财务查表能不能看到订单。沿用 Kafka 图中应用、broker、后台服务和目标存储的列位置；左半边的虚线表示可用区，右半边是共享服务。Kafka 在 leader 追加日志时确定位置，请留意 Ursa 哪一步才出现 100。

① 同区接收（8 秒）。同一笔支付、同一个分区，客户端连接同区 broker，写入仍用 Kafka 协议。
② 存入 WAL（10 秒）。这页选成本优先的路径。同区接收后，攒一批写对象存储，由存储服务负责冗余，broker 之间省去复制消息正文的跨区流量。代价是先到的记录要等成批。写稳后已有正文，offset 还待分配。需要低延迟和多区容灾时，Ursa 也支持短暂攒批、用复制磁盘写日志。
③ 分配 offset（15 秒）。若有两台 broker 同时写分区 0，它们都通过 Oxia 提交。Oxia 协调分区内顺序，分配这批记录的位置并登记 WAL 地址，一次事务一起生效。订单 42 在例子里得到 100，提交后即可按 offset 读取。
④ 回复成功与故障接手（约 23 秒）。先看绿色实线，支付端收到确认。问：如果 Broker 1 此刻宕机，仓库还能读到订单 42 吗？沿虚线看 Broker 2。请求重试并转到健康节点后，它用分区 0 的位置 100 查 Oxia，再从 WAL 读出正文，无需从故障节点搬走日志。Ursa 取消了数据分区的固定主节点；Oxia 自己仍通过分片主节点和多数副本提交元数据。这时财务查表还看不到订单。
⑤ 整理文件（12 秒）。后台读出 WAL，按分区生成 Parquet。停在文件已出现、表尚未提交的时刻，问财务能否在旧快照中查到这笔支付。
⑥ 提交湖仓表（12 秒）。文件登记到表的新快照后，SQL 才可见。压实还会更新流索引，使原来的位置 100 指到 Parquet。索引更新和表快照各有提交机制，图中最后一步强调的是 SQL 的可见条件。
-->

---
layout: default
class: belfast
clicks: 3
---

# 同一笔订单，两种系统分别把它存在哪里？

<p class="section-label">把两种设计放在一起看</p>

<UrsaModelComparison :step="$clicks" />

<p class="paper-source">右图采用对象存储 WAL 和 Ursa 托管表。</p>

<SlideCurrentNo class="folio" />

<!--
约 90 秒。按步骤讲，第一步只看写入：左边由负责这个分区的服务器接收并排序，它叫分区 leader；右边可在同区接收，先把原始消息成批存入对象存储。第二步看仓库：两边都能按位置 100 读，右边由 Oxia 登记位置。第三步看财务：左边靠连接器搬运，右边在系统内部整理文件并提交表。最后请看两条回放路径：左边从 Kafka 日志重读，右边仓库和财务读同一份 Parquet。回放箭头是逻辑路径，客户端实际通过 Ursa 的服务器读取。此处是 Ursa 托管表（SBT）。整理成功、索引已切换且旧 WAL 满足回收条件后，仓库和财务读同一批历史文件。若投递到外部表（SDT），Ursa 会为目标表另写 Parquet，内部与外部各保留一份。
-->

---
layout: default
class: belfast
clicks: 1
---

# 同一批支付，钱省在哪一项？

<p class="section-label">200 个客户端写 2 小时，共 100 亿条记录 · Kafka 日志保留 7 天，湖仓保留 1 个月</p>

<UrsaCostResults :step="$clicks" />

<p class="paper-source">跨区费用为该配置下的估算，计算费按方案合计。</p>
<SlideCurrentNo class="folio" />

<!--
约 50 秒。先横着读柱长：磁盘 Kafka 35.31 美元，分层 Kafka 11.98，Ursa 2.71。重点看紫色，同一批数据换一种保留方式，支出就明显改变。这个成本案例用六个分区、两小时写入 100 亿条；输入经 LZ4 压缩约 180 GB，整理为 2,597 个 Parquet 文件，共 55 GB。旧 WAL 可回收，历史回放与表查询共用这些文件。
按一次方向键，横读计算一行。Kafka 的 broker 和外部连接器各 0.52 美元；Ursa 的 broker 和内部整理服务合计 1.04 美元。再看跨区费，Ursa 的少量元数据流量按约零计，对象存储仍做冗余。最后看 S3 请求的 0.40 美元。总额只适用于这组资源、流量和保留期；这次计费采用的机器与下一页性能基准不同。
-->

---
layout: default
class: belfast
clicks: 3
---

# 流量上去后，写入确认还扛得住吗？

<p class="section-label">AWS 3 可用区 · S3 对象存储 WAL · 6 生产者 / 6 消费者 / 12 节点运行 Ursa broker 与 Oxia</p>

<UrsaPerformance :step="$clicks" />

<p class="qualifier">发布延迟 = 发出消息至写入方收到确认；财务首次用 SQL 查到订单的延迟分布，论文未报告。</p>
<p class="paper-source">圈标为读图提示，数值为图上近似读数。</p>
<SlideCurrentNo class="folio" />

<!--
约 95 秒。前两图横轴都是实际运行的秒数，纵轴是每秒处理的数据量；后两图横轴换成百分位，纵轴换成发布延迟。同一条曲线从左到右表示从常见写入到少数很慢的写入。
① 图 6（15 秒）。p 表示每个主题的分区数。可以带大家算一次，红线是 100 × 5 = 500 个分区，黄线是 1,000 × 3 = 3,000 个。沿 5,000 MB/s 水平线扫过去，四条曲线没有持续分开。这组配置里吞吐接近，不能由此推出无限增加分区也不会下降。
② 图 7（15 秒）。同一时刻比较三种消息大小，观察整段走势；64 KB 偶尔冲高，但要看持续字节吞吐。相同 GB/s 下，小消息要求每秒处理更多条。
③ 图 8（30 秒）。写入速率固定为 1 GB/s。指向 P99 的圈标：从横轴上来，从交点向左读毫秒。绿色未压缩 1∶5 约 2.1 秒，紫色为同一读写条件压缩后约 0.5 秒。这里约 99% 写入在该时间内得到确认。§7.2 正文对 P99 的概括与绿色曲线有出入，讲解用图上数。第 7 节未给出同配置 Kafka 延迟曲线。
④ 图 9（35 秒）。回到仓库离线的例子：一边补旧订单，一边写新订单。观察 P99.9 附近，2 GB/s 未压缩的绿色陡升至约 28 秒，压缩后的黄色约 1–2 秒。它回答的是追读对新写入的影响。§7.4 报告峰值 CPU 通常为 30–60%，作者将网络 I/O 列为主要瓶颈；曲线本身无法拆分网络、排队和攒批各自的影响。§7.5 另有生产部署案例，属于作者的现场报告，与这四张受控实验图分开解读。
-->

---
layout: default
class: belfast
---

# 什么情况下，这笔支付值得走 Ursa？

<p class="section-label">回到同一项需求：仓库实时续读，财务长期查账</p>

<div class="pair">

<div>

## 优先传统 Kafka + 湖仓表

- 写入方对**毫秒级确认**极其敏感，无法接受对象存储攒批
- 实时流与离线分析各自独立运维，预算可覆盖跨区复制与双份存储

</div>

<div>

## 优先 Ursa 托管湖仓表（SBT）

- **流式回放**与 **SQL 查账**并存，希望后台整理后共用一份 Parquet
- 可接受攒批写入延迟（或按需切复制磁盘），以显著压缩跨区与存储成本

</div>

</div>

<p class="takeaway">选型抓手：在同等回放期与查账期下比总成本，再实测「仓库可读」与「财务可查」两段延迟。</p>



<SlideCurrentNo class="folio" />

<!--
40 秒。两条路径都支持财务长期查账。第 18 页的七天是论文的计费假设，Kafka 的日志保留期可按需设置；导入湖仓的表也可以独立保留。回到订单 42。位置 100 解决了仓库从哪接着读的问题，湖仓表解决了财务如何查历史账的问题。Ursa 值得研究，是因为在两种需求并存时，同一份历史文件能同时服务两方。能不能采用，还要看业务能等多久。最直接的验证是从发出一笔有标记的支付开始，一路记录仓库首次读到和财务首次查到两个时刻。补充提问可讲故障：写好 WAL 但索引未提交时，消费者还读不到该记录；索引已提交但回复丢失时，重试能否去重应另行验证。
-->

---
layout: default
class: belfast
---

# 参考资料 · 论文与图表

<div class="ref-list">

**Belfast**　Shreesha G. Bhat, Tony Hong, Xuhao Luo, Jiyu Hu, Aishwarya Ganesan, Ramnatthan Alagappan. [Low End-to-End Latency atop a Speculative Shared Log with Fix-Ante Ordering](https://www.usenix.org/conference/osdi25/presentation/bhat). OSDI 2025, pp. 465–481.

第 3–6 页据 §2、§3.1–3.2、§5，图 1、3 和配额示例。第 7–11 页据 §4.3、§6、§8；图 7、8(c) 的比值重绘为柱图，Lag-Fix 实验使用图 10。

**Ursa**　Matteo Merli, Sijie Guo, Penghui Li, Hang Chen, Neng Lu. [Ursa: A Lakehouse-Native Data Streaming Engine for Kafka](https://doi.org/10.14778/3750601.3750636). PVLDB 18(12), 2025, pp. 5184–5196.

第 13–17、20 页据 §2–5，订单与故障动画参照图 1、4 绘制。第 18 页按 §8 表 1、图 10 重绘成本图；第 19 页使用 §7 图 6–9 原图并添加读数圈标。

</div>

<SlideCurrentNo class="folio" />

---
layout: default
class: belfast
---

# 参考资料 · 文档与模板

<div class="ref-list">

**阅读方法**　S. Keshav. [How to Read a Paper](https://doi.org/10.1145/1273445.1273458). ACM SIGCOMM Computer Communication Review, 37(3), 2007.

**Kafka**　Apache Kafka 官方文档。[平台与事件流入门](https://kafka.apache.org/intro/) · [分区副本与确认机制](https://kafka.apache.org/41/design/design/#replication) · [主题与日志保留配置](https://kafka.apache.org/41/configuration/topic-configs/#retention.ms)。

**元数据与湖仓**　[Oxia 项目文档](https://github.com/oxia-db/oxia) · [Apache Iceberg 官方文档](https://iceberg.apache.org/docs/latest/)。

**实验工具**　[StreamNative 的 OpenMessaging Benchmark 仓库](https://github.com/streamnative/openmessaging-benchmark)，Ursa §7 给出的基准测试框架。

**演示模板**　陈伟浩，[THU-PPT-Theme](https://github.com/atomiechen/THU-PPT-Theme)。本汇报使用其 Slidev 移植版，原模板采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 许可。

</div>

<SlideCurrentNo class="folio" />
