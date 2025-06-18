import { useParams } from "react-router-dom";
import { useGetJobByIdQuery } from "../jobsApi";

const JobDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { data: job, error, isLoading } = useGetJobByIdQuery(id ?? "");

  if (isLoading) return <div>טוען...</div>;
  if (error) return <div>שגיאה בשליפת משרה</div>;
  if (!job) return <div>לא נמצאה משרה</div>;

  return (
    <div>
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <p>{job.requirements}</p>
      <button>הגש מועמדות</button>
    </div>
  );
};

export default JobDetails;