import React, { useState } from 'react';
import ExportCsvButton from './ExportUsersComponentProps';
import ImportCsvButton from './ImportUsersComponent';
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

  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [newUser, setNewUser] = useState<Omit<User, 'id' | 'createdAt'>>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    role: 'student'
  });

  const filteredUsers = users.filter(user =>
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
    }
  };

  const handleEditUser = (user: User) => {
    setEditingUserId(user.id);
    setEditingUser({ ...user });
  };

  const handleSaveEdit = async () => {
    if (editingUser) {
      try {
        const userToUpdate: Partial<User> = { ...editingUser };
        if (!editingUser.password) {
          delete userToUpdate.password;
        }
        await updateUser(userToUpdate).unwrap();
        setEditingUserId(null);
        setEditingUser(null);
      } catch (error) {
        console.error('Error updating user:', error);
        alert('שגיאה בעדכון המשתמש');
      }
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק את המשתמש?')) {
      try {
        await deleteUser(userId).unwrap();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('שגיאה במחיקת המשתמש');
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingUserId(null);
    setEditingUser(null);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('he-IL');
  };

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

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="חפש משתמש..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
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
          <div className="flex gap-2 mb-6">
  <ExportCsvButton users={users} />
  <ImportCsvButton onUsersAdded={(newUsers) => {
    // אם רוצים, אפשר לרפרש או להוסיף את המשתמשים החדשים לסטייט המקומי
    // לדוגמה פשוט לרפרש את הרשימה מהשרת:
    refetch();
  }} />
</div>
        </div>

        {isAddingUser && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">הוספת משתמש חדש</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <input type="text" placeholder="שם פרטי" value={newUser.firstName}
                onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input type="text" placeholder="שם משפחה" value={newUser.lastName}
                onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input type="email" placeholder="אימייל" value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input type="password" placeholder="סיסמה" value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input type="tel" placeholder="טלפון" value={newUser.phone}
                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value as 'student' | 'manager' })}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="student">סטודנט</option>
                <option value="manager">מנהל</option>
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={handleAddUser} disabled={isCreating}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-green-400 flex items-center gap-2"
              >
                {isCreating ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} שמור
              </button>
              <button onClick={() => setIsAddingUser(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center gap-2"
              >
                <X size={16} /> ביטול
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">שם משתמש</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">אימייל</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">טלפון</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">תפקיד</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">תאריך הצטרפות</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">פעולות</th>
            </tr>
          </thead>
          {/* ✅ TR + TD + SPAN במקום DIV */}
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                {editingUserId === user.id ? (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="flex gap-2">
                        <input type="text" value={editingUser?.firstName || ''}
                          onChange={(e) => setEditingUser(prev => prev ? { ...prev, firstName: e.target.value } : null)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm w-20"
                        />
                        <input type="text" value={editingUser?.lastName || ''}
                          onChange={(e) => setEditingUser(prev => prev ? { ...prev, lastName: e.target.value } : null)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm w-20"
                        />
                      </span>
                    </td>
...
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span>
                        <input type="email" value={editingUser?.email || ''}
                          onChange={(e) => setEditingUser(prev => prev ? { ...prev, email: e.target.value } : null)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm w-full"
                        />
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span>
                        <input type="tel" value={editingUser?.phone || ''}
                          onChange={(e) => setEditingUser(prev => prev ? { ...prev, phone: e.target.value } : null)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm w-full"
                          placeholder="טלפון (אופציונלי)"
                        />
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span>
                        <select value={editingUser?.role || 'student'}
                          onChange={(e) => setEditingUser(prev => prev ? { ...prev, role: e.target.value as 'student' | 'manager' } : null)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm w-full"
                        >
                          <option value="student">סטודנט</option>
                          <option value="manager">מנהל</option>
                        </select>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />{formatDate(user.createdAt)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <span className="flex gap-2">
                        <button onClick={handleSaveEdit} disabled={isUpdating}
                          className="text-green-600 hover:text-green-900 disabled:text-green-400"
                        >
                          {isUpdating ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                        </button>
                        <button onClick={handleCancelEdit}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          <X size={16} />
                        </button>
                      </span>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">
                        {user.firstName} {user.lastName}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900 flex items-center gap-1">
                        <Mail size={14} />{user.email}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900 flex items-center gap-1">
                        <Phone size={14} />{user.phone || 'לא הוזן'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.role === 'manager' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role === 'manager' ? 'מנהל' : 'סטודנט'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />{formatDate(user.createdAt)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <span className="flex gap-2">
                        <button onClick={() => handleEditUser(user)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit size={16} />
                        </button>
                        <button onClick={() => handleDeleteUser(user.id)} disabled={isDeleting}
                          className="text-red-600 hover:text-red-900 disabled:text-red-400"
                        >
                          {isDeleting ? <Loader2 className="animate-spin" size={16} /> : <Trash2 size={16} />}
                        </button>
                      </span>
                    </td>
                  </>
                )}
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
  );
};

export default UserList;