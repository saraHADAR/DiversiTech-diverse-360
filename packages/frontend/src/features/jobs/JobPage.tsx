import React, { useState, useEffect } from "react";
import { useGetAllJobsQuery } from "./jobsApi";
import JobCard from "./components/JobCards/JobCard";
import JobFilters from "./components/JobFilters";
import { Job } from "../../types/jobsTypes";


const JobPage: React.FC = () => {
  const { data: allJobs = [] } = useGetAllJobsQuery();
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);

  useEffect(() => {
    setFilteredJobs(allJobs);
  }, [allJobs]);

  const handleDetailsClick = (job: Job) => {
    console.log("לחיצה על פרטים:", job);
    // כאן את יכולה לפתוח מודאל או לעבור לעמוד משרה
  };

  const handleUploadCV = (job: Job, file: File) => {
    console.log("העלאת קו״ח:", file, "למשרה:", job.title);
    // שלחי את הקובץ לשרת
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1 style={{ direction: "rtl" ,color: "var(--color-primary)"}}>לוח משרות לבוגרות DiversTech</h1>

       <JobFilters jobs={allJobs} onSearchResults={setFilteredJobs} /> 

      {filteredJobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onDetailsClick={handleDetailsClick}
          onUploadCV={handleUploadCV}
          />
      ))}
    </div>
  );
};

export default JobPage;




