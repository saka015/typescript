// splitting data types

type Item = { name: string; quantity: number };
type Address = {
  street: string;
  city: string;
  state: string;
  zip: string;
};

type Order = { id: string; items: Item[]; address: Address };

const updateChai = (updates: Partial<Order>): Order => {
  return {
    id: "123",
    items: [{ name: "Chai", quantity: 1 }],
    address: {
      street: "123 Main St",
      city: "Anytown",
      state: "CA",
      zip: "12345",
    },
  };
};

type ChaiOrder = {
  name?: string;
  quantity?: number;
};

const placeOrder = (order: Required<ChaiOrder>) => {
  console.log(`Ordering ${order.quantity} ${order.name}`);
};

placeOrder({ name: "Chai", quantity: 1 });

type Chai ={
  name:string;
  price:number;
  isHot:boolean;
  ingredients:string[];
}

