export const createOrderId = () => {
  const number = Math.floor(10000 + Math.random() * 90000);
  return `OR-${number}`;
};

export const createTrackingNumber = () => {
  const digits = Math.floor(10000000 + Math.random() * 90000000);
  return `ORR${digits}`;
};

export const deliveryDate = (createdAt: string, method: "standard" | "express") => {
  const date = new Date(createdAt);
  date.setDate(date.getDate() + (method === "express" ? 2 : 5));
  return date.toISOString();
};
