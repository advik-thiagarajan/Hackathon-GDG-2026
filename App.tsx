import { useState } from 'react';
import { DocumentsPage } from './DocumentsPage';
import { Search, Moon, Sun, LogOut, BookOpen, Plus, User, Lock } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState<'home' | 'docs'>('home');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const subjects = [
    { id: 'maths', name: 'Mathematics', icon: '📐', color: 'bg-blue-500' },
    { id: 'physics', name: 'Physics', icon: '⚛️', color: 'bg-purple-500' },
    { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: 'bg-green-500' },
    { id: 'cprogramming', name: 'C Programming', icon: '💻', color: 'bg-orange-500' },
    { id: 'computerscience', name: 'Computer Science', icon: '🖥️', color: 'bg-red-500' },
    { id: 'english', name: 'English', icon: '📚', color: 'bg-pink-500' },
    { id: 'tamil', name: 'Tamil', icon: '✍️', color: 'bg-emerald-500' },
  ];

  const filteredSubjects = subjects.filter(s => 
    s.name.toLowerCase().includes(globalSearch.toLowerCase())
  );

  // Toggle dark mode by adding/removing 'dark' class to the body
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 p-4">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl w-full max-w-md border dark:border-slate-700">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4"><BookOpen className="text-white w-8 h-8" /></div>
            <h2 className="text-2xl font-bold dark:text-white">Student Login</h2>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input type="text" placeholder="Username" required className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input type="password" placeholder="Password" required className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold transition">Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  if (view === 'docs') {
    return <DocumentsPage subjectId={selectedSubject} onBack={() => setView('home')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <nav className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b dark:border-slate-700 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl dark:text-white">
          <BookOpen className="text-indigo-600" /> StudyVault
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search subjects..." 
              className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-700 dark:text-white rounded-full text-sm outline-none w-64"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
            />
          </div>
          <button onClick={toggleTheme} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition">
            {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>
          <button onClick={() => setIsLoggedIn(false)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">My Curriculum</h1>
          <p className="text-slate-500 dark:text-slate-400">Select a subject to access notes and resources.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSubjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => { setSelectedSubject(sub.id); setView('docs'); }}
              className="group bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border dark:border-slate-700 text-left relative overflow-hidden"
            >
              <div className={`w-12 h-12 ${sub.color} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                {sub.icon}
              </div>
              <h3 className="text-xl font-bold dark:text-white">{sub.name}</h3>
              <p className="text-sm text-slate-400 mt-1">Open Library →</p>
              <div className={`absolute bottom-0 left-0 h-1.5 w-0 ${sub.color} transition-all group-hover:w-full`} />
            </button>
          ))}
          
          <button className="border-2 border-dashed border-slate-300 dark:border-slate-700 p-6 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition-colors">
            <Plus className="w-8 h-8" />
            <span className="font-bold">Add Subject</span>
          </button>
        </div>
      </main>
    </div>
  );
}