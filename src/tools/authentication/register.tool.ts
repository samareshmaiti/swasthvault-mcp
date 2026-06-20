import axiosInstance from "../../config/axios";

export interface RegisterRequest {
  name: string;
  username: string;
  email: string;
  password: string;
  phoneNo: string;
  role: "ROLE_USER" | "ROLE_CLINIC" | "ROLE_HOSPITAL" | "ROLE_DOCTOR";
}

export async function registerTool(
  payload: RegisterRequest
) {
  try {
    const response = await axiosInstance.post(
      `http:localhost:8080/v1/user/register`,
      payload
    );

    return {
      success: true,
      message: "Registration successful",
      data: response.data,
    };

  } catch (error: any) {

    return {
      success: false,
      message:
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Registration failed",
    };
  }
}