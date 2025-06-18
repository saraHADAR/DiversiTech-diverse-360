import { useState } from "react";
import CourseCard from "./components/CourseCard";
import { useGetAllCoursesQuery } from "./coursesApi"
import { Course, OPTIONS } from "./coursesTypes";
import { Button, CircularProgress, TextField } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
const CoursesPage = () => {

  const { data: AllCourses, isLoading } = useGetAllCoursesQuery()
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<Array<Course>>([]);
  const [status, setStatus] = useState<OPTIONS>({ status: "ALL" })
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortByDate, setSortByDate] = useState<string>("");
  const handleChange = (forSearch: string): void => {
    setQuery(forSearch)
  }
  const handleSearch = () => {
    const searchWords = query.trim().toLowerCase().split(" ");
    const filtered = AllCourses?.filter(item =>
      searchWords.some(word =>
        item.title.toLowerCase().includes(word) ||
        item.description?.toLowerCase().includes(word) ||
        item.subject.toLowerCase().includes(word)
      )
    );
    setResults(filtered ?? []);
    setStatus({ status: "SEARCH" })
  }
  const handleReset = () => {
    setStatus({ status: "ALL" })
    setSelectedCategory(null);
    setSortByDate("");
  }
  if (isLoading) {
    return <CircularProgress sx={{color: "pink"}}/>
  }
  return (
    <>
      <div>
        <div style={{ width: "100%", direction: "rtl" }}>
          <div style={{ display: "flex", width: "60%", justifyContent: "space-between" }}>
            <Button onClick={handleSearch} variant="outlined" color="success"> {< SearchIcon sx={{ marginLeft: "1vw" }} />}    חיפוש    </Button>
            <TextField type="text" sx={{ width: "60%" }} placeholder="חפש קורס לפי מילת מפתח..." onChange={(e) => handleChange(e.target.value)}></TextField>
            <Button onClick={handleReset} variant="outlined" color="success" > {<RestartAltIcon sx={{ marginLeft: "1vw" }} />}   אפס</Button>

          </div>
          {/* סינון לפי קטגוריה */}
          <div style={{ marginTop: "20px", direction: "rtl" }}>
            <p style={{ fontWeight: "bold" }}>סינון לפי קטגוריה:</p>
            {Array.from(new Set(AllCourses?.map(c => c.subject))).map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "contained" : "outlined"}
                color="success"
                onClick={() => {
                  setSelectedCategory(category);
                  const filtered = AllCourses?.filter(course => course.subject === category);
                  setResults(filtered ?? []);
                  setStatus({ status: "SEARCH" });
                }}
                sx={{ margin: "5px" }}
              >
                {category}
              </Button>
            ))}
          </div>
          {/* סינון לפי תאריך מסוים */}
          <div style={{ marginTop: "10px", direction: "rtl" }}>
            <TextField
              label="הצג קורסים מתאריך זה"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={sortByDate ? sortByDate : ""}
              onChange={(e) => {
                const selectedDate = e.target.value;
                setSortByDate(selectedDate);

                const baseList = selectedCategory
                  ? AllCourses?.filter(c => c.subject === selectedCategory)
                  : AllCourses;

                const filtered = baseList?.filter(course =>
                  new Date(course.uploadedAt) >= new Date(selectedDate)
                );

                setResults(filtered ?? []);
                setStatus({ status: "SEARCH" });
              }}
            />
          </div>
        </div>
        {
          status.status === "ALL" ? (
            AllCourses?.map(course => (
              <div key={course.id}>
                <CourseCard course={course} />
              </div>
            ))
          ) : results.length > 0 ? (
            results.map(course => (
              <div key={course.id}>
                <CourseCard course={course} />
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", marginTop: "20px" }}>
              לא נמצאו קורסים התואמים לחיפוש.
            </p>
          )
        }
      </div>
    </>
  )
}

export default CoursesPage
