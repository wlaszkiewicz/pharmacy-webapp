export interface OrderItem {
  drugName: string;
  price: number;
  quantity: number;
  imagePath: string;
  dosage: string;
  drugId: number;
}

export interface Order {
  orderId: number;
  createdAt: Date;
  totalPrice: number;
  username: string;
  firstName: string;
  lastName: string;
  userId: number;
  orderStatus: string;
  items: OrderItem[];
}
