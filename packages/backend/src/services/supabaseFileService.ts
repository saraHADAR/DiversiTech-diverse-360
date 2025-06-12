
import { supabase } from '../config/supabaseConfig';

export const uploadFile = async (filePath: string, file: Buffer) => {
  const { data, error } = await supabase.storage
    .from('user-files-uploads')
    .upload(filePath, file, {
      contentType: 'application/octet-stream',
      upsert: true,
    });

  if (error) throw new Error(`Upload error: ${error.message}`);
  
  return data;
};

export const deleteFile = async (filePath: string) => {
  const { data, error } = await supabase.storage
    .from('user-files-uploads')
    .remove([filePath]);
  if (error) throw new Error(`Delete error: ${error.message}`);
  return data;
};
// export const downloadFile = async (filePath: string) => {
//   console.log('Trying to download:', filePath);
//   const { data, error } = await supabase.storage
//     .from('user-files-uploads')
//     .download(filePath);

//   if (error) {
//     console.error('Download error details:', error);
//     throw new Error(`Download error: ${error.message}`);
//   }

//   return data;
// };

