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
      {/* שורת חיפוש עם רקע תמונה */}
      <div
        style={{
          backgroundImage: 'url("/images/code.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "2rem 1rem",
          borderBottom: "4px solid #ccc",
          height:"50vh"
        }}
      >
        {/* כותרת כללית */}
        <div style={{ textAlign: "center", marginBottom: "1rem" }}>
          <h1 style={{ marginBottom: "0.5rem", color: "white" }}>ספריית קורסים והדרכות</h1>
          <h3 style={{ color: "white", fontWeight: "normal" }}>
            לימוד עצמאי, מתי שנח לך
          </h3>
        </div>

        {/* שורת חיפוש */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" , marginTop:"10vh"}}>
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "30px",
              display: "flex",
              alignItems: "center",
              padding: "0.2rem 1rem",
              width: "50%",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            }}
          >
            <SearchIcon style={{ color: "#888", marginLeft: "0.5rem" }} />
            <TextField
              type="text"
              value={query}
              placeholder="חפש קורס לפי מילת מפתח..."
              onChange={(e) => handleChange(e.target.value)}
              variant="standard"
              fullWidth
              InputProps={{ disableUnderline: true }}
             
            />
          </div>
          <Button
            variant="contained"
            
            onClick={handleSearch}
              sx={{ borderRadius: "30px", padding: "0.5rem 2rem", backgroundColor: "blue" }}
          >
            חיפוש
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleReset}
            sx={{ borderRadius: "30px", padding: "0.5rem 2rem", backgroundColor: "blue" }}
          >
            אפס
          </Button>
        </div>
      </div>

      {/* גוף העמוד: סינון וקורסים */}
      <div style={{ display: "flex", flexDirection: "row", width: "100%" }}>
        {/* צד שמאל – סינון */}
        <div style={{ width: "20%", padding: "1rem", boxSizing: "border-box", marginTop: "2vh" }}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <p style={{ fontWeight: "bold", margin: 0 }}>סינון לפי נושא</p>
            </AccordionSummary>
            <AccordionDetails style={{ display: "flex", flexDirection: "column", gap: "0.5rem", textAlign:"right" }}>
              {Array.from(new Set(AllCourses?.map((c) => c.subject))).map(
                (category) => (
                  <label key={category}>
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

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <p style={{ fontWeight: "bold", margin: 0 }}>סינון לפי מרצה</p>
            </AccordionSummary>
            <AccordionDetails style={{ display: "flex", flexDirection: "column", gap: "0.5rem",textAlign:"right"  }}>
              {Array.from(new Set(AllCourses?.map((c) => c.lecturer))).map(
                (lecturer) => (
                  <label key={lecturer}>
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

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <p style={{ fontWeight: "bold", margin: 0 }}>סינון לפי תאריך</p>
            </AccordionSummary>
            <AccordionDetails>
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

          <Button
            fullWidth
            onClick={() => {
              setSelectedLecturers([]);
              setSelectedCategories([]);
              setSortByDate("");
              applyFilters([], [], "");
            }}
            sx={{ marginTop: "1rem" }}
          >
            איפוס
          </Button>
        </div>

        {/* צד ימין – רשימת הקורסים */}
        <div style={{ width: "75%", padding: "1rem", display: "flex", justifyContent: "space-around", flexWrap: "wrap"  }}>
          {status.status === "ALL"
            ? AllCourses?.map((course) => (
                <div key={course.id} style={{marginBottom: "18vh"}}>
                  <CourseCard course={course} />
                </div>
              ))
            : results.length > 0
              ? results.map((course) => (
                  <div key={course.id} style={{ marginBottom: "1rem" }}>
                    <CourseCard course={course} />
                  </div>
                ))
              : <p style={{ textAlign: "center", marginTop: "20px" }}>לא נמצאו קורסים התואמים לחיפוש.</p>
          }
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
