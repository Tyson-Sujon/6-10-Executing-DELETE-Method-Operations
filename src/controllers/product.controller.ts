// product.controller file er moddhe sob somoy product er CRUD(e.g:create,get,put,delete ai operation gula rakha hoi)

import { IncomingMessage, ServerResponse } from 'http';
import { createProduct, productService } from '../service/product.service';
import type { Iproduct } from '../types/product';
import { bodyParser } from '../utils/parseBody';

const productController = async(req:IncomingMessage,res:ServerResponse)=>{
 
   // /product -> GET, POST, PUT
    const url = req.url
    const method = req.method
    //get a singel product from a table
    const urlParams = url?.split('/');
    // ["", "products", "1"]
    const id = urlParams && urlParams[1] === "products" ? Number(urlParams[2]): null;
    
    // console.log(id);
    
//get all product
    if (url === '/products' && method ==='GET') {
        // const products = [
        //     {
        //         id:1,
        //         name: "product-1",
        //         price: 20
        //     },{
        //         id:2,
        //         name: "product-2",
        //         price: 30,
        //         dx: 90
        //     }

        // ];

    const products = productService();
    res.writeHead(200,{"content-type" : "application/json"});
    res.end(JSON.stringify({
        message:"product retrive succesfully",
        data: products,
   }),
    );
  } else if(method === "GET" && id !== null) {    
    const products = productService(); // [{},{},{}]
    const product = products.find((p: Iproduct ) => p.id === id)
// console.log(product);

    if (!product) {         
    res.writeHead(404, {"content-type" : "application/json"}); //404 is created CURD number
    res.end(
      JSON.stringify({
        message:"product not found",
        // data: newProduct,
   }),
    );
      }

    res.writeHead(200,{"content-type" : "application/json"});
    res.end(JSON.stringify({
        message:"product retrive succesfully",
        data: product,
   }),
    );
  } else if(method === "POST" && url === "/products") {
    // "abcd" => "a", "b", "c", "d" => "abc"
    const body = await bodyParser(req);
    // console.log(body);
    const newProduct = {
      id : Date.now(),
      // spreade operator ?
      ...body 
    };
    // console.log(newProduct);
    // products[index] = {id: products[index].id, ...body};
    //8.19
    const products = productService(); // [{}, {}]
    products.push(newProduct); // [{}, {} {new product}]
    createProduct(products);
     res.writeHead(201,{"content-type" : "application/json"}); //201 is created CURD number
    res.end(JSON.stringify({
        message:"product retrive succesfully",
        data: newProduct,
   }),
    );
  }else if(method=="PUT" && id !== null){
      const body = await bodyParser(req);
      const products = productService(); // [{}, {}]
      const index=products.findIndex((p: Iproduct) => p.id === id);
      //er dara se product id thik ase ki na justify kore -1 holo=id is not found massage
      //onno gula holo my index er koto tomo te ase ta dekhai
      // console.log(index); 
      if (index < 0) { 
        
        res.writeHead(404, {"content-type" : "application/json"}); //404 is created CURD number
    res.end(
      JSON.stringify({
        message:"product not found",
        // data: newProduct,
   }),
    );
      }
      // console.log(...body);
      // product => [{},{}]
      //product[1]
      
      products[index] = {id: products[index].id, ...body };
      
      createProduct(products);

         res.writeHead(200,{"content-type" : "application/json"}); //201 is created CURD number
    res.end(JSON.stringify({
        message:"product updated succesfully",
        data: products[index],
   }),
    );
  }else if (method === "DELETE" && id !== null) {
    const products =productService()
    const index=products.findIndex((p: Iproduct) => p.id === id);
      if (index < 0) { 
        
        res.writeHead(404, {"content-type" : "application/json"}); //404 is created CURD number
    res.end(
      JSON.stringify({
        message:"product not found",
        // data: newProduct,
   }),
    );
      }
      // const arr = ["a", "b", "c"];
      // arr.splice(2, 1)
      // console.log(arr);
      // console.log(index);
      products.splice(index,1);
      createProduct(products);
      //3:15
         
    res.writeHead(200,{"content-type" : "application/json"}); //201 is created CURD number
    res.end(JSON.stringify({
        message:"product delete succesfully",
        // data: products[index],
   }),
    );
  }
};
export default productController;