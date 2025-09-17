import axios from "axios";
const base_url = "http://localhost:7158/api/users";

// Register User
export const RegisterUser = async (userData) => {
  try {
    const response = await axios.post(`${base_url}/reg-user`, userData);

    if (response.data?.newUser) {
      localStorage.setItem("user", JSON.stringify(response.data.newUser));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Verify OTP
export const verifyOTP = async ({ otp, user_id }) => {
  try {
    const response = await axios.post(
      `${base_url}/verify-otp/${user_id}`,
      { otp } // backend expects { otp }
    );

    if (response.data?.user) {
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
