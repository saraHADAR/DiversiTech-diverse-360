

import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
  Paper, TableContainer,
  CardMedia,
  Button,
  Select
} from '@mui/material';

import MoreVertIcon from '@mui/icons-material/MoreVert';

import { useGetAllInfoCarouselQuery, useDeleteInfoCarouselMutation } from '../../../../home/infoCarouselApi';
import { InfoItem } from '../../../../home/homeTypes';
import EditInfoCarouselForm from './EditInfoCarouselForm';
import AddInfoCarouselForm from './AddInfoCarouselForm';
import { Box } from '@mui/material';

const InfoCarouselAdminTable: React.FC = () => {
  const {
    data: infoItems = [],
    isLoading,
    error
  } = useGetAllInfoCarouselQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
    pollingInterval: 3000 // ← מושך כל 3 שניות מהשרת
  });  const [deleteInfoItem] = useDeleteInfoCarouselMutation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedInfoItemId, setSelectedInfoItemId] = useState<string | null>(null);
  const [editingInfoItem, setEditingInfoItem] = useState<InfoItem | null>(null);
  const [openModel,setOpenModel]=useState(false)
  const [textToSearch,setTextToSearch]=useState("")
  const [sortField, setSortField] = useState<'title' | 'created_at' | 'updated_at'>('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');


  const filteredItems = infoItems.filter((item) =>
    item.title.toLowerCase().includes(textToSearch.toLowerCase()) ||
    item.description?.toLowerCase().includes(textToSearch.toLowerCase())
  );

  const sortedItems = filteredItems.sort((a, b) => {
    if (sortField === 'title') {
      const comp = a.title.localeCompare(b.title);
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
  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, infoItemId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedInfoItemId(infoItemId);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedInfoItemId(null);
  };
  const handleDelete = async () => {
    if (!selectedInfoItemId) return;
    const confirmDelete = window.confirm('האם את בטוחה שברצונך למחוק?');
    if (!confirmDelete) return;
    try {
      await deleteInfoItem(selectedInfoItemId).unwrap();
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
           ➕ הוספת פריט חדש
       </Button>
       <input placeholder='🔍 טקטס לחיפוש' onChange={(e)=>{setTextToSearch(e.target.value)}} />
       <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
        <Select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as any)}
          size="small"
        >
          <MenuItem value="title">כותרת</MenuItem>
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
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>כותרת</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>תיאור</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>תמונה</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>קישור</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>תאריך יצירה</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>תאריך עדכון</TableCell>

          </TableRow>
        </TableHead>
        <TableBody>
          {sortedItems.map((InfoItem: InfoItem) => (
            <TableRow key={InfoItem.id}>
              <TableCell align="center">
                <IconButton onClick={(e) => handleMenuOpen(e, InfoItem.id)}>
                  <MoreVertIcon />
                </IconButton>
              </TableCell>
              <TableCell align="center">{InfoItem.title.slice(0, 50)}</TableCell>
              <TableCell align="center">{InfoItem.description?.slice(0, 50)}</TableCell>
              <TableCell align="center">{<CardMedia
                component="img"
                height="200"
                image={InfoItem.imageURL}/>}
              </TableCell>
              <TableCell align="center">{InfoItem.referenceLinkURL}</TableCell>
              <TableCell align="center">{formatDate(InfoItem.created_at)}</TableCell>
              <TableCell align="center">{formatDate(InfoItem.updated_at)}</TableCell>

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
              const infoItemToEdit = infoItems.find(InfoItem => InfoItem.id === selectedInfoItemId);
              if (infoItemToEdit) {
                setEditingInfoItem(infoItemToEdit);
              }
              handleMenuClose();
            }}
          >
            ✏️ עריכה
          </MenuItem>
          <MenuItem onClick={handleDelete}>🗑 מחיקה</MenuItem>
        </Menu>
      </TableContainer>

      {editingInfoItem && (
        <EditInfoCarouselForm
        infoItem={editingInfoItem}
        onClose={() => setEditingInfoItem(null)}
        onSuccess={() => setEditingInfoItem(null)}
        />
      )}
      {openModel && (
        <AddInfoCarouselForm
          onClose={() => setOpenModel(false)}
          onSuccess={() => setOpenModel(false)}
        />
      )}
    </>
  );
};
export default InfoCarouselAdminTable;