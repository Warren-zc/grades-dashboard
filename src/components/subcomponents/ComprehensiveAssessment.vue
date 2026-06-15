<template>
  <div class="contain">
    <el-card class="box-card">
      <div id="passGauge" style="width: auto; height: 320px"></div>
    </el-card>
    <el-card class="box-card">
      <div id="subjectAvg" style="width: auto; height: 380px"></div>
    </el-card>
    <el-card class="box-card">
      <div id="abilityRadar" style="width: auto; height: 380px"></div>
    </el-card>
  </div>
</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';

onMounted(() => {
  const myChart = echarts.init(document.getElementById('passGauge'), null, { renderer: 'svg' });

  const option = {
    title: {
      text: '学业达标率（60分及以上）'
    },
    tooltip: {
      formatter: '{b} : {c}%'
    },
    series: [
      {
        name: '达标率',
        type: 'gauge',
        radius: '90%',
        detail: {
          formatter: '{value}%'
        },
        data: [
          {
            value: 86,
            name: '达标率'
          }
        ]
      }
    ]
  };
  option && myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize()
  });
})

onMounted(() => {
  const myChart = echarts.init(document.getElementById('subjectAvg'), null, { renderer: 'svg' });

  const subjects = ['语文', '数学', '英语', '物理', '化学', '生物'];
  const classAvg = [79.2, 81.5, 77.6, 74.3, 72.8, 76.1];
  const gradeAvg = [77.0, 79.4, 76.2, 73.1, 71.5, 74.6];

  const option = {
    title: {
      text: '学科平均分对比（本班 vs 年级）'
    },
    legend: {
      right: 0
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: subjects,
      name: '学科',
      nameLocation: 'center',
      nameGap: 25,
      axisLine: {
        lineStyle: {
          color: 'black'
        }
      },
      axisLabel: {
        interval: 0
      }
    },
    yAxis: {
      type: 'value',
      name: '平均分',
      nameLocation: 'center',
      nameGap: 45,
      min: 60,
      max: 90,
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
    grid: {
      left: '5%',
      right: '5%',
      bottom: '5%',
      top: '10%',
      containLabel: true
    },
    series: [
      {
        name: '本班平均分',
        type: 'bar',
        data: classAvg,
        barWidth: 24,
        label: { show: true, position: 'top' }
      },
      {
        name: '年级平均分',
        type: 'line',
        data: gradeAvg,
        smooth: true,
        symbolSize: 8
      }
    ]
  };
  option && myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize()
  });
})

onMounted(() => {
  const myChart = echarts.init(document.getElementById('abilityRadar'), null, { renderer: 'svg' });

  const option = {
    title: {
      text: '学生多科目能力评估（雷达图）'
    },
    legend: {
      right: 0
    },
    radar: {
      center: ['50%', '60%'],
      indicator: [
        { name: '语文', max: 100 },
        { name: '数学', max: 100 },
        { name: '英语', max: 100 },
        { name: '物理', max: 100 },
        { name: '化学', max: 100 },
        { name: '生物', max: 100 }
      ],
      axisName: {
        color: 'black'
      },
      axisLine: {
        lineStyle: {
          color: '#ccc'
        }
      },
      splitLine: {
        lineStyle: {
          color: '#ccc'
        }
      },
      splitArea: {
        areaStyle: {
          color: ['#fff', 'rgb(246,248,252)']
        }
      }
    },
    series: [
      {
        name: '能力评估',
        type: 'radar',
        data: [
          {
            value: [84, 90, 78, 76, 73, 81],
            name: '张同学'
          },
          {
            value: [79, 82, 76, 74, 72, 75],
            name: '年级平均'
          }
        ]
      }
    ]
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
