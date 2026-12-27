/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  TrendingUp, 
  MinusCircle, 
  PlusCircle, 
  Search, 
  Trash2, 
  History,
  DollarSign,
  AlertTriangle,
  Edit2,
  Save,
  X,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Database as DatabaseIcon,
  Terminal,
  Menu,
  MoreHorizontal,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  unit_type: 'unit' | 'weight' | 'volume';
  cost_price: number;
  selling_price: number;
  quantity: number;
  min_stock: number;
}

interface SaleItem {
  product_id: number;
  name: string;
  quantity: number;
  selling_price: number;
  unit_type: 'unit' | 'weight' | 'volume';
  selected_unit: string;
  manual_total?: number;
  is_custom?: boolean;
}

interface DashboardStats {
  salesCount: number;
  totalSales: number;
  totalProfit: number;
  lowStockCount: number;
}

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active 
        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const MobileBottomNav = ({ activeTab, setActiveTab, stats }: { activeTab: string, setActiveTab: (tab: any) => void, stats: DashboardStats }) => {
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { id: 'sales', icon: ShoppingCart, label: 'Sale' },
    { id: 'inventory', icon: Package, label: 'Stock', badge: stats.lowStockCount },
    { id: 'profit', icon: History, label: 'Profit' },
  ];

  const moreItems = [
    { id: 'stock-arrival', icon: PlusCircle, label: 'Arrival' },
    { id: 'withdrawals', icon: MinusCircle, label: 'Withdraw' },
    { id: 'database', icon: DatabaseIcon, label: 'DB Lab' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-200 z-50">
      <div className="flex items-center justify-around h-16">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => { setActiveTab(item.id); setIsMoreOpen(false); }}
            className={`flex flex-col items-center gap-1 relative ${activeTab === item.id ? 'text-emerald-600' : 'text-zinc-400'}`}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            {item.badge ? (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-white text-[8px] rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            ) : null}
          </button>
        ))}
        <button
          onClick={() => setIsMoreOpen(!isMoreOpen)}
          className={`flex flex-col items-center gap-1 ${isMoreOpen ? 'text-emerald-600' : 'text-zinc-400'}`}
        >
          <MoreHorizontal size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">More</span>
        </button>
      </div>

      <AnimatePresence>
        {isMoreOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMoreOpen(false)}
              className="fixed inset-0 bg-black/20 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-16 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-50 p-6 space-y-4"
            >
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">More Actions</h3>
              <div className="grid grid-cols-3 gap-4">
                {moreItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setIsMoreOpen(false); }}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border ${activeTab === item.id ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-zinc-50 border-zinc-100 text-zinc-500'}`}
                  >
                    <item.icon size={20} />
                    <span className="text-[10px] font-bold uppercase text-center">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const SearchableSelect = ({ items, onSelect, placeholder, label }: { items: any[], onSelect: (item: any) => void, placeholder: string, label: string }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filtered = useMemo(() => 
    items.filter(item => item.name.toLowerCase().includes(query.toLowerCase())),
    [items, query]
  );

  return (
    <div className="relative">
      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">{label}</label>
      <div className="relative">
        <input 
          type="text"
          className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 pr-10"
          placeholder={placeholder}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
        />
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-white border border-zinc-200 rounded-xl shadow-xl max-h-60 overflow-y-auto"
          >
            {filtered.length > 0 ? (
              filtered.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="w-full text-left px-4 py-3 hover:bg-zinc-50 text-sm border-b border-zinc-100 last:border-0"
                  onClick={() => {
                    onSelect(item);
                    setQuery(item.name);
                    setIsOpen(false);
                  }}
                >
                  <div className="font-bold text-zinc-900">{item.name}</div>
                  <div className="text-xs text-zinc-500">Stock: {item.quantity} {item.unit_type}</div>
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-zinc-400 text-sm italic">No products found</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {isOpen && <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'sales' | 'inventory' | 'stock-arrival' | 'withdrawals' | 'profit' | 'database'>('dashboard');
  
  // Partner / Easy Login States
  const [partners, setPartners] = useState<string[]>(() => {
    const saved = localStorage.getItem('groceryflow_partners');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return ['System'];
  });
  const [activePartner, setActivePartner] = useState<string>(() => {
    const saved = localStorage.getItem('groceryflow_active_partner');
    return saved || 'System';
  });
  const [isEditingPartners, setIsEditingPartners] = useState(false);
  const [editingPartnerNames, setEditingPartnerNames] = useState<string[]>(() => partners);
  const [partnerPeriod, setPartnerPeriod] = useState<'today' | 'month' | 'all'>('today');

  // Header inline management states
  const [showAddPartnerHeader, setShowAddPartnerHeader] = useState(false);
  const [newPartnerNameHeader, setNewPartnerNameHeader] = useState('');

  // Keep editing names in sync with partners
  useEffect(() => {
    setEditingPartnerNames(partners);
  }, [partners]);

  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<DashboardStats>({ salesCount: 0, totalSales: 0, totalProfit: 0, lowStockCount: 0 });
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Pagination States
  const [salesPage, setSalesPage] = useState(1);
  const [inventoryPage, setInventoryPage] = useState(1);
  const [stockArrivalPage, setStockArrivalPage] = useState(1);
  const [withdrawalPage, setWithdrawalPage] = useState(1);
  const [profitSalesPage, setProfitSalesPage] = useState(1);
  const [profitWithdrawalPage, setProfitWithdrawalPage] = useState(1);
  const [dailyHistoryPage, setDailyHistoryPage] = useState(1);
  const ITEMS_PER_PAGE = 5;
  
  // Database Lab State
  const [sqlQuery, setSqlQuery] = useState('SELECT * FROM products LIMIT 10;');
  const [queryResults, setQueryResults] = useState<any[]>([]);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  
  // History States
  const [saleHistory, setSaleHistory] = useState<any[]>([]);
  const [withdrawalHistory, setWithdrawalHistory] = useState<any[]>([]);
  const [monthlyHistory, setMonthlyHistory] = useState<any[]>([]);
  const [dailyHistory, setDailyHistory] = useState<any[]>([]);
  const [arrivalHistory, setArrivalHistory] = useState<any[]>([]);
  const [expandedSales, setExpandedSales] = useState<Record<number, any[]>>({});
  const [loadingItems, setLoadingItems] = useState<Record<number, boolean>>({});

  // Stock Arrival State
  const [arrivalSearchQuery, setArrivalSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [arrivalForm, setArrivalForm] = useState({ 
    quantity: 0, 
    cost_price: 0,
    selling_price: 0,
    unit_type: 'unit' as 'unit' | 'weight' | 'volume',
    min_stock: 5
  });

  // Editing State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Withdrawal State
  const [withdrawalForm, setWithdrawalForm] = useState({ type: 'cash', product_id: 0, amount: 0, description: '' });

  useEffect(() => {
    fetchData();
    // Reset pages when tab changes
    setSalesPage(1);
    setInventoryPage(1);
    setStockArrivalPage(1);
    setWithdrawalPage(1);
    setProfitSalesPage(1);
    setProfitWithdrawalPage(1);
    setDailyHistoryPage(1);
    setExpandedSales({});
  }, [activeTab]);

  const handleSavePartners = async (newNames: string[]) => {
    const filtered = newNames.map(name => name.trim()).filter(name => name.length > 0);
    if (filtered.length === 0) {
      alert("Names list cannot be empty");
      return;
    }
    try {
      const res = await fetch('/api/users/sync', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ names: filtered })
      });
      if (res.ok) {
        const updatedUsers: { id: number; name: string }[] = await res.json();
        const updatedNames = updatedUsers.map(u => u.name);
        setPartners(updatedNames);
        setEditingPartnerNames(updatedNames);
        setIsEditingPartners(false);
        
        if (!updatedNames.includes(activePartner)) {
          setActivePartner(updatedNames[0]);
          localStorage.setItem('groceryflow_active_partner', updatedNames[0]);
        }
      } else {
        const err = await res.json();
        alert(`Failed to save partners: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Failed to save partners:', error);
      alert('Network error while saving partners');
    }
  };

  const handleAddPartnerHeader = async () => {
    const trimmed = newPartnerNameHeader.trim();
    if (!trimmed) return;
    if (partners.map(p => p.toLowerCase()).includes(trimmed.toLowerCase())) {
      alert("This user already exists");
      return;
    }
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmed })
      });
      if (res.ok) {
        const newUser = await res.json();
        const updated = [...partners, newUser.name];
        setPartners(updated);
        setActivePartner(newUser.name);
        localStorage.setItem('groceryflow_active_partner', newUser.name);
        setNewPartnerNameHeader('');
        setShowAddPartnerHeader(false);
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to add user');
      }
    } catch (error) {
      console.error('Error adding user:', error);
      alert('Network error while adding user');
    }
  };

  const handleRemoveActivePartnerHeader = async () => {
    if (confirm(`Are you sure you want to remove "${activePartner}"? Past sale records will remain safe.`)) {
      try {
        const res = await fetch(`/api/users/name/${encodeURIComponent(activePartner)}`, {
          method: 'DELETE'
        });
        if (res.ok) {
          const updated = partners.filter(p => p !== activePartner);
          setPartners(updated);
          if (updated.length > 0) {
            setActivePartner(updated[0]);
            localStorage.setItem('groceryflow_active_partner', updated[0]);
          }
        } else {
          const err = await res.json();
          alert(err.error || 'Failed to remove user');
        }
      } catch (error) {
        console.error('Error removing user:', error);
        alert('Network error while removing user');
      }
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, statsRes, usersRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/dashboard'),
        fetch('/api/users')
      ]);
      setProducts(await prodRes.json());
      setStats(await statsRes.json());

      if (usersRes.ok) {
        const usersData: { id: number; name: string }[] = await usersRes.json();
        if (usersData && usersData.length > 0) {
          const userNames = usersData.map(u => u.name);
          setPartners(userNames);
          if (!userNames.includes(activePartner)) {
            setActivePartner(userNames[0]);
            localStorage.setItem('groceryflow_active_partner', userNames[0]);
          }
        }
      }
      
      if (activeTab === 'profit') {
        const [historyRes, withdrawalRes, monthlyRes, dailyRes] = await Promise.all([
          fetch('/api/sales/daily'),
          fetch('/api/withdrawals'),
          fetch('/api/sales/monthly'),
          fetch('/api/sales/daily-stats')
        ]);
        setSaleHistory(await historyRes.json());
        setWithdrawalHistory(await withdrawalRes.json());
        setMonthlyHistory(await monthlyRes.json());
        setDailyHistory(await dailyRes.json());
      }
      if (activeTab === 'withdrawals') {
        const historyRes = await fetch('/api/withdrawals');
        setWithdrawalHistory(await historyRes.json());
      }
      if (activeTab === 'stock-arrival') {
        const historyRes = await fetch('/api/stock-arrivals');
        setArrivalHistory(await historyRes.json());
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUndoSale = async (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (!confirm('Are you sure you want to undo this sale? Stock will be returned.')) return;
    try {
      const res = await fetch(`/api/sales/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchData();
      } else {
        const err = await res.json();
        alert(`Failed to undo sale: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Undo failed:', error);
      alert('Network error while undoing sale');
    }
  };

  const handleUndoWithdrawal = async (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (!confirm('Are you sure you want to undo this withdrawal?')) return;
    try {
      const res = await fetch(`/api/withdrawals/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchData();
      } else {
        const err = await res.json();
        alert(`Failed to undo withdrawal: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Undo failed:', error);
      alert('Network error while undoing withdrawal');
    }
  };

  const toggleSaleExpand = async (saleId: number) => {
    if (expandedSales[saleId]) {
      const newExpanded = { ...expandedSales };
      delete newExpanded[saleId];
      setExpandedSales(newExpanded);
      return;
    }

    setLoadingItems(prev => ({ ...prev, [saleId]: true }));
    try {
      const res = await fetch(`/api/sales/${saleId}/items`);
      const items = await res.json();
      setExpandedSales(prev => ({ ...prev, [saleId]: items }));
    } catch (error) {
      console.error("Error fetching sale items:", error);
    } finally {
      setLoadingItems(prev => ({ ...prev, [saleId]: false }));
    }
  };

  const Pagination = ({ current, total, onPageChange }: { current: number, total: number, onPageChange: (p: number) => void }) => {
    const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
    if (totalPages <= 1) return null;

    return (
      <div className="flex items-center justify-between px-6 py-4 bg-zinc-50/50 border-t border-zinc-100">
        <div className="text-xs text-zinc-500">
          Showing <span className="font-bold text-zinc-900">{Math.min(total, (current - 1) * ITEMS_PER_PAGE + 1)}</span> to <span className="font-bold text-zinc-900">{Math.min(total, current * ITEMS_PER_PAGE)}</span> of <span className="font-bold text-zinc-900">{total}</span>
        </div>
        <div className="flex gap-2">
          <button
            disabled={current === 1}
            onClick={() => onPageChange(current - 1)}
            className="p-2 rounded-lg border border-zinc-200 bg-white text-zinc-600 disabled:opacity-30 hover:bg-zinc-50 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            disabled={current === totalPages}
            onClick={() => onPageChange(current + 1)}
            className="p-2 rounded-lg border border-zinc-200 bg-white text-zinc-600 disabled:opacity-30 hover:bg-zinc-50 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  };

  const handleUndoArrival = async (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (!confirm('Are you sure you want to undo this stock arrival? Stock will be deducted.')) return;
    try {
      const res = await fetch(`/api/stock-arrivals/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchData();
      } else {
        const err = await res.json();
        alert(`Failed to undo arrival: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Undo failed:', error);
      alert('Network error while undoing arrival');
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('WARNING: Deleting this product will also delete ALL its sales history, withdrawals, and stock arrivals. This cannot be undone. Are you sure?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchData();
        alert('Product and all related history deleted.');
      } else {
        const err = await res.json();
        alert(`Failed to delete product: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Network error while deleting product');
    }
  };

  const handleStockArrival = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!arrivalSearchQuery.trim()) {
      alert('Please enter a product name');
      return;
    }

    try {
      let productId = selectedProduct?.id;

      // If no product selected, check if name matches existing product
      if (!productId) {
        const existing = products.find(p => p.name.toLowerCase() === arrivalSearchQuery.toLowerCase());
        if (existing) {
          productId = existing.id;
        }
      }

      if (productId) {
        // Existing Product Arrival
        const res = await fetch('/api/stock-arrivals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            product_id: productId,
            quantity: arrivalForm.quantity,
            cost_price: arrivalForm.cost_price
          })
        });
        if (res.ok) {
          setArrivalForm({ quantity: 0, cost_price: 0, selling_price: 0, unit_type: 'unit', min_stock: 5 });
          setArrivalSearchQuery('');
          setSelectedProduct(null);
          fetchData();
          alert('Stock updated!');
        } else {
          const err = await res.json();
          alert(`Failed to update stock: ${err.error}`);
        }
      } else {
        // New Product Creation + Arrival
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: arrivalSearchQuery,
            unit_type: arrivalForm.unit_type,
            cost_price: arrivalForm.cost_price,
            selling_price: arrivalForm.selling_price,
            quantity: arrivalForm.quantity,
            min_stock: arrivalForm.min_stock
          })
        });
        if (res.ok) {
          setArrivalForm({ quantity: 0, cost_price: 0, selling_price: 0, unit_type: 'unit', min_stock: 5 });
          setArrivalSearchQuery('');
          setSelectedProduct(null);
          fetchData();
          alert('New product added and stock recorded!');
        } else {
          const err = await res.json();
          alert(`Failed to add product: ${err.error}`);
        }
      }
    } catch (error) {
      console.error('Stock arrival failed:', error);
      alert('Network error while processing stock arrival');
    }
  };

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.product_id === product.id);
    const defaultUnit = product.unit_type === 'weight' ? 'kg' : (product.unit_type === 'volume' ? 'bottle' : 'unit');
    
    if (existing) {
      setCart(cart.map(item => item.product_id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { 
        product_id: product.id, 
        name: product.name, 
        quantity: 1, 
        selling_price: product.selling_price,
        unit_type: product.unit_type,
        selected_unit: defaultUnit
      }]);
    }
  };

  const addCustomToCart = () => {
    if (!searchQuery.trim()) return;
    
    // Check if item with this name already exists in cart (custom items)
    const existingIndex = cart.findIndex(item => item.is_custom && item.name.toLowerCase() === searchQuery.toLowerCase());
    
    if (existingIndex > -1) {
      setCart(cart.map((item, idx) => idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      const customId = -Date.now(); // Temporary unique ID
      setCart([...cart, { 
        product_id: customId, 
        name: searchQuery, 
        quantity: 1, 
        selling_price: 0,
        unit_type: 'unit',
        selected_unit: 'unit',
        is_custom: true
      }]);
    }
    setSearchQuery('');
  };

  const updateCartItem = (productId: number, field: keyof SaleItem, value: any) => {
    setCart(cart.map(item => {
      if (item.product_id === productId) {
        const newItem = { ...item, [field]: value };
        // Reset manual total if quantity or unit changes
        if (field === 'quantity' || field === 'selected_unit') {
          delete newItem.manual_total;
        }
        return newItem;
      }
      return item;
    }));
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(item => item.product_id !== productId));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    const itemsToSubmit = cart.map(item => {
      let qty = item.quantity;
      if (item.selected_unit === 'g') {
        qty = qty / 1000;
      } else if (item.selected_unit === 'quarter') {
        qty = qty / 4;
      }
      
      // If manual total is set, calculate the effective selling price
      let effectiveSellingPrice = item.selling_price;
      if (item.manual_total !== undefined && item.manual_total !== null) {
        effectiveSellingPrice = item.manual_total / qty;
      }

      return {
        product_id: item.product_id,
        name: item.name,
        quantity: qty,
        selling_price: effectiveSellingPrice
      };
    });

    try {
      const res = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: itemsToSubmit, user_name: activePartner })
      });
      if (res.ok) {
        setCart([]);
        fetchData();
        alert('Sale completed successfully!');
      } else {
        const err = await res.json();
        alert(`Failed to complete sale: ${err.error}`);
      }
    } catch (error) {
      console.error('Checkout failed:', error);
      alert('Network error while completing sale');
    }
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;
    try {
      const res = await fetch(`/api/products/${editingProduct.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProduct)
      });
      if (res.ok) {
        setEditingProduct(null);
        fetchData();
      }
    } catch (error) {
      console.error('Update failed:', error);
    }
  };


  const handleWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (withdrawalForm.type === 'item' && withdrawalForm.product_id === 0) {
      alert('Please select an item for withdrawal');
      return;
    }
    if (withdrawalForm.amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    try {
      const res = await fetch('/api/withdrawals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(withdrawalForm)
      });
      if (res.ok) {
        setWithdrawalForm({ type: 'cash', product_id: 0, amount: 0, description: '' });
        await fetchData();
        alert('Withdrawal recorded!');
      } else {
        const err = await res.json();
        alert(`Failed to record withdrawal: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Withdrawal failed:', error);
      alert('Network error while recording withdrawal');
    }
  };

  const handleRunQuery = async () => {
    setIsExecuting(true);
    setQueryError(null);
    try {
      const res = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sql: sqlQuery })
      });
      const data = await res.json();
      if (res.ok) {
        setQueryResults(data.results);
      } else {
        setQueryError(data.error);
      }
    } catch (error) {
      setQueryError('Network error while running query');
    } finally {
      setIsExecuting(false);
    }
  };

  const renderDatabase = () => (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-zinc-900 text-white rounded-lg"><Terminal size={20} /></div>
          <div>
            <h2 className="text-2xl font-serif italic text-zinc-900">Database Lab</h2>
            <p className="text-xs text-zinc-500">Run direct SQL queries on your shop database. Be careful with DELETE or UPDATE!</p>
          </div>
        </div>

        <div className="space-y-4">
          <textarea 
            className="w-full p-4 bg-zinc-900 text-emerald-400 font-mono text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[150px]"
            value={sqlQuery}
            onChange={(e) => setSqlQuery(e.target.value)}
            placeholder="Enter SQL query here..."
          />
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <button 
                onClick={() => setSqlQuery('SELECT * FROM products;')}
                className="text-[10px] bg-zinc-100 px-2 py-1 rounded hover:bg-zinc-200 font-bold uppercase"
              >
                Products
              </button>
              <button 
                onClick={() => setSqlQuery('SELECT * FROM sales;')}
                className="text-[10px] bg-zinc-100 px-2 py-1 rounded hover:bg-zinc-200 font-bold uppercase"
              >
                Sales
              </button>
              <button 
                onClick={() => setSqlQuery('SELECT * FROM withdrawals;')}
                className="text-[10px] bg-zinc-100 px-2 py-1 rounded hover:bg-zinc-200 font-bold uppercase"
              >
                Withdrawals
              </button>
              <button 
                onClick={() => setSqlQuery('SELECT * FROM users;')}
                className="text-[10px] bg-zinc-100 px-2 py-1 rounded hover:bg-zinc-200 font-bold uppercase"
              >
                Users
              </button>
              <button 
                onClick={() => setSqlQuery('SELECT * FROM daily_summaries;')}
                className="text-[10px] bg-zinc-100 px-2 py-1 rounded hover:bg-zinc-200 font-bold uppercase text-emerald-700"
              >
                Summaries
              </button>
            </div>
            <button 
              onClick={handleRunQuery}
              disabled={isExecuting}
              className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-700 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isExecuting ? 'Running...' : 'Execute Query'}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <RefreshCw size={18} />
            </div>
            <div>
              <h3 className="font-serif italic text-lg text-zinc-900">Database Retention & Storage Policy</h3>
              <p className="text-xs text-zinc-500">Automatic daily maintenance keeps your database lightweight & fast</p>
            </div>
          </div>
          <button
            onClick={async () => {
              try {
                const res = await fetch('/api/admin/cleanup', { method: 'POST' });
                if (res.ok) {
                  alert('Database cleanup completed! Old records summarized and database disk space reclaimed.');
                  fetchData();
                } else {
                  alert('Cleanup failed.');
                }
              } catch (e) {
                alert('Network error during cleanup.');
              }
            }}
            className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
          >
            <RefreshCw size={14} />
            Run Cleanup Now
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
            <div className="font-bold text-emerald-900 mb-1">Inventory (Products)</div>
            <div className="text-emerald-700">Kept <span className="font-bold">Forever</span>. Product catalog and stock levels are never automatically deleted.</div>
          </div>
          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
            <div className="font-bold text-blue-900 mb-1">Summary Data</div>
            <div className="text-blue-700">Kept for <span className="font-bold">12 Months</span>. Aggregated daily totals of sales, profits, and withdrawals for long-term reporting.</div>
          </div>
          <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100">
            <div className="font-bold text-amber-900 mb-1">Detailed Transactions</div>
            <div className="text-amber-700">Kept for <span className="font-bold">7 Days</span>. Granular sales bills, items, and withdrawal details are purged after 7 days.</div>
          </div>
        </div>
      </div>

      {queryError && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-center gap-3 text-red-600 text-sm">
          <AlertTriangle size={18} />
          <span>{queryError}</span>
        </div>
      )}

      {queryResults.length > 0 && (
        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-100 bg-zinc-50/50 flex justify-between items-center">
            <h3 className="font-serif italic text-lg text-zinc-800">Query Results ({queryResults.length})</h3>
            <button onClick={() => setQueryResults([])} className="text-xs text-zinc-400 hover:text-zinc-600">Clear Results</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50/50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                  {Object.keys(queryResults[0]).map(key => (
                    <th key={key} className="px-6 py-4">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {queryResults.map((row, i) => (
                  <tr key={i} className="hover:bg-zinc-50 transition-colors">
                    {Object.values(row).map((val: any, j) => (
                      <td key={j} className="px-6 py-4 text-xs text-zinc-600">
                        {val === null ? <span className="text-zinc-300 italic">null</span> : val.toString()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><TrendingUp size={20} /></div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Daily Profit</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">Rs. {stats.totalProfit.toLocaleString()}</div>
          <div className="mt-1 text-xs text-zinc-500">After withdrawals</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><ShoppingCart size={20} /></div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Sales Count</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">{stats.salesCount}</div>
          <div className="mt-1 text-xs text-zinc-500">Bills processed today</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><AlertTriangle size={20} /></div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Low Stock</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">{stats.lowStockCount}</div>
          <div className="mt-1 text-xs text-zinc-500">Items below minimum</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-zinc-50 text-zinc-600 rounded-lg"><DollarSign size={20} /></div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Total Sales</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">Rs. {stats.totalSales.toLocaleString()}</div>
          <div className="mt-1 text-xs text-zinc-500">Gross revenue today</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-100 bg-zinc-50/50 flex items-center justify-between">
          <h3 className="font-serif italic text-lg text-zinc-800">Quick Stock Overview</h3>
          <button onClick={() => setActiveTab('inventory')} className="text-xs font-bold text-emerald-600 hover:underline">View All</button>
        </div>
        <div className="divide-y divide-zinc-100">
          {products.slice(0, 5).map(product => (
            <div key={product.id} className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-zinc-900">{product.name}</div>
                <div className="text-xs text-zinc-500">{product.unit_type}</div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-bold ${product.quantity <= product.min_stock ? 'text-red-600' : 'text-zinc-900'}`}>
                  {product.quantity} {product.unit_type === 'weight' ? 'kg' : product.unit_type === 'volume' ? 'L' : 'pcs'}
                </div>
                <div className="text-[10px] text-zinc-400">Available</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSales = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-zinc-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchQuery.trim()) {
                const exactMatch = products.find(p => p.name.toLowerCase() === searchQuery.trim().toLowerCase());
                if (exactMatch) {
                  addToCart(exactMatch);
                  setSearchQuery('');
                } else {
                  addCustomToCart();
                }
              }
            }}
          />
        </div>
        {searchQuery.trim() && !products.some(p => p.name.toLowerCase() === searchQuery.trim().toLowerCase()) && (
          <button 
            onClick={addCustomToCart}
            className="w-full py-2 px-4 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-xs font-bold flex items-center justify-between hover:bg-emerald-100 transition-all"
          >
            <span>Add "{searchQuery}" as custom item</span>
            <PlusCircle size={14} />
          </button>
        )}
        <div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {products
              .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(product => (
                <button 
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="bg-white p-4 rounded-xl border border-zinc-200 text-left hover:border-emerald-500 hover:shadow-md transition-all group"
                >
                  <div className="text-sm font-bold text-zinc-900 group-hover:text-emerald-600">{product.name}</div>
                  <div className="text-xs text-zinc-500 mt-1">Rs. {product.selling_price}</div>
                  <div className="text-[10px] text-zinc-400 mt-2">Stock: {product.quantity}</div>
                </button>
              ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 shadow-lg flex flex-col">
        <div className="p-6 border-b border-zinc-100">
          <h3 className="font-serif italic text-xl text-zinc-900">Current Bill</h3>
        </div>
        <div className="p-4 space-y-4">
          {cart.map(item => (
            <div key={item.product_id} className="flex flex-col gap-2 p-3 bg-zinc-50 rounded-lg border border-zinc-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-zinc-900">{item.name}</span>
                <button onClick={() => removeFromCart(item.product_id)} className="text-zinc-400 hover:text-red-600"><Trash2 size={14} /></button>
              </div>
              <div className="flex items-end gap-2 flex-wrap">
                <div className="flex-[4] min-w-[calc(5ch+1.75rem)]">
                  <label className="text-[10px] text-zinc-400 uppercase font-bold">Qty</label>
                  <div className="flex gap-1">
                    <input 
                      type="number" 
                      value={item.quantity || ''} 
                      onChange={(e) => updateCartItem(item.product_id, 'quantity', e.target.value === '' ? 0 : parseFloat(e.target.value))}
                      className="amount-input w-full bg-white border border-zinc-200 rounded px-2 py-1.5 text-sm"
                    />
                    {item.unit_type !== 'unit' && (
                      <select
                        value={item.selected_unit}
                        onChange={(e) => updateCartItem(item.product_id, 'selected_unit', e.target.value)}
                        className="bg-zinc-100 border border-zinc-200 rounded px-1 py-1 text-[10px] font-bold shrink-0"
                      >
                        {item.unit_type === 'weight' ? (
                          <>
                            <option value="kg">kg</option>
                            <option value="g">g</option>
                          </>
                        ) : (
                          <>
                            <option value="bottle">btl</option>
                            <option value="quarter">qtr</option>
                          </>
                        )}
                      </select>
                    )}
                  </div>
                </div>
                <div className="flex-[2] min-w-[calc(5ch+1.75rem)]">
                  <label className="text-[10px] text-zinc-400 uppercase font-bold truncate">Price</label>
                  {item.is_custom ? (
                    <input 
                      type="number" 
                      value={item.selling_price || ''} 
                      onChange={(e) => updateCartItem(item.product_id, 'selling_price', e.target.value === '' ? 0 : parseFloat(e.target.value))}
                      className="amount-input w-full bg-white border border-zinc-200 rounded px-2 py-1.5 text-sm font-medium"
                    />
                  ) : (
                    <div className="text-sm font-medium text-zinc-600 py-1.5 tabular-nums">
                      {item.selling_price}
                    </div>
                  )}
                </div>
                <div className="flex-[2.5] min-w-[calc(5ch+1.75rem)] text-right">
                  <label className="text-[10px] text-zinc-400 uppercase font-bold block">Total</label>
                  <input 
                    type="number" 
                    value={item.manual_total !== undefined ? item.manual_total : ( (item.selected_unit === 'g' ? item.quantity / 1000 : (item.selected_unit === 'quarter' ? item.quantity / 4 : item.quantity)) * item.selling_price )} 
                    onChange={(e) => updateCartItem(item.product_id, 'manual_total', e.target.value === '' ? undefined : parseFloat(e.target.value))}
                    className={`amount-input w-full bg-white border rounded px-2 py-1.5 text-sm font-bold text-right ${item.manual_total !== undefined ? 'border-emerald-500 text-emerald-700' : 'border-zinc-200 text-zinc-900'}`}
                  />
                </div>
              </div>
            </div>
          ))}
          {cart.length === 0 && (
            <div className="text-center py-12 text-zinc-400 italic text-sm">Cart is empty</div>
          )}
        </div>
        <div className="p-6 border-t border-zinc-100 bg-zinc-50/50 space-y-4">
          <div className="flex items-center justify-between font-bold text-lg">
            <span>Total</span>
            <span>Rs. {cart.reduce((sum, item) => {
              if (item.manual_total !== undefined) return sum + item.manual_total;
              let qty = item.quantity;
              if (item.selected_unit === 'g') {
                qty = qty / 1000;
              } else if (item.selected_unit === 'quarter') {
                qty = qty / 4;
              }
              return sum + (qty * item.selling_price);
            }, 0).toLocaleString()}</span>
          </div>
          <button 
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-emerald-600/20"
          >
            Complete Sale
          </button>
        </div>
      </div>
    </div>
  );

  const renderInventory = () => {
    const filteredProducts = products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="p-4 md:p-6 border-b border-zinc-100 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl md:text-2xl font-serif italic text-zinc-900">Inventory Management</h2>
            <button onClick={() => setActiveTab('stock-arrival')} className="bg-zinc-900 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-bold flex items-center gap-2 whitespace-nowrap">
              <PlusCircle size={16} /> Add Stock
            </button>
          </div>
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
            <input 
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50 text-[11px] font-bold text-zinc-400 uppercase tracking-widest italic border-b border-zinc-100 sticky top-0 z-10">
                <th className="px-6 py-4">Product Name</th>
                <th className="px-6 py-4">Unit</th>
                <th className="px-6 py-4">Cost Price</th>
                <th className="px-6 py-4">Selling Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Min Stock</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4">
                    {editingProduct?.id === product.id ? (
                      <input 
                        className="p-1 border rounded text-sm w-full" 
                        value={editingProduct.name} 
                        onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                      />
                    ) : (
                      <span className="text-sm font-bold text-zinc-900">{product.name}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-xs text-zinc-500 capitalize">
                    {editingProduct?.id === product.id ? (
                      <select 
                        className="p-1 border rounded text-xs w-full"
                        value={editingProduct.unit_type}
                        onChange={e => setEditingProduct({...editingProduct, unit_type: e.target.value as any})}
                      >
                        <option value="unit">Unit</option>
                        <option value="weight">Weight</option>
                        <option value="volume">Bottle</option>
                      </select>
                    ) : (
                      product.unit_type === 'volume' ? 'bottle' : product.unit_type
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {editingProduct?.id === product.id ? (
                      <input 
                        type="number"
                        className="amount-input p-2 border rounded text-sm w-28 max-w-full" 
                        value={editingProduct.cost_price || ''} 
                        onChange={e => setEditingProduct({...editingProduct, cost_price: e.target.value === '' ? 0 : parseFloat(e.target.value)})}
                      />
                    ) : (
                      <span>Rs. {product.cost_price}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {editingProduct?.id === product.id ? (
                      <input 
                        type="number"
                        className="amount-input p-2 border rounded text-sm w-28 max-w-full" 
                        value={editingProduct.selling_price || ''} 
                        onChange={e => setEditingProduct({...editingProduct, selling_price: e.target.value === '' ? 0 : parseFloat(e.target.value)})}
                      />
                    ) : (
                      <span>Rs. {product.selling_price}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingProduct?.id === product.id ? (
                      <input 
                        type="number"
                        className="amount-input p-2 border rounded text-sm w-28 max-w-full" 
                        value={editingProduct.quantity || ''} 
                        onChange={e => setEditingProduct({...editingProduct, quantity: e.target.value === '' ? 0 : parseFloat(e.target.value)})}
                      />
                    ) : (
                      <span className={`text-sm font-bold ${product.quantity <= product.min_stock ? 'text-red-600' : 'text-zinc-900'}`}>
                        {product.quantity}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingProduct?.id === product.id ? (
                      <input 
                        type="number"
                        className="amount-input p-2 border rounded text-sm w-28 max-w-full" 
                        value={editingProduct.min_stock || ''} 
                        onChange={e => setEditingProduct({...editingProduct, min_stock: e.target.value === '' ? 0 : parseFloat(e.target.value)})}
                      />
                    ) : (
                      <span className="text-sm text-zinc-500">{product.min_stock}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingProduct?.id === product.id ? (
                      <div className="flex gap-2">
                        <button onClick={handleUpdateProduct} className="text-emerald-600 hover:text-emerald-700"><Save size={16} /></button>
                        <button onClick={() => setEditingProduct(null)} className="text-zinc-400 hover:text-zinc-600"><X size={16} /></button>
                      </div>
                    ) : (
                      <div className="flex gap-3">
                        <button onClick={() => setEditingProduct(product)} className="text-emerald-600 hover:text-emerald-700"><Edit2 size={16} /></button>
                        <button onClick={() => handleDeleteProduct(product.id)} className="text-zinc-300 hover:text-red-600 transition-colors"><Trash2 size={16} /></button>
                      </div>
                    ) }
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-zinc-400 italic text-sm">
                    No products found matching "{searchQuery}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderStockArrival = () => {
    const filteredSearch = products.filter(p => 
      p.name.toLowerCase().includes(arrivalSearchQuery.toLowerCase())
    );
    const isExisting = selectedProduct !== null || products.some(p => p.name.toLowerCase() === arrivalSearchQuery.toLowerCase());

    return (
      <div className="space-y-8">
        <div className="max-w-2xl mx-auto bg-white p-4 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm">
          <h2 className="text-2xl font-serif italic text-zinc-900 mb-6">Stock Arrival</h2>
          
          <form onSubmit={handleStockArrival} className="space-y-4">
            <div className="relative">
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Product Name</label>
              <input 
                type="text" 
                className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                value={arrivalSearchQuery}
                onChange={(e) => {
                  setArrivalSearchQuery(e.target.value);
                  setSelectedProduct(null);
                }}
                placeholder="Search or enter new name..."
                required
              />
              {arrivalSearchQuery && !selectedProduct && filteredSearch.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-zinc-200 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                  {filteredSearch.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      className="w-full text-left px-4 py-3 hover:bg-zinc-50 text-sm border-b border-zinc-100 last:border-0"
                      onClick={() => {
                        setSelectedProduct(p);
                        setArrivalSearchQuery(p.name);
                      }}
                    >
                      <div className="font-bold text-zinc-900">{p.name}</div>
                      <div className="text-[10px] text-zinc-400">Current Stock: {p.quantity}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {!isExisting && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 overflow-hidden"
              >
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 mb-4">
                  <p className="text-xs text-emerald-700 font-medium">✨ This looks like a new product. Please fill in the details below.</p>
                </div>
                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Unit Type</label>
                    <select 
                      className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      value={arrivalForm.unit_type}
                      onChange={(e) => setArrivalForm({ ...arrivalForm, unit_type: e.target.value as any })}
                    >
                      <option value="unit">Unit (Packet)</option>
                      <option value="weight">Weight (kg)</option>
                      <option value="volume">Bottle (Bottle)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Selling Price</label>
                    <input 
                      type="number" 
                      className="amount-input w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      value={arrivalForm.selling_price || ''}
                      onChange={(e) => setArrivalForm({ ...arrivalForm, selling_price: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Min Stock Alert</label>
                  <input 
                    type="number" 
                    className="amount-input w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    value={arrivalForm.min_stock || ''}
                    onChange={(e) => setArrivalForm({ ...arrivalForm, min_stock: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Quantity</label>
                <input 
                  type="number" 
                  step="0.01"
                  className="amount-input w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  value={arrivalForm.quantity || ''}
                  onChange={(e) => setArrivalForm({ ...arrivalForm, quantity: e.target.value === '' ? 0 : parseFloat(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Cost Price (Unit)</label>
                <input 
                  type="number" 
                  className="amount-input w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  value={arrivalForm.cost_price || ''}
                  onChange={(e) => setArrivalForm({ ...arrivalForm, cost_price: e.target.value === '' ? 0 : parseFloat(e.target.value) })}
                  required
                />
              </div>
            </div>

            <button type="submit" className={`w-full py-3 rounded-xl font-bold transition-colors ${isExisting ? 'bg-zinc-900 text-white hover:bg-black' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}>
              {isExisting ? 'Update Stock' : 'Create & Add Stock'}
            </button>
          </form>
        </div>

      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-100 bg-zinc-50/50">
          <h3 className="font-serif italic text-lg text-zinc-800">Recent Stock Arrivals</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50 text-[11px] font-bold text-zinc-400 uppercase tracking-widest italic border-b border-zinc-100">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Cost Price</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {arrivalHistory
                .slice((stockArrivalPage - 1) * ITEMS_PER_PAGE, stockArrivalPage * ITEMS_PER_PAGE)
                .map(arrival => (
                  <tr key={arrival.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-zinc-900">{arrival.product_name}</td>
                    <td className="px-6 py-4 text-sm">{arrival.quantity}</td>
                    <td className="px-6 py-4 text-sm">Rs. {arrival.cost_price}</td>
                    <td className="px-6 py-4 text-xs text-zinc-500">{new Date(arrival.created_at).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        type="button" 
                        onClick={(e) => handleUndoArrival(arrival.id, e)} 
                        className="p-2 text-zinc-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all relative z-20"
                        title="Undo Arrival"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          <Pagination 
            current={stockArrivalPage} 
            total={arrivalHistory.length} 
            onPageChange={setStockArrivalPage} 
          />
        </div>
      </div>
    </div>
    );
  };

  const renderWithdrawals = () => (
    <div className="space-y-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
        <h2 className="text-2xl font-serif italic text-zinc-900 mb-6">Record Withdrawal</h2>
        <form onSubmit={handleWithdrawal} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Type</label>
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setWithdrawalForm({ ...withdrawalForm, type: 'cash' })}
                className={`flex-1 py-3 rounded-xl border font-bold transition-all ${withdrawalForm.type === 'cash' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-zinc-500 border-zinc-200'}`}
              >
                Cash
              </button>
              <button 
                type="button"
                onClick={() => setWithdrawalForm({ ...withdrawalForm, type: 'item' })}
                className={`flex-1 py-3 rounded-xl border font-bold transition-all ${withdrawalForm.type === 'item' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-zinc-500 border-zinc-200'}`}
              >
                Item
              </button>
            </div>
          </div>
          {withdrawalForm.type === 'item' && (
            <SearchableSelect 
              items={products}
              label="Select Item"
              placeholder="Type to search..."
              onSelect={(p) => setWithdrawalForm(prev => ({ ...prev, product_id: p.id }))}
            />
          )}
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Amount / Value</label>
            <input 
              type="number" 
              className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              value={withdrawalForm.amount || ''}
              onChange={(e) => setWithdrawalForm({ ...withdrawalForm, amount: e.target.value === '' ? 0 : parseFloat(e.target.value) })}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Description</label>
            <textarea 
              className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              rows={3}
              value={withdrawalForm.description}
              onChange={(e) => setWithdrawalForm({ ...withdrawalForm, description: e.target.value })}
              placeholder="Reason for withdrawal..."
            />
          </div>
          <div className="pt-4">
            <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-colors">
              Record Withdrawal
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-100 bg-zinc-50/50">
          <h3 className="font-serif italic text-lg text-zinc-800">Recent Withdrawals</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50 text-[11px] font-bold text-zinc-400 uppercase tracking-widest italic border-b border-zinc-100">
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {withdrawalHistory
                .slice((withdrawalPage - 1) * ITEMS_PER_PAGE, withdrawalPage * ITEMS_PER_PAGE)
                .map(w => (
                  <tr key={w.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">{w.type}</td>
                    <td className="px-6 py-4 text-sm font-bold text-red-600">Rs. {w.amount}</td>
                    <td className="px-6 py-4 text-sm text-zinc-600">{w.description}</td>
                    <td className="px-6 py-4 text-xs text-zinc-500">{new Date(w.created_at).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        type="button" 
                        onClick={(e) => handleUndoWithdrawal(w.id, e)} 
                        className="p-2 text-zinc-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all relative z-20"
                        title="Undo Withdrawal"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          <Pagination 
            current={withdrawalPage} 
            total={withdrawalHistory.length} 
            onPageChange={setWithdrawalPage} 
          />
        </div>
      </div>
    </div>
  );

  const handleReset = async (type: 'daily' | 'monthly') => {
    const msg = type === 'daily' 
      ? 'Are you sure you want to RESET TODAY\'S SUMMARY? This will delete all sales and withdrawals for today. Stock will NOT be reverted.' 
      : 'Are you sure you want to RESET THIS MONTH\'S SUMMARY? This will delete all sales and withdrawals for the current month. Stock will NOT be reverted.';
    
    if (!confirm(msg)) return;
    if (!confirm('FINAL WARNING: This action is permanent. Are you absolutely sure?')) return;

    try {
      const res = await fetch(`/api/reset/${type}`, { method: 'POST' });
      if (res.ok) {
        await fetchData();
        alert(`${type === 'daily' ? 'Today\'s' : 'This month\'s'} data has been reset.`);
      } else {
        alert('Failed to reset data');
      }
    } catch (error) {
      console.error('Reset failed:', error);
      alert('Network error while resetting');
    }
  };

  const renderProfit = () => {
    const getPartnerStats = (period: 'today' | 'month' | 'all') => {
      const now = new Date();
      const todayStr = now.toDateString();
      const currentMonthYear = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

      const periodSales = saleHistory.filter(sale => {
        const saleDate = new Date(sale.created_at);
        if (period === 'today') {
          return saleDate.toDateString() === todayStr;
        } else if (period === 'month') {
          const saleMonthYear = `${saleDate.getFullYear()}-${String(saleDate.getMonth() + 1).padStart(2, '0')}`;
          return saleMonthYear === currentMonthYear;
        }
        return true; // all-time
      });

      const periodWithdrawals = withdrawalHistory.filter(w => {
        const wDate = new Date(w.created_at);
        if (period === 'today') {
          return wDate.toDateString() === todayStr;
        } else if (period === 'month') {
          const wMonthYear = `${wDate.getFullYear()}-${String(wDate.getMonth() + 1).padStart(2, '0')}`;
          return wMonthYear === currentMonthYear;
        }
        return true; // all-time
      });

      const totalGrossProfit = periodSales.reduce((sum, s) => sum + s.total_profit, 0);
      const totalWithdrawals = periodWithdrawals.reduce((sum, w) => sum + w.amount, 0);
      const totalNetProfit = totalGrossProfit - totalWithdrawals;

      // Extract all unique user names from periodSales who actually completed sales
      const salesUsers = Array.from(new Set<string>(periodSales.map((s: any) => (s.user_name || 'System') as string)));
      
      // Combine active partners and any other historical users with sales in this period
      const allPeriodPartners = [...partners];
      salesUsers.forEach(u => {
        if (!allPeriodPartners.some(p => p.toLowerCase().trim() === u.toLowerCase().trim())) {
          allPeriodPartners.push(u);
        }
      });

      const partnerShares = allPeriodPartners.map(partner => {
        const isActive = partners.some(p => p.toLowerCase().trim() === partner.toLowerCase().trim());
        const partnerSales = periodSales.filter(s => {
          const sUser = s.user_name || 'System';
          return sUser.toLowerCase().trim() === partner.toLowerCase().trim();
        });
        const partnerGrossProfit = partnerSales.reduce((sum, s) => sum + s.total_profit, 0);
        const ratio = totalGrossProfit > 0 ? (partnerGrossProfit / totalGrossProfit) : 0;
        const netShare = totalNetProfit * ratio;

        return {
          name: partner,
          grossProfit: partnerGrossProfit,
          ratio,
          netShare,
          isActive
        };
      });

      return {
        totalGrossProfit,
        totalWithdrawals,
        totalNetProfit,
        partnerShares
      };
    };

    const pStats = getPartnerStats(partnerPeriod);

    const renderPartnerEditForm = () => (
      <div className="p-6 bg-zinc-50 border-t border-zinc-100 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-sm font-bold text-zinc-700">Manage Partners</h4>
            <p className="text-xs text-zinc-500 mt-0.5">Rename, add or remove partners. Deleting a partner keeps their past sale records intact.</p>
          </div>
          <button
            onClick={() => {
              setEditingPartnerNames([...editingPartnerNames, `Partner ${editingPartnerNames.length + 1}`]);
            }}
            className="px-3 py-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-all flex items-center gap-1.5"
          >
            <PlusCircle size={14} /> Add Partner
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {editingPartnerNames.map((name, index) => (
            <div key={index} className="flex items-end gap-2 bg-white p-3 rounded-xl border border-zinc-200 shadow-sm relative group">
              <div className="flex-1 space-y-1">
                <label className="text-[10px] text-zinc-400 font-bold uppercase block">Partner {index + 1}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    const updated = [...editingPartnerNames];
                    updated[index] = e.target.value;
                    setEditingPartnerNames(updated);
                  }}
                  className="w-full p-2 bg-zinc-50/50 border border-zinc-100 rounded-lg text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 focus:outline-none focus:bg-white"
                  placeholder="Enter partner name"
                />
              </div>
              {editingPartnerNames.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    const updated = editingPartnerNames.filter((_, idx) => idx !== index);
                    setEditingPartnerNames(updated);
                  }}
                  className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0 mb-0.5"
                  title="Remove Partner"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-2 justify-end pt-2 border-t border-zinc-100">
          <button
            onClick={() => {
              setEditingPartnerNames(partners);
              setIsEditingPartners(false);
            }}
            className="px-4 py-2 border border-zinc-200 text-zinc-500 text-xs font-bold rounded-xl hover:bg-zinc-100 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSavePartners(editingPartnerNames)}
            className="px-4 py-2 bg-zinc-900 text-white text-xs font-bold rounded-xl hover:bg-black transition-all"
          >
            Save Partners
          </button>
        </div>
      </div>
    );

    return (
      <div className="space-y-8 pb-20">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-serif italic text-zinc-900">Profit History</h2>
            <p className="text-xs text-zinc-500">Track your shop's performance and manage monthly summaries.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => handleReset('daily')}
              className="px-4 py-2 border border-zinc-200 text-zinc-600 rounded-xl text-xs font-bold hover:bg-zinc-50 transition-all flex items-center gap-2"
            >
              <X size={14} /> Reset Today
            </button>
            <button 
              onClick={() => handleReset('monthly')}
              className="px-4 py-2 border border-zinc-200 text-zinc-600 rounded-xl text-xs font-bold hover:bg-zinc-50 transition-all flex items-center gap-2"
            >
              <History size={14} /> Reset Month
            </button>
          </div>
        </div>

        {/* Partner Profit Split Widget */}
        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-50/50">
            <div>
              <h2 className="text-xl font-serif italic text-zinc-900">Partner Profit Share Summary</h2>
              <p className="text-xs text-zinc-500 mt-1">Net profits are split proportionally based on each partner's gross sales profit contribution.</p>
            </div>
            <div className="flex gap-2 self-stretch sm:self-auto">
              <div className="bg-zinc-100 p-1 rounded-xl flex gap-1 text-xs font-bold w-full sm:w-auto">
                {(['today', 'month', 'all'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPartnerPeriod(p)}
                    className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg transition-all capitalize ${partnerPeriod === p ? 'bg-white text-zinc-800 shadow-sm' : 'text-zinc-500 hover:text-zinc-800'}`}
                  >
                    {p === 'all' ? 'All-Time' : p === 'month' ? 'This Month' : 'Today'}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  setEditingPartnerNames(partners);
                  setIsEditingPartners(!isEditingPartners);
                }}
                className="px-3 py-1.5 border border-zinc-200 text-zinc-600 rounded-xl text-xs font-bold hover:bg-zinc-100 transition-all flex items-center gap-1 shrink-0"
              >
                <Edit2 size={14} /> Manage Partners
              </button>
            </div>
          </div>

          {isEditingPartners && renderPartnerEditForm()}

          <div className="p-6 bg-zinc-50/20 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-zinc-100">
            <div className="p-4 bg-white border border-zinc-100 rounded-xl shadow-sm">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block">Total Gross Profit</span>
              <span className="text-2xl font-serif font-bold text-emerald-600 block mt-1">Rs. {pStats.totalGrossProfit.toLocaleString()}</span>
            </div>
            <div className="p-4 bg-white border border-zinc-100 rounded-xl shadow-sm">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block">Total Withdrawals</span>
              <span className="text-2xl font-serif font-bold text-red-600 block mt-1">Rs. {pStats.totalWithdrawals.toLocaleString()}</span>
            </div>
            <div className="p-4 bg-white border border-zinc-100 rounded-xl shadow-sm">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block">Total Net Profit</span>
              <span className="text-2xl font-serif font-bold text-zinc-900 block mt-1">Rs. {pStats.totalNetProfit.toLocaleString()}</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50/50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                  <th className="px-6 py-4">Partner Name</th>
                  <th className="px-6 py-4">Sales Gross Profit</th>
                  <th className="px-6 py-4">Sales Ratio</th>
                  <th className="px-6 py-4 text-right">Net Profit Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {pStats.partnerShares.map((share, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-zinc-800 flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${share.isActive ? 'bg-emerald-500' : 'bg-zinc-300'}`} />
                        {share.name}
                        {activePartner === share.name && (
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full uppercase font-bold tracking-wider">Active</span>
                        )}
                        {!share.isActive && (
                          <span className="text-[9px] bg-zinc-100 text-zinc-500 px-1.5 py-0.5 rounded-full uppercase font-bold tracking-wider">Historical</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-600 font-medium">Rs. {share.grossProfit.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">{(share.ratio * 100).toFixed(1)}%</td>
                    <td className="px-6 py-4 text-sm font-bold text-emerald-700 text-right">Rs. {Math.round(share.netShare).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Performance Table */}
        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 bg-zinc-50/50">
            <h2 className="text-xl font-serif italic text-zinc-900">Monthly Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50/50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                  <th className="px-6 py-4">Month</th>
                  <th className="px-6 py-4">Total Sales</th>
                  <th className="px-6 py-4">Gross Profit</th>
                  <th className="px-6 py-4">Withdrawals</th>
                  <th className="px-6 py-4">Net Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {monthlyHistory.map((m, i) => (
                  <tr key={i} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-zinc-900">
                        {new Date(m.month + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-600">Rs. {m.total_sales.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-bold text-emerald-600">Rs. {m.total_profit.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-red-600">Rs. {(m.total_withdrawals || 0).toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-bold text-zinc-900">Rs. {(m.total_profit - (m.total_withdrawals || 0)).toLocaleString()}</td>
                  </tr>
                ))}
                {monthlyHistory.length === 0 && (
                  <tr><td colSpan={5} className="p-12 text-center text-zinc-400 italic text-sm">No monthly data available</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Daily Performance Table */}
        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 bg-zinc-50/50">
            <h2 className="text-xl font-serif italic text-zinc-900">Daily Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50/50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Total Sales</th>
                  <th className="px-6 py-4">Gross Profit</th>
                  <th className="px-6 py-4">Withdrawals</th>
                  <th className="px-6 py-4">Net Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {dailyHistory
                  .slice((dailyHistoryPage - 1) * ITEMS_PER_PAGE, dailyHistoryPage * ITEMS_PER_PAGE)
                  .map((d, i) => (
                  <tr key={i} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-zinc-900">
                        {new Date(d.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-600">Rs. {d.total_sales.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-bold text-emerald-600">Rs. {d.total_profit.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-red-600">Rs. {(d.total_withdrawals || 0).toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-bold text-zinc-900">Rs. {(d.total_profit - (d.total_withdrawals || 0)).toLocaleString()}</td>
                  </tr>
                ))}
                {dailyHistory.length === 0 && (
                  <tr><td colSpan={5} className="p-12 text-center text-zinc-400 italic text-sm">No daily data available</td></tr>
                )}
              </tbody>
            </table>
            <Pagination 
              current={dailyHistoryPage} 
              total={dailyHistory.length} 
              onPageChange={setDailyHistoryPage} 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-zinc-100 bg-zinc-50/50">
              <h2 className="text-xl font-serif italic text-zinc-900">Recent Sales</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50/50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                    <th className="px-6 py-4">Bill</th>
                    <th className="px-6 py-4">Profit</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {saleHistory
                    .slice((profitSalesPage - 1) * ITEMS_PER_PAGE, profitSalesPage * ITEMS_PER_PAGE)
                    .map(sale => (
                      <React.Fragment key={sale.id}>
                        <tr 
                          onClick={() => toggleSaleExpand(sale.id)}
                          className="hover:bg-zinc-50 transition-colors group cursor-pointer"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {expandedSales[sale.id] ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
                              <div>
                                <div className="text-sm font-bold text-zinc-900">#{sale.id.toString().padStart(4, '0')}</div>
                                <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                                  <span className="text-[10px] text-zinc-400">{new Date(sale.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                  <span className="text-[10px] text-zinc-300">•</span>
                                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">{sale.user_name || 'System'}</span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-emerald-600">Rs. {sale.total_profit.toLocaleString()}</td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              type="button"
                              onClick={(e) => handleUndoSale(sale.id, e)}
                              className="p-2 text-zinc-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all relative z-20"
                              title="Undo Sale"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                        {expandedSales[sale.id] && (
                          <tr className="bg-zinc-50/30">
                            <td colSpan={3} className="px-6 py-4">
                              <div className="space-y-2">
                                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Sale Items</div>
                                <div className="grid grid-cols-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-1">
                                  <div>Product</div>
                                  <div>Qty</div>
                                  <div className="text-right">Profit</div>
                                </div>
                                {expandedSales[sale.id].map((item: any) => (
                                  <div key={item.id} className="grid grid-cols-3 text-xs py-1 border-b border-zinc-50 last:border-0">
                                    <div className="font-medium text-zinc-700">{item.product_name}</div>
                                    <div className="text-zinc-500">{item.quantity}</div>
                                    <div className="text-right text-emerald-600 font-bold">Rs. {item.profit.toLocaleString()}</div>
                                  </div>
                                ))}
                              </div>
                            </td>
                          </tr>
                        )}
                        {loadingItems[sale.id] && (
                          <tr className="bg-zinc-50/30">
                            <td colSpan={3} className="px-6 py-4 text-center">
                              <div className="w-4 h-4 border-2 border-zinc-200 border-t-emerald-600 rounded-full animate-spin mx-auto" />
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  {saleHistory.length === 0 && (
                    <tr><td colSpan={3} className="p-12 text-center text-zinc-400 italic text-sm">No sales today</td></tr>
                  )}
                </tbody>
              </table>
              <Pagination 
                current={profitSalesPage} 
                total={saleHistory.length} 
                onPageChange={setProfitSalesPage} 
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-zinc-100 bg-zinc-50/50">
              <h2 className="text-xl font-serif italic text-zinc-900">Recent Withdrawals</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50/50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                    <th className="px-6 py-4">Reason</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {withdrawalHistory
                    .slice((profitWithdrawalPage - 1) * ITEMS_PER_PAGE, profitWithdrawalPage * ITEMS_PER_PAGE)
                    .map(w => (
                      <tr key={w.id} className="hover:bg-zinc-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold text-zinc-900">{w.description || 'No description'}</div>
                          <div className="text-[10px] text-zinc-400 capitalize">{w.type} withdrawal</div>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-red-600">Rs. {w.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            type="button"
                            onClick={(e) => handleUndoWithdrawal(w.id, e)}
                            className="p-2 text-zinc-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all relative z-20"
                            title="Undo Withdrawal"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {withdrawalHistory.length === 0 && (
                    <tr><td colSpan={3} className="p-12 text-center text-zinc-400 italic text-sm">No withdrawals today</td></tr>
                  )}
                </tbody>
              </table>
              <Pagination 
                current={profitWithdrawalPage} 
                total={withdrawalHistory.length} 
                onPageChange={setProfitWithdrawalPage} 
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans text-zinc-900 pb-16 md:pb-0">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-200 bg-white p-6 flex flex-col gap-8 hidden md:flex">
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
            <ShoppingCart size={18} />
          </div>
          <span className="font-serif italic text-xl font-bold tracking-tight">GroceryFlow</span>
        </div>

        <nav className="flex-1 space-y-1">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarItem icon={ShoppingCart} label="New Sale" active={activeTab === 'sales'} onClick={() => setActiveTab('sales')} />
          <div className="relative">
            <SidebarItem icon={Package} label="Inventory" active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} />
            {stats.lowStockCount > 0 && (
              <div className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm pointer-events-none">
                {stats.lowStockCount}
              </div>
            )}
          </div>
          <SidebarItem icon={PlusCircle} label="Stock Arrival" active={activeTab === 'stock-arrival'} onClick={() => setActiveTab('stock-arrival')} />
          <SidebarItem icon={MinusCircle} label="Withdrawals" active={activeTab === 'withdrawals'} onClick={() => setActiveTab('withdrawals')} />
          <SidebarItem icon={History} label="Profit History" active={activeTab === 'profit'} onClick={() => setActiveTab('profit')} />
          <SidebarItem icon={DatabaseIcon} label="Database Lab" active={activeTab === 'database'} onClick={() => setActiveTab('database')} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-zinc-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-sm font-bold text-zinc-400 uppercase tracking-widest italic">{activeTab.replace('-', ' ')}</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {showAddPartnerHeader ? (
                <div className="flex items-center gap-1.5 bg-zinc-50 border border-zinc-200 rounded-xl px-2.5 py-1 shadow-sm">
                  <input
                    type="text"
                    value={newPartnerNameHeader}
                    onChange={(e) => setNewPartnerNameHeader(e.target.value)}
                    placeholder="New partner name..."
                    className="bg-transparent border-none text-xs font-bold focus:outline-none focus:ring-0 w-32 p-0 text-zinc-800 placeholder-zinc-400"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleAddPartnerHeader();
                      } else if (e.key === 'Escape') {
                        setShowAddPartnerHeader(false);
                      }
                    }}
                  />
                  <button
                    onClick={handleAddPartnerHeader}
                    className="text-emerald-600 hover:text-emerald-700 font-bold text-xs px-1"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => setShowAddPartnerHeader(false)}
                    className="text-zinc-400 hover:text-zinc-600"
                  >
                    <X size={12} />
                  </button>
                </div>
              ) : (
                <>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest hidden sm:inline">Active User</span>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={activePartner}
                      onChange={(e) => {
                        setActivePartner(e.target.value);
                        localStorage.setItem('groceryflow_active_partner', e.target.value);
                      }}
                      className="bg-zinc-50 border border-zinc-200 text-xs font-bold text-zinc-800 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-sm cursor-pointer hover:bg-zinc-100 transition-colors"
                    >
                      {partners.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    
                    <button
                      onClick={() => {
                        setNewPartnerNameHeader('');
                        setShowAddPartnerHeader(true);
                      }}
                      className="p-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-700 rounded-xl transition-all shadow-sm"
                      title="Add New Partner"
                    >
                      <PlusCircle size={14} />
                    </button>

                    {partners.length > 1 && (
                      <button
                        onClick={handleRemoveActivePartnerHeader}
                        className="p-1.5 bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 rounded-xl transition-all shadow-sm"
                        title="Remove Current Partner"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="w-8 h-8 border-4 border-zinc-200 border-t-emerald-600 rounded-full animate-spin" />
                </div>
              ) : (
                <>
                  {activeTab === 'dashboard' && renderDashboard()}
                  {activeTab === 'sales' && renderSales()}
                  {activeTab === 'inventory' && renderInventory()}
                  {activeTab === 'stock-arrival' && renderStockArrival()}
                  {activeTab === 'withdrawals' && renderWithdrawals()}
                  {activeTab === 'profit' && renderProfit()}
                  {activeTab === 'database' && renderDatabase()}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      {/* Mobile Nav */}
      <MobileBottomNav activeTab={activeTab} setActiveTab={setActiveTab} stats={stats} />
    </div>
  );
}
