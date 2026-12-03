import request from '@/utils/request'
import type { AjaxResult, TableDataInfo, NodeQueryParams, Node } from '@/types'

// 查询点位管理列表
export function listNode(query: NodeQueryParams): Promise<TableDataInfo<Node[]>> {
  return request({
    url: '/manage/node/list',
    method: 'get',
    params: query
  })
}

// 查询点位管理详细
export function getNode(id: number): Promise<AjaxResult<Node>> {
  return request({
    url: '/manage/node/' + id,
    method: 'get'
  })
}

// 新增点位管理
export function addNode(data: Node): Promise<AjaxResult> {
  return request({
    url: '/manage/node',
    method: 'post',
    data: data
  })
}

// 修改点位管理
export function updateNode(data: Node): Promise<AjaxResult> {
  return request({
    url: '/manage/node',
    method: 'put',
    data: data
  })
}

// 删除点位管理
export function delNode(id: number | number[]): Promise<AjaxResult> {
  return request({
    url: '/manage/node/' + id,
    method: 'delete'
  })
}


