import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Menu, MenuItem, Paper, TableContainer,
  CardMedia, Button, Select, Box
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useGetAllProjectCarouselQuery, useDeleteProjectCarouselMutation } from '../../../../home/projectCarouselApi';
import { ProjectItem } from '../../../../home/homeTypes';
import EditProjectCarouselForm from './EditProjectCarouselForm';
import AddProjectCaruselForm from './AddProjectCaruselForm';

const ProjectCarouselAdminTable: React.FC = () => {
  const {
    data: projectItems = [],
    isLoading,
    error
  } = useGetAllProjectCarouselQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
    pollingInterval: 3000
  });
  const [deleteProjectItem] = useDeleteProjectCarouselMutation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedProjectItemId, setSelectedProjectItemId] = useState<string | null>(null);
  const [editingProjectItem, setEditingProjectItem] = useState<ProjectItem | null>(null);
  const [openModel, setOpenModel] = useState(false);
  const [textToSearch, setTextToSearch] = useState('');
  const [sortField, setSortField] = useState<'projectName' | 'created_at' | 'updated_at'>('projectName');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, itemId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedProjectItemId(itemId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedProjectItemId(null);
  };

  const handleDelete = async () => {
    if (!selectedProjectItemId) return;
    const confirmDelete = window.confirm('האם את בטוחה שברצונך למחוק?');
    if (!confirmDelete) return;
    try {
      await deleteProjectItem(selectedProjectItemId).unwrap();
      handleMenuClose();
    } catch (err) {
      alert('שגיאה במחיקה');
      console.error(err);
    }
  };

  const filteredItems = projectItems.filter((item) =>
    item.projectName.toLowerCase().includes(textToSearch.toLowerCase()) ||
    item.description?.toLowerCase().includes(textToSearch.toLowerCase())
  );

  const sortedItems = filteredItems.sort((a, b) => {
    if (sortField === 'projectName') {
      const comp = a.projectName.localeCompare(b.projectName);
      return sortOrder === 'asc' ? comp : -comp;
    } else {
      const dateA = a[sortField] ? new Date(a[sortField]!) : new Date(0);
      const dateB = b[sortField] ? new Date(b[sortField]!) : new Date(0);
      return sortOrder === 'asc' ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime();
    }
  });

  function formatDate(dateString?: string) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  }

  if (isLoading) return <p>טוען ...</p>;
  if (error) return <p>שגיאה בטעינה</p>;

  return (
    <>
      <Button variant="contained" onClick={() => setOpenModel(true)}>
        ➕ הוספת פרויקט חדש
      </Button>
      <input placeholder='🔍 חיפוש' onChange={(e) => setTextToSearch(e.target.value)} />
      <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
        <Select value={sortField} onChange={(e) => setSortField(e.target.value as any)} size="small">
          <MenuItem value="projectName">כותרת</MenuItem>
          <MenuItem value="created_at">תאריך יצירה</MenuItem>
          <MenuItem value="updated_at">תאריך עדכון</MenuItem>
        </Select>
        <Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value as any)} size="small">
          <MenuItem value="asc">סדר עולה</MenuItem>
          <MenuItem value="desc">סדר יורד</MenuItem>
        </Select>
      </Box>
      <TableContainer component={Paper} sx={{ mt: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>פעולות</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>כותרת</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>תיאור</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>תמונה</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>קישור</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell align="center">
                  <IconButton onClick={(e) => handleMenuOpen(e, item.id)}>
                    <MoreVertIcon />
                  </IconButton>
                </TableCell>
                <TableCell align="center">{item.projectName.slice(0, 50)}</TableCell>
                <TableCell align="center">{item.description?.slice(0, 50)}</TableCell>
                <TableCell align="center">
                  <CardMedia component="img" height="80" image={item.imageURL} />
                </TableCell>
                <TableCell align="center">{item.referenceLinkURL}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <MenuItem
            onClick={() => {
              const itemToEdit = projectItems.find(p => p.id === selectedProjectItemId);
              if (itemToEdit) setEditingProjectItem(itemToEdit);
              handleMenuClose();
            }}
          >
            ✏️ עריכה
          </MenuItem>
          <MenuItem onClick={handleDelete}>🗑 מחיקה</MenuItem>
        </Menu>
      </TableContainer>

      {editingProjectItem && (
        <EditProjectCarouselForm
          projectItem={editingProjectItem}
          onClose={() => setEditingProjectItem(null)}
          onSuccess={() => setEditingProjectItem(null)}
        />
      )}
      {openModel && (
        <AddProjectCaruselForm
          onClose={() => setOpenModel(false)}
          onSuccess={() => setOpenModel(false)}
        />
      )}
    </>
  );
};

export default ProjectCarouselAdminTable;
