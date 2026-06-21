import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  ProductName: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  SubCategory: {
    type: String,
    required: true,
  },
  size: {
    type: Array,
    required: true,
  },
  image: {
    type: Array,
    required: true,
  },
  BestSeller: {
    type: Boolean,
  },
});

const ProductModel =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default ProductModel;
