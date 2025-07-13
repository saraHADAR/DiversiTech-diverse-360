// import { Request, Response } from 'express';
// import { parseResumeText } from '../services/resumeParserService';
// import { analyzeResume } from '../services/resumeAnalysisService';
// import { jobService } from '../services/JobService';
// import { supabase } from '../config/supabaseConfig';

// export const handleResumeAnalysis = async (req: Request, res: Response) => {
//   if (!req.file) return res.status(400).json({ message: "חסר קובץ" });

//   try {
//     console.log('----------- Starting resume analysis and job matching -----------');
    
//     const text = await parseResumeText(req.file.buffer);
//     console.log('Parsed resume text (first 200 chars):', text.slice(0, 200));

//     const jsonStringFromAI = await analyzeResume(text); 
//     if (!jsonStringFromAI) {
//         throw new Error("ניתוח קורות חיים לא הצליח להחזיר נתונים מה-AI.");
//     }
//     const analysisResult = JSON.parse(jsonStringFromAI);

//     const allJobs = await jobService.getAllJobs();
//     console.log(`Fetched ${allJobs.length} available jobs.`);

//     const matchedJobs = performJobMatching(analysisResult, allJobs);
//     console.log(`Found ${matchedJobs.length} matching jobs.`);

//     const resumeId = req.body.resumeId;
//     const userId = req.body.userId; 

//     if (resumeId) {
//         const { data, error } = await supabase
//             .from('resumes')
//             .update({
//                 skills: analysisResult.skills?.technical || [], 
//                 experience_years: getExperienceYearsFromAnalysis(analysisResult), 
//                 suggested_jobs: matchedJobs 
//             })
//             .eq('id', resumeId);

//         if (error) {
//             console.error("שגיאה בעדכון Supabase:", error);
//             throw new Error(`שגיאה בעדכון מסד הנתונים: ${error.message}`);
//         }
//         console.log("✅ Resume record updated in Supabase.");
//     } else {
//         console.warn("No resumeId provided in request body. Skipping Supabase update for skills, experience, and suggested_jobs.");
//     }

//     res.json({ 
//         success: true, 
//         analysis: analysisResult, 
//         matchedJobs: matchedJobs 
//     });

//   } catch (err: any) {
//     console.error("שגיאה בניתוח קורות חיים או התאמת משרות:", err);
//     res.status(500).json({ success: false, message: err.message || 'שגיאת שרת פנימית בניתוח קורות חיים' });
//   }
// };

// function getExperienceYearsFromAnalysis(analysis: any): number | null {
//     // ננסה לחלץ שנות ניסיון מספריות אם ה-AI מספק אותן
//     // או להמיר את רמת הניסיון המילולית למספר
//     const experienceLevel = analysis.experience_level_extracted?.toLowerCase();

//     switch (experienceLevel) {
//         case 'entry-level': return 0;
//         case 'junior': return 1;
//         case 'mid-level': return 3;
//         case 'senior': return 5; // או יותר
//         case 'no experience': return 0;
//         default: return null; // אם לא זוהה או לא צוין
//     }
// }

// function performJobMatching(analysis: any, allJobs: any[]): any[] {
//     const matched: any[] = [];
//     const userTechnicalSkills = new Set(analysis.skills?.technical?.map((s: string) => s.toLowerCase()) || []);
//     const userExperienceLevel = analysis.experience_level_extracted?.toLowerCase(); // השדה החדש

//     allJobs.forEach(job => {
//         const jobRequiredSkills = new Set(job.skills_required?.map((s: string) => s.toLowerCase()) || []);
        
//         // חישוב ציון התאמת כישורים
//         let skillMatchScore = 0;
//         userTechnicalSkills.forEach(userSkill => {
//             if (jobRequiredSkills.has(userSkill)) {
//                 skillMatchScore++;
//             }
//         });

//         // לוגיקת התאמה משופרת:
//         // 1. ציון כישורים מינימלי (לדוגמה, לפחות 2 כישורים תואמים)
//         // 2. התאמת רמת ניסיון (גמישה יותר)
        
//         let isMatch = false;

//         if (skillMatchScore >= 2) { // עדיין דורש לפחות 2 כישורים תואמים
//             let experienceMatch = false;
//             const jobExp = job.experience_level?.toLowerCase();

//             if (!jobExp || jobExp === 'any' || userExperienceLevel === 'not specified') {
//                 experienceMatch = true; // אם המשרה לא ציינה רמה, או שהמשתמש לא ציין, נניח התאמה
//             } else if (userExperienceLevel === 'senior' && (jobExp === 'senior' || jobExp === 'mid-level')) {
//                 experienceMatch = true;
//             } else if (userExperienceLevel === 'mid-level' && (jobExp === 'mid-level' || jobExp === 'junior' || jobExp === 'entry-level')) {
//                 experienceMatch = true;
//             } else if (userExperienceLevel === 'junior' && (jobExp === 'junior' || jobExp === 'entry-level')) {
//                 experienceMatch = true;
//             } else if (userExperienceLevel === 'entry-level' && jobExp === 'entry-level') {
//                 experienceMatch = true;
//             } else if (userExperienceLevel === 'no experience' && jobExp === 'entry-level') {
//                 experienceMatch = true;
//             }
            
//             if (experienceMatch) {
//                 matched.push(job);
//             }
//         }
//     });

//     return matched;
// }


import { Request, Response } from 'express';
import { parseResumeText } from '../services/resumeParserService';
import { analyzeResume } from '../services/resumeAnalysisService';
import { jobService } from '../services/JobService';
import { supabase } from '../config/supabaseConfig';
import { Job } from '../models/JobModel';

