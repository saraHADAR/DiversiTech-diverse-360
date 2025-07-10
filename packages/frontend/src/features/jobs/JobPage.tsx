import React, { useState, useEffect, useCallback } from "react"; // הוסף useCallback
import { useGetAllJobsQuery } from "./jobsApi";
import JobCard from "../jobs/components/JobCards/JobCard";
import JobFilters from "./components/JobFilters";
import { Job } from "../../types/jobsTypes";
import SavedJobsPage from "./components/addJobFicher/SavedJobsPage";
import { Bookmark, Sparkles } from "lucide-react";
import { useSavedJobs } from "./components/addJobFicher/SavedJobsContext";
import ResumeMatchModal from "./components/RezumeMatchModel"; // ייבוא המודאל החדש

const PAGE_SIZE = 10;

const JobPage: React.FC = () => {
  const [page, setPage] = useState(0);
  const { data: allFetchedJobs = [], isLoading } = useGetAllJobsQuery(page); // שינוי שם המשתנה כדי למנוע בלבול
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [showSavedJobs, setShowSavedJobs] = useState(false);
  const [showResumeMatchModal, setShowResumeMatchModal] = useState(false); // מצב חדש למודאל
  const [suggestedJobs, setSuggestedJobs] = useState<Job[]>([]); // שינוי לטיפוס Job[]
  const { savedJobs } = useSavedJobs();

  // מצב חדש כדי לדעת אם אנחנו מציגים משרות מותאמות או את כל המשרות
  const [showingSuggestedJobs, setShowingSuggestedJobs] = useState(false);

  useEffect(() => {
    // אם אנחנו מציגים משרות מותאמות, לא נעדכן מ-allFetchedJobs
    if (!showingSuggestedJobs) {
      setFilteredJobs(allFetchedJobs);
    }
  }, [allFetchedJobs, showingSuggestedJobs]); // הוסף showingSuggestedJobs כתלות

  const hasNext = allFetchedJobs.length === PAGE_SIZE;

  // פונקציה שתופעל כאשר המודאל יחזיר משרות מותאמות
  const handleJobsSuggested = (jobs: Job[]) => {
    setSuggestedJobs(jobs); // שמור את המשרות המותאמות
    setFilteredJobs(jobs); // הצג רק את המשרות המותאמות בלוח הראשי
    setShowingSuggestedJobs(true); // סמן שאנחנו מציגים משרות מותאמות
    setShowResumeMatchModal(false); // סגור את המודאל
  };

  // פונקציה לניקוי המשרות המותאמות וחזרה למצב רגיל
  const handleClearSuggestions = () => {
      setSuggestedJobs([]); // נקה את המשרות המותאמות
      setFilteredJobs(allFetchedJobs); // החזר להצגת כל המשרות מה-API
      setShowingSuggestedJobs(false); // סמן שאנחנו לא מציגים משרות מותאמות
      setPage(0); // אפס את הפאג'ינציה
  };

  // פונקציות עבור JobCard - עטופות ב-useCallback לביצועים
  const handleJobCardDetailsClick = useCallback((job: Job) => {
    console.log('Details clicked for job:', job.title);
    // לכאן תוכלי להוסיף לוגיקה לפתיחת דף פרטי משרה
    // לדוגמה: navigate(`/jobs/${job.id}`);
  }, []);

  const handleJobCardUploadCV = useCallback((job: Job, file: File) => {
    console.log('Upload CV clicked for job:', job.title, 'with file:', file.name);
    // לכאן תוכלי להוסיף לוגיקה להעלאת קורות חיים למשרה ספציפית
  }, []);

  return (
    <>
      <style>{`
        /* ===== פריסת עמוד ===== */
        .jobpage-root {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          direction: rtl;
        }
        /* ===== Header ===== */
        .jobpage-header {
          background-image: url("/images/home.png");
          background-size: cover;
          background-position: center;
          padding: 1.2rem 1rem 3rem 1rem;
          border-bottom: 4px solid #ccc;
          height: 35vh;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }
        .jobpage-header-title-box { text-align: center; margin-top: 2.5rem; }
        .jobpage-title { color: #fff; font-size: 3rem; font-weight: 700; margin: 0;
                          text-shadow: 0 2px 10px rgba(0,0,0,.3);}
        .jobpage-subtitle{ color: rgba(255,255,255,.9); font-size: 1.2rem; margin-top: .5rem;}
        .jobpage-buttons { position: absolute; bottom: 20px; left: 30px; display: flex; gap: 12px; }

        /* ===== כפתורי Header ===== */
        .saved-jobs-button, .suggest-cv-button {
          background: rgba(255,255,255,.15);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #fff;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          transition: all .3s ease;
        }
        .saved-jobs-button:hover, .suggest-cv-button:hover {
          background: rgba(255,255,255,.25);
          transform: translateY(-2px);
        }
        .saved-jobs-count {
          background: #ff4757;
          color: #fff;
          border-radius: 50%;
          padding: 4px 8px;
          font-size: 12px;
          font-weight: bold;
        }

        /* ===== Main Area ===== */
        .jobpage-main { max-width: 1200px; margin: 0 auto; padding: 2rem 1rem; }
        .jobpage-filters {
          background: #fff;
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          box-shadow: 0 4px 16px rgba(0,0,0,.08);
        }
        .jobpage-jobs-count-container {
          display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;
        }
        .jobpage-jobs-count-label { display: flex; align-items: center; gap: 12px; }
        .jobpage-jobs-count-accent { width: 4px; height: 24px; background: linear-gradient(135deg,#442063 0%,#5b2d7a 100%); border-radius: 2px; }
        .jobpage-jobs-count-title { color: #442063; font-size: 1.5rem; font-weight: 600; }
        .jobpage-jobs-count-number { background: linear-gradient(135deg,#442063 0%,#5b2d7a 100%);
                                      color: #fff; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 500; }

        .jobpage-jobs-grid { display: grid; gap: 1.5rem; }
        .jobpage-jobcard-wrapper { opacity: 0; animation: fadeInUp .6s ease forwards; }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px);} to{opacity:1;transform:translateY(0);} }

        /* ===== מצב ללא תוצאות ===== */
        .jobpage-empty-state { text-align: center; padding: 4rem 2rem; background: #fff; border-radius: 16px; }
        .jobpage-empty-icon { font-size: 4rem; margin-bottom: 1rem; opacity: .7; }
        .jobpage-empty-title { color: #442063; font-size: 1.5rem; font-weight: 600; margin-bottom: .5rem; }
        .jobpage-empty-text { color: #6b7280; font-size: 1rem; }

        /* ===== פאג'ינציה ===== */
        .jobpage-pagination {
          display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 2rem;
        }
        .pagination-btn {
          background: linear-gradient(135deg,#442063 0%,#5b2d7a 100%);
          color: #fff;
          border: none;
          border-radius: 12px;
          padding: 10px 20px;
          font-size: 14px;
          cursor: pointer;
          transition: opacity .25s ease;
        }
        .pagination-btn:disabled { opacity: .4; cursor: default; }

        /* ===== מודל כללי (למשרות שמורות ולניתוח קורות חיים) ===== */
        .modal-overlay { /* שינוי שם הקלאס למודאל כללי יותר */
          position: fixed; inset: 0;
          background: rgba(68,32,99,.4);
          backdrop-filter: blur(8px);
          display: flex; justify-content: center; align-items: center;
          z-index: 1000;
        }
        .modal-content { /* שינוי שם הקלאס למודאל כללי יותר */
          background: #fff; padding: 2rem; border-radius: 20px;
          max-width: 90%; max-height: 90%; overflow-y: auto; position: relative;
        }
        .modal-close-button { /* שינוי שם הקלאס למודאל כללי יותר */
          position: absolute; top: 15px; right: 15px;
          background: rgba(68,32,99,.1); border: none; border-radius: 50%;
          width: 40px; height: 40px; font-size: 16px; cursor: pointer;
        }
      `}</style>

      <div className="jobpage-root">
        <div className="jobpage-header">
          <div className="jobpage-header-title-box">
            <h1 className="jobpage-title">לוח משרות לבוגרות DiversTech</h1>
            <p className="jobpage-subtitle">מצאי את המשרה הבאה שלך במקום אחד</p>
          </div>

          <div className="jobpage-buttons">
            {/* ** כפתור "התאם לי משרות" יפתח את המודאל החדש ** */}
            <button onClick={() => setShowResumeMatchModal(true)} className="suggest-cv-button">
              <Sparkles size={18} color="white" />
              <span>התאם לי משרות</span>
            </button>

            <button onClick={() => setShowSavedJobs(!showSavedJobs)} className="saved-jobs-button">
              <Bookmark size={20} color="white" />
              <span>משרות שמורות</span>
              {savedJobs.length > 0 && (
                <span className="saved-jobs-count">{savedJobs.length}</span>
              )}
            </button>
          </div>
        </div>
        <div className="jobpage-main">
          
          <div className="jobpage-filters">
            {/* JobFilters יסנן את המשרות המוצגות כרגע */}
            <JobFilters 
              jobs={showingSuggestedJobs ? suggestedJobs : allFetchedJobs} 
              onSearchResults={setFilteredJobs} 
            />
          </div>

          <div className="jobpage-jobs-count-container">
            <div className="jobpage-jobs-count-label">
              <div className="jobpage-jobs-count-accent" />
              <h2 className="jobpage-jobs-count-title">
                {showingSuggestedJobs ? 'משרות מומלצות עבורך' : 'משרות זמינות'}
              </h2>
            </div>
            <div className="jobpage-jobs-count-number">{filteredJobs.length} משרות נמצאו</div>
          </div>

          {/* כפתור לניקוי המשרות המותאמות וחזרה למצב רגיל */}
          {showingSuggestedJobs && (
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <button 
                      onClick={handleClearSuggestions}
                      style={{
                          backgroundColor: '#442063',
                          color: 'white',
                          padding: '0.6rem 1.2rem',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: 'bold',
                          transition: 'background-color 0.3s ease'
                      }}
                  >
                      הצג את כל המשרות
                  </button>
              </div>
          )}

          {isLoading && !showingSuggestedJobs && <p>טוען משרות...</p>} {/* הצג טעינה רק אם לא מציגים מותאמות */}
          <div className="jobpage-jobs-grid">
            {filteredJobs.map((job, index) => (
              <div
                key={job.id}
                className="jobpage-jobcard-wrapper"
                style={{ animationDelay: `${Math.min(index * 0.1, 1)}s` }}
              >
                {/* ** העברת ה-props החסרים ל-JobCard ** */}
                <JobCard 
                  job={job} 
                  onDetailsClick={handleJobCardDetailsClick} 
                  onUploadCV={handleJobCardUploadCV} 
                />
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && !isLoading && (
            <div className="jobpage-empty-state">
              <div className="jobpage-empty-icon">🔍</div>
              <h3 className="jobpage-empty-title">לא נמצאו משרות</h3>
              <p className="jobpage-empty-text">נסי לשנות את קריטריוני החיפוש או הסינון</p>
            </div>
          )}

          {/* פאג'ינציה - תופיע רק אם לא מציגים משרות מותאמות */}
          {!showingSuggestedJobs && (
            <div className="jobpage-pagination">
              <button
                className="pagination-btn"
                onClick={() => setPage((p) => Math.max(p - 1, 0))}
                disabled={page === 0}
              >
                הקודם
              </button>
              <span>{page + 1}</span>
              <button
                className="pagination-btn"
                onClick={() => hasNext && setPage((p) => p + 1)}
                disabled={!hasNext}
              >
                הבא
              </button>
            </div>
          )}
        </div>

        {showSavedJobs && (
          <div className="modal-overlay"> {/* שינוי קלאס */}
            <div className="modal-content"> {/* שינוי קלאס */}
              <button
                onClick={() => setShowSavedJobs(false)}
                className="modal-close-button" 
                aria-label="סגור"
              >
                &times;
              </button>
              <SavedJobsPage />
            </div>
          </div>
        )}

        {/* ** מודאל התאמת קורות חיים ** */}
        {showResumeMatchModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <ResumeMatchModal 
                onClose={() => setShowResumeMatchModal(false)}
                onJobsSuggested={handleJobsSuggested}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default JobPage;
