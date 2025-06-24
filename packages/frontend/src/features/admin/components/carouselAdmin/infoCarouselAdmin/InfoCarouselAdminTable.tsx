

import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
  Paper, TableContainer,
  CardMedia,
  Button
} from '@mui/material';

import MoreVertIcon from '@mui/icons-material/MoreVert';

import { useGetAllInfoCarouselQuery, useDeleteInfoCarouselMutation } from '../../../../home/infoCarouselApi';
import { InfoItem } from '../../../../home/homeTypes';
import EditInfoCarouselForm from './EditInfoCarouselForm';
import AddInfoCarouselForm from './AddInfoCarouselForm';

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
   
      <TableContainer component={Paper} sx={{ mt: 4 }}>
       <Button variant="contained" onClick={() => setOpenModel(true)}>
           ➕ הוספת פריט חדש
       </Button>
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
          {infoItems.map((InfoItem: InfoItem) => (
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