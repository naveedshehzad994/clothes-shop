import dotenv from 'dotenv'

dotenv.config()

const config = {
    MONGO_url : process.env.MONGO_URL,
    JWT_SECRET : process.env.JWT_SECRET,
    PORT : process.env.PORT,
    CLOUDNIRY_API_KEY:process.env.CLOUDNIRY_API_KEY,
    CLOUDNIRY_API_SECRET:process.env.CLOUDNIRY_API_SECRET,
    CLOUDNIY_NAME:process.env.CLOUDNIY_NAME
}

export default config;