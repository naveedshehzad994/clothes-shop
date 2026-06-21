import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import ConnectDb from './Config/db.js'
import route from './Router/routes.js'
import cookieParser from 'cookie-parser'
import config from './Config/Config.js'
import connectCloudinary from './Config/Cloudniry.js'
import productRoute from './Router/productRoute.js'



//App config
const PORT = config.PORT
const app = express()
ConnectDb()
connectCloudinary()


//Middlewares
app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended : false}))
app.use(('/',route))
app.use('/',productRoute)


//Server listinnig/start
app.listen(PORT,() =>{
    console.log(`server is runnig on ${PORT}`);  
})