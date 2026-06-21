import { Router } from "express";
import {register , Admin , login_get, login_post} from "../Controller/Auth.Controller.js";
import requireAuth from "../MiddleWare/RequireAuth.js";

const route = Router()

route.post('/api/register',register)
// Get request from login page 
route.get('/api/login_get',login_get)
// Post request for login 
route.post('/api/login_post', login_post)
// Get request for admin page
route.get('/api/Admin' , requireAuth , Admin)

export default route