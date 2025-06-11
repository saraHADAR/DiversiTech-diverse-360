import { deleteFile, downloadFile } from "../controllers/filesController"

const express=require("express")
const router=express.Router()
router.delete('/:fileName',deleteFile)
router.get('/:fileName', downloadFile)
