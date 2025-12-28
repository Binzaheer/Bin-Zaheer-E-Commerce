import mongoose from "mongoose";

function generateOrderId() {
  return "ORD-" + Math.random().toString(16).substr(2, 8).toUpperCase();
}
console.log("Order Model Loaded");

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, unique: true },  // <-- IMPORTANT
  userid: { type: String },
  customerName: String,
  email: String,
  address: String,
  phone: String,
  pincode: String,
  paymentMethod: String,
  amount: Number,
  cartItems: [
    {
      productId: String,
      name: String,
      size: String,
      variant: String,
      qty: Number,
      img: {type: String, required: true, default: ''},
      price: Number
    }
  ],
}, { timestamps: true });


// 🔥 Auto-generate unique order ID
OrderSchema.pre("save", async function (next) {
  console.log("Middleware Running...");
  if (this.orderId) return next(); // Already exists (update case)

  let id;
  let exists = true;

  while (exists) {
    id = generateOrderId();
    const check = await mongoose.models.Order.findOne({ orderId: id });
    if (!check) exists = false;
  }

  this.orderId = id;
  next();
});

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
