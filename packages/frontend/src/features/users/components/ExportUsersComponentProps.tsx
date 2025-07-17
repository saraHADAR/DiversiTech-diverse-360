import React, { useState } from 'react';
import { useExportUsersToCSVMutation } from '../usersApi';

interface ExportUsersComponentProps {
  onExportComplete?: () => void;
}

const ExportUsersComponent: React.FC<ExportUsersComponentProps> = ({ onExportComplete }) => {
  const [exportSuccess, setExportSuccess] = useState(false);
  
  const [exportUsers, { isLoading, error }] = useExportUsersToCSVMutation();

  const handleExport = async () => {
    try {
      const response = await exportUsers().unwrap();
      
      // יצירת URL לקובץ והורדתו
      const url = window.URL.createObjectURL(response);
      const link = document.createElement('a');
      link.href = url;
      link.download = `users_export_${new Date().toISOString().split('T')[0]}.csv`;
      
      // הוספת הקישור לDOM, לחיצה עליו והסרתו
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // ניקוי ה-URL
      window.URL.revokeObjectURL(url);
      
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
      
      if (onExportComplete) {
        onExportComplete();
      }
    } catch (err) {
      console.error('שגיאה בייצוא:', err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800">ייצוא משתמשים</h2>
      
      <p className="text-sm text-gray-600 mb-6">
        ייצא את כל המשתמשים הקיימים במערכת לקובץ CSV
      </p>

      <button
        onClick={handleExport}
        disabled={isLoading}
        className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
          isLoading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-green-600 text-white hover:bg-green-700'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
            מכין קובץ...
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            ייצא לקובץ CSV
          </div>
        )}
      </button>

      {exportSuccess && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-sm text-green-800">
              הקובץ נוצר בהצלחה והורד למחשבך
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">
            שגיאה: {error && 'data' in error && error.data && typeof error.data === 'object' && 'message' in error.data 
              ? String(error.data.message) 
              : 'אירעה שגיאה בייצוא הקובץ'}
          </p>
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500">
        <p>הקובץ יכלול את השדות הבאים:</p>
        <ul className="mt-1 list-disc list-inside">
          <li>שם פרטי</li>
          <li>שם משפחה</li>
          <li>אימייל</li>
          <li>טלפון</li>
          <li>תפקיד</li>
          <li>תאריך יצירה</li>
        </ul>
      </div>
    </div>
  );
};

export default ExportUsersComponent;