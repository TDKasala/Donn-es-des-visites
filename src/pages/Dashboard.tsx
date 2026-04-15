import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Plus, Search } from 'lucide-react';
import Table from '../components/Table';
import { getData, saveData } from '../utils/storage';

export default function Dashboard() {
  const [data, setData] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [newRowData, setNewRowData] = useState<any>({});

  useEffect(() => {
    setData(getData());
  }, []);

  const handleUpdateRow = (id: string, updatedRow: any) => {
    const newData = data.map(row => row._id === id ? updatedRow : row);
    setData(newData);
    saveData(newData);
  };

  const handleDeleteRow = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette ligne ?')) {
      const newData = data.filter(row => row._id !== id);
      setData(newData);
      saveData(newData);
    }
  };

  const handleAddRow = () => {
    if (data.length === 0) return;
    
    const newRow = {
      _id: crypto.randomUUID ? crypto.randomUUID() : `row-new-${Date.now()}`,
      ...newRowData
    };
    
    const newData = [newRow, ...data];
    setData(newData);
    saveData(newData);
    setIsAddingMode(false);
    setNewRowData({});
  };

  const handleNewRowInputChange = (e: React.ChangeEvent<HTMLInputElement>, column: string) => {
    setNewRowData({
      ...newRowData,
      [column]: e.target.value
    });
  };

  // Filter data based on search query
  const filteredData = data.filter(row => {
    if (!searchQuery) return true;
    
    return Object.entries(row).some(([key, value]) => {
      if (key === '_id') return false;
      return String(value).toLowerCase().includes(searchQuery.toLowerCase());
    });
  });

  const columns = data.length > 0 ? Object.keys(data[0]).filter(key => key !== '_id') : [];

  return (
    <>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Tableau de bord</h1>
          <p className="text-sm text-slate-500 mt-1">Gérez vos dossiers académiques</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {data.length > 0 && (
            <div className="relative w-full md:w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Rechercher des étudiants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2 pr-3 pl-9 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>
          )}
          
          {data.length > 0 && (
            <button
              onClick={() => setIsAddingMode(!isAddingMode)}
              className="px-4 py-2 rounded-md text-sm font-medium border border-slate-200 bg-white hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Plus className="w-4 h-4" />
              {isAddingMode ? 'Annuler l\'ajout' : 'Ajouter une ligne'}
            </button>
          )}
        </div>
      </header>

      {isAddingMode && data.length > 0 && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h3 className="text-sm font-medium text-blue-800 mb-3">Ajouter une nouvelle ligne</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {columns.map(column => (
              <div key={`new-${column}`}>
                <label className="block text-xs font-medium text-blue-700 mb-1">{column}</label>
                <input
                  type="text"
                  value={newRowData[column] || ''}
                  onChange={(e) => handleNewRowInputChange(e, column)}
                  className="block w-full rounded-md border-slate-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                  placeholder={`Entrer ${column}`}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAddRow}
              className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Enregistrer la ligne
            </button>
          </div>
        </div>
      )}

      <Table 
        data={filteredData} 
        onUpdateRow={handleUpdateRow} 
        onDeleteRow={handleDeleteRow} 
      />
    </>
  );
}
