const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserData,
  addCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/UserController");

const protect = require("../middleware/Auth");


// Auth Routes

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/user", protect, getUserData);


// Customer CRUD

router.post("/customers", protect, addCustomer);

router.get("/customers", protect, getCustomers);

router.put(
  "/customers/:id",
  protect,
  updateCustomer
);

router.delete(
  "/customers/:id",
  protect,
  deleteCustomer
);

module.exports = router;