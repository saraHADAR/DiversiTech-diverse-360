import { log } from 'node:console';
import { supabase } from '../config/supabaseConfig';

// export const uploadFile = async (
//   bucketName: string,
//   filePath: string,
//   file: Buffer,
//   contentType: string = 'application/octet-stream'
// ) => {
//   const { data, error } = await supabase.storage
//     .from(bucketName)
//     .upload(filePath, file, {
//       contentType,
//       upsert: true,
//     });    
    
//   if (error) throw new Error(`Upload error: ${error.message}`);
  
//   return data;
// };

export const uploadFile = async (
  bucketName: string,
  path: string,
  file: Buffer,
  contentType: string
) => {
  const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(path, file, {
      contentType,
      upsert: true,
    });

  if (error) {
    console.error("❌ Error uploading to Supabase Storage:", error);
    throw new Error(`Upload error: ${error.message}`);
  }

  console.log("✅ File uploaded to Supabase Storage:", data);
  return data;
};



export const deleteFile = async (bucketName: string, filePath: string) => {
  const { data, error } = await supabase.storage
    .from(bucketName)
    .remove([filePath]);

  if (error) throw new Error(`Delete error: ${error.message}`);
  return data;
};

export const downloadFile = async (bucketName: string, filePath: string) => {
  const { data, error } = await supabase.storage
    .from(bucketName)
    .download(filePath);

  if (error) throw new Error(`Download error: ${error.message}`);
  return data;
};

