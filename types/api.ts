export type ApiSuccessResponse = {
  status: "ok";
  message: string;
};

export type ApiErrorResponse = {
  status: "error";
  message: string;
};

export type ApiResponse = ApiSuccessResponse | ApiErrorResponse;