export const handleResumeAnalysis = async (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ message: "חסר קובץ" });

  try {
    console.log('----------- Starting resume analysis and job matching -----------');
    
    const text = await parseResumeText(req.file.buffer);
    console.log('Parsed resume text (first 200 chars):', text.slice(0, 200));

    const jsonStringFromAI = await analyzeResume(text); 
    if (!jsonStringFromAI) {
        throw new Error("ניתוח קורות חיים לא הצליח להחזיר נתונים מה-AI.");
    }
    const analysisResult = JSON.parse(jsonStringFromAI);

    const allJobs = await jobService.getAllJobs();
    console.log(`Fetched ${allJobs.length} available jobs.`);

    const matchedJobs = performJobMatching(analysisResult, allJobs);
    console.log(`Found ${matchedJobs.length} matching jobs.`);

    const resumeId = req.body.resumeId;
    const userId = req.body.userId; 

    if (resumeId) {
        const { data, error } = await supabase
            .from('resumes')
            .update({
                skills: analysisResult.skills?.technical || [], 
                experience_years: getExperienceYearsFromAnalysis(analysisResult), 
                suggested_jobs: matchedJobs 
            })
            .eq('id', resumeId);

        if (error) {
            console.error("שגיאה בעדכון Supabase:", error);
            throw new Error(`שגיאה בעדכון מסד הנתונים: ${error.message}`);
        }
        console.log("✅ Resume record updated in Supabase.");
    } else {
        console.warn("No resumeId provided in request body. Skipping Supabase update for skills, experience, and suggested_jobs.");
    }

    res.json({ 
        success: true, 
        analysis: analysisResult, 
        matchedJobs: matchedJobs 
    });

  } catch (err: any) {
    console.error("שגיאה בניתוח קורות חיים או התאמת משרות:", err);
    res.status(500).json({ success: false, message: err.message || 'שגיאת שרת פנימית בניתוח קורות חיים' });
  }
};

function getExperienceYearsFromAnalysis(analysis: any): number | null {
    const experienceLevel = analysis.experience_level_extracted?.toLowerCase();

    switch (experienceLevel) {
        case 'entry-level': return 0;
        case 'junior': return 1;
        case 'mid-level': return 3;
        case 'senior': return 5; 
        case 'no experience': return 0;
        default: return null; 
    }
}

function cleanAndSplitText(text: string): Set<string> {
    if (!text) return new Set();
    const cleanedText = String(text).replace(/[^a-zA-Z0-9\s]/g, '').toLowerCase();
    const words = cleanedText.split(/\s+/).filter(word => word.length > 1);
    return new Set(words);
}

// ** פונקציית checkExperienceMatchInText משופרת **
function checkExperienceMatchInText(userExpLevel: string, jobText: string): boolean {
    const lowerJobText = String(jobText).toLowerCase();

    // פונקציית עזר לבדיקת נוכחות של מילות מפתח
    const includesKeywords = (text: string, keywords: string[]): boolean => {
        return keywords.some(keyword => text.includes(keyword));
    };

    // ביטויים נפוצים לשנות ניסיון
    const yearsKeywords = (min: number, max: number) => {
        const keywords = [];
        for (let i = min; i <= max; i++) {
            keywords.push(`${i} שנה`);
            keywords.push(`${i} שנים`);
            keywords.push(`${i}+ שנים`);
            keywords.push(`${i}-`); // כמו "3-"
            keywords.push(`${i}+`); // כמו "3+"
        }
        return keywords;
    };

    if (userExpLevel === 'senior') {
        return includesKeywords(lowerJobText, ['senior', 'בכיר', '5+ שנים', 'lead developer', 'architect', ...yearsKeywords(5, 10)]);
    }
    if (userExpLevel === 'mid-level') {
        return includesKeywords(lowerJobText, ['mid-level', 'בינוני', '3+ שנים', 'מנוסה', 'experienced developer', ...yearsKeywords(2, 4)]);
    }
    if (userExpLevel === 'junior' || userExpLevel === 'entry-level' || userExpLevel === 'no experience') {
        return includesKeywords(lowerJobText, ['junior', 'entry-level', 'זוטר', 'התחלתי', 'בוגר', 'graduate', '0-2 שנים', 'ללא ניסיון', ...yearsKeywords(0, 2)]);
    }
    
    // אם רמת הניסיון של המשתמש לא צוינה או לא ברורה, נניח התאמה כללית
    if (userExpLevel === 'not specified' || userExpLevel === undefined) {
        return true; 
    }
    return false;
}


function performJobMatching(analysis: any, allJobs: Job[]): Job[] { 
    const matched: Job[] = [];
    const userTechnicalSkills = new Set(
        (analysis.skills?.technical || [])
            .filter((s: any) => typeof s === 'string')
            .map((s: string) => s.toLowerCase())
    );
    const userExperienceLevel = analysis.experience_level_extracted?.toLowerCase();

    allJobs.forEach(job => {
        const jobCombinedText = `${job.title || ''} ${job.description || ''} ${job.location || ''} ${job.requirements || ''}`;
        const lowerJobCombinedText = String(jobCombinedText).toLowerCase(); 

       let skillMatchScore = 0;
       (userTechnicalSkills ?? []).forEach(userSkill => {
      if (typeof userSkill === 'string' && lowerJobCombinedText.includes(userSkill)) {
       skillMatchScore++;
       }
      });

        const experienceMatch = checkExperienceMatchInText(userExperienceLevel, jobCombinedText);
        
        // לוגיקת התאמה:
        // 1. ציון כישורים מינימלי (לדוגמה, לפחות 2 כישורים תואמים)
        // 2. התאמת רמת ניסיון
        
        if (skillMatchScore >= 2 && experienceMatch) { 
            matched.push(job);
        }
    });

    return matched;
}

