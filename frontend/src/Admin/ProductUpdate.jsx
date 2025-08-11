import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDeleteProductMutation, useGetProductByIdQuery, useUpdateProductMutation, useUploadProductImageMutation } from "../redux/api/productsApiSlice";
import { useGetCategoryQuery } from "../redux/api/categoryApiSlice";
import AdminMenu from "./AdminMenu";

const UpdateProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: productData, error, isLoading } = useGetProductByIdQuery(id);
  const [updateProduct] = useUpdateProductMutation();
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [countInStock, setCountInStock] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [barcode,  setBarcode] = useState("");

  
  const uploadFileHandler = async (e) => {
    const fd = new FormData();
    fd.append("image", e.target.files[0]);
    try {
      const res = await updateImage(fd).unwrap();
      toast.success(res.message);
      setImage(res.image);
      setImageUrl(res.image);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (productData) {
      setImage(productData.image || "");
      setName(productData.name || "");
      setDescription(productData.description || "");
      setQuantity(productData.quantity || "");
      setPrice(productData.price || "");
      setCountInStock(productData.countInStock || "");
      setBrand(productData.brand || "");
      setCategory(productData.category || "");
    }
  }, [productData]);

  const [deleteProduct] = useDeleteProductMutation();
  const [updateImage] = useUploadProductImageMutation();
  const { data: categories } = useGetCategoryQuery();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!productData) {
    return <div>No product data found</div>;
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("quantity", quantity);
      formData.append("brand", brand);
      formData.append("countInStock", countInStock);

      // Update product using the RTK Query mutation
      const {data} = await updateProduct({ id: id, formData });
      if (data.error) {
        toast.error("Product create failed. Try Again.");
      } else {
        toast.success(`${data.name} is created`);
        navigate("/admin/allproducts");
      }
    }catch (error) {
        console.error(error);
        toast.error("Product create failed. Try Again.");
      }
    }
   const handleDelete=async()=>{
    try {
        let Confirm=window.confirm("are you sure you want to delete this product")
        if(!Confirm)return;
     const res=   await deleteProduct(id);
     if(res){
        toast.success(`${res.data.name} product deleted successfully`);
        navigate("/admin/allproducts");
     }
        
    } catch (error) {
        console.log(error);
        toast.error('product canot be deleted')
    }
    }

  return (
    <div className="container xl:mx-[9rem] sm:mx-[0]">
      <AdminMenu />
      <div className="flex flex-col md:flex-row">
        <div className="md:w-3/4 p-3">
          <div className="h-12">Update Product</div>
<img className="block mx-auto max-h-[200px]"  src={image}>
</img>
          {imageUrl && (
            <div className="text-center">
              <img src={imageUrl} alt="product" className="block mx-auto max-h-[200px]" />
            </div>
          )}

          <div className="mb-3">
            <label className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11">
              {image ? image.name : "Upload Image"}
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={uploadFileHandler}
                className={!image ? "hidden" : "text-white"}
              />
            </label>
          </div>

          <div className="p-3">
            <div className="flex flex-wrap">
              <div className="one">
                <label htmlFor="name">Name</label> <br />
                <input
                  type="text"
                  className="p-4 mb-3 w-[40rem] border rounded-lg bg-[#101011] text-white"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="two ml-10">
                <label htmlFor="price" className="block">Price</label> <br />
                <input
                  type="number"
                  className="p-4 mb-3 w-[10rem] border rounded-lg bg-[#101011] text-white"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-wrap">
              <div className="one">
                <label htmlFor="quantity" className="block">Quantity</label> <br />
                <input
                  type="number"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              <div className="two ml-10">
                <label htmlFor="brand" className="block">Brand</label> <br />
                <input
                  type="text"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>
            </div>

            <label htmlFor="description" className="my-5">
              Description
            </label>
            <textarea
              type="text"
              className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>

            <div className="flex justify-between">
              <div>
                <label htmlFor="countInStock" className="block">Count In Stock</label> <br />
                <input
                  type="text"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={countInStock}
                  onChange={(e) => setCountInStock(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="category" className="block">Category</label> <br />
                <select
                  id="category"
                  value={category}
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories?.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button onClick={handleSubmit} className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-green-600 mr-2">
              Submit
            </button>
            <button
                  onClick={handleDelete}
                  className="py-4 px-10 mt-5 rounded-lg text-lg font-bold  bg-pink-600"
                >
                  Delete
                </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;
