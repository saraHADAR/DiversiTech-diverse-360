// // import React, { useState } from "react";
// // import { useUpdateJobMutation } from "./adminJobsApi";
// // import type { Job, FormValues } from "../../../schemas/jobsModel";
// // import {
// //   Box,
// //   Button,
// //   Checkbox,
// //   Dialog,
// //   DialogActions,
// //   DialogContent,
// //   DialogTitle,
// //   FormControlLabel,
// //   TextField,
// //   Typography,
// //   CircularProgress,
// // } from "@mui/material";
// // interface EditJobModalProps {
// //   job: Job;
// //   open: boolean;            // האם הפופאפ פתוח
// //   onCancel: () => void;
// //   onSave: () => void;
// // }
// // const EditJobModal: React.FC<EditJobModalProps> = ({ job, open, onCancel, onSave }) => {
// //   const [formValues, setFormValues] = useState<FormValues>({
// //     title: job.title,
// //     description: job.description,
// //     location: job.location,
// //     requirements: job.requirements,
// //     isActive: job.isActive ?? true,
// //   });
// //   const [updateJob, { isLoading, error }] = useUpdateJobMutation();
// //   const handleChange = (field: keyof FormValues, value: string | boolean) => {
// //     setFormValues((prev) => ({ ...prev, [field]: value }));
// //   };
// //   const handleSave = async () => {
// //     try {
// //       const dataToSend = {
// //         ...formValues,
// //         is_active: formValues.isActive,
// //       };
// //       delete (dataToSend as any).isActive;
// //       await updateJob({ id: job.id, updatedData: dataToSend }).unwrap();
// //       onSave();
// //     } catch (e) {
// //       console.error("Error updating job:", e);
// //     }
// //   };
// //   return (
// //     <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
// //       <DialogTitle>עריכת משרה</DialogTitle>
// //       <DialogContent dividers>
// //         <Box component="form" noValidate autoComplete="off" sx={{ mt: 1 }}>
// //           <TextField
// //             label="כותרת"
// //             fullWidth
// //             margin="normal"
// //             value={formValues.title}
// //             onChange={(e) => handleChange("title", e.target.value)}
// //           />
// //           <TextField
// //             label="תיאור"
// //             fullWidth
// //             margin="normal"
// //             multiline
// //             minRows={3}
// //             value={formValues.description}
// //             onChange={(e) => handleChange("description", e.target.value)}
// //           />
// //           <TextField
// //             label="מיקום"
// //             fullWidth
// //             margin="normal"
// //             value={formValues.location}
// //             onChange={(e) => handleChange("location", e.target.value)}
// //           />
// //           <TextField
// //             label="דרישות"
// //             fullWidth
// //             margin="normal"
// //             multiline
// //             minRows={3}
// //             value={formValues.requirements}
// //             onChange={(e) => handleChange("requirements", e.target.value)}
// //           />
// //           <FormControlLabel
// //             control={
// //               <Checkbox
// //                 checked={formValues.isActive}
// //                 onChange={(e) => handleChange("isActive", e.target.checked)}
// //               />
// //             }
// //             label="פעילה"
// //           />
// //           {error && (
// //             <Typography color="error" mt={2}>
// //               שגיאה בעדכון המשרה
// //             </Typography>
// //           )}
// //         </Box>
// //       </DialogContent>
// //       <DialogActions>
// //         <Button onClick={onCancel} disabled={isLoading}>בטל</Button>
// //         <Button onClick={handleSave} variant="contained" disabled={isLoading}>
// //           {isLoading ? <CircularProgress size={24} color="inherit" /> : "שמור"}
// //         </Button>
// //       </DialogActions>
// //     </Dialog>
// //   );
// // };
// // export default EditJobModal;
// import React from "react";
// import {
//   Box,
//   Button,
//   Checkbox,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   FormControlLabel,
//   TextField,
//   Typography,
//   CircularProgress,
// } from "@mui/material";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { jobsFormSchema, FormValues, Job } from "../../../schemas/jobsModel";
// import { useUpdateJobMutation } from "./adminJobsApi";
// interface EditJobModalProps {
//   job: Job;
//   open: boolean;
//   onCancel: () => void;
//   onSave: () => void;
// }
// const EditJobModal: React.FC<EditJobModalProps> = ({
//   job,
//   open,
//   onCancel,
//   onSave,
// }) => {
//   const [updateJob, { isLoading, error }] = useUpdateJobMutation();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm<FormValues>({
//     resolver: zodResolver(jobsFormSchema),
//     defaultValues: {
//       title: job.title,
//       description: job.description,
//       location: job.location,
//       requirements: job.requirements,
//       isActive: job.isActive ?? true,
//     },
//   });
//   // מרענן את הטופס כשנפתחת משרה חדשה לעריכה
//   React.useEffect(() => {
//     if (job) {
//       reset({
//         title: job.title,
//         description: job.description,
//         location: job.location,
//         requirements: job.requirements,
//         isActive: job.isActive ?? true,
//       });
//     }
//   }, [job, reset]);
//   const onSubmit = async (data: FormValues) => {
//     try {
//       const updatedData = {
//         ...data,
//         is_active: data.isActive, // המפתח שנדרש ל-DB
//       };
//       delete (updatedData as any).isActive;
//       await updateJob({ id: job.id, updatedData }).unwrap();
//       onSave();
//     } catch (e) {
//       console.error("Error updating job:", e);
//     }
//   };
//   return (
//     <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
//       <DialogTitle>עריכת משרה</DialogTitle>
//       <Box
//         component="form"
//         onSubmit={handleSubmit(onSubmit)}
//         noValidate
//         autoComplete="off"
//       >
//         <DialogContent dividers sx={{ mt: 1 }}>
//           <TextField
//             label="כותרת"
//             fullWidth
//             margin="normal"
//             {...register("title")}
//             error={!!errors.title}
//             helperText={errors.title?.message}
//           />
//           <TextField
//             label="תיאור"
//             fullWidth
//             margin="normal"
//             multiline
//             minRows={3}
//             {...register("description")}
//             error={!!errors.description}
//             helperText={errors.description?.message}
//           />
//           <TextField
//             label="מיקום"
//             fullWidth
//             margin="normal"
//             {...register("location")}
//             error={!!errors.location}
//             helperText={errors.location?.message}
//           />
//           <TextField
//             label="דרישות"
//             fullWidth
//             margin="normal"
//             multiline
//             minRows={3}
//             {...register("requirements")}
//             error={!!errors.requirements}
//             helperText={errors.requirements?.message}
//           />
//           <FormControlLabel
//             control={
//               <Checkbox
//                 {...register("isActive")}
//                 defaultChecked={job.isActive ?? true}
//               />
//             }
//             label="פעילה"
//           />
//           {error && (
//             <Typography color="error" mt={2}>
//               שגיאה בעדכון המשרה
//             </Typography>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={onCancel} disabled={isLoading}>
//             בטל
//           </Button>
//           <Button type="submit" variant="contained" disabled={isLoading}>
//             {isLoading ? <CircularProgress size={24} color="inherit" /> : "שמור"}
//           </Button>
//         </DialogActions>
//       </Box>
//     </Dialog>
//   );
// };
// export default EditJobModal;