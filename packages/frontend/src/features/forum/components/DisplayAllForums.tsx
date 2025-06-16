import { useGetAllForumsQuery } from "../fourmApi";

const DisplayAllForums=()=>{
  console.log('Calling fetch to:', "http://localhost:3001/api/forums");

  const { data: forums, isLoading, error } = useGetAllForumsQuery();
  if (isLoading) return <p>טוען פורומים...</p>;
  if (error) return <p>שגיאה בטעינת פורומים</p>;

  return<>
    <div>
      <h2>כל הפורומים:</h2>
      <ul>
        {forums?.map((forum) => (
          <li key={forum.id}>
            <h3>{forum.title}</h3>
            <h5>תיאור:{forum.description}</h5>
            <h5>נוצר ע"י{forum.created_by_user_id}</h5> 
            <h5>נוצר בתאריך{forum.created_at}</h5>
            <h5>עודכן בתאריך{forum.updated_at}</h5>
          </li>
        ))}
      </ul>
    </div>
</>
}
export default DisplayAllForums
 
