
import { useGetAllForumsQuery } from "../fourmApi";
import ForumCard from "./ForumCard";

const DisplayAllForums=()=>{
  console.log('Calling fetch to:', "http://localhost:3001/api/forums");
  const { data: forums, isLoading, error } = useGetAllForumsQuery();
  if (isLoading) return <p>טוען פורומים...</p>;
  if (error) return <p>שגיאה בטעינת פורומים</p>;

  return<>
    <div>
      <h2>כל הפורומים:</h2>
      {forums?.map((forum) => (
        <ForumCard key={forum.id} forum={forum} />
      ))}

    </div>
</>
}
export default DisplayAllForums
 

