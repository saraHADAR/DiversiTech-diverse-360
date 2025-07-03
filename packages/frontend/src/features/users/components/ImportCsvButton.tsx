import React from "react";
import { Button } from "@mui/material";
import { usePapaParse } from "react-papaparse";
import { User } from "../usersTypes";

interface Props {
  onUsersAdded: (users: User[]) => void;
}

export default function ImportCsvButton({ onUsersAdded }: Props) {
  const { readString } = usePapaParse();

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = () => {
      const text = reader.result as string;
      readString(text, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const newUsers: User[] = results.data.map((row: any) => ({
            id: crypto.randomUUID(),
            first_name: row.first_name || "",
            last_name: row.last_name || "",
            email: row.email || "",
            phone: row.phone || "",
            role: row.role === "manager" ? "manager" : "student",
            created_at: new Date().toISOString(),
            password: "",
          }));
          onUsersAdded(newUsers);
        },
      });
    };

    reader.readAsText(file);
    e.target.value = "";
  };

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
        <Button variant="outlined" component="span">
          ייבא CSV
        </Button>
      </label>
    </>
  );
}
