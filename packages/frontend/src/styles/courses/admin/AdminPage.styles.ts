export const linkBaseStyle = {
  fontWeight: 'normal',
  color: '#18181b',
  textShadow: 'none',
  padding: '0 18px',
  borderRadius: 8,
  background: 'none',
  transition: 'all 0.2s',
  textDecoration: 'none',
  cursor: 'pointer',
};

export const navStyle = {
  marginBottom: 40,
  display: 'flex',
  justifyContent: 'center',
  gap: 30,
  fontSize: 22,
};

// פונקציה שמחזירה סגנונות דינמיים בהתאם למצב הפעיל
export const getLinkStyle = (isActive: boolean) => ({
  ...linkBaseStyle,
  fontWeight: isActive ? 'bold' : 'normal',
  color: isActive ? '#442063' : '#18181b',
  textShadow: isActive ? '0 0 8px #44206399' : linkBaseStyle.textShadow,
  background: 'none',
  WebkitTextFillColor: isActive ? '#442063' : '#18181b',
});
