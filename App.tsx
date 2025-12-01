import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Icons } from './components/Icon';
import { storageService } from './services/storageService';
import { MoneyList, ShoppingList, Reminder, ViewState, Transaction, ShoppingItem, AdConfig } from './types';

// --- SUB-COMPONENTS ---

// 1. LOGIN
const LoginView: React.FC<{ onLogin: () => void, navigate: (v: ViewState) => void }> = ({ onLogin, navigate }) => {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [showAdminInput, setShowAdminInput] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setError('Please enter a valid mobile number');
      return;
    }
    storageService.login(phone).then(() => onLogin());
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "Myinternet@123") {
        navigate('ADMIN');
    } else {
        alert("Incorrect Password");
    }
  };

  return (
    <Layout cardClassName="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <div className="flex flex-col items-center justify-center h-[90vh] space-y-8 p-4">
        <div className="text-center w-full">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl transform transition hover:scale-105 duration-300">
            <Icons.Wallet className="text-indigo-600 w-12 h-12" />
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Daily Life</h1>
          <p className="text-indigo-100 text-lg font-light">Your daily routine, organized.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="w-full space-y-6 max-w-xs">
          <div>
            <label className="block text-sm font-semibold text-indigo-100 mb-2 pl-1 uppercase tracking-wide">Mobile Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-4 pl-5 bg-white/20 border border-white/30 rounded-2xl focus:ring-4 focus:ring-white/30 focus:border-white/50 text-white placeholder-indigo-200 outline-none transition-all backdrop-blur-sm shadow-inner text-lg"
              placeholder="Enter number"
            />
            {error && <div className="mt-2 bg-red-500/20 text-white text-xs py-1 px-3 rounded-md inline-block border border-red-400/30">{error}</div>}
          </div>
          <button type="submit" className="w-full bg-white text-indigo-700 p-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-gray-50 hover:shadow-xl transform active:scale-95 transition-all">
            Get Started
          </button>
        </form>

        <div className="mt-8 text-center w-full">
            {!showAdminInput ? (
                <button 
                    onClick={() => setShowAdminInput(true)} 
                    className="group flex items-center justify-center space-x-2 mx-auto transition-all py-2 px-4 rounded-full hover:bg-white/10"
                >
                    <Icons.Lock size={14} className="text-indigo-200 group-hover:text-white transition-colors" />
                    <span className="text-indigo-200 text-sm font-medium group-hover:text-white transition-colors">Admin Access</span>
                </button>
            ) : (
                <form onSubmit={handleAdminLogin} className="bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-2xl animate-fade-in max-w-[280px] mx-auto border border-white/50">
                    <p className="text-xs text-gray-500 mb-2 font-bold uppercase tracking-wider text-center">Admin Password</p>
                    <input 
                        type="password"
                        value={adminPassword}
                        onChange={e => setAdminPassword(e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-xl mb-4 text-sm text-center focus:ring-2 focus:ring-indigo-500 outline-none text-gray-800 bg-gray-50"
                        placeholder="••••••••"
                        autoFocus
                    />
                    <div className="flex space-x-3">
                        <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition shadow">Login</button>
                        <button type="button" onClick={() => { setShowAdminInput(false); setAdminPassword(''); }} className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 transition">Cancel</button>
                    </div>
                </form>
            )}
        </div>
      </div>
    </Layout>
  );
};

// 2. HOME
const HomeView: React.FC<{ navigate: (view: ViewState) => void, onLogout: () => void }> = ({ navigate, onLogout }) => {
  const [ad, setAd] = useState<AdConfig>(storageService.getAdConfig());

  return (
    <Layout>
      {/* Header with Logout */}
      <div className="flex justify-between items-center mb-6 pt-2">
         <h1 className="text-xl font-bold text-indigo-800">Daily Manager</h1>
         <button onClick={onLogout} className="flex items-center space-x-1 text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm hover:text-red-500 hover:bg-red-50 transition border border-gray-100">
            <span className="text-xs font-semibold">Logout</span>
            <Icons.LogOut size={16} />
         </button>
      </div>

      {/* Admin Ad Space */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 rounded-xl mb-6 shadow-md">
        <h3 className="font-bold text-sm uppercase tracking-wide opacity-80 mb-1">{ad.title}</h3>
        <p className="font-semibold">{ad.message}</p>
        <p className="text-xs mt-2 opacity-75">{ad.footer}</p>
      </div>

      <div className="flex flex-col space-y-6 items-center py-6">
        <MenuButton 
          icon={<Icons.CreditCard size={32} />} 
          title="Manage Money" 
          subtitle="Paise ka hisaab"
          color="bg-green-500"
          onClick={() => navigate('MONEY_HOME')}
        />
        <MenuButton 
          icon={<Icons.Bell size={32} />} 
          title="Set Reminders" 
          subtitle="Daily Routine"
          color="bg-blue-500"
          onClick={() => navigate('REMINDERS')}
        />
        <MenuButton 
          icon={<Icons.ShoppingCart size={32} />} 
          title="Shopping List" 
          subtitle="Market & Grocery"
          color="bg-orange-500"
          onClick={() => navigate('SHOPPING_HOME')}
        />
      </div>

      <footer className="mt-auto py-6 flex justify-center space-x-6 text-sm text-gray-500">
        <button onClick={() => navigate('ABOUT')} className="hover:text-indigo-600">About Us</button>
        <button onClick={() => navigate('PRIVACY')} className="hover:text-indigo-600">Privacy Policy</button>
      </footer>
    </Layout>
  );
};

const MenuButton: React.FC<{ 
  icon: React.ReactNode; 
  title: string; 
  subtitle: string; 
  color: string;
  onClick: () => void;
}> = ({ icon, title, subtitle, color, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full max-w-[300px] flex items-center space-x-4 p-4 bg-white rounded-full shadow-lg border border-gray-100 transform hover:scale-105 transition-all duration-200"
  >
    <div className={`${color} text-white p-4 rounded-full shadow-md`}>
      {icon}
    </div>
    <div className="text-left">
      <h3 className="text-lg font-bold text-gray-800">{title}</h3>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  </button>
);

// 3. MONEY MANAGEMENT
const MoneyHome: React.FC<{ navigate: (v: ViewState) => void, onSelect: (id: string) => void }> = ({ navigate, onSelect }) => {
  const [lists, setLists] = useState<MoneyList[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newListName, setNewListName] = useState('');

  useEffect(() => {
    storageService.getMoneyLists().then(setLists);
  }, []);

  const handleCreate = async () => {
    if (!newListName) return;
    const newList: MoneyList = {
      id: Date.now().toString(),
      name: newListName,
      totalMoney: 0,
      transactions: [],
      createdAt: new Date().toISOString()
    };
    await storageService.saveMoneyList(newList);
    setLists([...lists, newList]);
    setNewListName('');
    setShowCreate(false);
  };

  return (
    <Layout title="Paise ka hisaab" onBack={() => navigate('HOME')}>
      <div className="space-y-4">
        {lists.map(list => (
          <div key={list.id} onClick={() => onSelect(list.id)} className="bg-white p-4 rounded-lg shadow cursor-pointer flex justify-between items-center hover:bg-gray-50">
            <div>
              <h3 className="font-bold text-lg">{list.name}</h3>
              <p className="text-xs text-gray-500">{new Date(list.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="text-gray-400">
               <Icons.Back size={18} className="rotate-180"/>
            </div>
          </div>
        ))}
        
        {showCreate ? (
          <div className="bg-white p-4 rounded-lg shadow animate-fade-in">
            <input 
              autoFocus
              className="w-full border p-2 rounded mb-2" 
              placeholder="List Name (e.g., Monthly Expenses)" 
              value={newListName}
              onChange={e => setNewListName(e.target.value)}
            />
            <div className="flex space-x-2">
              <button onClick={handleCreate} className="flex-1 bg-green-500 text-white py-2 rounded">Create</button>
              <button onClick={() => setShowCreate(false)} className="flex-1 bg-gray-300 py-2 rounded">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowCreate(true)} className="w-full bg-indigo-600 text-white py-3 rounded-lg flex items-center justify-center space-x-2 shadow-md">
            <Icons.Plus /> <span>Create New List</span>
          </button>
        )}
      </div>
    </Layout>
  );
};

const MoneyDetail: React.FC<{ 
  listId: string | null; 
  navigate: (v: ViewState) => void 
}> = ({ listId, navigate }) => {
  const [list, setList] = useState<MoneyList | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Transaction Input State
  const [amount, setAmount] = useState('');
  const [item, setItem] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isEditingTotal, setIsEditingTotal] = useState(false);
  const [tempTotal, setTempTotal] = useState('');

  useEffect(() => {
    if (listId) {
      storageService.getMoneyLists().then(lists => {
        const found = lists.find(l => l.id === listId);
        setList(found || null);
        if(found) setTempTotal(found.totalMoney.toString());
      });
    }
  }, [listId]);

  if (!list) return <Layout title="Loading..." onBack={() => navigate('MONEY_HOME')}><div></div></Layout>;

  // Calculations
  const totalSpent = list.transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((acc, curr) => acc + curr.amount, 0);
  
  const totalAdded = list.transactions
    .filter(t => t.type === 'INCOME')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const currentBalance = list.totalMoney + totalAdded - totalSpent;

  const saveList = (updatedList: MoneyList) => {
    setList(updatedList);
    storageService.saveMoneyList(updatedList);
  };

  const handleUpdateTotal = () => {
    const val = parseFloat(tempTotal);
    if (!isNaN(val)) {
      saveList({ ...list, totalMoney: val });
    }
    setIsEditingTotal(false);
  };

  const handleTransaction = (type: 'EXPENSE' | 'INCOME') => {
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0 || !item) {
      alert("Please enter valid amount and item name");
      return;
    }
    const newTrans: Transaction = {
      id: Date.now().toString(),
      type,
      amount: val,
      itemName: item,
      date: date
    };
    saveList({ ...list, transactions: [newTrans, ...list.transactions] });
    setAmount('');
    setItem('');
  };

  const deleteTransaction = (tid: string) => {
    saveList({ ...list, transactions: list.transactions.filter(t => t.id !== tid) });
  };

  const confirmDeleteList = async () => {
      if (list) {
        await storageService.deleteMoneyList(list.id);
        navigate('MONEY_HOME');
      }
  };

  return (
    <Layout title={list.name} onBack={() => navigate('MONEY_HOME')}>
      <div className="space-y-6">
        {/* Balance Card */}
        <div className="bg-white p-4 rounded-xl shadow-md border-t-4 border-indigo-500">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-gray-500 text-sm font-semibold">INITIAL TOTAL MONEY</h2>
            <button onClick={() => setIsEditingTotal(!isEditingTotal)} className="text-indigo-600 text-xs">Edit</button>
          </div>
          {isEditingTotal ? (
            <div className="flex space-x-2">
              <input type="number" value={tempTotal} onChange={e => setTempTotal(e.target.value)} className="border p-1 w-full rounded" />
              <button onClick={handleUpdateTotal} className="bg-indigo-600 text-white px-3 rounded"><Icons.Check size={16}/></button>
            </div>
          ) : (
            <p className="text-2xl font-bold text-gray-800">₹ {list.totalMoney.toFixed(2)}</p>
          )}

          <div className="mt-4 pt-4 border-t flex justify-between">
            <div>
              <p className="text-xs text-gray-500">Remaining</p>
              <p className={`text-xl font-bold ${currentBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹ {currentBalance.toFixed(2)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Spent</p>
              <p className="text-xl font-bold text-red-500">₹ {totalSpent.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Entry Form */}
        {list.totalMoney > 0 && (
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h3 className="font-semibold text-gray-700 mb-3">Add Entry</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input 
                type="text" 
                placeholder="Item Name" 
                value={item}
                onChange={e => setItem(e.target.value)}
                className="col-span-2 border p-2 rounded focus:ring-2 focus:ring-indigo-200 outline-none" 
              />
              <div className="col-span-2 flex space-x-2">
                 <input 
                  type="number" 
                  placeholder="Amount" 
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  className="flex-1 border p-2 rounded focus:ring-2 focus:ring-indigo-200 outline-none" 
                />
                <input 
                  type="date" 
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-36 border p-2 rounded text-sm"
                />
                <button 
                  onClick={() => setDate(new Date().toISOString().split('T')[0])}
                  className="bg-gray-100 p-2 rounded text-xs"
                  title="Today"
                >Today</button>
              </div>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={() => handleTransaction('EXPENSE')}
                className="flex-1 bg-red-100 text-red-700 py-3 rounded-lg flex items-center justify-center font-bold hover:bg-red-200"
              >
                <Icons.Plus className="mr-1 w-4 h-4" /> Spent
              </button>
              <button 
                onClick={() => handleTransaction('INCOME')}
                className="flex-1 bg-green-100 text-green-700 py-3 rounded-lg flex items-center justify-center font-bold hover:bg-green-200"
              >
                <Icons.Plus className="mr-1 w-4 h-4" /> Add
              </button>
            </div>
          </div>
        )}

        {/* Recent Transactions List */}
        <div className="space-y-2 pb-24">
          <h3 className="font-semibold text-gray-700 ml-1">Recent Activity</h3>
          {list.transactions.length === 0 && <p className="text-gray-400 text-center py-4">No transactions yet.</p>}
          {list.transactions.map(t => (
            <div key={t.id} className="bg-white p-3 rounded-lg shadow-sm flex justify-between items-center border-l-4 border-transparent hover:border-gray-200">
              <div className="flex-1">
                <p className="font-medium">{t.itemName}</p>
                <p className="text-xs text-gray-400">{t.date}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`font-bold ${t.type === 'EXPENSE' ? 'text-red-500' : 'text-green-500'}`}>
                  {t.type === 'EXPENSE' ? '-' : '+'} ₹{t.amount}
                </span>
                <button onClick={() => deleteTransaction(t.id)} className="text-gray-300 hover:text-red-500">
                  <Icons.Trash size={16} />
                </button>
              </div>
            </div>
          ))}

          {/* Delete List Button */}
           <div className="pt-8">
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full text-red-500 border border-red-200 bg-red-50 py-3 rounded-lg text-sm font-semibold hover:bg-red-100 transition"
              >
                Delete Entire List
              </button>
           </div>
        </div>
      </div>

      {/* Floating Action Button for Summary */}
      <div className="fixed bottom-20 left-0 right-0 flex justify-center no-print print:hidden z-10">
        <button 
          onClick={() => navigate('MONEY_SUMMARY')}
          className="bg-indigo-600 text-white px-6 py-3 rounded-full shadow-xl flex items-center space-x-2 hover:bg-indigo-700 transition"
        >
          <Icons.CreditCard size={20} />
          <span>View Full Summary</span>
        </button>
      </div>

      {/* Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl animate-fade-in">
            <h3 className="text-lg font-bold mb-2 text-gray-800">Delete List?</h3>
            <p className="text-gray-600 mb-6 text-sm">Are you sure you want to delete "{list.name}"? This action cannot be undone.</p>
            <div className="flex space-x-3">
              <button onClick={confirmDeleteList} className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700">Delete</button>
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

const MoneySummary: React.FC<{ listId: string | null, navigate: (v: ViewState) => void }> = ({ listId, navigate }) => {
  const [list, setList] = useState<MoneyList | null>(null);

  useEffect(() => {
    if (listId) {
      storageService.getMoneyLists().then(lists => setList(lists.find(l => l.id === listId) || null));
    }
  }, [listId]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Expense Summary: ${list?.name}`,
          text: `Check out my expense summary for ${list?.name}. Total remaining: ${list?.totalMoney}`,
        });
      } catch (err) { 
          if ((err as Error).name !== 'AbortError') {
             alert('Could not share. ' + (err as Error).message);
          }
      }
    } else {
      alert("Share not supported on this browser.");
    }
  };

  const handleSaveImage = async () => {
      const element = document.getElementById('layout-card');
      if (element && (window as any).html2canvas) {
          try {
              const canvas = await (window as any).html2canvas(element, {
                  useCORS: true,
                  ignoreElements: (el: Element) => el.classList.contains('no-print')
              });
              const dataUrl = canvas.toDataURL('image/png');
              const link = document.createElement('a');
              link.download = `Expense-Summary-${Date.now()}.png`;
              link.href = dataUrl;
              link.click();
          } catch (e) {
              alert('Could not save image. ' + e);
          }
      } else {
          alert('Save functionality is loading or not supported.');
      }
  };

  if (!list) return null;

  return (
    <Layout className="bg-white" title="Summary Report" onBack={() => navigate('MONEY_DETAIL')}>
      <div>
        <div className="text-center mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">{list.name}</h2>
          <p className="text-gray-500">Generated on {new Date().toLocaleDateString()}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6 text-center">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-xs text-gray-500 uppercase">Initial</p>
            <p className="font-bold">₹{list.totalMoney}</p>
          </div>
          <div className="bg-red-50 p-3 rounded">
            <p className="text-xs text-red-500 uppercase">Spent</p>
            <p className="font-bold text-red-600">
              ₹{list.transactions.filter(t => t.type === 'EXPENSE').reduce((a, b) => a + b.amount, 0)}
            </p>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <p className="text-xs text-green-500 uppercase">Added</p>
            <p className="font-bold text-green-600">
              ₹{list.transactions.filter(t => t.type === 'INCOME').reduce((a, b) => a + b.amount, 0)}
            </p>
          </div>
        </div>

        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Item</th>
              <th className="p-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {list.transactions.map((t, i) => (
              <tr key={i}>
                <td className="p-3 text-gray-500">{t.date}</td>
                <td className="p-3 font-medium">{t.itemName}</td>
                <td className={`p-3 text-right font-bold ${t.type === 'EXPENSE' ? 'text-red-600' : 'text-green-600'}`}>
                   {t.type === 'EXPENSE' ? '-' : '+'} {t.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="fixed bottom-14 left-0 w-full bg-white p-4 border-t flex space-x-8 justify-center no-print print:hidden z-10">
         <button onClick={handleSaveImage} className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
           <div className="bg-gray-100 p-3 rounded-full mb-1"><Icons.Save size={20}/></div>
           <span className="text-xs">Save</span>
         </button>
         <button onClick={handleShare} className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
           <div className="bg-gray-100 p-3 rounded-full mb-1"><Icons.Share size={20}/></div>
           <span className="text-xs">Share</span>
         </button>
      </div>
    </Layout>
  );
};

