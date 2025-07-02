import React from "react";
import { Stack, Box, Typography, Divider } from "@mui/material";
import { EmojiObjects, Code, Work, Groups } from "@mui/icons-material";
import "../../globalComponents/ui/global.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const aboutTheme = createTheme({
  palette: {
    text: {
      primary: "#18181b",
    },
  },
});

const AboutPage: React.FC = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundImage: "url('/images/about.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        marginTop: "-80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        paddingTop: "120px",
        paddingRight: "60px",
        direction: "rtl",
      }}
    >
      <Stack className="about-page" style={{ width: "100%", maxWidth: 800, textAlign: "right" }}>
        <Typography variant="h4" className="about-title">
          על DiversiTech טכנולוגיה
        </Typography>

        <br />

        <Typography variant="body1" className="about-paragraph" component="div">
          <b>DiversiTech Technology</b> היא חברת טכנולוגיה חברתית פורצת דרך, הפועלת לקידום ג'וניורים בתעשיית ההייטק בישראל.
          <br />
          החברה משלבת בין פיתוח מערכות טכנולוגיות מתקדמות לבין הכשרה מקצועית ואיכותית.
          <br />
          DiversiTech הוקמה מתוך מטרה אחת ברורה:
          <br />
          <span style={{ fontSize: "1.1rem" }}>
            DiversiTech הוקמה מתוך מטרה אחת ברורה: לפתוח שער לעולם ההייטק עבור כל מי שיש לו את היכולת –
            <br />
            <b>באמצעות ניסיון מעשי ושיתופי פעולה פורצי דרך עם האקוסיסטם.</b>
          </span>
        </Typography>

        <br />

        <Divider />
        <br />

        <Typography variant="h5" className="about-subtitle">
          מה אנחנו עושים?
        </Typography>

        <Stack spacing={2}>
          <Box className="about-item">
            <Code className="about-icon" />
            <Typography variant="body1" className="about-paragraph">
              <strong>פיתוח מערכות תוכנה –</strong> בית תוכנה מקצועי המבוסס על קבוצות פיתוח של מתמחים בהובלת אנשי תעשייה, המספק פתרונות ליזמים, עמותות ועסקים.
            </Typography>
          </Box>

          <Box className="about-item">
            <EmojiObjects className="about-icon" />
            <Typography variant="body1" className="about-paragraph">
              <strong>הכשרה מקצועית –</strong> מסלולים מעשיים בשיתוף חברות מובילות כמו AppsFlyer, eToro, Red Hat, Amdocs ועוד.
            </Typography>
          </Box>

          <Box className="about-item">
            <Work className="about-icon" />
            <Typography variant="body1" className="about-paragraph">
              <strong>השמה וקליטה לעבודה –</strong> ליווי לאחר ההכשרה: ראיונות, קורות חיים, ושיבוץ בעבודה איכותית.
            </Typography>
          </Box>

          <Box className="about-item">
            <Groups className="about-icon" />
            <Typography variant="body1" className="about-paragraph">
              <strong>שיתופי פעולה –</strong> מאות בוגרים השתלבו בתעשייה בזכות שותפויות עם הממשלה, אקדמיה, ותעשייה ביטחונית.
            </Typography>
          </Box>
        </Stack>

        <br />

        <Divider />
        <br />

        <Typography variant="h5" className="about-subtitle">
          החזון שלנו
        </Typography>

        <Typography variant="body1" className="about-paragraph" component="div">
          <span style={{ fontSize: "1.1rem" }}>
            להוכיח שעם הדרכה נכונה, ליווי מקצועי ושותפים שמאמינים –{" "}
            <b>השמים הם לא הגבול.</b>
            <br />
            ב-DiversiTech אנחנו לא רק מכשירים –{" "}
            <b>אנחנו מאמינים, מלווים, ומשנים מציאות.</b>
          </span>
        </Typography>
      </Stack>
    </div>
  );
};

export default AboutPage;
