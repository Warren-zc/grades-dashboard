<template>
  <div class="contain">
    <el-card class="box-card">
      <div id="classAvg" style="width: auto; height: 380px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="gradeStack" style="width: auto; height: 380px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="gradeDonut" style="width: auto; height: 320px;"></div>
    </el-card>

  </div>
</template>

<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';

onMounted(() => {
  const myChart = echarts.init(document.getElementById('classAvg'), null, { renderer: 'svg' });
  const classes = ['高一(1)班', '高一(2)班', '高一(3)班', '高一(4)班', '高一(5)班'];
  const avgScores = [78.6, 82.1, 76.4, 85.3, 80.8];

  const option = {
    title: {
      text: '各班平均分对比（期中考试）',
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      right: 0,
    },
    xAxis: {
      type: 'category',
      data: classes,
      name: '班级',
      nameLocation: 'center',
      boundaryGap: true,
      nameGap: 25,
      axisLine: {
        lineStyle: {
          color: 'black'
        }
      },
      axisLabel: {
        interval: 0,
        rotate: 15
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
      top: '20%',
      bottom: '12%',
      left: '10%',
      right: '6%',
    },
    series: [
      {
        name: '平均分',
        type: 'bar',
        data: avgScores,
        barWidth: 30,
        label: {
          show: true,
          position: 'top',
          formatter: '{c}'
        }
      }
    ]
  };
  option && myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize()
  });
})

onMounted(() => {
  const myChart = echarts.init(document.getElementById('gradeStack'), null, { renderer: 'svg' });

  const classes = ['高一(1)班', '高一(2)班', '高一(3)班', '高一(4)班', '高一(5)班'];
  const levelA = [8, 10, 6, 12, 9];
  const levelB = [14, 16, 13, 15, 16];
  const levelC = [10, 8, 12, 7, 8];
  const levelD = [4, 3, 5, 2, 3];
  const levelE = [2, 1, 2, 1, 1];

  const option = {
    title: {
      text: '各班成绩等级分布（堆叠对比）'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    legend: {
      bottom: 0,
      left: 'center'
    },
    grid: {
      left: '8%',
      right: '5%',
      bottom: '18%',
      top: '16%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: classes,
      name: '班级',
      nameLocation: 'center',
      nameGap: 25,
      axisLabel: {
        interval: 0,
        rotate: 15
      },
      axisLine: {
        lineStyle: { color: 'black' }
      }
    },
    yAxis: {
      type: 'value',
      name: '人数',
      nameLocation: 'center',
      nameGap: 40,
      axisLine: {
        lineStyle: { color: 'black' }
      },
      splitLine: {
        lineStyle: { color: '#ccc', width: 0.5 }
      }
    },
    series: [
      { name: 'A(90-100)', type: 'bar', stack: 'total', data: levelA },
      { name: 'B(80-89)', type: 'bar', stack: 'total', data: levelB },
      { name: 'C(70-79)', type: 'bar', stack: 'total', data: levelC },
      { name: 'D(60-69)', type: 'bar', stack: 'total', data: levelD },
      { name: 'E(<60)', type: 'bar', stack: 'total', data: levelE }
    ]
  };
  option && myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize()
  });
})

onMounted(() => {
  const myChart = echarts.init(document.getElementById('gradeDonut'), null, { renderer: 'svg' });

  const option = {
    title: {
      text: '全年级成绩评级占比'
    },
    legend: {
      right: 0,
      orient: 'vertical'
    },
    tooltip: {
      formatter: '{b}: {d}%'
    },
    series: [
      {
        type: 'pie',
        radius: ['45%', '68%'],
        label: {
          show: true,
          formatter: '{b}：{c}人'
        },
        data: [
          { value: 45, name: '优秀(90-100)' },
          { value: 68, name: '良好(80-89)' },
          { value: 52, name: '中等(70-79)' },
          { value: 20, name: '及格(60-69)' },
          { value: 7, name: '不及格(<60)' }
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
    // max-width: 600px;
  }
}
</style>
