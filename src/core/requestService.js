import { httpService, httpServiceInterceptoredService } from "./http-service";

export const axioshttpServiceRequest = async (axiosParams) => {
  try {
    const response = await httpService.request(axiosParams);
    return response.data;
  } catch (error) {
    throw {
      ...(error?.response?.data || {}),
      status: error?.response?.status,
      message:
        error?.response?.data?.message || error.message || "خطای ناشناخته",
    };
  }
};

export const axioshttpServiceInterceptoredRequest = async (axiosParams) => {
  try {
    const response = await httpServiceInterceptoredService.request(axiosParams);
    // console.log("dataFetch", response.data);

    return response.data;
  } catch (error) {
    throw {
      ...(error?.response?.data || {}),
      status: error?.response?.status,
      message:
        error?.response?.data?.message || error.message || "خطای ناشناخته",
    };
  }
};
