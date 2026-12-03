<template>
  <el-drawer title="琴谱信息详情" v-model="visible" direction="rtl" size="60%" append-to-body :before-close="handleClose" class="detail-drawer">
    <div v-loading="loading" class="drawer-content">
      <h4 class="section-header">基本信息</h4>
      <el-row :gutter="20" class="mb8">
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">琴谱标题：</label>
            <span class="info-value plaintext">
              {{ info.title }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">难度：</label>
            <span class="info-value plaintext">
              <dict-tag :options="sys_mode" :value="info.difficulty" />
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" class="mb8">
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">封面图地址：</label>
            <span class="info-value plaintext">
              {{ info.coverUrl }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">简介：</label>
            <span class="info-value plaintext">
              {{ info.summary }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" class="mb8">
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">状态：</label>
            <span class="info-value plaintext">
              <dict-tag :options="piano_status" :value="info.status" />
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">备注：</label>
            <span class="info-value plaintext">
              {{ info.remark }}
            </span>
          </div>
        </el-col>
      </el-row>
    </div>
  </el-drawer>
</template>

<script setup lang="ts" name="ScoreViewDrawer">
import type { PianoScore } from "@/types/api/piano/score"
import { getScore } from '@/api/piano/score'

const { sys_mode, piano_status } = useDict('sys_mode', 'piano_status')

const visible = ref<boolean>(false)
const loading = ref<boolean>(false)
const info = reactive<Partial<PianoScore>>({})

const open = async (scoreId: number): Promise<void> => {
  visible.value = true
  loading.value = true
  try {
    const res = await getScore(scoreId)
    Object.assign(info, res.data ?? {})
  } catch (error) {
    console.error('获取琴谱信息信息失败:', error)
  } finally {
    loading.value = false
  }
}

const handleClose = (): void => {
  visible.value = false
  Object.keys(info).forEach(key => delete (info as any)[key])
}

defineExpose({ open })
</script>
