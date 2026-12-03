<template>
  <el-drawer title="点位管理详情" v-model="visible" direction="rtl" size="60%" append-to-body :before-close="handleClose" class="detail-drawer">
    <div v-loading="loading" class="drawer-content">
      <h4 class="section-header">基本信息</h4>
      <el-row :gutter="20" class="mb8">
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">点位名称：</label>
            <span class="info-value plaintext">
              {{ info.nodeName }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">详细地址：</label>
            <span class="info-value plaintext">
              {{ info.address }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" class="mb8">
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">商圈类型：</label>
            <span class="info-value plaintext">
              <dict-tag :options="business_type" :value="info.businessType" />
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">区域ID：</label>
            <span class="info-value plaintext">
              {{ info.regionId }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" class="mb8">
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">合作商ID：</label>
            <span class="info-value plaintext">
              {{ info.partnerId }}
            </span>
          </div>
        </el-col>
      </el-row>
    </div>
  </el-drawer>
</template>

<script setup lang="ts" name="NodeViewDrawer">
import type { Node } from "@/types/api/manage/node"
import { getNode } from '@/api/manage/node'

const { business_type } = useDict('business_type')

const visible = ref<boolean>(false)
const loading = ref<boolean>(false)
const info = reactive<Partial<Node>>({})

const open = async (id: number): Promise<void> => {
  visible.value = true
  loading.value = true
  try {
    const res = await getNode(id)
    Object.assign(info, res.data ?? {})
  } catch (error) {
    console.error('获取点位管理信息失败:', error)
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
