import { Router } from "express";
import upload from "../MiddleWare/Multer.js";
import {product_post, product_list, single_product} from '../Controller/Product.Controller.js'

const productRoute = Router()

productRoute.post('/api/add_product',upload.fields([{name:'image1', maxCount:1},{name:'image2', maxCount:1},{name:'image3', maxCount:1}]),product_post)
productRoute.get('/api/productList', product_list)
productRoute.get('/api/singleproduct/:id', single_product)

export default productRoute