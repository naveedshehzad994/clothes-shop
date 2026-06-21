import { v2 as cloudinary } from "cloudinary";
import ProductModel from "../model/Product.mongos.js";

const handleError = (err) => {
  // Store the errors
  let errors = { ProductName: "", category: "", price: "", size: "" };

  //Check The errors
  if (err.message.includes("Product validation failed")) {
    // Convert json into object
    const error = Object.values(err.errors);
    // Loop all the errors
    error.forEach((element) => {
      errors[element.path] = element.message.slice(6);
    });
  }
  return errors;
};

export const product_post = async (req, res) => {
  try {
    // Get the details from body
    const {
      ProductName,
      description,
      category,
      SubCategory,
      sizes,
      BestSeller,
      price,
    } = req.body;

    // Get all the images from req.files
    const image1 = req.files.image1;
    const image2 = req.files.image2;
    const image3 = req.files.image3;
    const image4 = req.files.image4;

    // access the first index of req.files (for to get the path of image)
    const productImage1 = req.files.image1 && image1[0];
    const productImage2 = req.files.image2 && image2[0];
    const productImage3 = req.files.image3 && image3[0];
    const productImage4 = req.files.image4 && image4[0];

    // Save the images in an array and also filter the undefined
    let images = [
      productImage1,
      productImage2,
      productImage3,
      productImage4,
    ].filter((item) => item !== undefined);

    // Get the images url using
    let imageUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      }),
    );
    //    Save all the product details in one object
    const productDetails = {
      ProductName,
      description,
      category,
      SubCategory,
      price: Number(price),
      BestSeller: BestSeller === "true" ? true : false,
      sizes: JSON.stringify(sizes),
      image: imageUrl,
    };
    //    Save the product details in database
    const product = await ProductModel.create(productDetails);
    res.status(201).json({ message: "item added successfully" });
  } catch (error) {
    const err = handleError(error);
    res.status(409).json(err);
    console.log(error);
  }
};

export const product_list = async (req, res) => {
  const productList = await ProductModel.find({});
  res.status(200).json(productList)
};
export const single_product = async (req,res) => {
  console.log(req.params.id);
  
  try {
    const singleProduct = await ProductModel.findById(req.params.id);
  res.status(200).json(singleProduct)  
  } catch (error) {
    console.log(error);
  }
  
}

