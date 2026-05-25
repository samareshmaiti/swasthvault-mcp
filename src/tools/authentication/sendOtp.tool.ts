import axiosInstance from "../../config/axios";

export async function sendOtpTool(email: string) {

  try {

    const response = await axiosInstance.post(
      `${process.env.AUTH_SERVICE_URL}/v1/user/send-otp?email=${encodeURIComponent(email)}`,
      {}
    );

    return {
      success: true,
      message: "OTP sent successfully",
      data: response.data,
    };

  } catch (error: any) {

    return {
      success: false,
      message:
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Failed to send OTP",
    };
  }
}