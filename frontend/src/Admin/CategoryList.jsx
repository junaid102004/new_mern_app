import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import toastify CSS
import { useGetCategoryQuery, useUpdateCategoryMutation, useCreateCategoryMutation, useDeleteCategoryMutation } from '../redux/api/categoryApiSlice';
import CategoryForm from '../components/CategoryForm.jsx';
import Modal from '../components/Modal.jsx';

const CategoryList = () => {
    const { data: categories, refetch, isLoading, error } = useGetCategoryQuery();
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [name, setName] = useState('');
    const [updatingName, setUpdatingName] = useState('');
    const [modalView, setModalView] = useState(false);

    const [createCategory] = useCreateCategoryMutation();
    const [deleteCategory] = useDeleteCategoryMutation();
    const [updateCategory] = useUpdateCategoryMutation();

    const handleSubmitCategory = async (e) => {
        e.preventDefault();
        if (!name) {
            return toast.error('Name field is required');
        }
        try {
            const result = await createCategory({ name }).unwrap();
            if (result.error) {
                toast.error(result.error);
            } else {
                setName('');
                toast.success(`${result.name} created successfully`);
                refetch();
            }
        } catch (error) {
            console.log(error);
            toast.error('Error creating category');
        }
    };

    const handleUpdateCategory = async (e) => {
        e.preventDefault();
        if (!updatingName) {
            return toast.error('Update name is required');
        }
        try {
            const res = await updateCategory({ category_id: selectedCategory._id, name: updatingName }).unwrap();
            if (res.error) {
                toast.error('There is an issue in updating category');
            } else {
                toast.success(`${res.name} is updated`);
                setSelectedCategory(null);
                setModalView(false);
                setUpdatingName('');
                refetch();
            }
        } catch (error) {
            console.log(error);
            toast.error('Error updating category');
        }
    };

    return (
        <div className="ml-[10rem] flex flex-col md:flex-row">
            <div className="md:w-3/4 p-3">
                <div className="h-12">
                    Manage Category
                </div>
                <CategoryForm value={name} setValue={setName} handleSubmit={handleSubmitCategory} />
            </div>
            <div className="flex flex-wrap">
                {categories ? categories.map((category) =>
                    <div key={category._id}>
                        <button
                            onClick={() => { setModalView(true); setUpdatingName(category.name); setSelectedCategory(category); }}
                            className="bg-pink-500 text-white py-2 px-4 rounded-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50">
                            {category.name}
                        </button>
                    </div>
                ) : <>{""}</>}
                <ToastContainer />
            </div>
            <Modal isOpen={modalView} onClosed={() => setModalView(false)}>
                <CategoryForm value={updatingName} setValue={setUpdatingName} button="update" handleSubmit={handleUpdateCategory} />
            </Modal>
        </div>
    );
};

export default CategoryList;
