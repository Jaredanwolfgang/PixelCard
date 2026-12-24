<script setup>
import { ref } from 'vue'
const phases=[
 ['提交第 24 层','写入 0 号槽','等待归约','空闲','第 24 层的归约在后台执行，计算线程可以开始第 23 层。'],
 ['提交第 23 层','写入 1 号槽','等待归约','等待归约','两个槽都在使用。第 22 层可以计算，梯度暂时不能写入 0 号槽。'],
 ['等待第 24 层','检查 0 号槽','完成并释放','等待归约','确认第 24 层的归约完成，保存输出分片，释放 0 号槽。'],
 ['提交第 22 层','重用 0 号槽','等待归约','等待归约','第 22 层的梯度已写入 0 号槽。第 23 层仍可继续归约。'],
]
const index=ref(1)
</script>
<template>
  <div class="trace" @click.stop>
    <div class="events"><b>执行顺序</b>
      <button v-for="(p,i) of phases" :key="i" :aria-pressed="i===index" @click="index=i">{{i+1}}　{{p[0]}}</button>
    </div>
    <div class="line"><b>计算线程</b><span v-for="(p,i) of phases" :key="i" :class="{pick:index===i}">{{p[1]}}</span></div>
    <div class="line"><b>归约槽 0</b><span v-for="(p,i) of phases" :key="i" :class="{pick:index===i,done:i===2}">{{i===3?'22':'24'}} 层{{p[2]}}</span></div>
    <div class="line"><b>归约槽 1</b><span v-for="(p,i) of phases" :key="i" :class="{pick:index===i,done:i===0}">{{i?'23 层':''}}{{p[3]}}</span></div>
    <div class="hint" aria-live="polite">{{phases[index][4]}}</div>
  </div>
</template>
<style scoped>
.trace{margin-top:1.4cqh;font-size:1.56cqw}
.events,.line{display:grid;grid-template-columns:12cqw repeat(4,1fr);align-items:center;gap:.25cqw;text-align:center;margin-top:.4cqh}
.trace b{text-align:left}
button,.line span{display:block;line-height:7.6cqh}
button{color:white;background:var(--thu-purple);border:0;cursor:pointer;font-weight:600}
button[aria-pressed=true]{background:var(--sea)}
button:hover,button:focus-visible{outline:3px solid #f4bd53;outline-offset:-3px}
.line span{background:#f4f2f7}
.line .done{color:#536475;background:#f6fafb}
.line .pick{font-weight:700;color:var(--sea);background:var(--mist)}
.hint{font-size:1.68cqw;margin-top:3cqh}
</style>
