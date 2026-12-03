<template>
  <div class="app-container home">
    <el-row :gutter="20">
      <el-col :sm="24" :lg="12" style="padding-left: 20px">
        <h2>HiroFanPiano 钢琴后台管理系统</h2>
        <p>
          这是配套钢琴演奏APP的管理后台，用于乐谱管理、曲库分类、用户记录、演奏数据统计。
          支持乐谱上传、在线预览、权限管理、演奏记录查看，为钢琴学习软件提供后端数据支撑。
        </p>
        <p>
          <b>当前版本:</b> <span>v{{ version }}</span>
        </p>
        <p>
          <el-tag type="success">个人开源项目</el-tag>
        </p>
        <p>
          <el-button
              type="primary"
              icon="Document"
              plain
              @click="goTarget('https://github.com/HiroFan')"
          >访问 GitHub</el-button>
          <el-button
              icon="House"
              plain
              @click="goTarget('')"
          >项目主页</el-button>
        </p>
      </el-col>

      <el-col :sm="24" :lg="12" style="padding-left: 50px">
        <el-row>
          <el-col :span="12">
            <h2>技术选型</h2>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <h4>后端技术</h4>
            <ul>
              <li>SpringBoot</li>
              <li>Spring Security</li>
              <li>JWT</li>
              <li>MyBatis</li>
              <li>MySQL</li>
              <li>Redis</li>
            </ul>
          </el-col>
          <el-col :span="6">
            <h4>前端技术</h4>
            <ul>
              <li>Vue 3</li>
              <li>Pinia</li>
              <li>Element Plus</li>
              <li>Axios</li>
              <li>Sass</li>
              <li>TypeScript</li>
            </ul>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <el-divider />
    <el-row :gutter="20">
      <el-col :xs="24" :sm="24" :md="12" :lg="8">
        <el-card class="update-log">
          <template #header>
            <div class="clearfix">
              <span>📖 核心功能</span>
            </div>
          </template>
          <div class="body">
            <p>• 乐谱管理：上传、编辑、删除乐谱</p>
            <p>• 曲库分类：分级分类管理曲谱</p>
            <p>• 用户管理：APP用户账号管理</p>
            <p>• 演奏记录：查看用户练习数据</p>
            <p>• 权限控制：角色菜单权限分配</p>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" :lg="8">
        <el-card class="update-log">
          <template #header>
            <div class="clearfix">
              <span>📱 配套客户端</span>
            </div>
          </template>
          <div class="body">
            <p>✅ Flutter 跨端钢琴APP</p>
            <p>✅ 支持安卓设备运行</p>
            <p>✅ 钢琴键盘、音效播放</p>
            <p>✅ 读取后台曲库乐谱</p>
            <p>✅ 记录练习时长与演奏记录</p>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" :lg="8">
        <el-card class="update-log">
          <template #header>
            <div class="clearfix">
              <span>📌 项目说明</span>
            </div>
          </template>
          <div class="body">
            <p>本项目基于 RuoYi-Vue3 二次开发</p>
            <p>用于个人学习、毕设/简历项目展示</p>
            <p>源码保留原框架开源协议声明</p>
            <p>持续迭代乐谱相关能力</p>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts" name="Index">
import { ref } from 'vue'
const version = ref<string>('1.0.0')

function goTarget(url: string): void {
  if(url) window.open(url, '__blank')
}
</script>

<style scoped lang="scss">
.home {
  blockquote {
    padding: 10px 20px;
    margin: 0 0 20px;
    font-size: 17.5px;
    border-left: 5px solid #eee;
  }
  hr {
    margin-top: 20px;
    margin-bottom: 20px;
    border: 0;
    border-top: 1px solid #eee;
  }
  .col-item {
    margin-bottom: 20px;
  }

  ul {
    padding: 0;
    margin: 0;
  }

  font-family: "open sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-size: 13px;
  color: #676a6c;
  overflow-x: hidden;

  ul {
    list-style-type: none;
  }

  h4 {
    margin-top: 0px;
  }

  h2 {
    margin-top: 10px;
    font-size: 26px;
    font-weight: 100;
  }

  p {
    margin-top: 10px;
    b {
      font-weight: 700;
    }
  }
}
</style>
