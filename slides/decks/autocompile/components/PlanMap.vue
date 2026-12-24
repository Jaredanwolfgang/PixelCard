<script setup>
import { useNav } from '@slidev/client'
const { go } = useNav()
</script>

<template>
  <svg class="ac-plan" viewBox="56 135 1168 512" role="group" aria-label="方案 C 的计算图、部署方式与实测反馈">
    <defs>
      <marker id="ac-arrow" orient="auto-start-reverse" markerWidth="5" markerHeight="5" refX="4.7" refY="2.5"><path d="M0 0L5 2.5L0 5Z" fill="#40576b"/></marker>
    </defs>
    <path d="M445.5 488 L445.5 417" stroke="#00776F" stroke-width="2.8" marker-end="url(#ac-arrow)"/>
    <path d="M920 417 L920 488" stroke="#192F46" stroke-width="2.6" marker-end="url(#ac-arrow)"/>
    <path d="M622 565 L575 565" stroke="#192F46" stroke-width="2.6" marker-end="url(#ac-arrow)"/>
    <path d="M861 565 L979 565" stroke="#40698D" stroke-width="2.15" marker-end="url(#ac-arrow)" marker-start="url(#ac-arrow)"/>
    <path d="M1054 345.5 L1092 297" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M949 345.5 L973 345.5" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M904 376 L904 364" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M824 297 L859 345.5" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M685 345.5 L718 297" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M1054 248.5 L1092 297" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M949 248.5 L973 248.5" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M904 216 L904 230" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M824 297 L859 248.5" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M685 248.5 L718 297" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M575 278 L622 278" stroke="#192F46" stroke-width="2.6" marker-end="url(#ac-arrow)"/>
    <path d="M269 278 L316 278" stroke="#192F46" stroke-width="2.6" marker-end="url(#ac-arrow)"/>
    <path d="M165.5 354 L165.5 371" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M222.5 284 L165.5 317" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M126 295 L165.5 317" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <path d="M126 222 L126 240" stroke="#3D5670" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
    <rect x="62" y="139" width="207" height="278" fill="none" stroke="#9AAFC0" stroke-width="1.4"/>
    <text x="165.5" y="170.97" style="font-size:21.33px" fill="#192F46" font-weight="650" text-anchor="middle">原始训练图</text>
    <ellipse cx="126" cy="205" rx="28" ry="17" fill="#FFFFFF" stroke="#40698D" stroke-width="1.45"/>
    <text x="126" y="211.77" style="font-size:19.33px" fill="#315E87" font-weight="650" text-anchor="middle">Wᵢ</text>
    <rect x="74" y="240" width="104" height="55" fill="#FFF0D9" stroke="#D58B47" stroke-width="1.45"/>
    <text x="126" y="263.50" style="font-size:16.67px" fill="#A44E18" font-weight="650" text-anchor="middle">AllGather</text>
    <text x="126" y="283.17" style="font-size:16.67px" fill="#A44E18" font-weight="650" text-anchor="middle">词表权重</text>
    <ellipse cx="222.5" cy="267" rx="25.5" ry="17" fill="#FFFFFF" stroke="#40698D" stroke-width="1.45"/>
    <text x="222.5" y="274.00" style="font-size:20px" fill="#315E87" font-weight="650" text-anchor="middle">hᵢ</text>
    <rect x="94" y="317" width="143" height="37" fill="#EAF2F9" stroke="#7795AE" stroke-width="1.45"/>
    <text x="165.5" y="341.80" style="font-size:18px" fill="#192F46" font-weight="650" text-anchor="middle">Linear</text>
    <rect x="85" y="371" width="161" height="35" fill="#EAF2F9" stroke="#7795AE" stroke-width="1.45"/>
    <text x="165.5" y="394.57" style="font-size:17.33px" fill="#192F46" font-weight="650" text-anchor="middle">Cross Entropy</text>
    <rect x="316" y="139" width="259" height="278" fill="none" stroke="#00776F" stroke-width="1.4"/>
    <rect x="316" y="139" width="259" height="45" fill="#00776F" stroke="none" stroke-width="0"/>
    <text x="445.5" y="168.97" style="font-size:21.33px" fill="#FFFFFF" font-weight="650" text-anchor="middle">Agent 联合规划</text>
    <text x="445.5" y="215.07" style="font-size:17.33px" fill="#223B50" text-anchor="middle">目标是提高吞吐，保持数值一致</text>
    <text x="445.5" y="243.07" style="font-size:17.33px" fill="#223B50" text-anchor="middle">拓扑、容量、算子库与部署经验</text>
    <rect x="330" y="267" width="231" height="35" fill="#E2F2EF" stroke="none" stroke-width="0"/>
    <text x="445.5" y="291.03" style="font-size:18.67px" fill="#087268" font-weight="650" text-anchor="middle">候选 C · FSDP8</text>
    <g class="jump" role="link" tabindex="0" aria-label="前往第 4 页" @click.stop="go(4)" @keydown.enter.stop="go(4)">
    <text x="334" y="328.07" style="font-size:17.33px" fill="#4F6375" text-anchor="start">① 训练图</text>
    <text x="555" y="328.30" style="font-size:18px" fill="#192F46" font-weight="650" text-anchor="end">整块投影</text>
    </g>
    <g class="jump" role="link" tabindex="0" aria-label="前往第 5 页" @click.stop="go(5)" @keydown.enter.stop="go(5)">
    <text x="334" y="361.07" style="font-size:17.33px" fill="#4F6375" text-anchor="start">② 调度</text>
    <text x="555" y="361.30" style="font-size:18px" fill="#192F46" font-weight="650" text-anchor="end">24 层 / 4 槽</text>
    </g>
    <g class="jump" role="link" tabindex="0" aria-label="前往第 6 页" @click.stop="go(6)" @keydown.enter.stop="go(6)">
    <text x="334" y="394.07" style="font-size:17.33px" fill="#4F6375" text-anchor="start">③ 放置</text>
    <text x="555" y="394.30" style="font-size:18px" fill="#192F46" font-weight="650" text-anchor="end">归约槽优先</text>
    </g>
    <rect x="622" y="139" width="596" height="278" fill="none" stroke="#9AAFC0" stroke-width="1.4"/>
    <text x="636" y="169.47" style="font-size:21.33px" fill="#192F46" font-weight="650" text-anchor="start">① 词表分片后整块投影</text>
    <text x="1201" y="167.33" style="font-size:16.67px" fill="#4F6375" text-anchor="end">8 个进程中展示 2 个</text>
    <rect x="718" y="264" width="106" height="66" fill="#FFF0D9" stroke="#D58B47" stroke-width="1.45"/>
    <text x="771" y="292.68" style="font-size:18px" fill="#A44E18" font-weight="650" text-anchor="middle">AllGather</text>
    <text x="771" y="313.92" style="font-size:18px" fill="#A44E18" font-weight="650" text-anchor="middle">隐藏向量</text>
    <rect x="1092" y="264" width="113" height="66" fill="#FFF0D9" stroke="#D58B47" stroke-width="1.45"/>
    <text x="1148.5" y="292.84" style="font-size:17.33px" fill="#A44E18" font-weight="650" text-anchor="middle">分布式 CE</text>
    <text x="1148.5" y="313.29" style="font-size:17.33px" fill="#A44E18" font-weight="650" text-anchor="middle">归约统计量</text>
    <ellipse cx="660.5" cy="248.5" rx="24.5" ry="18.5" fill="#FFFFFF" stroke="#40698D" stroke-width="1.45"/>
    <text x="660.5" y="255.27" style="font-size:19.33px" fill="#315E87" font-weight="650" text-anchor="middle">h₀</text>
    <ellipse cx="904" cy="200.5" rx="29" ry="15.5" fill="#FFFFFF" stroke="#40698D" stroke-width="1.45"/>
    <text x="904" y="207.03" style="font-size:18.67px" fill="#315E87" font-weight="650" text-anchor="middle">W₀</text>
    <rect x="859" y="230" width="90" height="37" fill="#EAF2F9" stroke="#7795AE" stroke-width="1.45"/>
    <text x="904" y="254.80" style="font-size:18px" fill="#192F46" font-weight="650" text-anchor="middle">Linear</text>
    <rect x="973" y="230" width="81" height="37" fill="#FFFFFF" stroke="#97ABBC" stroke-width="1.3"/>
    <text x="1013.5" y="254.57" style="font-size:17.33px" fill="#223B50" text-anchor="middle">logits₀</text>
    <ellipse cx="660.5" cy="345.5" rx="24.5" ry="18.5" fill="#FFFFFF" stroke="#40698D" stroke-width="1.45"/>
    <text x="660.5" y="352.27" style="font-size:19.33px" fill="#315E87" font-weight="650" text-anchor="middle">h₁</text>
    <ellipse cx="904" cy="391.5" rx="29" ry="15.5" fill="#FFFFFF" stroke="#40698D" stroke-width="1.45"/>
    <text x="904" y="398.03" style="font-size:18.67px" fill="#315E87" font-weight="650" text-anchor="middle">W₁</text>
    <rect x="859" y="327" width="90" height="37" fill="#EAF2F9" stroke="#7795AE" stroke-width="1.45"/>
    <text x="904" y="351.80" style="font-size:18px" fill="#192F46" font-weight="650" text-anchor="middle">Linear</text>
    <rect x="973" y="327" width="81" height="37" fill="#FFFFFF" stroke="#97ABBC" stroke-width="1.3"/>
    <text x="1013.5" y="351.57" style="font-size:17.33px" fill="#223B50" text-anchor="middle">logits₁</text>
    <rect x="62" y="488" width="513" height="154" fill="none" stroke="#9AAFC0" stroke-width="1.4"/>
    <g class="jump" role="link" tabindex="0" aria-label="前往第 7 页" @click.stop="go(7)" @keydown.enter.stop="go(7)">
    <text x="80" y="520.97" style="font-size:21.33px" fill="#192F46" font-weight="650" text-anchor="start">④ 训练验证与反馈</text>
    </g>
    <text x="556" y="519.57" style="font-size:17.33px" fill="#00776F" font-weight="650" text-anchor="end">本轮比较 7 个预设方案</text>
    <text x="80" y="556.30" style="font-size:18px" fill="#315E87" font-weight="650" text-anchor="start">数值校验</text>
    <text x="231" y="556.30" style="font-size:18px" fill="#223B50" text-anchor="start">损失、梯度范数与参数更新</text>
    <text x="80" y="589.30" style="font-size:18px" fill="#315E87" font-weight="650" text-anchor="start">端到端性能</text>
    <text x="231" y="589.30" style="font-size:18px" fill="#223B50" text-anchor="start">707.2 tokens/s，MFU 0.680%</text>
    <text x="80" y="622.30" style="font-size:18px" fill="#315E87" font-weight="650" text-anchor="start">运行时诊断</text>
    <text x="231" y="622.30" style="font-size:18px" fill="#223B50" text-anchor="start">核对通信等待和实际存放位置</text>
    <rect x="622" y="488" width="239" height="154" fill="none" stroke="#9AAFC0" stroke-width="1.4"/>
    <text x="741.5" y="519.23" style="font-size:20.67px" fill="#192F46" font-weight="650" text-anchor="middle">计算域 0    /    rank 0</text>
    <rect x="632" y="536" width="219" height="42" fill="#E2F2EF" stroke="#82B7B0" stroke-width="1"/>
    <text x="741.5" y="563.30" style="font-size:18px" fill="#087268" font-weight="650" text-anchor="middle">HBM   4 槽与 1 层参数</text>
    <rect x="632" y="589" width="219" height="41" fill="#F0F3F6" stroke="#B6C4CF" stroke-width="1"/>
    <text x="741.5" y="615.80" style="font-size:18px" fill="#223B50" font-weight="650" text-anchor="middle">DDR   工作区与 23 层</text>
    <rect x="979" y="488" width="239" height="154" fill="none" stroke="#9AAFC0" stroke-width="1.4"/>
    <text x="1098.5" y="519.23" style="font-size:20.67px" fill="#192F46" font-weight="650" text-anchor="middle">计算域 1    /    rank 1</text>
    <rect x="989" y="536" width="219" height="42" fill="#E2F2EF" stroke="#82B7B0" stroke-width="1"/>
    <text x="1098.5" y="563.30" style="font-size:18px" fill="#087268" font-weight="650" text-anchor="middle">HBM   4 槽与 1 层参数</text>
    <rect x="989" y="589" width="219" height="41" fill="#F0F3F6" stroke="#B6C4CF" stroke-width="1"/>
    <text x="1098.5" y="615.80" style="font-size:18px" fill="#223B50" font-weight="650" text-anchor="middle">DDR   工作区与 23 层</text>
    <rect x="622" y="488" width="596" height="154" fill="none" stroke="#9AAFC0" stroke-width="1.4"/>
    <text x="920" y="544.30" style="font-size:18px" fill="#315E87" font-weight="650" text-anchor="middle">C2CCL</text>
    <text x="511" y="458.30" style="font-size:18px" fill="#00776F" font-weight="650" text-anchor="middle">实测反馈</text>
    <text x="1006" y="458.30" style="font-size:18px" fill="#315E87" font-weight="650" text-anchor="middle">③ 部署</text>
    <text x="63" y="458.77" style="font-size:19.33px" fill="#192F46" font-weight="650" text-anchor="start">灵晟运行时</text>
    <text x="197" y="458.53" style="font-size:18.67px" fill="#4F6375" text-anchor="start">每进程 384 MiB</text>
  </svg>
</template>

<style scoped>
.ac-plan {width:100%;height:67.1cqh;display:block;}
.jump {cursor:pointer}
.jump:is(:hover,:focus) text{fill:#660874;text-decoration:underline}
</style>
