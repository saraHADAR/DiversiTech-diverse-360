import { Request, Response } from "express"
import fs from "fs";
import path from "path";
export const deleteFile=(req: Request, res: Response)=>{
 const fileName = req.params.fileName;
 if (!fileName) {
    return res.status(400).json({ message: "Missing file name" });
  }
  const filePath = path.join(__dirname, "../files", fileName); 
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error deleting file:", err);
      return res.status(500).json({ message: "Failed to delete file" });
    }
    res.status(200).json({ message: "File deleted successfully" });
  });
}


export const downloadFile=(req:Request, res: Response)=>{
     const fileName = req.params.fileName;
  if (!fileName) {
    return res.status(400).json({ message: "Missing file name in request parameters." });
  }
  const filePath = path.join(__dirname, "../files", fileName);
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      console.error(`File not found or inaccessible: ${filePath}`, err);
      return res.status(404).json({ message: "File not found." });
    }
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.download(filePath, (err) => {
      if (err) {
        console.error("Error during file download:", err);
      } else {
        console.log(`File '${fileName}' downloaded successfully.`);
      }
    });
  });
}
