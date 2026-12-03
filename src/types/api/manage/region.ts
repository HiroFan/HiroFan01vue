import type { PageDomain, BaseEntity } from "../common";

/** 区域管理配置分页查询参数 */
export interface RegionQueryParams extends PageDomain {
  /** 区域名称 */
  regionName?: string;
}

/** 区域管理配置信息 */
export interface Region extends BaseEntity {
  /** 主键id */
  id?: number;
  /** 区域名称 */
  regionName?: string;
  /** 创建时间 */
  createTime?: string;
  /** 修改时间 */
  updateTime?: string;
  /** 创建人 */
  createBy?: string;
  /** 修改人 */
  updateBy?: string;
  /** 备注 */
  remark?: string;
}
