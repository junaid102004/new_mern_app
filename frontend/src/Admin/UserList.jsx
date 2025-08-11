import { React } from "react";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../redux/features/auth/authSlice.js";
import { toast, ToastContainer } from "react-toastify";
import { FaTrash, FaEdit, FaCheck, FaTimes } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css"; // Import toastify CSS
import { useDeleteUserMutation, useGetUsersQuery, useGetUserDetailsQuery, useUpdateUserMutation } from "../redux/api/usersApiSlice.js";
import Loader from "../components/Loader.jsx";
import Messaages from "../components/Messages.jsx";
import AdminMenu from "./AdminMenu.jsx";
const UsersList = () => {
    const { data: users, refetch, isLoading, error } = useGetUsersQuery();
    const [deleteUser] = useDeleteUserMutation();
    const [updateUser] = useUpdateUserMutation();
    const [editTableUserId, setEditTableUserId] = useState("");
    const [editTableUsername, setEditTableUsername] = useState("");
    const [editTableUserEmail, setEditTableUserEmail] = useState("");


    useEffect(() => {
        refetch();
    }, [refetch])
    const toggleEdit = (id, username, email) => {
        setEditTableUserId(id);
        setEditTableUsername(username);
        setEditTableUserEmail(email);

    }
    const updateHandler = async (id) => {
        try {
            await updateUser({
                userId: id,
                username: editTableUsername,
                email: editTableUserEmail
            }).unwrap();
            setEditTableUserId(null);
            refetch();
            toast.success("User updated successfully");
        } catch (error) {
            toast.error(error.data.message || error.message);
        }
    };
    const delteHandler=async (id)=>{
        try{
            await deleteUser(id);
            refetch();
             }catch(error){
           toast.error(error.data.message);
        }
    }

    return (
        <>
            <div className="p-4 ml-8">
                <h1 className="teatx-2xl font-semibold mb-4">
                    Users List
                </h1>
                {isLoading ? (<Loader />)
                    : error ? (
                        <Messaages varient="danger">{error?.data.massage || error.meassage}
                        </Messaages>) :
                   
                        (<div className="flex flex-col md:flex-row">
                                 {/* {adminmenu} */}
                                 <AdminMenu></AdminMenu>
                       
                            <table className="w-full md:4/5 mx-auto">
                                <thead>
                                    <tr>
                                        <th className="px-4 py-2 text-left">Id</th>
                                        <th className="px-4 py-2 text-left">Name</th>
                                        <th className="px-4 py-2 text-left">email</th>
                                        <th className="px-4 py-2 text-left">admin</th>
                                        <th className="px-4 py-2 text-left"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user._id}>
                                            <td className="px-4 py-2 text-white ">{user._id}</td>
                                            <td className="px-4 py-2">
                                                {editTableUserId === user._id ? (<div className="flex items-center">
                                                    <input type="text" className="w-full p-2 border rounded-lg" value={editTableUsername} onChange={(e) => setEditTableUsername(e.target.value)} />
                                                    <button onClick={() => { updateHandler(user._id) }} className="ml-2 bg-blue-500 text-white px-2 py-4 rounded-lg"><FaCheck /></button>
                                                </div>) : <div className="flex items-center">{user.username}{""}<button onClick={() => toggleEdit(user._id, user.username, user.email)}>
                                                    <FaEdit /></button></div>}
                                            </td>
                                            <td className="px-4 py-2">
                                                {editTableUserId === user._id ? (<div className="flex items-center">
                                                    <input type="email" className="w-full p-2 border rounded-lg" value={editTableUserEmail} onChange={(e) => { setEditTableUserEmail(e.target.value) }} />
                                                    <button onClick={() => { updateHandler(user._id) }} className="ml-2 bg-blue-500 text-white px-4 py-2"> <FaCheck /></button>
                                                </div>) : (<div className="flex items-center">
                                                    <p>{user.email}</p>
                                                    <button onClick={() => { toggleEdit(user._id, user.username, user.email) }}>
                                                        <FaEdit className="ml-[1rem]" />
                                                    </button>
                                                </div>)}
                                            </td>
                                            <td className="flex items-center">
                                                {user.isAdmin ? (<FaCheck style={{ color: "green" }} />) : (<FaCheck style={{ color: "red" }} />)}
                                            </td>
                                            <td className="flex items-center">
                                                {!user.isAdmin && (<div className="flex">
                                                    <button onClick={() => { delteHandler(user._id) }} className=" bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"><FaTrash /></button>
                                                </div>)}
                                            </td>
                                            {/* <td className="px-4 py-2 text-left">{user.name}</td>
                <td className="px-4 py-2 text-left">{user.email}</td>
                <td className="px-4 py-2 text-left">{user.isAdmin}</td> */}
                                            {/* <td className="px-4 py-2 text-left"></td> */}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                        </div>)}
            </div>

        </>
    )
}
export default UsersList;
