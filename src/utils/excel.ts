import * as xlsx from 'xlsx';

export const parseExcel = async (file: File): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = xlsx.read(data, { type: 'binary' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = xlsx.utils.sheet_to_json(worksheet);
        
        // Add a unique ID to each row if it doesn't exist
        const dataWithIds = jsonData.map((row: any, index: number) => ({
          _id: crypto.randomUUID ? crypto.randomUUID() : `row-${index}-${Date.now()}`,
          ...row
        }));
        
        resolve(dataWithIds);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsBinaryString(file);
  });
};
