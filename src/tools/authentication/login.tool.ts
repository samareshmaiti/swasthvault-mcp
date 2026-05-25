import axiosInstance from "../../config/axios";

export interface LoginRequest {
  username: string;
  password: string;
}

export async function loginTool(
  payload: LoginRequest
) {
  try {

    const response = await axiosInstance.post(
      `http:localhost:8080/v1/user/login`,
      payload
    );

    return {
      success: true,
      message: "Login successful",
      data: response.data,
    };

  } catch (error: any) {

    return {
      success: false,
      message:
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Login failed",
    };
  }
}