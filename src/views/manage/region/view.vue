<template>
  <el-drawer title="区域管理详情" v-model="visible" direction="rtl" size="60%" append-to-body :before-close="handleClose" class="detail-drawer">
    <div v-loading="loading" class="drawer-content">
      <h4 class="section-header">基本信息</h4>
      <el-row :gutter="20" class="mb8">
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">区域名称：</label>
            <span class="info-value plaintext">
              {{ info.regionName }}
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

<script setup lang="ts" name="RegionViewDrawer">
import type { Region } from "@/types/api/manage/region"
import { getRegion } from '@/api/manage/region'

const visible = ref<boolean>(false)
const loading = ref<boolean>(false)
const info = reactive<Partial<Region>>({})

const open = async (id: number): Promise<void> => {
  visible.value = true
  loading.value = true
  try {
    const res = await getRegion(id)
    Object.assign(info, res.data ?? {})
  } catch (error) {
    console.error('获取区域管理信息失败:', error)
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
