import CourseCard from "./components/CourseCard";
import { useGetAllCoursesQuery } from "./coursesApi"

const CoursesPage = () => {
  const { data: AllCourses } = useGetAllCoursesQuery()
  console.log(AllCourses);
  return (
    <>
      <div>
        {
          AllCourses?.map(course=>(
            <div key={course.id}>
              <CourseCard course={course}/>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default CoursesPage
