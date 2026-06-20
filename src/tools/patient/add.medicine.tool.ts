import axiosInstance from "../../config/axios";

export interface AddMedicineRequest {

    medicineId: string;
  medicineName: string;

  dose: string;

  startDate: string;

  endDate: string;

  token: string;
}

export async function addMedicineTool(
  payload: AddMedicineRequest
) {

  try {

    console.log(
      "ADD MEDICINE PAYLOAD:",
      payload
    );

    const response =
      await axiosInstance.post(

        "http://localhost:8082/v1/patient/add-medicine",

        {

          medicineName:
            payload.medicineName,

          dose:
            payload.dose,

          startDate:
            payload.startDate,

          endDate:
            payload.endDate
        },

        {
          headers: {
            Authorization:
              payload.token
          }
        }
      );

    return {

      success: true,

      data: response.data
    };

  } catch (error: any) {

    console.error(
      error?.response?.data
    );

    return {

      success: false,

      message:
        error?.response?.data?.message ||
        "Add medicine failed"
    };
  }
}