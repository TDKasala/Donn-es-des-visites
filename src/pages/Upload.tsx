import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { parseExcel } from '../utils/excel';
import { saveData } from '../utils/storage';

export default function Upload() {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = async (file: File) => {
    if (!file.name.match(/\.(xlsx|xls|csv)$/)) {
      setError('Veuillez importer un fichier Excel valide (.xlsx, .xls ou .csv)');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const data = await parseExcel(file);
      if (data.length === 0) {
        setError('Le fichier importé ne contient aucune donnée.');
        setIsUploading(false);
        return;
      }
      
      saveData(data);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Échec de l\'analyse du fichier Excel. Veuillez vous assurer qu\'il est correctement formaté.');
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Importer Excel</h1>
          <p className="text-sm text-slate-500 mt-1">Importez vos données dans le tableau de bord</p>
        </div>
      </header>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 md:p-12 text-center flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full mt-4 md:mt-8">
        <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
          <FileSpreadsheet className="h-8 w-8 text-blue-600" />
        </div>
        
        <h2 className="text-xl font-semibold text-slate-800 mb-2">Importer des données Excel</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto text-sm">
          Importez votre fichier .xlsx, .xls ou .csv pour remplir le tableau de bord. La première ligne sera utilisée comme en-têtes de colonnes.
        </p>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4 flex items-start text-left">
            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div
          className={`border-2 border-dashed rounded-xl p-6 md:p-12 transition-colors cursor-pointer ${
            isDragging 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInput}
            accept=".xlsx, .xls, .csv"
            className="hidden"
          />
          
          <UploadIcon className={`mx-auto h-10 w-10 mb-4 ${isDragging ? 'text-blue-500' : 'text-slate-400'}`} />
          
          <p className="text-base font-medium text-slate-800 mb-1">
            {isUploading ? 'Traitement en cours...' : 'Cliquez ou glissez un fichier dans cette zone pour l\'importer'}
          </p>
          <p className="text-xs text-slate-500">
            Supporte le téléchargement unique ou en masse. Il est strictement interdit de télécharger des données d'entreprise ou d'autres fichiers sensibles.
          </p>
        </div>
      </div>
    </>
  );
}
