// // import React, { useState, useEffect } from 'react';
// // import {
// //   Dialog, DialogTitle, DialogContent, DialogActions,
// //   TextField, Button, Box, Typography,
// //   CardMedia
// // } from '@mui/material';
// // import { useForm } from 'react-hook-form';
// // import { zodResolver } from '@hookform/resolvers/zod';
// // import { InfoItem } from '../../../../home/homeTypes';
// // import { infoCarouselSchema, InfoCarouselSchemaType } from '../../../../../schemas/infoCarouselSchema';
// // import {
// //   useCreateInfoCarouselMutation,
// //   useUpdateInfoCarouselMutation,
// // } from '../../../../home/infoCarouselApi';
// // import Card from '@/globalComponents/ui/Card';

// // type Props = {
// //   infoItem?: InfoItem;
// //   onClose: () => void;
// //   onSuccess: () => void;
// // };



// // const EditInfoCarouselForm: React.FC<Props> = ({ infoItem, onClose, onSuccess }) => {
// //   const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
// //   const [addInfo] = useCreateInfoCarouselMutation();
// //   const [updateInfo] = useUpdateInfoCarouselMutation();

// //   const {
// //     register,
// //     handleSubmit,
// //     setValue,
// //     formState: { errors }
// //   } = useForm<InfoCarouselSchemaType>({
// //     resolver: zodResolver(infoCarouselSchema),
// //     defaultValues: {
// //       title: infoItem?.title || '',
// //       description: infoItem?.description || '',
// //       referenceLinkURL: infoItem?.referenceLinkURL || '',
// //       imageURL: undefined,
// //     },
// //   });

// // //   const onSubmit = async (data: InfoCarouselSchemaType) => {
// // //   const formData = new FormData();
// // //   formData.append('title', data.title);
// // //   formData.append('description', data.description || '');
// // //   formData.append('referenceLinkURL', data.referenceLinkURL);

// // //   if (selectedImageFile) {
// // //     formData.append('imageFile', selectedImageFile);
// // //   } else if (infoItem?.imageURL) {
// // //     formData.append('imageURL', infoItem.imageURL);
// // //   }

// // //   try {
// // //     if (infoItem) {
// // //       // כאן שולחים את formData ישירות, לפי ההגדרה שצריך לקבל formData
// // //       await updateInfo({ id: infoItem.id, formData }).unwrap();
// // //     } 
// // //     onSuccess();
// // //   } catch (err) {
// // //     alert('שגיאה בשמירה');
// // //     console.error(err);
// // //   }
// // // };
// // const onSubmit = async (data: InfoCarouselSchemaType) => {
// //   try {
// //     if (infoItem) {
// //       const updates = {
// //         title: data.title,
// //         description: data.description,
// //         referenceLinkURL: data.referenceLinkURL,
// //         imageURL: infoItem.imageURL // שלחי את התמונה הקיימת
// //       };

// //       await updateInfo({ id: infoItem.id, ...updates }).unwrap();
// //     } else {
// //       const newItem = {
// //         title: data.title,
// //         description: data.description,
// //         referenceLinkURL: data.referenceLinkURL,
// //         imageURL: '' // או null, לפי מה שהשרת תומך
// //       };

// //       await addInfo(newItem).unwrap();
// //     }

// //     onSuccess();
// //   } catch (err) {
// //     alert('שגיאה בשמירה');
// //     console.error(err);
// //   }
// // };


// //   return (
// //     <Dialog open onClose={onClose} fullWidth maxWidth="sm">
// //       <DialogTitle>{infoItem ? 'עריכת פריט' : 'הוספת פריט חדש'}</DialogTitle>
// //       <DialogContent>
// //         <Box component="form" noValidate>
// //           <TextField
// //             fullWidth
// //             label="כותרת"
// //             {...register('title')}
// //             error={!!errors.title}
// //             helperText={errors.title?.message}
// //             sx={{ mb: 2 }}
// //           />
// //           <TextField
// //             fullWidth
// //             label="תיאור"
// //             {...register('description')}
// //             error={!!errors.description}
// //             helperText={errors.description?.message}
// //             multiline
// //             rows={3}
// //             sx={{ mb: 2 }}
// //           />
// //           <TextField
// //             fullWidth
// //             label="קישור"
// //             {...register('referenceLinkURL')}
// //             error={!!errors.referenceLinkURL}
// //             helperText={errors.referenceLinkURL?.message}
// //             sx={{ mb: 2 }}
// //           />
// //           {/* <Box sx={{ mb: 2 }}>
// //             <Typography variant="body2">תמונה:</Typography>
// //             <input
// //               type="file"
// //               accept="image/*"
// //               onChange={(e) => {
// //                 const file = e.target.files?.[0] || null;
// //                 setSelectedImageFile(file);
// //                 setValue('imageURL', file as any); // עקיפת טיפוס
// //               }}
// //             />
            
