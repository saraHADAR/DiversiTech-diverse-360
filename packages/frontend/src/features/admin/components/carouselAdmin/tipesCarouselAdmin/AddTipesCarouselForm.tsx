import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Box, Typography, CardMedia
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TipesItem } from '../../../../home/homeTypes';
import { tipesCarouselSchema, TipesCarouselSchemaType } from '../../../../../schemas/tipesCarouselSchema';
import {
  useCreateTipesCarouselMutation,
  useUpdateTipesCarouselMutation, 
} from '../../../../home/TipesCarouselApi';
import {supabase } from '../../../../../config/supabaseConfig';

type Props = {
  TipesItem?: TipesItem;
  onClose: () => void;
  onSuccess: () => void;
};
const AddTipesCarouselForm: React.FC<Props> = ({ TipesItem, onClose, onSuccess }) => {

    const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
    const [addTipes] = useCreateTipesCarouselMutation();
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors }
    } = useForm<TipesCarouselSchemaType>({
        resolver: zodResolver(tipesCarouselSchema),
        defaultValues: {
        title: TipesItem?.title || '',
        description: TipesItem?.description || '...',
        referenceLinkURL: TipesItem?.referenceLinkURL || '',
        imageURL: undefined,
        },
    });
    const sanitizeFileName = (fileName: string): string => {
        return fileName
            .normalize('NFD')                      // מפרק תווים עם ניקוד
            .replace(/[\u0300-\u036f]/g, '')      // מסיר ניקוד
            .replace(/[^a-zA-Z0-9.-]/g, '_');    // מחליף תווים לא חוקיים ב־_
        };

    const uploadImageToSupabase = async (file: File): Promise<string | null> => {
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
    const onSubmit = async (data: TipesCarouselSchemaType) => {
        try {
          let imageURL = TipesItem?.imageURL || '';
          if (selectedImageFile) {
            const uploadedUrl = await uploadImageToSupabase(selectedImageFile);
            if (!uploadedUrl) throw new Error('העלאת התמונה נכשלה');
            imageURL = uploadedUrl;
          }
          const payload: TipesItem = {
            id: TipesItem?.id || '',
            title: data.title,
            description: data.description || '',
            referenceLinkURL: data.referenceLinkURL,
            imageURL,
            created_at: TipesItem?.created_at,
            updated_at: new Date().toISOString()
          };
          if (!TipesItem) {
  const newItem = await addTipes(payload).unwrap();
  console.log('נוסף פריט חדש:', newItem);
  onSuccess();
}}catch (err) {
          alert('שגיאה בשמירה');
          console.error(err);
        }
      };    


return <>
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
          <DialogTitle>הוספת פריט חדש</DialogTitle>
          <DialogContent>
            <Box component="form" noValidate>
              <TextField
                fullWidth
                label="כותרת"
                {...register('title')}
                error={!!errors.title}
                helperText={errors.title?.message}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="תיאור"
                {...register('description')}
                error={!!errors.description}
                helperText={errors.description?.message}
                multiline
                rows={3}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="קישור"
                {...register('referenceLinkURL')}
                error={!!errors.referenceLinkURL}
                helperText={errors.referenceLinkURL?.message}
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
                {(selectedImageFile || TipesItem?.imageURL) && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2">
                        תמונה
                    </Typography>
                    <CardMedia
                      component="img"
                      height="200"
                      image={
                        selectedImageFile
                          ? URL.createObjectURL(selectedImageFile)
                          : TipesItem?.imageURL || ''
                      }
                      alt={TipesItem?.title || 'תמונה'}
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
              הוסף
            </Button>
          </DialogActions>
        </Dialog>
    </>
}
export default AddTipesCarouselForm