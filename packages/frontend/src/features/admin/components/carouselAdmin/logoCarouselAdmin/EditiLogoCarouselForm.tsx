import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Box, Typography, CardMedia
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LogoItem } from '../../../../home/homeTypes';
import { logoCarouselSchema, LogoCarouselSchemaType } from '../../../../../schemas/logoCarouselSchema';
import {
  useCreateLogoCarouselMutation,
  useUpdateLogoCarouselMutation,
} from '../../../../home/logoCarouselApi';
import {supabase } from '../../../../../config/supabaseConfig';

// ---------------------
// Component Props
// ---------------------
type Props = {
  logoItem?: LogoItem;
  onClose: () => void;
  onSuccess: () => void;
};

const EditLogoCarouselForm: React.FC<Props> = ({ logoItem, onClose, onSuccess }) => {
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [addLogo] = useCreateLogoCarouselMutation();
  const [updateLogo] = useUpdateLogoCarouselMutation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<LogoCarouselSchemaType>({
    resolver: zodResolver(logoCarouselSchema),
    defaultValues: {
      name: logoItem?.name || '',
      imageURL: logoItem?.imageURL||'',
    },
  });

  const sanitizeFileName = (fileName: string): string => {
  return fileName
    .normalize('NFD')                      // מפרק תווים עם ניקוד
    .replace(/[\u0300-\u036f]/g, '')      // מסיר ניקוד
    .replace(/[^a-zA-Z0-9.-]/g, '_');    // מחליף תווים לא חוקיים ב־_
};

const uploadImageToSupabase = async (file: File): Promise<string | null> => {
  // משתמשים בשם נקי
  const fileName = `${Date.now()}_${sanitizeFileName(file.name)}`;

  const { data, error } = await supabase.storage
    .from('images')
    .upload(fileName, file);
  if (error) {
    console.error('שגיאה בהעלאת קובץ ל-Supabase:', error);
    return null;
  }
  const { data: publicUrl } = supabase.storage
    .from('images')
    .getPublicUrl(fileName);

  return publicUrl?.publicUrl || null;
};

  const onSubmit = async (data: LogoCarouselSchemaType) => {
    try {
      let imageURL = logoItem?.imageURL || '';
      if (selectedImageFile) {
        const uploadedUrl = await uploadImageToSupabase(selectedImageFile);
        if (!uploadedUrl) throw new Error('העלאת התמונה נכשלה');
        imageURL = uploadedUrl;
      }
      const payload: LogoItem = {
        id: logoItem?.id || '',
        name: data.name,
        imageURL,
        created_at: logoItem?.created_at,
        updated_at: new Date().toISOString()
      };
      if (logoItem) {
        await updateLogo(payload).unwrap();
      } else {
        await addLogo(payload).unwrap();
      }
      onSuccess();
    } catch (err) {
      alert('שגיאה בשמירה');
      console.error(err);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>עריכת פריט</DialogTitle>
      <DialogContent>
        <Box component="form" noValidate>
          <TextField
            fullWidth
            label="שם"
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
            sx={{ mb: 2 }}
          />

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2">תמונה:</Typography>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setSelectedImageFile(file);
                setValue('imageURL', file as any);
              }}
            />

            {(selectedImageFile || logoItem?.imageURL) && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2">
                  {selectedImageFile ? 'תמונה שנבחרה:' : 'תמונה נוכחית:'}
                </Typography>
                <CardMedia
                  component="img"
                  height="200"
                  image={
                    selectedImageFile
                      ? URL.createObjectURL(selectedImageFile)
                      : logoItem?.imageURL || ''
                  }
                  alt={logoItem?.name || 'תמונה'}
                  sx={{ mt: 1 }}
                />
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>ביטול</Button>
        <Button onClick={handleSubmit(onSubmit)} variant="contained">
          {logoItem ? 'שמור' : 'הוסף'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditLogoCarouselForm