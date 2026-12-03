import type { PageDomain, BaseEntity } from "../common";

/** 琴谱信息配置分页查询参数 */
export interface ScoreQueryParams extends PageDomain {
  /** 琴谱ID */
  scoreId?: number;
  /** 琴谱标题 */
  title?: string;
  /** 难度 */
  difficulty?: number;
  /** 状态 */
  status?: number;
}

/** 琴谱信息配置信息 */
export interface PianoScore extends BaseEntity {
  /** 琴谱ID */
  scoreId?: number;
  /** 琴谱标题 */
  title?: string;
  /** 难度 */
  difficulty?: number;
  /** 调号（如 C、G、D、F#、bB） */
  keySignature?: string;
  /** 拍号（如 4/4、3/4、6/8） */
  timeSignature?: string;
  /** 速度（每分钟拍数 20-300） */
  bpm?: number;
  /** 封面图地址 */
  coverUrl?: string;
  /** 简介 */
  summary?: string;
  /** 音符数量（含休止符） */
  noteCount?: number;
  /** 状态 */
  status?: number;
  /** 创建者 */
  createBy?: string;
  /** 创建时间 */
  createTime?: string;
  /** 更新者 */
  updateBy?: string;
  /** 更新时间 */
  updateTime?: string;
  /** 备注 */
  remark?: string;
}
