import { useState, useEffect, useCallback } from "react";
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
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const CoursesPage = () => {
  const { data: AllCourses, isLoading } = useGetAllCoursesQuery();
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<Array<Course>>([]);
  const [status, setStatus] = useState<OPTIONS>({ status: "ALL" });
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLecturers, setSelectedLecturers] = useState<string[]>([]);
  const [sortByDate, setSortByDate] = useState<string>("");
  const [hoveredFilter, setHoveredFilter] = useState<string | null>(null);

  const getFilterLabelStyle = (id: string): React.CSSProperties => ({
    padding: "6px 10px",
    borderRadius: "8px",
    transition: "background-color 0.3s, color 0.3s",
    cursor: "pointer",
    display: "inline-block",
    backgroundColor: hoveredFilter === id ? "#f9f9f9" : "transparent",
    color: hoveredFilter === id ? "black" : "inherit",
  });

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

  const applyFilters = useCallback(
    (categories: string[], lecturers: string[], date: string) => {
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
    },
    [AllCourses, query]
  );

  useEffect(() => {
    if (status.status !== "ALL") {
      applyFilters(selectedCategories, selectedLecturers, sortByDate);
    }
  }, [applyFilters, selectedCategories, selectedLecturers, sortByDate, status.status]);

  if (isLoading) {
    return <CircularProgress color="success" />;
  }

  const coursesToShow = status.status === "ALL" ? AllCourses : results;

  return (
    <div style={{ direction: "rtl" }}>
      {/* כותרת + חיפוש */}
      <div
        style={{
          backgroundImage: 'url("/images/home.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "2rem 1rem",
          borderBottom: "4px solid #ccc",
          height: "50vh",
          marginTop: "-80px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1rem" }}>
   <h1 style={{ textAlign: "center", color: "white", marginTop: "110px", fontSize: "2rem" }}>            ספריית קורסים והדרכות
          </h1>
          <h3 style={{ color: "white", fontWeight: "normal" }}>
            לימוד עצמאי, מתי שנח לך
          </h3>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "1rem",
            marginTop: "10vh",
          }}
        >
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
          <button
            onClick={handleSearch}
            style={{
              borderRadius: "30px",
              padding: "0.5rem 2rem",
              backgroundColor: "#e0e0e0",
              color: "black",
            }}
          >
            חיפוש
          </button>
          <button
            onClick={handleReset}
            style={{
              borderRadius: "30px",
              padding: "0.5rem 2rem",
              backgroundColor: "#e0e0e0",
              color: "black",
            }}
          >
            אפס
          </button>
        </div>
      </div>

      {/* סינון + כרטיסים */}
      <div style={{ display: "flex", flexDirection: "row", width: "100%" }}>
        {/* פילטרים */}
        <div
          style={{
            width: "20%",
            padding: "1rem",
            paddingTop: "7vh",
            backgroundColor: "rgb(243, 243, 243)",
          }}
        >
          {["נושא", "מרצה", "תאריך"].map((filterType, index) => (
            <Accordion key={index}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  "&:hover": {
                    background: "#442063",
                    color: "white",
                    transition: "0.3s",
                    borderRadius: "4px",
                  },
                }}
              >
                <p style={{ fontWeight: "bold", margin: 0 }}>{`סינון לפי ${filterType}`}</p>
              </AccordionSummary>
              <AccordionDetails
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                  textAlign: "right",
                }}
              >
                {filterType === "נושא" &&
                  Array.from(new Set(AllCourses?.map((c) => c.subject))).map(
                    (category) => (
                      <label
                        key={category}
                        style={getFilterLabelStyle(category)}
                        onMouseEnter={() => setHoveredFilter(category)}
                        onMouseLeave={() => setHoveredFilter(null)}
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => {
                            const newSelection = selectedCategories.includes(category)
                              ? selectedCategories.filter((c) => c !== category)
                              : [...selectedCategories, category];
                            setSelectedCategories(newSelection);
                            setStatus({ status: "SEARCH" });
                          }}
                          style={{ marginLeft: "6px" }}
                        />
                        {category}
                      </label>
                    )
                  )}

                {filterType === "מרצה" &&
                  Array.from(new Set(AllCourses?.map((c) => c.lecturer))).map(
                    (lecturer) => (
                      <label
                        key={lecturer}
                        style={getFilterLabelStyle(lecturer)}
                        onMouseEnter={() => setHoveredFilter(lecturer)}
                        onMouseLeave={() => setHoveredFilter(null)}
                      >
                        <input
                          type="checkbox"
                          checked={selectedLecturers.includes(lecturer)}
                          onChange={() => {
                            const newSelection = selectedLecturers.includes(lecturer)
                              ? selectedLecturers.filter((l) => l !== lecturer)
                              : [...selectedLecturers, lecturer];
                            setSelectedLecturers(newSelection);
                            setStatus({ status: "SEARCH" });
                          }}
                          style={{ marginLeft: "6px" }}
                        />
                        {lecturer}
                      </label>
                    )
                  )}

                {filterType === "תאריך" && (
                  <TextField
                    label="הצג קורסים מתאריך זה"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    value={sortByDate}
                    onChange={(e) => {
                      setSortByDate(e.target.value);
                      setStatus({ status: "SEARCH" });
                    }}
                  />
                )}
              </AccordionDetails>
            </Accordion>
          ))}

          <Button
            fullWidth
            onClick={() => {
              setSelectedLecturers([]);
              setSelectedCategories([]);
              setSortByDate("");
              setStatus({ status: "ALL" });
            }}
            sx={{
              marginTop: "0.5rem",
              backgroundColor: "#442063",
              transition: "all 0.3s ease",
              border: "1px solid blue",
              borderRadius: "8px",
              padding: "7px 16px",
              color: "white",
              "&:hover": {
                background: "white",
                color: "#442063",
              },
            }}
          >
            איפוס
          </Button>
        </div>

        {/* תצוגת קורסים */}
        <div
          style={{
            width: "75%",
            padding: "1rem",
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            marginBottom: "20vh",
          }}
        >
          {(!coursesToShow || coursesToShow.length === 0) ? (
            <p style={{ textAlign: "center", marginTop: "20px" }}>
              לא נמצאו קורסים התואמים לחיפוש.
            </p>
          ) : (
            coursesToShow.map((course) => (
              <div key={course.id} style={{ marginBottom: "1.5rem" }}>
                <CourseCard course={course} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
