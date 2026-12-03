import request from '@/utils/request'
import type { AjaxResult, TableDataInfo, ScoreQueryParams, PianoScore } from '@/types'

// 查询琴谱信息列表
export function listScore(query: ScoreQueryParams): Promise<TableDataInfo<PianoScore[]>> {
  return request({
    url: '/piano/score/list',
    method: 'get',
    params: query
  })
}

// 查询琴谱信息详细
export function getScore(scoreId: number): Promise<AjaxResult<PianoScore>> {
  return request({
    url: '/piano/score/' + scoreId,
    method: 'get'
  })
}

// 新增琴谱信息
export function addScore(data: PianoScore): Promise<AjaxResult> {
  return request({
    url: '/piano/score',
    method: 'post',
    data: data
  })
}

// 修改琴谱信息
export function updateScore(data: PianoScore): Promise<AjaxResult> {
  return request({
    url: '/piano/score',
    method: 'put',
    data: data
  })
}

// 删除琴谱信息
export function delScore(scoreId: number | number[]): Promise<AjaxResult> {
  return request({
    url: '/piano/score/' + scoreId,
    method: 'delete'
  })
}


