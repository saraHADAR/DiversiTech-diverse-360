import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
  Paper, TableContainer,
  CardMedia,
  Button,
  Select
} from '@mui/material';

import MoreVertIcon from '@mui/icons-material/MoreVert';

import { useGetAllLogoCarouselQuery, useDeleteLogoCarouselMutation } from '../../../../home/logoCarouselApi';
import { LogoItem } from '../../../../home/homeTypes';
import AddLogoCarouselForm from './AddLogoCarouselForm';
import EditLogoCarouselForm from './EditiLogoCarouselForm';
import { Box } from '@mui/material';

const LogoCarouselAdminTable: React.FC = () => {
  const {
    data: logoItems = [],
    isLoading,
    error
  } = useGetAllLogoCarouselQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
    pollingInterval: 3000 // ← מושך כל 3 שניות מהשרת
  });  const [deleteLogoItem] = useDeleteLogoCarouselMutation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedLogoItemId, setSelectedLogoItemId] = useState<string | null>(null);
  const [editingLogoItem, setEditingLogoItem] = useState<LogoItem | null>(null);
  const [openModel,setOpenModel]=useState(false)
  const [textToSearch,setTextToSearch]=useState("")
  const [sortField, setSortField] = useState<'name' | 'created_at' | 'updated_at'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');


  const filteredItems = logoItems.filter((item) =>
  (item.name?.toLowerCase() ?? '').includes(textToSearch.toLowerCase()));

  const sortedItems = filteredItems.sort((a, b) => {
    if (sortField === 'name') {
      const comp = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? comp : -comp;
    } else {
      const dateA = a[sortField] ? new Date(a[sortField]!) : new Date(0);
      const dateB = b[sortField] ? new Date(b[sortField]!) : new Date(0);
      return sortOrder === 'asc' ? dateB.getTime() - dateA.getTime() : dateA.getTime() - dateB.getTime();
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



  const open = Boolean(anchorEl);
  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, logoItemId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedLogoItemId(logoItemId);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedLogoItemId(null);
  };
  const handleDelete = async () => {
    if (!selectedLogoItemId) return;
    const confirmDelete = window.confirm('האם את בטוחה שברצונך למחוק?');
    if (!confirmDelete) return;
    try {
      await deleteLogoItem(selectedLogoItemId).unwrap();
      handleMenuClose();
    } catch (err) {
      alert('שגיאה במחיקה');
      console.error(err);
    }
  };
  if (isLoading) return <p>טוען ...</p>;
  if (error) return <p>שגיאה בטעינה</p>;
  return (
    <>
        <Button variant="contained" onClick={() => setOpenModel(true)}>
           ➕ הוסף לוגו חדש
       </Button>
       <input placeholder='🔍 שם לחיפוש' onChange={(e)=>{setTextToSearch(e.target.value)}} />
       <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
        <Select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as any)}
          size="small"
        >
          <MenuItem value="name">שם</MenuItem>
          <MenuItem value="created_at">תאריך יצירה</MenuItem>
          <MenuItem value="updated_at">תאריך עדכון</MenuItem>
        </Select>
        <Select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as any)}
          size="small"
        >
          <MenuItem value="asc">סדר עולה</MenuItem>
          <MenuItem value="desc">סדר יורד</MenuItem>
        </Select>
      </Box>
      <TableContainer component={Paper} sx={{ mt: 4 }}>
       <Table>
        <TableHead>
          <TableRow>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>פעולות</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>שם</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>תמונה</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>תאריך יצירה</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedItems.map((LogoItem: LogoItem) => (
            <TableRow key={LogoItem.id}>
              <TableCell align="center">
                <IconButton onClick={(e) => handleMenuOpen(e, LogoItem.id)}>
                  <MoreVertIcon />
                </IconButton>
              </TableCell>
              <TableCell align="center">{LogoItem.name ? LogoItem.name.slice(0, 50) : ''}</TableCell>              <TableCell align="center">{<CardMedia
                component="img"
                height="200"
                image={LogoItem.imageURL}/>}
              </TableCell>
              <TableCell align="center">{formatDate(LogoItem.created_at)}</TableCell>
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
              const logoItemToEdit = logoItems.find(LogoItem => LogoItem.id === selectedLogoItemId);
              if (logoItemToEdit) {
                setEditingLogoItem(logoItemToEdit);
              }
              handleMenuClose();
            }}
          >
            ✏️ עריכה
          </MenuItem>
          <MenuItem onClick={handleDelete}>🗑 מחיקה</MenuItem>
        </Menu>
      </TableContainer>

      {editingLogoItem && (
        <EditLogoCarouselForm
        logoItem={editingLogoItem}
        onClose={() => setEditingLogoItem(null)}
        onSuccess={() => setEditingLogoItem(null)}
        />
      )}
      {openModel && (
        <AddLogoCarouselForm
          onClose={() => setOpenModel(false)}
          onSuccess={() => setOpenModel(false)}
        />
      )}
    </>
  );
};
export default LogoCarouselAdminTable;