
export interface SupplyItem {
  id: string;
  name: string;
  orderQuantity: string;
  price: string;
  unitPrice: string;
  link: string;
  remark: string;
  category?: string;
}

export enum Category {
  CONSUMABLE = '餐厨耗材',
  CLEANING = '清洁消毒',
  EQUIPMENT = '设施器具',
  PROTECTION = '劳保防护',
  OTHER = '其他'
}
