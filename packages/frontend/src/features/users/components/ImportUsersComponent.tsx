import React, { useState, useRef } from 'react';
import { useImportUsersFromCSVMutation } from '../usersApi';
import { ImportResult } from '../usersApi';

interface ImportUsersComponentProps {
  onImportComplete?: (result: ImportResult) => void;
}

const ImportUsersComponent: React.FC<ImportUsersComponentProps> = ({ onImportComplete }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [importUsers, { isLoading, error }] = useImportUsersFromCSVMutation();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        setSelectedFile(file);
        setImportResult(null);
        setShowResults(false);
      } else {
        alert('אנא בחר קובץ CSV בלבד');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  const handleImport = async () => {
    if (!selectedFile) {
      alert('אנא בחר קובץ CSV');
      return;
    }

    try {
      const response = await importUsers(selectedFile).unwrap();
      setImportResult(response.data);
      setShowResults(true);
      
      if (onImportComplete) {
        onImportComplete(response.data);
      }
      
      // איפוס הקובץ הנבחר
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      console.error('שגיאה בייבוא:', err);
    }
  };

  const downloadSampleCSV = () => {
    const sampleData = [
      ['firstName', 'lastName', 'email', 'password', 'phone', 'role'],
      ['ישראל', 'ישראלי', 'israel@example.com', 'password123', '0501234567', 'student'],
      ['שרה', 'כהן', 'sarah@example.com', 'password456', '0507654321', 'manager']
    ];

    const csvContent = sampleData.map(row => row.join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'sample_users.csv';
    link.click();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800">ייבוא משתמשים מקובץ CSV</h2>
      
      <div className="mb-4">
        <button
          onClick={downloadSampleCSV}
          className="text-blue-600 hover:text-blue-800 underline text-sm mb-2"
        >
          הורד קובץ דוגמא
        </button>
        <p className="text-sm text-gray-600 mb-4">
          הקובץ צריך לכלול את העמודות הבאות: firstName, lastName, email, password, phone (אופציונלי), role
        </p>
      </div>

      <div className="mb-6">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          ref={fileInputRef}
          className="mb-4 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        
        {selectedFile && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
            <p className="text-sm text-green-800">
              נבחר קובץ: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
            </p>
          </div>
        )}

        <button
          onClick={handleImport}
          disabled={!selectedFile || isLoading}
          className={`w-full py-2 px-4 rounded-md font-medium ${
            !selectedFile || isLoading
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              מעבד נתונים...
            </div>
          ) : (
            'ייבא משתמשים'
          )}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">
            שגיאה: {error && 'data' in error && error.data && typeof error.data === 'object' && 'message' in error.data 
              ? String(error.data.message) 
              : 'אירעה שגיאה לא ידועה'}
          </p>
        </div>
      )}

      {showResults && importResult && (
        <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
          <h3 className="font-semibold mb-3 text-gray-800">תוצאות הייבוא</h3>
          
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{importResult.totalProcessed}</div>
              <div className="text-sm text-gray-600">סה"כ עובדו</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{importResult.successCount}</div>
              <div className="text-sm text-gray-600">הצליחו</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{importResult.errorCount}</div>
              <div className="text-sm text-gray-600">נכשלו</div>
            </div>
          </div>

          {importResult.errors.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium text-red-800 mb-2">שגיאות:</h4>
              <div className="bg-red-50 border border-red-200 rounded-md p-3 max-h-40 overflow-y-auto">
                <ul className="text-sm text-red-700 space-y-1">
                  {importResult.errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <button
            onClick={() => setShowResults(false)}
            className="mt-4 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
          >
            סגור תוצאות
          </button>
        </div>
      )}
    </div>
  );
};

export default ImportUsersComponent;