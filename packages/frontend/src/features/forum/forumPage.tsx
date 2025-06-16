import { useState } from "react";
import AddForum from "./components/AddForum";

export default function ForumPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowModal(true)}>צור פורום חדש</button>

      {showModal && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <button style={closeButtonStyle} onClick={() => setShowModal(false)}>
              סגור ✖
            </button>
            <AddForum />
          </div>
        </div>
      )}
    </>
  );
}

// סגנונות בסיסיים – אפשר להחליף ב־Tailwind או CSS Modules
const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0, left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
  backgroundColor: "#fff",
  padding: "2rem",
  borderRadius: "10px",
  minWidth: "400px",
  position: "relative",
};

const closeButtonStyle: React.CSSProperties = {
  position: "absolute",
  top: "0.5rem",
  right: "0.5rem",
  background: "none",
  border: "none",
  fontSize: "1.2rem",
  cursor: "pointer",
};
