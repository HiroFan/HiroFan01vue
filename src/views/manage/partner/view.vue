<template>
  <el-dialog
      title="合作商详情"
      v-model="visible"
      width="620px"
      append-to-body
      :close-on-click-modal="false"
      class="detail-dialog"
  >
    <div v-loading="loading" class="dialog-content">
      <div class="title-line">
        <el-icon color="#409eff"><InfoFilled /></el-icon>
        <span>基本信息</span>
      </div>

      <div class="info-wrap">
        <div class="info-row">
          <label>合作商名称</label>
          <span>{{ info.partnerName ?? '-' }}</span>
        </div>
        <div class="info-row">
          <label>联系人</label>
          <span>{{ info.contactPerson ?? '-' }}</span>
        </div>
        <div class="info-row">
          <label>联系电话</label>
          <span>{{ info.contactPhone ?? '-' }}</span>
        </div>
        <div class="info-row">
          <label>分成比例</label>
          <span>{{ info.profitRatio ?? '-' }}{{ info.profitRatio != null ? '%' : '' }}</span>
        </div>
        <div class="info-row">
          <label>账号</label>
          <span>{{ info.account ?? '-' }}</span>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">关闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts" name="PartnerViewDrawer">
import type { Partner } from "@/types/api/manage/partner"
import { getPartner } from '@/api/manage/partner'
import { InfoFilled } from '@element-plus/icons-vue'

const visible = ref<boolean>(false)
const loading = ref<boolean>(false)
const info = reactive<Partial<Partner>>({})

const open = async (id: number): Promise<void> => {
  visible.value = true
  loading.value = true
  try {
    const res = await getPartner(id)
    Object.assign(info, res.data ?? {})
  } catch (error) {
    console.error('获取合作商管理信息失败:', error)
  } finally {
    loading.value = false
  }
}

const handleClose = (): void => {
  visible.value = false
  Object.assign(info, {})
}

defineExpose({ open })
</script>

<style scoped>
.dialog-content {
  padding: 12px 0;
}

.title-line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 18px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
}

.info-wrap {
  background: #f8fafc;
  border-radius: 8px;
  padding: 16px 20px;
}

.info-row {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px dashed #e5e7eb;
}
.info-row:last-child {
  border-bottom: none;
}

.info-row label {
  width: 104px;
  color: #606266;
  text-align: right;
  margin-right: 16px;
  flex-shrink: 0;
}

.info-row span {
  flex: 1;
  color: #303133;
  word-break: break-all;
}

.dialog-footer {
  text-align: right;
}
</style>
