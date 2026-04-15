import React, { useState } from 'react';

interface TableProps {
  data: any[];
  onUpdateRow: (id: string, updatedRow: any) => void;
  onDeleteRow: (id: string) => void;
}

export default function Table({ data, onUpdateRow, onDeleteRow }: TableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<any>({});

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex-1 flex items-center justify-center p-12">
        <p className="text-slate-500">Aucune donnée disponible. Veuillez importer un fichier Excel.</p>
      </div>
    );
  }

  // Extract columns from the first data item, excluding the internal _id
  const columns = Object.keys(data[0]).filter(key => key !== '_id');

  const handleEditClick = (row: any) => {
    setEditingId(row._id);
    setEditFormData({ ...row });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditFormData({});
  };

  const handleSaveEdit = () => {
    if (editingId) {
      onUpdateRow(editingId, editFormData);
      setEditingId(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, column: string) => {
    setEditFormData({
      ...editFormData,
      [column]: e.target.value
    });
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead className="bg-[#fcfcfd] border-b border-slate-200">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-4 md:px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                >
                  {column}
                </th>
              ))}
              <th className="px-4 md:px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row._id} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                {columns.map((column) => (
                  <td key={`${row._id}-${column}`} className="px-4 md:px-6 py-3.5 text-sm whitespace-nowrap">
                    {editingId === row._id ? (
                      <input
                        type="text"
                        value={editFormData[column] || ''}
                        onChange={(e) => handleInputChange(e, column)}
                        className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-2 py-1 border"
                      />
                    ) : (
                      row[column]
                    )}
                  </td>
                ))}
                <td className="px-4 md:px-6 py-3.5 text-sm text-right whitespace-nowrap">
                  {editingId === row._id ? (
                    <div className="flex justify-end gap-4 text-xs font-semibold">
                      <button
                        onClick={handleSaveEdit}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        Enregistrer
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="text-slate-500 hover:text-slate-700"
                      >
                        Annuler
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-end gap-4 text-xs font-semibold">
                      <button
                        onClick={() => handleEditClick(row)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => onDeleteRow(row._id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        Supprimer
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
