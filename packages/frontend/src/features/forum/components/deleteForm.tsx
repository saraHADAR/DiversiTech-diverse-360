import React, { useEffect, useState } from 'react';
import { useDeleteForumMutation } from '../fourmApi';
import { Forum } from '../forumTypes';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button } from '@mui/material';

interface DeleteFormProps {
  forum: Forum | null;
  currentUserId: string | null;
  isAdmin: boolean;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ forum, currentUserId, isAdmin }) => {
  const [deleteForum, { isLoading: isDeleting, isError }] = useDeleteForumMutation();
  const [errorMessage, setErrorMessage] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [openErrorDialog, setOpenErrorDialog] = useState(false);

  useEffect(() => {
    setOpenDialog(true);
  }, []);

  const handleDelete = async () => {
    if(forum){
    if (forum.created_by_user_id === currentUserId || isAdmin) {
      try {
        await deleteForum(forum.id).unwrap();
        alert('הטופס נמחק בהצלחה');
        setOpenDialog(false);
      } catch (error) {
        setErrorMessage('שגיאה במחיקת הטופס');
      }
    } else {
      setErrorMessage('אין לך הרשאות למחוק טופס זה');
    }}
  };

  useEffect(() => {
    if (errorMessage) {
      setOpenErrorDialog(true);
      cancelDelete()
      const timer = setTimeout(() => {
        setOpenErrorDialog(false);
        setErrorMessage('');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);

  const cancelDelete = () => {
    setOpenDialog(false);
  };

  return (
    <div>
      <Dialog open={openDialog} onClose={cancelDelete}>
        <DialogTitle>אישור מחיקה</DialogTitle>
        <DialogContent>
          <DialogContentText>
            האם אתה בטוח שברצונך למחוק את הטופס?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={cancelDelete} color="primary">
            לא, ביטול
          </Button>
          <Button onClick={handleDelete} color="primary">
            כן, מחק
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openErrorDialog} onClose={() => setOpenErrorDialog(false)}>
        <DialogTitle>שגיאה</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {errorMessage}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenErrorDialog(false)} color="primary">
            סגור
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default DeleteForm;
