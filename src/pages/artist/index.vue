<script setup lang="ts">
// ElementUI icon库
import { MapLocation, Search, User } from '@element-plus/icons-vue'
import { categories } from '@/utils/enum'

// 查询数据库中有哪些分类 歌手分类 地区分类


onMounted(async () => {})
</script>

<template>
  <!-- 
    flex 弹性布局
    flex-col 列布局
    flex-2 2列
    h-full 高度100%
    overflow-hidden 溢出隐藏 
  -->
  <div class="flex flex-row flex-1 h-full overflow-hidden">
    <!-- 左边一列是 歌手分类菜单栏 占一列 -->

    <div class="flex flex-col p-5 ml-3">
      <!-- 标题栏 -->
      <div class="flex flex-row items-center justify-between mb-4">
        <h2 class="text-lg font-semibold">歌手分类</h2>

        <!-- 重置图标 -->
        <button
          class="inline-flex items-center justify-between text-sm text-gray-500"
        >
          <icon-bx:reset class="mr-1 h-5 w-5" />
          重置
        </button>
      </div>

      <!-- 搜索栏 -->
      <div class="flex flex-row items-center justify-between mb-4">
        <!-- 复合型输入框 左边有一个icon 右边是输入框 -->
        <el-input
          size="large"
          placeholder="搜索歌手"
          :prefix-icon="Search"
        />
      </div>
      <div class="flex flex-col h-full">
        <!-- 菜单栏 -->
        <el-menu class="menu" default-active="2">
          <!-- 一级菜单 -->
          <el-sub-menu index="1">
            <template #title>
              <el-icon>
                <User />
              </el-icon>
              <span>{{ categories[0].name }}</span>
            </template>
            <!-- 二级菜单
              一级菜单 1
              二级菜单 1-1 1-2 1-3
              index="1-1" 
            -->
            <el-sub-menu v-for="subMenu in categories[0].subCategories" :key="subMenu.id" 
            :index=" '1-' + subMenu.id ">
              <template #title>{{ subMenu.label }}</template>
              <el-menu-item index="1-1-1">item one</el-menu-item>
            </el-sub-menu>
          </el-sub-menu>
          <!-- 一级菜单 -->
          <el-sub-menu index="2">
            <template #title>
              <el-icon>
                <MapLocation />
              </el-icon>
              <span>地区类型</span>
            </template>

            <el-sub-menu index="2-1">
              <template #title>item four</template>
              <el-menu-item index="2-1-1">item one</el-menu-item>
            </el-sub-menu>
          </el-sub-menu>
        </el-menu>
      </div>
    </div>

    <!-- 右边一列是 歌手信息栏 -->
  </div>
</template>

<style lang="css" scoped>
/* 菜单栏高度拉满屏幕 */
.menu {
  height: 100vh;
}
:deep(.el-input__wrapper) {
  border-radius: 12px;
}
</style>