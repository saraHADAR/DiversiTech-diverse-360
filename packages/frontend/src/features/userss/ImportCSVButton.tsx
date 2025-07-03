import React from 'react';
import { Button, Tooltip } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import Papa from 'papaparse';
import { User } from '../userss/User';
import { SxProps } from '@mui/system';

interface Props {
  onImport: (users: Omit<User, 'id' | 'created_at'>[]) => void;
  sx?: SxProps;
  variant?: 'text' | 'outlined' | 'contained';
}

const ImportCSVButton: React.FC<Props> = ({ onImport, sx, variant = 'contained' }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results:any) => {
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
            component="span"
            startIcon={<UploadFileIcon />}
            variant={variant}
            sx={sx}
          >
            הוספת משתמשים מקובץ CSV
          </Button>
        </Tooltip>
      </label>
    </>
  );
};

export default ImportCSVButton;
