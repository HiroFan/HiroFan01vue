import request from '@/utils/request'
import type { AjaxResult, TableDataInfo, RegionQueryParams, Region } from '@/types'

// 查询区域管理列表
export function listRegion(query: RegionQueryParams): Promise<TableDataInfo<Region[]>> {
  return request({
    url: '/manage/region/list',
    method: 'get',
    params: query
  })
}

// 查询区域管理详细
export function getRegion(id: number): Promise<AjaxResult<Region>> {
  return request({
    url: '/manage/region/' + id,
    method: 'get'
  })
}

// 新增区域管理
export function addRegion(data: Region): Promise<AjaxResult> {
  return request({
    url: '/manage/region',
    method: 'post',
    data: data
  })
}

// 修改区域管理
export function updateRegion(data: Region): Promise<AjaxResult> {
  return request({
    url: '/manage/region',
    method: 'put',
    data: data
  })
}

// 删除区域管理
export function delRegion(id: number | number[]): Promise<AjaxResult> {
  return request({
    url: '/manage/region/' + id,
    method: 'delete'
  })
}