// 4. REMINDERS
const RemindersView: React.FC<{ navigate: (v: ViewState) => void }> = ({ navigate }) => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    storageService.getReminders().then(setReminders);
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  const addReminder = async () => {
    if (!title || !time) return;
    const newRem: Reminder = {
      id: Date.now().toString(),
      title,
      time,
      isActive: true,
      days: [] // Simplified for demo
    };
    await storageService.saveReminder(newRem);
    setReminders([...reminders, newRem]);
    setTitle('');
    setTime('');
    
    // Simple alert for immediate feedback
    alert(`Reminder set for ${time}`);
  };

  const toggleReminder = async (rem: Reminder) => {
    const updated = { ...rem, isActive: !rem.isActive };
    await storageService.saveReminder(updated);
    setReminders(reminders.map(r => r.id === r.id ? updated : r));
  };

  const deleteReminder = async (id: string) => {
    await storageService.deleteReminder(id);
    setReminders(reminders.filter(r => r.id !== id));
  };

  return (
    <Layout title="Daily Reminders" onBack={() => navigate('HOME')}>
      <div className="bg-white p-4 rounded-xl shadow-md mb-6">
        <h3 className="font-semibold mb-3">Set New Reminder</h3>
        <div className="flex space-x-2 mb-3">
          <input 
            className="flex-1 border p-2 rounded" 
            placeholder="Routine (e.g., Gym, Study)" 
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <input 
            type="time" 
            className="border p-2 rounded" 
            value={time}
            onChange={e => setTime(e.target.value)}
          />
        </div>
        <button onClick={addReminder} className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold">Set Alarm</button>
      </div>

      <div className="space-y-3">
        {reminders.map(r => (
          <div key={r.id} className={`p-4 rounded-lg shadow-sm flex items-center justify-between border-l-4 ${r.isActive ? 'bg-white border-blue-500' : 'bg-gray-100 border-gray-400'}`}>
            <div>
              <h4 className={`font-bold text-lg ${!r.isActive && 'text-gray-500 line-through'}`}>{r.time}</h4>
              <p className="text-gray-600">{r.title}</p>
            </div>
            <div className="flex items-center space-x-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={r.isActive} onChange={() => toggleReminder(r)} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
              <button onClick={() => deleteReminder(r.id)} className="text-gray-400 hover:text-red-500"><Icons.Trash size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

// 5. SHOPPING LIST
const ShoppingHome: React.FC<{ navigate: (v: ViewState) => void, onSelect: (id: string) => void }> = ({ navigate, onSelect }) => {
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [name, setName] = useState('');

  useEffect(() => {
    storageService.getShoppingLists().then(setLists);
  }, []);

  const createList = async () => {
    if(!name) return;
    const newList: ShoppingList = {
      id: Date.now().toString(),
      name,
      items: [],
      createdAt: new Date().toISOString()
    };
    await storageService.saveShoppingList(newList);
    setLists([...lists, newList]);
    setName('');
  };

  return (
    <Layout title="Shopping Lists" onBack={() => navigate('HOME')}>
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow flex space-x-2">
           <input 
            value={name} 
            onChange={e => setName(e.target.value)} 
            placeholder="New List Name" 
            className="flex-1 border p-2 rounded outline-none"
           />
           <button onClick={createList} className="bg-orange-500 text-white px-4 rounded font-bold"><Icons.Plus /></button>
        </div>

        {lists.map(list => (
           <div key={list.id} onClick={() => onSelect(list.id)} className="bg-white p-4 rounded-lg shadow cursor-pointer flex justify-between items-center hover:bg-orange-50 border-l-4 border-orange-400">
            <div>
              <h3 className="font-bold text-lg">{list.name}</h3>
              <p className="text-xs text-gray-500">{list.items.length} items</p>
            </div>
             <div className="text-gray-400">
               <Icons.Back size={18} className="rotate-180"/>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

const ShoppingDetail: React.FC<{ listId: string | null, navigate: (v: ViewState) => void }> = ({ listId, navigate }) => {
  const [list, setList] = useState<ShoppingList | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if(listId) storageService.getShoppingLists().then(lists => setList(lists.find(l => l.id === listId) || null));
  }, [listId]);

  if(!list) return null;

  const save = (l: ShoppingList) => {
    setList(l);
    storageService.saveShoppingList(l);
  };

  const addItem = () => {
    if(!itemName) return;
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: itemName,
      quantity: quantity || '1',
      price: price ? parseFloat(price) : undefined,
      isPurchased: false
    };
    save({ ...list, items: [...list.items, newItem] });
    setItemName('');
    setQuantity('');
    setPrice('');
  };

  const togglePurchased = (id: string) => {
    const items = list.items.map(i => i.id === id ? { ...i, isPurchased: !i.isPurchased } : i);
    save({ ...list, items });
  };

  const updatePrice = (id: string, newPrice: string) => {
    const p = parseFloat(newPrice);
    if(isNaN(p)) return;
    const items = list.items.map(i => i.id === id ? { ...i, price: p } : i);
    save({ ...list, items });
  };

  const deleteItem = (id: string) => {
    save({ ...list, items: list.items.filter(i => i.id !== id) });
  };

  const confirmDeleteList = async () => {
      if (list) {
        await storageService.deleteShoppingList(list.id);
        navigate('SHOPPING_HOME');
      }
  };

  return (
    <Layout title={list.name} onBack={() => navigate('SHOPPING_HOME')}>
      <div className="bg-white p-4 rounded-xl shadow mb-4">
        <div className="flex space-x-2 mb-2">
          <input 
            className="flex-[2] border p-2 rounded" 
            placeholder="Item (e.g., Milk)" 
            value={itemName} 
            onChange={e => setItemName(e.target.value)}
          />
          <input 
            className="flex-1 border p-2 rounded" 
            placeholder="Qty" 
            value={quantity} 
            onChange={e => setQuantity(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <input 
            type="number" 
            className="flex-1 border p-2 rounded" 
            placeholder="Price (Opt)" 
            value={price} 
            onChange={e => setPrice(e.target.value)}
          />
          <button onClick={addItem} className="flex-1 bg-orange-500 text-white rounded font-bold">Add Item</button>
        </div>
      </div>

      <div className="space-y-2 pb-24">
        {list.items.map(item => (
          <div key={item.id} className={`bg-white p-3 rounded shadow-sm flex flex-col transition-all ${item.isPurchased ? 'opacity-60 bg-gray-50' : ''}`}>
            <div className="flex justify-between items-center mb-2">
               <div className={item.isPurchased ? 'line-through text-gray-500' : 'font-bold'}>
                 {item.name} <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full ml-1 text-gray-600">{item.quantity}</span>
               </div>
               <div className="flex space-x-2">
                 <button onClick={() => togglePurchased(item.id)} className={`px-3 py-1 rounded text-xs font-bold ${item.isPurchased ? 'bg-gray-200 text-gray-600' : 'bg-green-100 text-green-700'}`}>
                   {item.isPurchased ? 'Undo' : 'Purchased'}
                 </button>
                 <button onClick={() => deleteItem(item.id)} className="text-gray-300"><Icons.Trash size={16}/></button>
               </div>
            </div>
            
            <div className="flex items-center text-sm text-gray-500 space-x-2">
               <span>Price: ₹</span>
               <input 
                 type="number" 
                 className="w-20 border-b border-gray-300 focus:border-orange-500 outline-none bg-transparent"
                 placeholder="0.00"
                 value={item.price || ''}
                 onChange={e => updatePrice(item.id, e.target.value)}
               />
            </div>
          </div>
        ))}

         {/* Delete List Button */}
         <div className="pt-8">
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full text-red-500 border border-red-200 bg-red-50 py-3 rounded-lg text-sm font-semibold hover:bg-red-100 transition"
              >
                Delete Entire List
              </button>
           </div>
      </div>

       <div className="fixed bottom-20 left-0 right-0 flex justify-center no-print print:hidden z-10">
        <button 
          onClick={() => navigate('SHOPPING_SUMMARY')}
          className="bg-orange-600 text-white px-6 py-3 rounded-full shadow-xl flex items-center space-x-2 hover:bg-orange-700 transition"
        >
          <Icons.ShoppingCart size={20} />
          <span>View Summary</span>
        </button>
      </div>

      {/* Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl animate-fade-in">
            <h3 className="text-lg font-bold mb-2 text-gray-800">Delete Shopping List?</h3>
            <p className="text-gray-600 mb-6 text-sm">Are you sure you want to delete "{list.name}"? This action cannot be undone.</p>
            <div className="flex space-x-3">
              <button onClick={confirmDeleteList} className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700">Delete</button>
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

const ShoppingSummary: React.FC<{ listId: string | null, navigate: (v: ViewState) => void }> = ({ listId, navigate }) => {
  const [list, setList] = useState<ShoppingList | null>(null);

  useEffect(() => {
    if(listId) storageService.getShoppingLists().then(lists => setList(lists.find(l => l.id === listId) || null));
  }, [listId]);

  if(!list) return null;

  const totalCost = list.items.reduce((acc, curr) => acc + (curr.price || 0), 0);
  const purchasedCount = list.items.filter(i => i.isPurchased).length;

  const handleShare = async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: `Shopping List: ${list.name}`,
                text: `Shopping list ${list.name}. ${list.items.length} items. Total est: ${totalCost}`,
            });
        } catch (err) { 
            if ((err as Error).name !== 'AbortError') {
               alert('Could not share. ' + (err as Error).message);
            }
        }
    } else {
        alert('Share not supported on this browser.');
    }
  };

  const handleSaveImage = async () => {
      const element = document.getElementById('layout-card');
      if (element && (window as any).html2canvas) {
          try {
              const canvas = await (window as any).html2canvas(element, {
                  useCORS: true,
                  ignoreElements: (el: Element) => el.classList.contains('no-print')
              });
              const dataUrl = canvas.toDataURL('image/png');
              const link = document.createElement('a');
              link.download = `Shopping-List-${Date.now()}.png`;
              link.href = dataUrl;
              link.click();
          } catch (e) {
              alert('Could not save image. ' + e);
          }
      } else {
          alert('Save functionality is loading or not supported.');
      }
  };

  return (
    <Layout className="bg-white" title="Shopping Summary" onBack={() => navigate('SHOPPING_DETAIL')}>
      <div>
        <div className="text-center mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">{list.name}</h2>
          <p className="text-gray-500">Shopping List Summary</p>
        </div>

        <div className="flex justify-between mb-6 bg-orange-50 p-4 rounded-xl">
          <div>
             <p className="text-xs uppercase text-gray-500">Total Items</p>
             <p className="font-bold text-xl">{list.items.length}</p>
          </div>
          <div className="text-center">
             <p className="text-xs uppercase text-gray-500">Purchased</p>
             <p className="font-bold text-xl text-green-600">{purchasedCount}</p>
          </div>
          <div className="text-right">
             <p className="text-xs uppercase text-gray-500">Est. Total</p>
             <p className="font-bold text-xl text-gray-800">₹{totalCost}</p>
          </div>
        </div>

        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="p-3">Item</th>
              <th className="p-3">Qty</th>
              <th className="p-3 text-right">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {list.items.map((item, i) => (
              <tr key={i} className={item.isPurchased ? 'bg-gray-50' : ''}>
                <td className="p-3 font-medium">
                  {item.name}
                  {item.isPurchased && <span className="ml-2 text-[10px] text-green-600 border border-green-600 px-1 rounded">DONE</span>}
                </td>
                <td className="p-3 text-gray-500">{item.quantity}</td>
                <td className="p-3 text-right font-bold">
                   {item.price ? `₹${item.price}` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       <div className="fixed bottom-14 left-0 w-full bg-white p-4 border-t flex space-x-8 justify-center no-print print:hidden z-10">
         <button onClick={handleSaveImage} className="flex flex-col items-center text-gray-600 hover:text-orange-600">
           <div className="bg-gray-100 p-3 rounded-full mb-1"><Icons.Save size={20}/></div>
           <span className="text-xs">Save</span>
         </button>
         <button onClick={handleShare} className="flex flex-col items-center text-gray-600 hover:text-orange-600">
           <div className="bg-gray-100 p-3 rounded-full mb-1"><Icons.Share size={20}/></div>
           <span className="text-xs">Share</span>
         </button>
      </div>
    </Layout>
  );
};

// 6. ADMIN PANEL
const AdminView: React.FC<{ navigate: (v: ViewState) => void }> = ({ navigate }) => {
    const [adConfig, setAdConfig] = useState<AdConfig>(storageService.getAdConfig());
    const [lastPhone, setLastPhone] = useState<string | null>(null);

    useEffect(() => {
        // Retrieve the last used phone number, even if logged out
        setLastPhone(storageService.getLastPhone());
    }, []);

    const handleSave = () => {
        storageService.saveAdConfig(adConfig);
        alert('Advertisement settings saved successfully!');
    };

    return (
        <Layout title="Admin Panel" onBack={() => navigate('LOGIN')}>
            <div className="space-y-6">
                {/* User Info Section */}
                <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-indigo-500">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center space-x-2 mb-2">
                        <Icons.Wallet size={20} className="text-indigo-600"/>
                        <span>Last Active User</span>
                    </h2>
                    <div className="p-3 bg-gray-50 rounded text-sm text-gray-700">
                        {lastPhone ? (
                            <p><strong>Mobile:</strong> {lastPhone}</p>
                        ) : (
                            <p className="text-gray-400 italic">No user data found on this device.</p>
                        )}
                        <p className="text-xs text-gray-400 mt-2">Note: Shows the last user who logged into this device.</p>
                    </div>
                </div>

                {/* Ad Management Section */}
                <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-purple-500">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center space-x-2 mb-4">
                        <Icons.Settings size={20} className="text-purple-600"/>
                        <span>Manage Advertisement</span>
                    </h2>
                    
                    <div className="space-y-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ad Title</label>
                            <input 
                                className="w-full border p-2 rounded focus:ring-2 focus:ring-purple-200"
                                value={adConfig.title}
                                onChange={e => setAdConfig({...adConfig, title: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ad Message</label>
                            <textarea 
                                className="w-full border p-2 rounded focus:ring-2 focus:ring-purple-200"
                                rows={3}
                                value={adConfig.message}
                                onChange={e => setAdConfig({...adConfig, message: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Footer Text</label>
                            <input 
                                className="w-full border p-2 rounded focus:ring-2 focus:ring-purple-200"
                                value={adConfig.footer}
                                onChange={e => setAdConfig({...adConfig, footer: e.target.value})}
                            />
                        </div>

                        <button onClick={handleSave} className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition shadow-lg">
                            Save Changes
                        </button>
                    </div>
                </div>

                {/* Preview */}
                <div className="mt-8">
                    <h3 className="text-sm font-bold text-gray-400 mb-2 uppercase text-center">Preview</h3>
                    <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 rounded-xl shadow-md transform scale-95 opacity-80">
                        <h3 className="font-bold text-sm uppercase tracking-wide opacity-80 mb-1">{adConfig.title}</h3>
                        <p className="font-semibold">{adConfig.message}</p>
                        <p className="text-xs mt-2 opacity-75">{adConfig.footer}</p>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

const StaticPage: React.FC<{ title: string, content: string, navigate: (v: ViewState) => void }> = ({ title, content, navigate }) => (
  <Layout title={title} onBack={() => navigate('HOME')}>
    <div className="prose p-4">
      <p>{content}</p>
      <div className="mt-8 text-sm text-gray-400">© 2023 Daily Manager App</div>
    </div>
  </Layout>
);

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('LOGIN');
  const [activeListId, setActiveListId] = useState<string | null>(null);

  useEffect(() => {
    const session = storageService.getSession();
    if (session && session.isLoggedIn) {
      setView('HOME');
    }
  }, []);

  const handleLogin = () => setView('HOME');
  const handleLogout = () => {
      storageService.logout();
      setView('LOGIN');
  };

  switch (view) {
    case 'LOGIN': 
      return <LoginView onLogin={handleLogin} navigate={setView} />;
    
    case 'HOME': 
      return <HomeView navigate={setView} onLogout={handleLogout} />;

    // Money Views
    case 'MONEY_HOME': 
      return <MoneyHome navigate={setView} onSelect={(id) => { setActiveListId(id); setView('MONEY_DETAIL'); }} />;
    case 'MONEY_DETAIL': 
      return <MoneyDetail listId={activeListId} navigate={setView} />;
    case 'MONEY_SUMMARY': 
      return <MoneySummary listId={activeListId} navigate={setView} />;

    // Reminder Views
    case 'REMINDERS': 
      return <RemindersView navigate={setView} />;

    // Shopping Views
    case 'SHOPPING_HOME': 
      return <ShoppingHome navigate={setView} onSelect={(id) => { setActiveListId(id); setView('SHOPPING_DETAIL'); }} />;
    case 'SHOPPING_DETAIL': 
      return <ShoppingDetail listId={activeListId} navigate={setView} />;
    case 'SHOPPING_SUMMARY': 
      return <ShoppingSummary listId={activeListId} navigate={setView} />;
    
    // Static & Admin
    case 'ABOUT':
      return <StaticPage title="About Us" content="We are dedicated to helping you manage your daily finances, shopping lists, and routine tasks efficiently. Contact admin for support." navigate={setView} />;
    case 'PRIVACY':
      return <StaticPage title="Privacy Policy" content="We value your privacy. Your data is stored locally on your device in this version. We do not share your mobile number with third parties." navigate={setView} />;
    case 'ADMIN':
      return <AdminView navigate={setView} />;

    default: 
      return <LoginView onLogin={handleLogin} navigate={setView} />;
  }
};

export default App;