
import React from 'react'
import { Job } from '../../../types/jobsTypes' // ודאי שהנתיב נכון לפי הפרויקט שלך

interface JobCardProps {
  job: Job
}

const JobCard = ({ job }: JobCardProps) => {
  const styles = {
    card: {
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "12px 0",
      backgroundColor: "#f9f9f9",
      direction: "rtl" as const,
      fontFamily: "sans-serif",
      position: "relative" as const,
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      margin: 0,
      fontSize: "20px",
      color: "#333",
    },
    description: {
      margin: "4px 0",
      fontStyle: "italic",
    },
  }

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.title}>{job.title}</h3>
      </div>
      <p style={styles.description}>{job.description}</p>
      <p>מיקום: {job.location}</p>
      <p>דרישות: {job.requirements}</p>
      <p>נוצר בתאריך: {new Date(job.createdAt).toLocaleDateString()}</p>
      <p>סטטוס: {job.isActive ? "פעיל" : "לא פעיל"}</p>
    </div>
  )
}


export default JobCard
