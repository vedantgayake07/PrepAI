import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  withCredentials: true,
});

/**
 * @description Generate an interview report based on the provided resume, self-description, and job description.
 */
export const generateInterviewReport = async ({resumeFile , selfDescription , jobDescription}) => {
    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("selfDescription", selfDescription);
    formData.append("jobDescription", jobDescription);
    
    const response =  await api.post("/api/interview", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })

    return response.data;
}

/**
 * @description Retrieve the interview report for a specific interview ID.
 */
export const getInterviewReportById = async (interviewId)=>{
    const response = await api.get(`/api/interview/report/${interviewId}`)

    return response.data
}

/**
 * @description Retrieve all interview reports for the authenticated user.
 */
export const getAllInterviewReports = async ()=>{
    const response = await api.get('/api/interview/reports')

    return response.data
}

export const generateResumePdf = async ({interviewReportId}) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}` , null ,
        {
            responseType : "blob"
        } 
    )
    return response.data
}