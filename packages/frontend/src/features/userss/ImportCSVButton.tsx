import React from 'react';
import { Button, Tooltip } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import Papa from 'papaparse';
import { User } from '../userss/User';

interface Props {
  onImport: (users: Omit<User, 'id' | 'created_at'>[]) => void;
}

const ImportCSVButton: React.FC<Props> = ({ onImport }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const data = results.data as Omit<User, 'id' | 'created_at'>[];
          onImport(data);
        },
      });
    }
  };

  return (
    <>
      <input
        type="file"
        accept=".csv"
        id="csv-upload"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <label htmlFor="csv-upload">
        <Tooltip title="ייבא משתמשים מקובץ CSV">
          <Button
            variant="outlined"
            color="secondary"
            component="span"
            startIcon={<UploadFileIcon />}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
          >
            הוספת משתמשים מקובץ CSV
          </Button>
        </Tooltip>
      </label>
    </>
  );
};

export default ImportCSVButton;
