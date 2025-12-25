
import React from 'react';
import { SupplyItem } from '../types';

interface Props {
  items: SupplyItem[];
  onEdit: (item: SupplyItem) => void;
  onDelete: (id: string) => void;
}

const SupplyCards: React.FC<Props> = ({ items, onEdit, onDelete }) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {items.map((item) => (
        <div key={item.id} className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
              {item.category && (
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600 text-[10px] font-bold">
                  {item.category}
                </span>
              )}
            </div>
            <div className="flex gap-4">
              <button onClick={() => onEdit(item)} className="text-blue-500">
                <i className="fa-solid fa-pen-to-square"></i>
              </button>
              <button onClick={() => onDelete(item.id)} className="text-red-400">
                <i className="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-y-2 text-sm mt-3">
            <div>
              <p className="text-gray-400 text-xs">单价</p>
              <p className="font-semibold text-indigo-600">{item.unitPrice}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">订货规格</p>
              <p className="text-gray-700">{item.orderQuantity || '--'}</p>
            </div>
          </div>

          {item.remark && (
            <div className="mt-3 p-2 bg-gray-50 rounded text-xs text-gray-600 italic">
              {item.remark}
            </div>
          )}

          <div className="mt-4">
            <a 
              href={item.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full text-center bg-indigo-50 text-indigo-700 py-3 rounded-lg font-bold hover:bg-indigo-100 transition flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-up-right-from-square text-xs"></i>
              去下单
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SupplyCards;
