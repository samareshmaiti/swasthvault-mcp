import axiosInstance from "../../config/axios";

export interface PatientToolRequest {

  action:
    | "GET_MEDICINES"
    | "GET_APPOINTMENTS"
    | "GET_REPORTS"
    | "GET_ANALYSIS"
    | "GET_PROFILE";

  token: string;
}

export async function patientTool(
  payload: PatientToolRequest
) {

  try {

    console.log("PATIENT TOOL HIT");

    console.log("PAYLOAD:", payload);

    console.log(
      "URL:",
      "http://localhost:8082/v1/patient/chat-data"
    );

    const response =
      await axiosInstance.post(

        "http://localhost:8082/v1/patient/chat-data",

        {
          action: payload.action
        },

        {
          headers: {
            Authorization: payload.token
          }
        }
      );

    console.log(
      "SPRING RESPONSE:",
      response.data
    );

    return {
      success: true,
      data: response.data
    };

  } catch (error: any) {

    console.error(
      "STATUS:",
      error?.response?.status
    );

    console.error(
      "ERROR RESPONSE:",
      error?.response?.data
    );

    console.error(
      "ERROR MESSAGE:",
      error?.message
    );

    return {
      success: false,

      message:
        error?.response?.data?.message ||
        "Patient request failed"
    };
  }
}