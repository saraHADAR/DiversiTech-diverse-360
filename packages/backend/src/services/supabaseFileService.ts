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
