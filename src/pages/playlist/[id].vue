<script setup lang="ts">
// ElementUI icon库
// import { Search, VideoPlay } from '@element-plus/icons-vue'
import defaultCoverImg from '@/assets/song.jpg'
import { VideoPlay } from '@element-plus/icons-vue/dist/types'
// import {
//   getAllPlaylists,
//   getFavoritePlaylists,
//   getRecommendedPlaylists,
// } from '@/api/system'
// import { isMobile } from '@/utils'
// import { RecommendedPlay } from '@/api/interface'
// import { ElMessage } from 'element-plus'

onMounted(async () => {})
</script>

<template>
  <div class="flex flex-col gap-y-4 h-full px-4 mx-4 mt-4">
    <!-- 歌曲信息栏 -->
    <div class="flex flex-row w-full">
      <!-- 左边是 歌单封面 -->
      <el-image
        :src="defaultCoverImg"
        class="w-60 h-60 roundned-lg object-cover shadow-lg"
      >
        <template #placeholder>
          <el-image :src="defaultCoverImg" />
        </template>
      </el-image>

      <!-- 右边是 歌单的详细信息 歌单名称 歌单简介 歌单创建人 歌单数量 -->
      <div class="flex flex-col justify-between">
        <!-- 歌单信息 列布局 -->
        <div class="flex flex-col gap-y-4">
          <!-- 歌单名称 -->
          <h1 class="text-3xl font-bold line-clamp-2">经典回顾</h1>
          <!-- 歌单简介 -->
          <p class="text-muted-foreground">阿巴阿巴阿巴</p>
          <!-- 歌单创建人 以及 歌单数量 行布局 -->
          <div class="flex flex-row">
            <!-- 行布局左侧 歌单创建人头像 -->
            <el-image
              :src="defaultCoverImg"
              class="w-12 h-12 rounded-full object-cover"
            >
              <template #placeholder>
                <el-image :src="defaultCoverImg" />
              </template>
            </el-image>
            <!-- 歌单创建人 名字 -->
            <span>Jar Music</span>
            <!-- 歌单歌曲数量 xx首歌曲 -->
            <span>xx 首歌曲</span>
          </div>
        </div>

        <!-- 功能栏列布局 -->
        <div class="flex flex-row gap-x-2">
          <!-- 左侧是 播放全部按钮 带图标 -->
          <button
            class="bg-blue-400 text-white rounded-lg p-3 inline-flex items-center gap-x-2 w-48"
          >
            <!-- VideoPlay图标 -->
            <el-icon size="30">
              <VideoPlay />
            </el-icon>
            播放全部
          </button>
          <!-- 右侧是 喜欢按钮 也是图标 -->
          <button
            class="bg-gray-100 rounded-lg p-3 inline-flex items-center gap-x-2 w-16"
          >
            <!-- 喜欢图标 -->
            <icon-ic:round-favorite class="text-2xl text-red-500"/>
            播放全部
          </button>
        </div>
      </div>
    </div>

    <!--页签 歌曲和评论 -->
  </div>
</template>

<style lang="css" scoped>
:deep(.el-input__wrapper) {
  border-radius: 10px;
}
</style>

