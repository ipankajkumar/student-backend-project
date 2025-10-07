import expres from "express";
import { login } from "../controller/login.controller.js";

export const loginRoiute = expres.Router();

loginRoiute.post("/login",login)



