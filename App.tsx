
import React, { useState, useEffect, useMemo } from 'react';
import { SupplyItem, Category } from './types';
import { INITIAL_SUPPLIES } from './constants';
import SupplyTable from './components/SupplyTable';
import SupplyCards from './components/SupplyCards';
import AddItemModal from './components/AddItemModal';

const App: React.FC = () => {
  const [supplies, setSupplies] = useState<SupplyItem[]>(() => {
    const saved = localStorage.getItem('store_supplies');
    return saved ? JSON.parse(saved) : INITIAL_SUPPLIES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<SupplyItem | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('store_supplies', JSON.stringify(supplies));
  }, [supplies]);

  const filteredSupplies = useMemo(() => {
    return supplies.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.remark.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [supplies, searchQuery, selectedCategory]);

  const handleAddItem = (item: Omit<SupplyItem, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    setSupplies(prev => [...prev, newItem]);
    setIsModalOpen(false);
  };

  const handleUpdateItem = (item: SupplyItem) => {
    setSupplies(prev => prev.map(s => (s.id === item.id ? item : s)));
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const handleDeleteItem = (id: string) => {
    if (window.confirm('确定要删除这项物资吗？')) {
      setSupplies(prev => prev.filter(s => s.id !== id));
    }
  };

  const openEditModal = (item: SupplyItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0 flex flex-col">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
               <i className="fa-solid fa-store text-indigo-600 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">门店自采物资管理</h1>
          </div>
          
          <div className="flex flex-1 md:max-w-md gap-2">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="搜索名称或备注..." 
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-indigo-700/50 border border-indigo-400 focus:outline-none focus:ring-2 focus:ring-white placeholder-indigo-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-indigo-200"></i>
            </div>
            <button 
              onClick={() => {
                setEditingItem(null);
                setIsModalOpen(true);
              }}
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-bold transition flex items-center gap-2 whitespace-nowrap"
            >
              <i className="fa-solid fa-plus"></i>
              <span>添加</span>
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="bg-indigo-800/50 border-t border-indigo-400/30 overflow-x-auto">
          <div className="container mx-auto px-4 py-2 flex gap-2 no-scrollbar">
            {['All', ...Object.values(Category)].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1 rounded-full text-sm whitespace-nowrap transition ${
                  selectedCategory === cat 
                    ? 'bg-white text-indigo-700 font-bold' 
                    : 'text-indigo-100 hover:bg-indigo-700'
                }`}
              >
                {cat === 'All' ? '全部物资' : cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 flex-grow">
        <div className="hidden md:block">
          <SupplyTable 
            items={filteredSupplies} 
            onEdit={openEditModal} 
            onDelete={handleDeleteItem} 
          />
        </div>
        <div className="md:hidden">
          <SupplyCards 
            items={filteredSupplies} 
            onEdit={openEditModal} 
            onDelete={handleDeleteItem} 
          />
        </div>

        {filteredSupplies.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <i className="fa-solid fa-box-open text-6xl mb-4 opacity-20"></i>
            <p className="text-xl">没有找到相关物资</p>
          </div>
        )}
      </main>

      {/* Mobile Sticky Add Button - Optional since we have it in header, but sometimes good for UX */}
      <div className="md:hidden fixed bottom-6 right-6">
          <button 
            onClick={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
            className="bg-indigo-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl hover:bg-indigo-700 active:scale-95 transition"
          >
            <i className="fa-solid fa-plus"></i>
          </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <AddItemModal 
          item={editingItem} 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={editingItem ? handleUpdateItem : handleAddItem} 
        />
      )}

      {/* Footer */}
      <footer className="bg-gray-100 border-t py-4 text-center text-gray-500 text-sm">
        <p>© 2024 门店管理系统 - 内部使用</p>
      </footer>
    </div>
  );
};

export default App;
