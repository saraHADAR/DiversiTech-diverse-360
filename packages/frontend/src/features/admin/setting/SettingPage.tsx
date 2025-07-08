
import { useState } from "react";
import * as React from 'react';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Card from '@mui/joy/Card';
import CardActions from '@mui/joy/CardActions';
import Chip from '@mui/joy/Chip';
import Divider from '@mui/joy/Divider';
import List from '@mui/joy/List';
import ListItem from '@mui/joy/ListItem';
import ListItemDecorator from '@mui/joy/ListItemDecorator';
import Typography from '@mui/joy/Typography';
import Check from '@mui/icons-material/Check';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

import { CheckCircle } from "lucide-react";
import { KeyboardArrowLeft } from "@mui/icons-material";
import Close from "@mui/icons-material/Close";



const SettingPage = () => {
    const settingsOptions = [
        { key: "notifications", label: "התראות" },
        { key: "security", label: "אבטחה" },
        { key: "ai", label: "AI" },
    ];

    const handleAIforUser = (typeOfAi: string) => {
        localStorage.setItem('UserAI', typeOfAi)
    }
    const handleAIforManager = (typeOfAi: string) => {
        localStorage.setItem('ManagerAI', typeOfAi)
    }
    const [activeTab, setActiveTab] = useState<string>("notifications");
    const renderTabContent = () => {
        switch (activeTab) {
            case "notifications":
                return <div>כאן יהיו ההגדרות של התראות</div>;
            case "security":
                return <div>כאן יהיו ההגדרות של אבטחה</div>;
            case "ai":
                return <div>
                    <div style={{ fontSize: "large", marginBottom: "3vh" }}>ניתוח קורות חיים למשתמש:</div>
                    <div style={{ display: "flex" }}>
                        <Box
                            sx={{
                                width: '100%',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
                                gap: 2,
                            }}
                        >
                            <Card size="lg" variant="outlined" sx={{ width: "35vw", marginLeft: "2vw" }}>
                                <Chip size="sm" variant="outlined" color="neutral">
                                    Plus
                                </Chip>
                                <Typography level="h2">GPT - 4 </Typography>
                                <Divider inset="none" />
                                <List size="sm" sx={{ mx: 'calc(-1 * var(--ListItem-paddingX))' }}>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מחיר:</b> 20$ לחודש (מנוי ChatGPT Plus)
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מודל:</b> GPT-4o (המכונה גם GPT-4-turbo)
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>ניתוח קבצים:</b> תומך בקבצי PDF, Word, תמונות, קוד ועוד
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>תמיכה בעברית:</b> כן (טובה יותר, מדויקת וחכמה)
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>העלאת קבצים:</b> כן (כולל אייקון סיכה או גרירה)
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מהירות תגובה:</b> מהירה יותר ומדויקת
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>ניתוחים:</b> עמוקים ואינטליגנטיים יותר
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מולטימדיה:</b> תמיכה גם בקול, תמונות, מסמכים, גרפים וכו'
                                    </ListItem>
                                </List>
                                <Divider inset="none" />
                                <CardActions>

                                    <Button
                                        variant="soft"
                                        color="neutral"
                                        endDecorator={<KeyboardArrowLeft />}
                                        onClick={() => handleAIforUser("4")}
                                    >
                                        התחל עכשיו
                                    </Button>
                                </CardActions>
                            </Card>
                        </Box>
                        <Box
                            sx={{
                                width: '100%',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
                                gap: 2,
                            }}
                        >
                            <Card size="lg" variant="outlined" sx={{ width: "35vw" }}>
                                <Chip size="sm" variant="outlined" color="neutral">
                                    Plus
                                </Chip>
                                <Typography level="h2">GPT - 3.5 Turbo</Typography>
                                <Divider inset="none" />
                                <List size="sm" sx={{ mx: 'calc(-1 * var(--ListItem-paddingX))' }}>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מחיר:</b> $1.15 ל1000 קבצים בחודש
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מודל:</b> GPT-3.5 – גרסה פשוטה עם הבנה בסיסית של שפה
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Close />
                                        </ListItemDecorator>
                                        <b>ניתוח קבצים:</b>  לא תומך בהעלאת או ניתוח מסמכים
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>תמיכה בעברית:</b> כן, ברמה טובה – אך פחות מדויקת מ־GPT-4
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Close />
                                        </ListItemDecorator>
                                        <b>העלאת קבצים:</b>  לא ניתן להעלות קבצים
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מהירות תגובה:</b> מהירה, אך פחות ממוקדת מ־GPT-4o
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>ניתוחים:</b> בסיסיים – לא מתוחכמים או עמוקים במיוחד
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Close />
                                        </ListItemDecorator>
                                        <b>מולטימדיה:</b>  לא תומך בקול, תמונות או מסמכים
                                    </ListItem>
                                </List>
                                <Divider inset="none" />
                                <CardActions>
                                    <Button
                                        variant="soft"
                                        color="neutral"
                                        endDecorator={<KeyboardArrowLeft />}
                                        onClick={() => handleAIforUser("3.5")}
                                    >
                                        התחל עכשיו
                                    </Button>
                                </CardActions>
                            </Card>
                        </Box>

                    </div>
                    <div style={{ fontSize: "large", marginBottom: "3vh", marginTop: "7vh" }}>ניתוח קורות חיים למנהל:</div>
                    <div style={{ display: "flex" }}>
                        <Box
                            sx={{
                                width: "100%",
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
                                gap: 2,
                            }}
                        >
                            <Card size="lg" variant="outlined" sx={{ width: "35vw" }}>
                                <Chip size="sm" variant="outlined" color="neutral">
                                    Embedding
                                </Chip>
                                <Typography level="h2" sx={{ mb: 1 }}>
                                    Text-embedding-ada-002
                                </Typography>
                                <Divider inset="none" />
                                <List size="sm" sx={{ mx: "calc(-1 * var(--ListItem-paddingX))" }}>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>ממד האימבדינג:</b> 1536
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>שימוש עיקרי:</b> יצירת וקטורי משמעות לטקסט, חיפוש, סיווג וקיבוץ
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>תמיכה בשפות:</b> כולל עברית – הבנת משמעות טובה
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מהירות תגובה:</b> מהיר ויעיל
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Close />
                                        </ListItemDecorator>
                                        <b>ניתוח קבצים:</b> לא תומך בהעלאת או ניתוח מסמכים ישירות
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Check />
                                        </ListItemDecorator>
                                        <b>מחיר:</b> כ- $0.0004 ל-1000 tokens (בדיקת מחיר לפי דוק')
                                    </ListItem>
                                    <ListItem>
                                        <ListItemDecorator>
                                            <Close />
                                        </ListItemDecorator>
                                        <b>מולטימדיה:</b> לא תומך בקול, תמונות או וידאו
                                    </ListItem>
                                </List>
                                <Divider inset="none" />
                                <CardActions>
                                    <Button
                                        variant="soft"
                                        color="neutral"
                                        endDecorator={<KeyboardArrowLeft />}
                                        onClick={() => handleAIforManager("embedding-ada-002")}
                                    >
                                        התחל עכשיו
                                    </Button>
                                </CardActions>
                            </Card>
                        </Box>

                    </div>
                    <div></div>
                </div>
            default:
                return null;
        }
    };
    return (
        <div style={{ marginTop: "8vh", display: "flex" }}>
            <div
                style={{
                    width: "20vw",
                    height: "100vh",
                    backgroundColor: "#DCD9E1",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                    padding: "1rem",
                    paddingTop: "4vh",
                    marginRight: "-1vw",
                }}
            >
                {settingsOptions.map((option) => (
                    <div key={option.key}>
                        <div
                            onClick={() => {
                                console.log("clicked", option.key);
                                setActiveTab(option.key);
                            }}
                            style={{
                                marginBottom: "2vh",
                                cursor: "pointer",
                                fontWeight: activeTab === option.key ? "bold" : "normal",
                            }}
                        >
                            {option.label}
                        </div>
                        <Divider />
                    </div>
                ))}
            </div>
            <div style={{ marginTop: "5vh", marginRight: "5vw" }}>
                <div style={{ fontSize: "x-large", fontWeight: "100" }}>הגדרות:</div>
                <div style={{ marginTop: "2vh" }}>{renderTabContent()}</div>
            </div>
        </div>
    );
};

export default SettingPage;
