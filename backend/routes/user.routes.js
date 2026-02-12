import express from "express";
import upload from "../middleware/upload.js";

import {createUser,getUsers,searchUsers,updateUser,deleteUser,exportCSV} from "../controllers/user.Controller.js";


const router = express.Router();

// CREATE USER

router.post("/", upload.single("profile"), createUser);

//GET ALL USERS WITH PAGINATION

router.get("/",getUsers);

//SEARCH 👤

router.get("/search", searchUsers);

//UPDATE USERS

router.put("/:id", upload.single("profile"), updateUser);

//DELETE USER

router.delete("/:id",deleteUser);

//EXPORT CSV 

router.get("/export", exportCSV);

export default router;
