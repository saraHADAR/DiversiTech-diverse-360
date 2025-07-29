import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Box, Typography, CardMedia
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ProjectItem } from '../../../../home/homeTypes';
import { ProjectCarouselSchemaType, ProjectCarouselSchema } from '../../../../../schemas/ProjectCarouselSchema';
import {
  useCreateProjectCarouselMutation,
  useUpdateProjectCarouselMutation,
} from '../../../../home/projectCarouselApi';
import { supabase } from '../../../../../config/supabaseConfig';

// ---------------------
// Component Props
// ---------------------
type Props = {
  projectItem?: ProjectItem;
  onClose: () => void;
  onSuccess: () => void;
};

const EditProjectCarouselForm: React.FC<Props> = ({ projectItem, onClose, onSuccess }) => {
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);

  const [addProject] = useCreateProjectCarouselMutation();
  const [updateProject] = useUpdateProjectCarouselMutation();

  const {
    register,
    handleSubmit,
    setValue,reset,
    formState: { errors }
  } = useForm<ProjectCarouselSchemaType>({
    resolver: zodResolver(ProjectCarouselSchema),
    defaultValues: {
      title: projectItem?.projectName || '',
      description: projectItem?.description || '',
      referenceLinkURL: projectItem?.referenceLinkURL || '',
      imageURL: undefined,
    },
  });

  // לנקות את ה-URL שהוקצה ל-preview כשקובץ משתנה או קומפוננטה מתפרקת
  useEffect(() => {
  if (projectItem) {
    reset({
      title: projectItem.projectName,
      description: projectItem.description || '',
      referenceLinkURL: projectItem.referenceLinkURL || '',
      imageURL: undefined, // לא צריך כי לא עורכים את הקובץ ידנית
    });
  }
}, [projectItem, reset]);

  const sanitizeFileName = (fileName: string): string => {
    return fileName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9.-]/g, '_');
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

  const onSubmit = async (data: ProjectCarouselSchemaType) => {
    try {
      let imageURL = projectItem?.imageURL || '';
      if (selectedImageFile) {
        const uploadedUrl = await uploadImageToSupabase(selectedImageFile);
        if (!uploadedUrl) throw new Error('העלאת התמונה נכשלה');
        imageURL = uploadedUrl;
      }
      const payload: ProjectItem = {
        id: projectItem?.id || '',
        projectName: data.title,
        description: data.description || '',
        referenceLinkURL: data.referenceLinkURL,
        imageURL,
        created_at: projectItem?.created_at,
        updated_at: new Date().toISOString()
      };
      console.log('payload:', payload);

      if (projectItem) {
        await updateProject(payload).unwrap();
      } else {
        await addProject(payload).unwrap();
      }
      onSuccess();
    } catch (err) {
      alert('שגיאה בשמירה');
      console.error(err);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{projectItem ? 'עריכת פריט' : 'הוספת פריט חדש'}</DialogTitle>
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
                // לא צריך לשים את הקובץ בשדה imageURL ב-form
                // setValue('imageURL', file as any);
              }}
            />
            {(selectedImageFile || projectItem?.imageURL) && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2">
                  {selectedImageFile ? 'תמונה שנבחרה:' : 'תמונה נוכחית:'}
                </Typography>
                <CardMedia
                  component="img"
                  height="200"
                  image={
                    selectedImageFile
                      ? imagePreviewUrl || ''
                      : projectItem?.imageURL || ''
                  }
                  alt={projectItem?.projectName || 'תמונה'}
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
          {projectItem ? 'שמור' : 'הוסף'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditProjectCarouselForm;
