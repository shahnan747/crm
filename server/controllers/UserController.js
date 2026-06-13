const User = require("../models/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
    return jwt.sign(
        {id},
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
    );
};

exports.registerUser = async(req,res) => {
    try {

        const { name, email, password } = req.body;
        
        if (!name || !email || !password) {
            return res.status(400).json({
              message: "All fields required",
            });
        }
        const userExists = await User.findOne({ email });

        if (userExists) {
          return res.status(400).json({
            message: "User already exists",
          });
        }
    
        const salt = await bcrypt.genSalt(10);
    
        const hashedPassword =
          await bcrypt.hash(password, salt);
    
        const user = await User.create({
          name,
          email,
          password: hashedPassword,
        });
    
        res.status(201).json({
          _id: user._id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id),
        });
    }

    catch(error) {
        res.status(500).json({
            message: error.message,
          });
    }
};

exports.loginUser = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      const user = await User.findOne({ email });
  
      if (
        user &&
        (await bcrypt.compare(
          password,
          user.password
        ))
      ) {
        res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id),
        });
      } else {
        res.status(401).json({
          message: "Invalid Credentials",
        });
      }
    } 
    
    catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
};

exports.getUserData = async (req, res) => {
    try {
      const user = await User.findById(
        req.user
      ).select("-password");
  
      res.json(user);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
};

exports.addCustomer = async (req, res) => {
    try {
      const {
        customerName,
        customerEmail,
        customerPhone,
      } = req.body;
  
      const user = await User.findById(req.user);
  
      user.customers.push({
        customerName,
        customerEmail,
        customerPhone,
      });
  
      await user.save();
  
      res.status(201).json(user.customers);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
};

exports.getCustomers = async (req, res) => {
    try {
      const user = await User.findById(req.user);
  
      res.json(user.customers);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
};

exports.updateCustomer = async (req, res) => {
    try {
      const user = await User.findById(req.user);
  
      const customer = user.customers.id(
        req.params.id
      );
  
      if (!customer) {
        return res.status(404).json({
          message: "Customer not found",
        });
      }
  
      customer.customerName =
        req.body.customerName ||
        customer.customerName;
  
      customer.customerEmail =
        req.body.customerEmail ||
        customer.customerEmail;
  
      customer.customerPhone =
        req.body.customerPhone ||
        customer.customerPhone;
  
      await user.save();

      res.json(customer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteCustomer = async (req, res) => {
    try {
      const user = await User.findById(req.user);
  
      user.customers.pull(req.params.id);
  
      await user.save();
  
      res.json({
        message: "Customer Deleted",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
};