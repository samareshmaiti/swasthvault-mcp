import axiosInstance from "../../config/axios";

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  newPassword: string;
}

export async function resetPasswordTool(
  payload: ResetPasswordRequest
) {

  try {

    const response = await axiosInstance.post(
      `${process.env.AUTH_SERVICE_URL}/v1/user/reset-password-otp`,
      payload
    );

    return {
      success: true,
      message: "Password reset successful",
      data: response.data,
    };

  } catch (error: any) {

    return {
      success: false,
      message:
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Password reset failed",
    };
  }
}