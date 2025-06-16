import { useGetAllCoursesQuery } from "./coursesApi"

const CoursesPage = () => {
  const { data: AllCourses } = useGetAllCoursesQuery()
  console.log(AllCourses);
  return (
    <>
      <div>
        קורסים
      </div>
    </>
  )
}

export default CoursesPage
