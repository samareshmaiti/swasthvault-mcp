import axiosInstance from "../../config/axios";

export interface RegisterRequest {
  name: string;
  username: string;
  email: string;
  password: string;
  phoneNo: string;
  role: "ROLE_USER" | "ROLE_CLINIC" | "ROLE_HOSPITAL";
}

export async function registerTool(
  payload: RegisterRequest
) {
  try {
    const response = await axiosInstance.post(
      `${process.env.AUTH_SERVICE_URL}/v1/user/register`,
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