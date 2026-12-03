import request from '@/utils/request'
import type { AjaxResult, TableDataInfo, PartnerQueryParams, Partner } from '@/types'

// 查询合作商管理列表
export function listPartner(query: PartnerQueryParams): Promise<TableDataInfo<Partner[]>> {
  return request({
    url: '/manage/partner/list',
    method: 'get',
    params: query
  })
}

// 查询合作商管理详细
export function getPartner(id: number): Promise<AjaxResult<Partner>> {
  return request({
    url: '/manage/partner/' + id,
    method: 'get'
  })
}

// 新增合作商管理
export function addPartner(data: Partner): Promise<AjaxResult> {
  return request({
    url: '/manage/partner',
    method: 'post',
    data: data
  })
}

// 修改合作商管理
export function updatePartner(data: Partner): Promise<AjaxResult> {
  return request({
    url: '/manage/partner',
    method: 'put',
    data: data
  })
}

// 删除合作商管理
export function delPartner(id: number | number[]): Promise<AjaxResult> {
  return request({
    url: '/manage/partner/' + id,
    method: 'delete'
  })
}

// 重置合作商密码
export function resetPartnerPwd(id: number): Promise<AjaxResult> {
  return request({
    url: '/manage/partner/resetPwd/' + id,
    method: 'put'
  })
}



