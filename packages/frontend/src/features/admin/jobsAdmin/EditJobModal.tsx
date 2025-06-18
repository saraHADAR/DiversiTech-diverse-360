import React, { useState } from "react";
import { useUpdateJobMutation } from "./adminJobsApi";
import { FormValues } from "../../../schemas/jobsModel"; // תוודאי שזה המסלול
import { jobsModel } from "../../../schemas/jobsModel"; // תוודאי שיש לך את הטייפ הזה או תצרי אחד חדש

interface EditJobModalProps {
  job: jobsModel;
  onCancel: () => void;
  onSave: () => void;
}

const EditJobModal: React.FC<EditJobModalProps> = ({ job, onCancel, onSave }) => {
  const [title, setTitle] = useState(job.title);
  const [description, setDescription] = useState(job.description);
  const [location, setLocation] = useState(job.location);
  const [requirements, setRequirements] = useState(job.requirements);
  const [isActive, setIsActive] = useState(job.isActive);

  const [updateJob, { isLoading, error }] = useUpdateJobMutation();

  const handleSave = async () => {
    try {
      const updatedJob: Omit<FormValues, "createdAt"> = {
        title,
        description,
        location,
        requirements,
        isActive,
      };

      await updateJob({ id: job.id, jobData: updatedJob }).unwrap();
      onSave();
    } catch (e) {
      console.error("Error updating job:", e);
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginTop: 10 }}>
      <h3>עריכת משרה</h3>

      <div>
        <label>כותרת:</label>
        <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
      </div>

      <div>
        <label>תיאור:</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </div>

      <div>
        <label>מיקום:</label>
        <input type="text" value={location} onChange={e => setLocation(e.target.value)} />
      </div>

      <div>
        <label>דרישות:</label>
        <textarea value={requirements} onChange={e => setRequirements(e.target.value)} />
      </div>

      <div>
        <label>
          פעילה:
          <input
            type="checkbox"
            checked={isActive}
            onChange={e => setIsActive(e.target.checked)}
          />
        </label>
      </div>

      <div style={{ marginTop: 10 }}>
        <button onClick={handleSave} disabled={isLoading}>
          {isLoading ? "שומר..." : "שמור"}
        </button>
        <button onClick={onCancel} style={{ marginLeft: 10 }}>
          בטל
        </button>
      </div>

      {error && <p style={{ color: "red" }}>שגיאה בעדכון המשרה</p>}
    </div>
  );
};

export default EditJobModal;