// //             {infoItem?.imageURL && (
// //               <Typography variant="body2" sx={{ mt: 1 }}>
// //                    תמונה נוכחית:
// //                    <CardMedia
// //                     component="img"
// //                     height="200"
// //                     image={infoItem.imageURL} // מגן נוסף לתמונה
// //                     alt={infoItem.title}
// //                    />
// //               </Typography>
// //             )}
// //           </Box> */}
// //           <Box sx={{ mb: 2 }}>
// //   <Typography variant="body2">תמונה:</Typography>
// //   <input
// //     type="file"
// //     accept="image/*"
// //     onChange={(e) => {
// //       const file = e.target.files?.[0] || null;
// //       setSelectedImageFile(file);
// //       setValue('imageURL', file as any); // עדיין שומרת בטופס
// //     }}
// //   />

// //   {(selectedImageFile || infoItem?.imageURL) && (
// //     <Box sx={{ mt: 2 }}>
// //       <Typography variant="body2">
// //         {selectedImageFile ? 'תמונה שנבחרה:' : 'תמונה נוכחית:'}
// //       </Typography>
// //       <CardMedia
// //         component="img"
// //         height="200"
// //         image={
// //           selectedImageFile
// //             ? URL.createObjectURL(selectedImageFile)
// //             : infoItem?.imageURL || ''
// //         }
// //         alt={infoItem?.title || 'תמונה'}
// //         sx={{ mt: 1 }}
// //       />
// //     </Box>
// //   )}
// // </Box>
// // `

// //         </Box>
// //       </DialogContent>
// //       <DialogActions>
// //         <Button onClick={onClose}>ביטול</Button>
// //         <Button onClick={handleSubmit(onSubmit)} variant="contained">
// //           {infoItem ? 'שמור' : 'הוסף'}
// //         </Button>
// //       </DialogActions>
// //     </Dialog>
// //   );
// // };

// // export default EditInfoCarouselForm;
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


//   const onSubmit = async (data: InfoCarouselSchemaType) => {
//   try {
//     const formData = new FormData();
//     formData.append('title', data.title);
//     formData.append('description', data.description || '');
//     formData.append('referenceLinkURL', data.referenceLinkURL);

//     if (selectedImageFile) {
//       formData.append('imageFile', selectedImageFile);
//     } else if (infoItem?.imageURL) {
//       formData.append('imageURL', infoItem.imageURL);
//     }

//     if (infoItem) {
//       await updateInfo({ id: infoItem.id, formData }).unwrap();
//     } else {
//       await addInfo(formData).unwrap();
//     }

//     onSuccess();
//   } catch (err) {
//     alert('שגיאה בשמירה');
//     console.error(err);
//   }
// };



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

// ---------------------
// Component Props
// ---------------------
type Props = {
  infoItem?: InfoItem;
  onClose: () => void;
  onSuccess: () => void;
};

// ---------------------
// Component
// ---------------------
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

 const onSubmit = async (data: InfoCarouselSchemaType) => {
  try {
    const basePayload = {
      title: data.title || '',
      description: data.description || '',
      referenceLinkURL: data.referenceLinkURL || '',
      imageURL: infoItem?.imageURL || '',
    };

    if (selectedImageFile) {
      const base64 = await convertFileToBase64(selectedImageFile);
      (basePayload as any).imageFileBase64 = base64;
    }

    if (infoItem) {
      await updateInfo({ id: infoItem.id, ...basePayload } as InfoItem).unwrap();
    } else {
      await addInfo(basePayload as InfoItem).unwrap();
    }

    onSuccess();
  } catch (err) {
    alert('שגיאה בשמירה');
    console.error(err);
  }
};



  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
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

export default EditInfoCarouselForm;
