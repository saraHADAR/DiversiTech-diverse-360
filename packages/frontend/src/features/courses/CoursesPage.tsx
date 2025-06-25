import { useState } from "react";
import CourseCard from "./components/CourseCard";
import { useGetAllCoursesQuery } from "./coursesApi";
import { Course, OPTIONS } from "../../types/coursesTypes";
import {
  Button,
  CircularProgress,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const CoursesPage = () => {
  const { data: AllCourses, isLoading } = useGetAllCoursesQuery();
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<Array<Course>>([]);
  const [status, setStatus] = useState<OPTIONS>({ status: "ALL" });
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLecturers, setSelectedLecturers] = useState<string[]>([]);
  const [sortByDate, setSortByDate] = useState<string>("");

  const handleChange = (forSearch: string): void => {
    setQuery(forSearch);
  };

  const handleSearch = () => {
    const searchWords = query.trim().toLowerCase().split(" ");

    const filtered = AllCourses?.filter((item) =>
      searchWords.some(
        (word) =>
          item.title.toLowerCase().includes(word) ||
          item.description?.toLowerCase().includes(word) ||
          item.subject.toLowerCase().includes(word)

      )
    );
    setResults(filtered ?? []);
    setStatus({ status: "SEARCH" });
  };

  const handleReset = () => {
    setStatus({ status: "ALL" });
    setSelectedCategories([]);
    setSelectedLecturers([]);
    setSortByDate("");
    setQuery("");
  };

  const applyFilters = (
    categories: string[],
    lecturers: string[],
    date: string
  ) => {
    let filtered = AllCourses ?? [];
    if (query) {
      filtered = filtered.filter((course) =>
        course.title.toLowerCase().includes(query.toLowerCase())
      );
    }
    if (categories.length > 0) {
      filtered = filtered.filter((course) =>
        categories.includes(course.subject)
      );
    }
    if (lecturers.length > 0) {
      filtered = filtered.filter((course) =>
        lecturers.includes(course.lecturer)
      );
    }
    if (date) {
      filtered = filtered.filter(
        (course) => new Date(course.uploadedAt) >= new Date(date)
      );
    }

    setResults(filtered);
    setStatus({ status: "SEARCH" });
  };

  if (isLoading) {
    return <CircularProgress color="success" />;
  }

  return (
    <div style={{ direction: "rtl" }}>
      {/* שורת חיפוש בראש העמוד */}
      <div style={{ display: "flex", gap: "0.5rem", padding: "1rem", alignItems: "center", justifyContent: "center", }}>
        <Button onClick={handleSearch} variant="outlined" color="success">
          <SearchIcon sx={{ marginLeft: "0.5vw" }} /> חיפוש</Button>
        <TextField type="text" value={query} placeholder="חפש קורס לפי מילת מפתח..."
          onChange={(e) => handleChange(e.target.value)} sx={{ width: "50%" }} />
        <Button onClick={handleReset} variant="outlined" color="success">
          <RestartAltIcon sx={{ marginLeft: "0.5vw" }} /> אפס</Button>
      </div>


 <div style={{ textAlign: "center", paddingTop: "1rem" }}>
  <h1 style={{ marginBottom: "0.5rem" }}>ספריית קורסים והדרכות</h1> {/* Header */}
  <h3 style={{ color: "#666", fontWeight: "normal" }}>
    לימוד עצמאי, מתי שנח לך{/* Subtitle */}
  </h3>
</div>
      {/* תוכן עמוד: סינון בצד שמאל, קורסים בצד ימין */}
      <div style={{ display: "flex", flexDirection: "row", width: "100%" }}>
        {/* צד שמאל - פאנל סינון */}
        <div style={{ width: "20%", padding: "1rem", boxSizing: "border-box", marginTop: "2vh" }}>
          {/* סינון לפי נושא */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <p style={{ fontWeight: "bold", margin: 0 }}>סינון לפי נושא</p>
            </AccordionSummary>
            <AccordionDetails
              style={{ display: "flex", flexDirection: "column", gap: "0.5rem", }}
            >
              {Array.from(new Set(AllCourses?.map((c) => c.subject))).map(
                (category) => (
                  <label key={category} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => {
                        const newSelection = selectedCategories.includes(category)
                          ? selectedCategories.filter((c) => c !== category)
                          : [...selectedCategories, category];
                        setSelectedCategories(newSelection);
                        applyFilters(newSelection, selectedLecturers, sortByDate);
                      }}
                    />
                    {category}
                  </label>
                )
              )}
            </AccordionDetails>
          </Accordion>

          {/* סינון לפי מרצה */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <p style={{ fontWeight: "bold", margin: 0 }}>סינון לפי מרצה</p>
            </AccordionSummary>
            <AccordionDetails
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {Array.from(new Set(AllCourses?.map((c) => c.lecturer))).map(
                (lecturer) => (
                  <label key={lecturer} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <input
                      type="checkbox"
                      checked={selectedLecturers.includes(lecturer)}
                      onChange={() => {
                        const newSelection = selectedLecturers.includes(lecturer)
                          ? selectedLecturers.filter((l) => l !== lecturer)
                          : [...selectedLecturers, lecturer];
                        setSelectedLecturers(newSelection);
                        applyFilters(selectedCategories, newSelection, sortByDate);
                      }}
                    />
                    {lecturer}
                  </label>
                )
              )}
            </AccordionDetails>
          </Accordion>

          {/* סינון לפי תאריך */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <p style={{ fontWeight: "bold", margin: 0 }}>סינון לפי תאריך</p>
            </AccordionSummary>
            <AccordionDetails
              style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
            >
              <TextField
                label="הצג קורסים מתאריך זה"
                type="date"
                InputLabelProps={{ shrink: true }}
                fullWidth
                value={sortByDate}
                onChange={(e) => {
                  const selectedDate = e.target.value;
                  setSortByDate(selectedDate);
                  applyFilters(selectedCategories, selectedLecturers, selectedDate);
                }}
              />
            </AccordionDetails>
          </Accordion>

          <button 
          style={{width: "80%"}}
            onClick={() => {
              setSelectedLecturers([]);
              setSelectedCategories([]);
              setSortByDate("");
              applyFilters([], [], "");
            }}
          >
            איפוס
          </button>
        </div>

        {/* צד ימין - קורסים */}
        <div style={{ width: "85%", padding: "1rem", boxSizing: "border-box", display: "block", textAlign: "center" }} >
          {status.status === "ALL"
            ? AllCourses?.map((course) => (
              <div key={course.id} style={{ marginBottom: "1rem" }}>
                <CourseCard course={course} />
              </div>
            ))
            : results.length > 0
              ? results.map((course) => (
                <div key={course.id} style={{ marginBottom: "1rem" }}>
                  <CourseCard course={course} />
                </div>
              ))
              : (
                <p style={{ textAlign: "center", marginTop: "20px" }}>
                  לא נמצאו קורסים התואמים לחיפוש.
                </p>
              )}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;