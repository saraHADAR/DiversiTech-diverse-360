import React, { useState, useEffect } from "react";
import { Button, Typography, Box, Tooltip } from "@mui/material";
import { usePapaParse } from "react-papaparse";
import { User } from "../usersTypes";
import { validateUser } from "../components/validateUser";

interface Props {
  onUsersAdded: (users: User[]) => void;
}

interface CsvRow {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  role?: string;
  password?: string;
}

export default function ImportCsvButton({ onUsersAdded }: Props) {
  const { readString } = usePapaParse();
  const [report, setReport] = useState<{ success: number; failed: number; errors: string[] }>({
    success: 0,
    failed: 0,
    errors: [],
  });

  const [showReport, setShowReport] = useState(false);
  const [existingEmails, setExistingEmails] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetch("/api/users/emails")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.emails)) {
          setExistingEmails(new Set(data.emails.map((e: string) => e.toLowerCase())));
        }
      });
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = () => {
      const text = reader.result as string;
      readString<CsvRow>(text, {
        header: true,
        skipEmptyLines: true,
        transformHeader: (header: string) => {
          switch (header.trim()) {
            case "שם פרטי":
              return "first_name";
            case "שם משפחה":
              return "last_name";
            case "אימייל":
              return "email";
            case "טלפון":
              return "phone";
            case "תפקיד":
              return "role";
            case "סיסמה":
              return "password";
            default:
              return header;
          }
        },
        complete: async (results) => {
          let successCount = 0;
          let failCount = 0;
          const errorsArr: string[] = [];
          const newUsers: User[] = [];

          for (const row of results.data) {
            const user: User = {
              id: crypto.randomUUID(),
              first_name: row.first_name?.trim() || "",
              last_name: row.last_name?.trim() || "",
              email: (row.email?.trim() || "").toLowerCase(),
              phone: row.phone
                ? String(row.phone).padStart(10, "0").trim()
                : "",
              role: row.role === "manager" ? "manager" : "student",
              created_at: new Date().toISOString(),
              password: row.password?.trim() || "NNnn1212!",
            };

            const validationErrors = validateUser({
              user,
              isNewUser: true,
              existingEmails,
            });

            if (Object.keys(validationErrors).length > 0) {
              failCount++;
              errorsArr.push(`שגיאה ב-${user.email}: ${Object.values(validationErrors).join(", ")}`);
              continue;
            }

            try {
              const res = await fetch("/api/users/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user),
              });
              const data = await res.json();

              if (data.success) {
                successCount++;
                newUsers.push(user);
                existingEmails.add(user.email);
              } else {
                failCount++;
                errorsArr.push(`שגיאה ב-${user.email}: ${data.message || "שגיאה לא ידועה"}`);
              }
            } catch (err) {
              failCount++;
              errorsArr.push(`שגיאה ב-${user.email}: ${String(err)}`);
            }
          }

          setReport({ success: successCount, failed: failCount, errors: errorsArr });
          setShowReport(true);
          onUsersAdded(newUsers);

          // הסתרת הדוח אחרי 5 שניות
          setTimeout(() => setShowReport(false), 5000);
        },
        error: (err) => {
          console.error("CSV Parse Error:", err);
        },
      });
    };

    reader.readAsText(file);
    e.target.value = "";
  };

  const tooltipText = `
: csv קובץ בסיומת
השדות
first_name : לפחות 2 תווים, רק אותיות ורווח
last_name : לפחות 2 תווים, רק אותיות ורווח
email : מייל תקין ויחודי
phone : עשר ספרות
role (manager או student)
password : (אופציונלי) לפחות 8 תווים:
אות גדולה, אות קטנה, ספרה אחת, תו מיוחד אחד

מייל שקיים במערכת לא יכניס משתמש זה שוב
חובה להצמד לכותרות השדות ולדרישות הכנסת יוזר בצורה נכונה
`;

  return (
    <>
      <input
        id="csv-file-input"
        type="file"
        accept=".csv"
        style={{ display: "none" }}
        onChange={handleFile}
      />
      <label htmlFor="csv-file-input">
        <Tooltip title={<Typography style={{ whiteSpace: "pre-line" }}>{tooltipText}</Typography>}>
          <Button variant="outlined" component="span">
            הכנסת משתמשים
          </Button>
        </Tooltip>
      </label>

      {showReport && (
        <Box
          mt={2}
          p={2}
          sx={{
            border: "1px solid",
            borderColor: "grey.400",
            borderRadius: 1,
            bgcolor: "background.paper",
            maxHeight: 200,
            overflowY: "auto",
            whiteSpace: "pre-wrap",
          }}
        >
          <Typography>הצלחות: {report.success}</Typography>
          <Typography>כישלונות: {report.failed}</Typography>
          {report.errors.length > 0 && (
            <Box mt={1}>
              {report.errors.map((err, i) => (
                <Typography key={i} color="error" variant="body2" sx={{ wordBreak: "break-word" }}>
                  {err}
                </Typography>
              ))}
            </Box>
          )}
        </Box>
      )}
    </>
  );
}
