import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Mail, 
  Phone, 
  Calendar,
  Search,
  Loader2
} from 'lucide-react';
import {
  useGetAllUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} from '../usersApi';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  role: 'student' | 'manager';
  createdAt: Date;
}

const UserList: React.FC = () => {
  const { data: users = [], isLoading, error, refetch } = useGetAllUsersQuery();
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  // --- מצב לשדות החיפוש
  const [searchName, setSearchName] = useState('');
  const [searchEmail, setSearchEmail] = useState('');

  // --- מצב ליצירת משתמש חדש
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [newUser, setNewUser] = useState<Omit<User, 'id' | 'createdAt'>>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    role: 'student'
  });

  // --- מצב לעריכת משתמש (המודאל)
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // --- מצב למחיקת משתמש (מודאל אישור)
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  // --- סינון המשתמשים לפי שם ומייל
  const filteredUsers = users.filter(user =>
    (`${user.firstName} ${user.lastName}`.toLowerCase().includes(searchName.toLowerCase())) &&
    user.email.toLowerCase().includes(searchEmail.toLowerCase())
  );

  // --- פונקציות

  const handleAddUser = async () => {
    if (newUser.firstName && newUser.lastName && newUser.email && newUser.password) {
      try {
        await createUser(newUser).unwrap();
        setNewUser({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          phone: '',
          role: 'student'
        });
        setIsAddingUser(false);
      } catch (error) {
        console.error('Error creating user:', error);
        alert('שגיאה ביצירת המשתמש');
      }
    } else {
      alert('יש למלא את כל השדות הנדרשים');
    }
  };

  const handleSaveEdit = async () => {
    if (editingUser) {
      try {
        const userToUpdate: Partial<User> = { ...editingUser };
        if (!editingUser.password) {
          delete userToUpdate.password;
        }
        await updateUser(userToUpdate).unwrap();
        setEditingUser(null);
      } catch (error) {
        console.error('Error updating user:', error);
        alert('שגיאה בעדכון המשתמש');
      }
    }
  };

  const handleDeleteUserConfirmed = async () => {
    if (deletingUser) {
      try {
        await deleteUser(deletingUser.id).unwrap();
        setDeletingUser(null);
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('שגיאה במחיקת המשתמש');
      }
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('he-IL');
  };

  // --- JSX למודאל עריכה/הוספה
  const UserFormModal = ({
    user,
    onChange,
    onSave,
    onCancel,
    isSaving,
  }: {
    user: Omit<User, 'id' | 'createdAt'> | User;
    onChange: (field: keyof User | keyof Omit<User, 'id' | 'createdAt'>, value: any) => void;
    onSave: () => void;
    onCancel: () => void;
    isSaving: boolean;
  }) => (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg">
        <h2 className="text-xl font-semibold mb-4">{'id' in user ? 'עריכת משתמש' : 'הוספת משתמש חדש'}</h2>
        <div className="grid grid-cols-1 gap-3 mb-4">
          <input
            type="text"
            placeholder="שם פרטי"
            value={user.firstName}
            onChange={e => onChange('firstName', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="שם משפחה"
            value={user.lastName}
            onChange={e => onChange('lastName', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="אימייל"
            value={user.email}
            onChange={e => onChange('email', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {'id' in user ? null : (
            <input
              type="password"
              placeholder="סיסמה"
              value={(user as Omit<User, 'id' | 'createdAt'>).password}
              onChange={e => onChange('password', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
          <input
            type="tel"
            placeholder="טלפון"
            value={user.phone || ''}
            onChange={e => onChange('phone', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={user.role}
            onChange={e => onChange('role', e.target.value as 'student' | 'manager')}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="student">סטודנט</option>
            <option value="manager">מנהל</option>
          </select>
        </div>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            ביטול
          </button>
          <button
            onClick={onSave}
            disabled={isSaving}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-green-400 flex items-center gap-2"
          >
            {isSaving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} שמור
          </button>
        </div>
      </div>
    </div>
  );

  // --- JSX למודאל אישור מחיקה
  const ConfirmDeleteModal = ({
    user,
    onCancel,
    onConfirm,
    isDeleting,
  }: {
    user: User;
    onCancel: () => void;
    onConfirm: () => void;
    isDeleting: boolean;
  }) => (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg text-center">
        <p className="mb-6 text-lg">
          האם אתה בטוח שברצונך למחוק את המשתמש: <b>{user.firstName} {user.lastName}</b>?
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            ביטול
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:bg-red-400 flex items-center gap-2"
          >
            {isDeleting ? <Loader2 className="animate-spin" size={16} /> : <Trash2 size={16} />} מחק
          </button>
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
        <span className="ml-2 text-gray-600">טוען משתמשים...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">שגיאה בטעינת המשתמשים</div>
        <button 
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          נסה שוב
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <UserIcon className="text-blue-600" />
          רשימת משתמשים
        </h1>

        {/* שדות חיפוש שם ומייל */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="חפש לפי שם..."
              value={searchName}
              onChange={e => setSearchName(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1 relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="חפש לפי אימייל..."
              value={searchEmail}
              onChange={e => setSearchEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setIsAddingUser(true)}
            disabled={isCreating}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 flex items-center gap-2 transition-colors"
          >
            {isCreating ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
            הוסף משתמש
          </button>
        </div>

        {/* טבלה */}
        <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-right" dir="rtl">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">שם משתמש</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">אימייל</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">טלפון</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">תפקיד</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">תאריך הצטרפות</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">פעולות</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.firstName} {user.lastName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 flex items-center gap-1">
                    <Mail size={14} />{user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 flex items-center gap-1">
                    <Phone size={14} />{user.phone || 'לא הוזן'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.role === 'manager' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {user.role === 'manager' ? 'מנהל' : 'סטודנט'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-1">
                    <Calendar size={14} />{formatDate(user.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex gap-2 justify-end">
                    <button
                      onClick={() => setEditingUser(user)}
                      className="text-blue-600 hover:text-blue-900"
                      title="ערוך משתמש"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => setDeletingUser(user)}
                      className="text-red-600 hover:text-red-900"
                      title="מחק משתמש"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <UserIcon size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500">לא נמצאו משתמשים</p>
          </div>
        )}
      </div>

      {/* מודאל הוספה/עריכה */}
      {(isAddingUser || editingUser) && (
        <UserFormModal
          user={editingUser || newUser}
          onChange={(field, value) => {
            if (editingUser) {
              setEditingUser({ ...editingUser, [field]: value } as User);
            } else {
              setNewUser({ ...newUser, [field]: value });
            }
          }}
          onSave={editingUser ? handleSaveEdit : handleAddUser}
          onCancel={() => {
            setEditingUser(null);
            setIsAddingUser(false);
            setNewUser({
              firstName: '',
              lastName: '',
              email: '',
              password: '',
              phone: '',
              role: 'student',
            });
          }}
          isSaving={isUpdating || isCreating}
        />
      )}

      {/* מודאל מחיקה */}
      {deletingUser && (
        <ConfirmDeleteModal
          user={deletingUser}
          onCancel={() => setDeletingUser(null)}
          onConfirm={handleDeleteUserConfirmed}
          isDeleting={isDeleting}
        />
      )}
    </div>
  );
};

export default UserList;
