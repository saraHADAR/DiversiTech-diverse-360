import JobCard from "./components/jobCard";
import { useGetAllJobsQuery } from "./jobsApi";

const JobPage = () => {
  const { data: allJobs } = useGetAllJobsQuery();

  return (
    <div>
      {allJobs?.map((job) => (
        <div key={job.id}>
          <JobCard job={job} />
        </div>
      ))}
    </div>
  );
};


export default JobPage;