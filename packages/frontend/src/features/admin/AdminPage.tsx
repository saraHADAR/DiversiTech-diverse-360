import React from 'react'
import CreateJobModal from './jobsAdmin/CreateJobModal'
import CoursesAdmin from './components/AdminCourses/CoursesAdmin'

const AdminPage = () => {
  return (
    <div>
      <h1>ניהול משרות</h1>
      <CreateJobModal />
      <CoursesAdmin/>
    </div>
  )
}

export default AdminPage
