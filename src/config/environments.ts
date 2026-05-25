import dotenv from 'dotenv';

dotenv.config();
export const ENV = {
    auth: 
        process.env.BASE_URL || 'http://localhost:8080',

    hospital:
        process.env.HOSPITAL_URL || 'http://localhost:8081',

    patient: 
        process.env.PATIENT_URL || 'http://localhost:8082',

    analysis: 
        process.env.ANALYSIS_URL || 'http://localhost:8085',
    jwt_auth:
        process.env.JWT_SECRET,
    open_api_key:
        process.env.OPEN_API_KEY
}