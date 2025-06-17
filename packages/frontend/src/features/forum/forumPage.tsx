import { useState } from "react";
import AddForum from "./components/AddForum";
import DisplayAllForums from "./components/DisplayAllForums";
import MessageInput from "./components/messageInput";
// export default function CreateForumPage() {
//   const [showForm, setShowForm] = useState(false);

//   return (
//     <div style={{ display: "flex", height: "100vh" }}>
     
//       <div style={{ flex: 2, padding: "1rem", backgroundColor: "#f9f9f9" }}>
//       {/* פה אמור להיות תוכן הצ'א הנוכחי */}
//        < MessageInput forumId={"id"} />

//       </div>
//       {/* אזור ימני – פורומים */}
//       <div
//         style={{
//           flex: 1,
//           padding: "1rem",
//           borderRight: "1px solid #ccc",
//           display: "flex",
//           flexDirection: "column",
//           gap: "1rem",
//           backgroundColor: "#fff",
//         }}
//       >
//         <DisplayAllForums />

//         <button
//           onClick={() => setShowForm((prev) => !prev)}
//           style={{
//             padding: "0.5rem",
//             backgroundColor: "#007bff",
//             color: "#fff",
//             border: "none",
//             borderRadius: "4px",
//             cursor: "pointer",
//           }}
//         >
//           {showForm ? "סגור טופס יצירה" : "צור פורום חדש"}
//         </button>

//         {showForm && (
//           <div
//             style={{
//               padding: "1rem",
//               border: "1px solid #ccc",
//               borderRadius: "6px",
//               backgroundColor: "#f2f2f2",
//             }}
//           >
//             <AddForum />
//           </div>
//         )}
        
//       </div>
        
//     </div>
    
//   );
// }

export default function CreateForumPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* צד שמאל – אזור הצ'אט */}
     <div
  style={{
    flex: 2,
    backgroundColor: "#f9f9f9",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  }}
>
        {/* כאן יופיעו ההודעות */}
         <div style={{ flex: 1, overflowY: "auto", padding: "1rem" }}>
          <p>תוכן שיחות כאן...</p>
        </div>
               
        {/* תיבת כתיבת הודעה בתחתית האזור */}
        <MessageInput forumId={"id"} />
        
</div>
      

      {/* צד ימין – פורומים */}
      <div
        style={{
          flex: 1,
          padding: "1rem",
          borderRight: "1px solid #ccc",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          backgroundColor: "#fff",
        }}
      >
        <DisplayAllForums />

        <button
          onClick={() => setShowForm((prev) => !prev)}
          style={{
            padding: "0.5rem",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {showForm ? "סגור טופס יצירה" : "צור פורום חדש"}
        </button>

        {showForm && (
          <div
            style={{
              padding: "1rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              backgroundColor: "#f2f2f2",
            }}
          >
            <AddForum />
          </div>
        )}
      </div>
    </div>
  );
}