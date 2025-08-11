import express from "express";
import { auth, authisAdmin } from '../middlewares/authmiddleware.js';
import { createOrder, getAllOrders,getUserOrders ,getTotalOrders, totalSales,salesByDate,orderById, markOredrAsPaid,markOrderAsDelivered} from "../controllers/OrderController.js";

const router = express.Router();

router
  .route("/")
  .post(auth, createOrder)
  .get(auth, authisAdmin, getAllOrders);
  router.route("/mine").get(auth, getUserOrders);
  router.route("/total-orders").get(auth, getTotalOrders);
  router.route("/total-sales").get(auth, totalSales);
  router.route("/total-sales-byDate").get(auth, salesByDate);
  router.route("/:id").get(auth, orderById);
  router.route("/:id/pay").get(auth, markOredrAsPaid);
  router.route("/:id").put(auth,authisAdmin, markOrderAsDelivered);
export default router;
