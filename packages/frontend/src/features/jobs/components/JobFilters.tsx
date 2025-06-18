
import React, { useEffect, useState } from "react"
import { Job } from "../../../types/jobsTypes"

interface SearchBarProps {
  jobs: Job[];
  onSearchResults: (results: Job[]) => void
}

const SearchBar: React.FC<SearchBarProps> = ({ jobs, onSearchResults }) => {
  const [notFound, setNotFound] = useState(false)
  const [userSearch, setUserSearch] = useState("")
  const [field, setField] = useState("");
  const [jobType, setJobType] = useState("")
  const [location, setLocation] = useState("");
  const [dateFrom, setDateFrom] = useState("");

  useEffect(() => {
    const normalizedTerm = userSearch.trim().toLowerCase()

    let filtered = [...jobs]

    if (normalizedTerm) {
      filtered = filtered.filter((job) =>
        job.title.toLowerCase().includes(normalizedTerm)
      );
    }

    if (field) {
      filtered = filtered.filter((job) => job.description.includes(field))
    }

    if (jobType) {
      filtered = filtered.filter((job) => job.requirements.includes(jobType))
    }

    if (location) {
      filtered = filtered.filter((job) => job.location === location)
    }

    if (dateFrom) {
      filtered = filtered.filter(
        (job) => new Date(job.createdAt) >= new Date(dateFrom)
      );
    }

    onSearchResults(filtered)
    setNotFound(filtered.length === 0)
  })

  return (
    <div style={{  marginBottom: "1.5rem" }}>
      {/* שורת החיפוש */}
      <input
        type="text"
        placeholder="חיפוש לפי שם משרה"
        value={userSearch}
        onChange={(e) => setUserSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "40%",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />
      {notFound && (
        <p style={{ color: "red", marginTop: "8px" }}>
          לא נמצאו משרות התואמות לחיפוש.
        </p>
      )}

      {/* אופציות לסינון */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "1rem" }}>
        {/* תחום */}
        <select
          value={field}
          onChange={(e) => setField(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px", minWidth: "150px" }}
        >
          <option value="">בחר תחום</option>
          <option value="פיתוח">פיתוח</option>
          <option value="עיצוב">עיצוב</option>
          <option value="שיווק">שיווק</option>
        </select>

        {/* סוג משרה */}
        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px", minWidth: "150px" }}
        >
          <option value="">בחר סוג משרה</option>
          <option value="מלאה">משרה מלאה</option>
          <option value="חלקית">משרה חלקית</option>
          <option value="פרילנס">פרילנס</option>
        </select>

        {/* מיקום */}
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px", minWidth: "150px" }}
        >
          <option value="">בחר מיקום</option>
          {Array.from(new Set(jobs.map((job) => job.location))).map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        {/* תאריך */}
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px", minWidth: "170px" }}
        />
      </div>
    </div>
  );
};

export default SearchBar;
