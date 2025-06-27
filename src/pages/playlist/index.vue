<script setup lang="ts">
// ElementUI icon库
import { getAllPlaylists } from '@/api/system'
import { Search } from '@element-plus/icons-vue'


// 歌单搜索变量
const searchKeyword = ref('')

// 歌单列表数组
const playList = ref([])

const queryParams = ref({
    pageNum: 1,
    pageSize: 1,
    // 歌单标题
    title: "",
    // 歌单风格
    style: "",
  })
// 查询数据库中有哪些歌单
const getAllPlaylists = async () => {

}

// 搜索歌单名称事件
const handleSearch = async () => {
  // 会有搜索条件 queryParams 需要重置参数
  queryParams.value = {
    pageNum: 1,
    pageSize: 1,
    // 歌单标题
    title: "",
    // 歌单风格
    style: "",
  }
  // 重新查询歌手信息列表
  await getAllPlaylists()
}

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
    <!-- 搜索栏 -->
    <div class="flex flex-row items-center justify-between mb-4">
      <!-- 复合型输入框 左边有一个icon 右边是输入框
          @keyup.enter="handleSearch" 按下回车键时触发 
        -->
      <el-input
        @keyup.enter="handleSearch"
        v-model="searchKeyword"
        size="large"
        placeholder="搜索歌单"
        :prefix-icon="Search"
      />
    </div>
  </div>
</template>

<style lang="css" scoped>
</style>