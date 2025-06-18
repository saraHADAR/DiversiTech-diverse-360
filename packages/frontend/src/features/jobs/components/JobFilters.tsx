
import React, { useEffect, useState } from "react"
import { Job } from "../jobsTypes"

interface SearchBarProps {
  jobs: Job[]
  onSearchResults: (results: Job[]) => void
}

const SearchBar: React.FC<SearchBarProps> = ({ jobs, onSearchResults }) => {
  const [notFound, setNotFound] = useState(false)
  const [userSearch, setUserSearch] = useState("")

  useEffect(() => {
    const normalizedTerm = userSearch.trim().toLowerCase()

    if (!normalizedTerm) {
      onSearchResults(jobs)
      setNotFound(false)
      return
    }

    const filtered = jobs.filter((job) =>
      job.title.toLowerCase().includes(normalizedTerm) ||
      (job.description?.toLowerCase().includes(normalizedTerm))
    )

    onSearchResults(filtered)
    setNotFound(filtered.length === 0)
  }, [userSearch, jobs])

  return (
    <div style={{ direction: "rtl", marginBottom: "1.5rem" }}>
      <input
        type="text"
        placeholder="חיפוש לפי שם משרה או תיאור..."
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
    </div>
  )
}

export default SearchBar
