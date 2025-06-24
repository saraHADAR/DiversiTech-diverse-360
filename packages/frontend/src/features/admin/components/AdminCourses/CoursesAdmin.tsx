import React, { useState, useCallback } from "react";
import { Course } from "../../../../types/coursesTypes";
import CreateCourseForm from "./CreateCourseForm";
import EditCourseForm from "./EditCourseForm";
import CoursesTable from "./CoursesTable";

import { Dialog, DialogTitle, DialogContent, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const CoursesAdmin: React.FC = () => {
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const handleEditCourse = useCallback((course: Course) => {
    setEditCourse(course);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>ניהול ספריית הקורסים</h2>

      {/* כפתור MUI */}
      <Button variant="contained" color="primary" onClick={() => setCreateOpen(true)} sx={{ mb: 2 }}>
        צור קורס חדש
      </Button>

      <CoursesTable onEdit={handleEditCourse} />

      <Dialog open={createOpen} onClose={() => setCreateOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          צור קורס חדש
          <IconButton
            aria-label="close"
            onClick={() => setCreateOpen(false)}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <CreateCourseForm />
        </DialogContent>
      </Dialog>

      <Dialog open={!!editCourse} onClose={() => setEditCourse(null)} fullWidth maxWidth="sm">
        <DialogTitle>
          ערוך קורס
          <IconButton
            aria-label="close"
            onClick={() => setEditCourse(null)}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {editCourse && (
            <EditCourseForm editCourse={editCourse} setEditCourse={setEditCourse} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CoursesAdmin;
