import * as yup from "yup";

export const userProfileSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  healthFocus: yup.string().required("Health focus is required"),
  deliveryFrequency: yup.string().required("Delivery frequency is required"),
});
