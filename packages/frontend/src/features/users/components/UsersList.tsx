import React, { useEffect, useState } from 'react'
import { supabase } from '../../../config/supabaseConfig'
import { User } from '../../../types/user'

const UsersList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('*')

      if (error) {
        console.error('שגיאה בעת שליפת המשתמשים:', error)
      } else {
        setUsers(data as User[])
      }
      setLoading(false)
    }

    fetchUsers()
  }, [])

  if (loading) return <p>טוען נתונים...</p>

  return (
    <div>
      <h2 style={{ direction: 'rtl' }}>רשימת משתמשים</h2>
      <table style={{ direction: 'rtl', borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>שם פרטי</th>
            <th>שם משפחה</th>
            <th>אימייל</th>
            <th>טלפון</th>
            <th>תפקיד</th>
            <th>קבוצה</th>
            <th>נוצר בתאריך</th>
            <th>פעיל?</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.first_name}</td>
              <td>{user.last_name}</td>
              <td>{user.email}</td>
              <td>{user.phone || '-'}</td>
              <td>{user.role === 'manager' ? 'מנהל' : 'סטודנט'}</td>
              <td>{user.group || '-'}</td>
              <td>{new Date(user.created_at).toLocaleDateString()}</td>
              <td>{user.is_active ? 'פעיל' : 'לא פעיל'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UsersList
