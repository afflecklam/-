
import React from 'react';
import { SupplyItem } from '../types';

interface Props {
  items: SupplyItem[];
  onEdit: (item: SupplyItem) => void;
  onDelete: (id: string) => void;
}

const SupplyTable: React.FC<Props> = ({ items, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
          <tr>
            <th className="px-6 py-4">物品名称</th>
            <th className="px-6 py-4">订货量</th>
            <th className="px-6 py-4">单价/价格</th>
            <th className="px-6 py-4">购买链接</th>
            <th className="px-6 py-4">备注</th>
            <th className="px-6 py-4 text-right">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-blue-50 transition">
              <td className="px-6 py-4 font-medium text-gray-900">
                {item.name}
                {item.category && (
                  <span className="ml-2 px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600 text-[10px] font-bold">
                    {item.category}
                  </span>
                )}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">{item.orderQuantity || '--'}</td>
              <td className="px-6 py-4">
                <div className="text-sm font-semibold text-gray-900">{item.unitPrice}</div>
                <div className="text-xs text-gray-400">{item.price}</div>
              </td>
              <td className="px-6 py-4">
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-medium transition"
                >
                  <i className="fa-solid fa-link text-xs"></i>
                  打开链接
                </a>
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate" title={item.remark}>
                {item.remark || '--'}
              </td>
              <td className="px-6 py-4 text-right space-x-3">
                <button 
                  onClick={() => onEdit(item)}
                  className="text-blue-600 hover:text-blue-800 transition"
                  title="编辑"
                >
                  <i className="fa-solid fa-pen-to-square"></i>
                </button>
                <button 
                  onClick={() => onDelete(item.id)}
                  className="text-red-500 hover:text-red-700 transition"
                  title="删除"
                >
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SupplyTable;
