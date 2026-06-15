<template>
  <div class="common-layout">
    <el-container>
      <el-header>
        <el-icon>
          <MagicStick />
        </el-icon>
        学生成绩数据可视化分析系统
      </el-header>
      <el-container>
        <el-aside width="200px">
          <el-menu class="el-menu-vertical-demo" :default-openeds="openeds" :default-active="activeIndex">
            <el-sub-menu index="1">
              <template #title>
                <el-icon>
                  <Menu />
                </el-icon>
                <span>成绩洞察</span>
              </template>
              <router-link to="/overview">
                <el-menu-item index="1-1">
                  班级概览
                </el-menu-item>
              </router-link>
            </el-sub-menu>
            <el-sub-menu index="2">
              <template #title>
                <el-icon>
                  <Folder />
                </el-icon>
                <span>分析看板</span>
              </template>
              <router-link to="/trend">
                <el-menu-item index="2-1">
                  趋势与结构
                </el-menu-item>
              </router-link>
              <router-link to="/assessment"> <el-menu-item index="2-2">
                  综合评估
                </el-menu-item>
              </router-link>
            </el-sub-menu>
          </el-menu>
        </el-aside>
        <el-main>
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { Folder, Menu, MagicStick } from '@element-plus/icons-vue'
import { ref } from 'vue'
const openeds = ref(['1', '2']);
const activeIndex = ref('1-1')
</script>
<style  lang="scss">
.el-container {
  margin: 0;
  height: 100%;

  .el-header {
    background-color: rgb(1, 84, 125);
    color: white;
    line-height: 60px;
    font-size: larger;
  }

  .el-container {
    .el-menu {
      height: 100%;
    }
  }
}
</style>
