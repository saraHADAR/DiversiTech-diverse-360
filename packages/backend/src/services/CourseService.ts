import { createClient } from '@supabase/supabase-js'
import { Course } from "../models/CourseModel"
const supabaseUrl = process.env.SUPABASE_URL as string
const supabaseKey = process.env.SUPABASE_ANON_KEY as string
const supabase = createClient(supabaseUrl, supabaseKey)
async function deleteCourse(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('course')      
    .delete()
    .eq('id', id)         

  if (error) {
    if (error.message.includes("No rows found")) return false
    throw error
  }

  return true
}
export { deleteCourse }
