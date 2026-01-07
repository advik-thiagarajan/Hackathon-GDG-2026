import { useState } from 'react';
import { ArrowLeft, FileText, Download, Eye, Search } from 'lucide-react';

// 1. DATA DEFINITIONS (Must be inside the file)
interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  lastModified: string;
}

const documentsData: Record<string, Document[]> = {
  maths: [
    { id: '1', name: 'Calculus Fundamentals', type: 'PDF', size: '2.4 MB', lastModified: 'Dec 15, 2025' },
    { id: '2', name: 'Linear Algebra Notes', type: 'PDF', size: '1.8 MB', lastModified: 'Dec 10, 2025' },
  ],
  physics: [
    { id: '1', name: 'Classical Mechanics', type: 'PDF', size: '4.2 MB', lastModified: 'Dec 18, 2025' },
  ],
  chemistry: [
    { id: '1', name: 'Organic Chemistry Basics', type: 'PDF', size: '3.8 MB', lastModified: 'Dec 20, 2025' },
  ],
  cprogramming: [
    { id: '1', name: 'C Programming Basics', type: 'PDF', size: '2.1 MB', lastModified: 'Dec 22, 2025' },
  ],
  computerscience: [
    { id: '1', name: 'Algorithms & Complexity', type: 'PDF', size: '4.1 MB', lastModified: 'Dec 24, 2025' },
  ],
  english: [
    { id: '1', name: 'Shakespeare Plays', type: 'PDF', size: '1.2 MB', lastModified: 'Jan 02, 2026' },
  ],
  tamil: [
    { id: '1', name: 'Thirukkural Notes', type: 'PDF', size: '0.9 MB', lastModified: 'Jan 04, 2026' },
  ]
};

const subjectNames: Record<string, { name: string; icon: string; color: string }> = {
  maths: { name: 'Mathematics', icon: '📐', color: 'bg-blue-500' },
  physics: { name: 'Physics', icon: '⚛️', color: 'bg-purple-500' },
  chemistry: { name: 'Chemistry', icon: '🧪', color: 'bg-green-500' },
  cprogramming: { name: 'C Programming', icon: '💻', color: 'bg-orange-500' },
  computerscience: { name: 'Computer Science', icon: '🖥️', color: 'bg-red-500' },
  english: { name: 'English', icon: '📚', color: 'bg-pink-500' },
  tamil: { name: 'Tamil', icon: '✍️', color: 'bg-emerald-500' },
};

// 2. COMPONENT PROPS
interface DocumentsPageProps {
  subjectId: string;
  onBack: () => void;
}

// 3. THE COMPONENT
export function DocumentsPage({ subjectId, onBack }: DocumentsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const documents = documentsData[subjectId] || [];
  const subject = subjectNames[subjectId];

  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="bg-white dark:bg-slate-800 shadow-sm border-b dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button onClick={onBack} className="mb-4 px-3 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 ${subject?.color} rounded-xl flex items-center justify-center text-3xl text-white`}>
                {subject?.icon}
              </div>
              <div>
                <h1 className="text-3xl font-bold dark:text-white">{subject?.name}</h1>
                <p className="text-slate-500">{filteredDocs.length} files found</p>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search files..."
                className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-700 dark:text-white rounded-lg border-none w-full md:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDocs.map((doc) => (
          <div key={doc.id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border dark:border-slate-700 flex items-start gap-4 hover:shadow-md transition-shadow">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <FileText className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold dark:text-white">{doc.name}</h3>
              <p className="text-sm text-slate-500">{doc.size} • {doc.type}</p>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
                  <Eye className="w-4 h-4" /> Open
                </button>
                <button className="px-4 py-2 border dark:border-slate-600 dark:text-white rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}