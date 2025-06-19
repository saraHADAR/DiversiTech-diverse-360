
import React, { useState, useEffect } from "react";
import { useGetAllJobsQuery } from "./jobsApi";
import JobCard from "./components/jobCard";
import JobFilters from "./components/JobFilters";
import { Job } from "../../types/jobsTypes";

const JobPage: React.FC = () => {
  const { data: allJobs = [] } = useGetAllJobsQuery();
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);

  useEffect(() => {
    setFilteredJobs(allJobs);
  }, [allJobs]);

  return (
    <div style={{ padding: "1rem" }}>
      <h1 style={{ direction: "rtl" ,color: "var(--color-primary)"}}>לוח משרות לבוגרות DiversTech</h1>

      <JobFilters jobs={allJobs} onSearchResults={setFilteredJobs} />

      {filteredJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default JobPage;
