
import React from 'react';
import { useNavigate } from 'react-router-dom';
import JobsAdminTable from './JobsAdminTable';

const AdminPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>🔧 פאנל ניהול משרות</h1>
      <ul>
        
        {/* <li>
          <button onClick={() => navigate('/admin/jobs')}>ניהול משרות</button>
        </li>
        כפתורים נוספים: ניהול קורסים, פורומים וכו' */}
      </ul>
        <JobsAdminTable />
    </div>
  );
};

export default AdminPage;