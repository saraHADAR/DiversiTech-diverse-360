// import React, { useState } from 'react';
// import {
//   Dialog, DialogTitle, DialogContent, DialogActions,
//   TextField, Button, Box, Typography, CardMedia
// } from '@mui/material';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { InfoItem } from '../../../../home/homeTypes';
// import { infoCarouselSchema, InfoCarouselSchemaType } from '../../../../../schemas/infoCarouselSchema';
// import {
//   useCreateInfoCarouselMutation,
//   useUpdateInfoCarouselMutation,
// } from '../../../../home/infoCarouselApi';

// // ---------------------
// // Component Props
// // ---------------------
// type Props = {
//   infoItem?: InfoItem;
//   onClose: () => void;
//   onSuccess: () => void;
// };

// // ---------------------
// // Component
// // ---------------------
// const EditInfoCarouselForm: React.FC<Props> = ({ infoItem, onClose, onSuccess }) => {
//   const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
//   const [addInfo] = useCreateInfoCarouselMutation();
//   const [updateInfo] = useUpdateInfoCarouselMutation();

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     formState: { errors }
//   } = useForm<InfoCarouselSchemaType>({
//     resolver: zodResolver(infoCarouselSchema),
//     defaultValues: {
//       title: infoItem?.title || '',
//       description: infoItem?.description || '',
//       referenceLinkURL: infoItem?.referenceLinkURL || '',
//       imageURL: undefined,
//     },
//   });

//  const onSubmit = async (data: InfoCarouselSchemaType) => {
//   try {
//     const basePayload = {
//       title: data.title || '',
//       description: data.description || '',
//       referenceLinkURL: data.referenceLinkURL || '',
//       imageURL: infoItem?.imageURL || '',
//     };

//     if (selectedImageFile) {
//       const base64 = await convertFileToBase64(selectedImageFile);
//       (basePayload as any).imageFileBase64 = base64;
//     }

//     if (infoItem) {
//       await updateInfo({ id: infoItem.id, ...basePayload } as InfoItem).unwrap();
//     } else {
//       await addInfo(basePayload as InfoItem).unwrap();
//     }

//     onSuccess();
//   } catch (err) {
//     alert('שגיאה בשמירה');
//     console.error(err);
//   }
// };



//   const convertFileToBase64 = (file: File): Promise<string> => {
//     return new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result as string);
//       reader.onerror = error => reject(error);
//     });
//   };

//   return (
//     <Dialog open onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle>{infoItem ? 'עריכת פריט' : 'הוספת פריט חדש'}</DialogTitle>
//       <DialogContent>
//         <Box component="form" noValidate>
//           <TextField
//             fullWidth
//             label="כותרת"
//             {...register('title')}
//             error={!!errors.title}
//             helperText={errors.title?.message}
//             sx={{ mb: 2 }}
//           />

//           <TextField
//             fullWidth
//             label="תיאור"
//             {...register('description')}
//             error={!!errors.description}
//             helperText={errors.description?.message}
//             multiline
//             rows={3}
//             sx={{ mb: 2 }}
//           />

//           <TextField
//             fullWidth
//             label="קישור"
//             {...register('referenceLinkURL')}
//             error={!!errors.referenceLinkURL}
//             helperText={errors.referenceLinkURL?.message}
//             sx={{ mb: 2 }}
//           />

//           <Box sx={{ mb: 2 }}>
//             <Typography variant="body2">תמונה:</Typography>
//             <input
//               type="file"
//               accept="image/*"
//               onChange={(e) => {
//                 const file = e.target.files?.[0] || null;
//                 setSelectedImageFile(file);
//                 setValue('imageURL', file as any);
//               }}
//             />

//             {(selectedImageFile || infoItem?.imageURL) && (
//               <Box sx={{ mt: 2 }}>
//                 <Typography variant="body2">
//                   {selectedImageFile ? 'תמונה שנבחרה:' : 'תמונה נוכחית:'}
//                 </Typography>
//                 <CardMedia
//                   component="img"
//                   height="200"
//                   image={
//                     selectedImageFile
//                       ? URL.createObjectURL(selectedImageFile)
//                       : infoItem?.imageURL || ''
//                   }
//                   alt={infoItem?.title || 'תמונה'}
//                   sx={{ mt: 1 }}
//                 />
//               </Box>
//             )}
//           </Box>
//         </Box>
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose}>ביטול</Button>
//         <Button onClick={handleSubmit(onSubmit)} variant="contained">
//           {infoItem ? 'שמור' : 'הוסף'}
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default EditInfoCarouselForm;
import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Box, Typography, CardMedia
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { InfoItem } from '../../../../home/homeTypes';
import { infoCarouselSchema, InfoCarouselSchemaType } from '../../../../../schemas/infoCarouselSchema';
import {
  useCreateInfoCarouselMutation,
  useUpdateInfoCarouselMutation,
} from '../../../../home/infoCarouselApi';
import {supabase } from '../../../../../config/supabaseConfig';

// ---------------------
// Component Props
// ---------------------
type Props = {
  infoItem?: InfoItem;
  onClose: () => void;
  onSuccess: () => void;
};

const EditInfoCarouselForm: React.FC<Props> = ({ infoItem, onClose, onSuccess }) => {
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [addInfo] = useCreateInfoCarouselMutation();
  const [updateInfo] = useUpdateInfoCarouselMutation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<InfoCarouselSchemaType>({
    resolver: zodResolver(infoCarouselSchema),
    defaultValues: {
      title: infoItem?.title || '',
      description: infoItem?.description || '',
      referenceLinkURL: infoItem?.referenceLinkURL || '',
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
  const onSubmit = async (data: InfoCarouselSchemaType) => {
    try {
      let imageURL = infoItem?.imageURL || '';

      if (selectedImageFile) {
        const uploadedUrl = await uploadImageToSupabase(selectedImageFile);
        if (!uploadedUrl) throw new Error('העלאת התמונה נכשלה');
        imageURL = uploadedUrl;
      }

      const payload: InfoItem = {
        id: infoItem?.id || '',
        title: data.title,
        description: data.description || '',
        referenceLinkURL: data.referenceLinkURL,
        imageURL,
        created_at: infoItem?.created_at,
        updated_at: new Date().toISOString()
      };

      if (infoItem) {
        await updateInfo(payload).unwrap();
      } else {
        await addInfo(payload).unwrap();
      }

      onSuccess();
    } catch (err) {
      alert('שגיאה בשמירה');
      console.error(err);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{infoItem ? 'עריכת פריט' : 'הוספת פריט חדש'}</DialogTitle>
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

            {(selectedImageFile || infoItem?.imageURL) && (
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
                      : infoItem?.imageURL || ''
                  }
                  alt={infoItem?.title || 'תמונה'}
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
          {infoItem ? 'שמור' : 'הוסף'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditInfoCarouselForm