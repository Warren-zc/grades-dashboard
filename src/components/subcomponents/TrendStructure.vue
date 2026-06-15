<template>
  <div class="contain">
    <el-card class="box-card">
      <div id="studentTrend" style="width: auto; height: 380px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="genderRatio" style="width: auto; height: 380px;"></div>
    </el-card>
  </div>
</template>
<script setup>
import * as echarts from 'echarts';

import { onMounted } from 'vue';

onMounted(() => {
  const myChart = echarts.init(document.getElementById('studentTrend'), null, { renderer: 'svg' });

  const exams = ['月考1', '月考2', '月考3', '月考4', '期中', '月考5', '月考6', '期末'];
  const score = [71, 74, 69, 78, 82, 80, 86, 88];

  const option = {
    title: {
      text: '学生成绩变化趋势（示例：张同学总分）',
    },
    grid: {
      left: '8%',
      right: '5%',
      bottom: '6%',
      top: '10%',
      containLabel: true,
    },
    legend: {
      right: 0
    },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: exams,
      name: '考试',
      nameLocation: 'center',
      boundaryGap: true,
      nameGap: 30,
      axisLabel: {
        interval: 0,
        rotate: 15
      },
      axisLine: {
        lineStyle: {
          color: 'black'
        }
      }
    },

    yAxis: {
      type: 'value',
      name: '总分（100分制）',
      nameLocation: 'center',
      nameGap: 45,
      min: 60,
      max: 95,
      axisLine: {
        lineStyle: {
          color: 'black'
        }
      },
      splitLine: {
        lineStyle: {
          color: '#ccc',
          width: 0.5
        }
      }
    },

    series: [
      {
        name: '总分',
        type: 'line',
        data: score,
        areaStyle: {},
        smooth: true,
        symbolSize: 8,
        label: {
          show: true,
          position: 'top'
        }
      },
    ],
  };
  option && myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize()
  });
})

onMounted(() => {
  const myChart = echarts.init(document.getElementById('genderRatio'), null, { renderer: 'svg' });

  const option = {
    title: {
      text: '人员性别比例（全年级）',
    },
    legend: {
      right: 0,
      orient: 'vertical'
    },
    tooltip: { formatter: '{b}: {c}人（{d}%）' },
    series: [
      {
        type: 'pie',
        radius: '55%',
        label: {
          show: true,
          formatter: '{b}：{c}人'
        },
        data: [
          { value: 92, name: '男' },
          { value: 100, name: '女' }
        ],
        center: ['45%', '55%']
      }
    ],
  };
  option && myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize()
  });
})

</script>
<style lang="scss">
.contain {
  display: flex;
  flex-wrap: wrap;

  .box-card {
    flex: 1;
    margin-bottom: 20px;
    margin-right: 20px;
    min-width: 500px;
    max-width: 800px;
    
  }
}
</style>
