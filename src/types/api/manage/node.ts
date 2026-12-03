import type { PageDomain, BaseEntity } from "../common";

/** 点位管理配置分页查询参数 */
export interface NodeQueryParams extends PageDomain {
  /** 点位名称 */
  nodeName?: string;
  /** 区域ID */
  regionId?: number;
  /** 合作商ID */
  partnerId?: number;
}

/** 点位管理配置信息 */
export interface Node extends BaseEntity {
  /** 主键id */
  id?: number;
  /** 点位名称 */
  nodeName?: string;
  /** 详细地址 */
  address?: string;
  /** 商圈类型 */
  businessType?: number;
  /** 区域ID */
  regionId?: number;
  /** 合作商ID */
  partnerId?: number;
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
