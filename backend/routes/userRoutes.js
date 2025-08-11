import express from 'express';
import { 
  createUsers, 
  loginUser, 
  getallUsers, 
  getuserprofiledata, 
  updateUserProfile,
  deleteUser,
  getUserById,
  updateuser,
  logoutCurrentUser
} from '../controllers/userController.js';
import { auth, authisAdmin } from '../middlewares/authmiddleware.js';

const router = express.Router();

router.route('/register')
  .post(createUsers)
  .get(auth, authisAdmin);
router.route('/').get(getallUsers);
router.route('/profile')
  .get(auth, getuserprofiledata)
  .put(auth, updateUserProfile);

router.route("/:id")
  .delete(auth, authisAdmin, deleteUser)
  .get(auth, getUserById)
  .put(auth, updateuser);

router.route('/auth').post(loginUser);
router.route("/logout").post(logoutCurrentUser);

export default router;
