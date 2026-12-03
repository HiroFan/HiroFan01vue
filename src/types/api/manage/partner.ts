import type { PageDomain, BaseEntity } from "../common";

/** 合作商管理配置分页查询参数 */
export interface PartnerQueryParams extends PageDomain {
  /** 合作商名称 */
  partnerName?: string;
}

/** 合作商管理配置信息 */
export interface Partner extends BaseEntity {
  /** 主键ID */
  id?: number;
  /** 合作商名称 */
  partnerName?: string;
  /** 联系人 */
  contactPerson?: string;
  /** 联系电话 */
  contactPhone?: string;
  /** 分成比例 */
  profitRatio?: number;
  /** 账号 */
  account?: string;
  /** 密码 */
  password?: string;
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
