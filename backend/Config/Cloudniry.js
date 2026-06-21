import config from "./Config.js"
import {v2 as cloudinary} from 'cloudinary'

const connectCloudinary = async() => {
    cloudinary.config({
        cloud_name:config.CLOUDNIY_NAME,
        api_key:config.CLOUDNIRY_API_KEY,
        api_secret:config.CLOUDNIRY_API_SECRET
    })
}

export default connectCloudinary