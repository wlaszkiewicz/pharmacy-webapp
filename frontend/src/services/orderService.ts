import axios from "axios";

const API_URL = "http://localhost:8080/api/orders";

interface CartItem {
  drug: {
    id: number;
    [key: string]: any;
  };
  quantity: number;
  [key: string]: any;
}

interface CreateOrderPayload {
  items: {
    drugId: number;
    quantity: number;
  }[];
}

const getMyOrders = async () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  try {
    const response = await axios.get(`${API_URL}/my`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || "Could not fetch orders");
  }
};

const getAllOrders = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw (
        error.response?.data || {
          message: "An error occurred while fetching your orders",
        }
      );
    }
    throw new Error("An error occurred while fetching your orders");
  }
};

const deleteOrder = async (orderId: number) => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    await axios.delete(`${API_URL}/${orderId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return true;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw (
        error.response?.data || {
          message: "Failed to delete order",
        }
      );
    }
    throw new Error("Failed to delete order");
  }
};

const updateOrder = async (orderId: number, orderData: any) => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const response = await axios.put(`${API_URL}/${orderId}`, orderData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw (
        error.response?.data || {
          message: "Failed to update order",
        }
      );
    }
    throw new Error("Failed to update order");
  }
};

const createOrder = async (cartItems: CartItem[]): Promise<any> => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const payload: CreateOrderPayload = {
      items: cartItems.map((item) => ({
        drugId: item.drug.id,
        quantity: item.quantity,
      })),
    };

    const response = await axios.post(API_URL, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw (
        error.response?.data || {
          message: "An error occurred while creating your order",
        }
      );
    }
    throw new Error("An error occurred while creating your order");
  }
};

const orderService = {
  getMyOrders,
  getAllOrders,
  createOrder,
  updateOrder,
  deleteOrder,
};

export default orderService;
