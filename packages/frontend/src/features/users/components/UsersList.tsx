import React, { useEffect, useState } from 'react'
import { supabase } from '../../../config/supabaseConfig'
import { User } from '../../users/usersTypes'

const UsersList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase.from('users').select('*')

      if (error) {
        console.error('שגיאה בעת שליפת המשתמשים:', error)
      } else if (data) {
        // המרה ל־camelCase לפי המודל שלך
        const mappedUsers: User[] = data.map((u: any) => ({
          id: u.id,
          firstName: u.first_name,
          lastName: u.last_name,
          email: u.email,
          password: u.password,
          phone: u.phone,
          role: u.role,
          group: u.group,
          createdAt: new Date(u.created_at),
        }))
        setUsers(mappedUsers)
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
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.phone || '-'}</td>
              <td>{user.role === 'manager' ? 'מנהל' : 'סטודנט'}</td>
              <td>{user.group || '-'}</td>
              <td>{user.createdAt.toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UsersList
