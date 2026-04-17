const express = require("express");
const { register } = require("../controllers/AuthControllers");

const router = express.Router();

router.post("/register", register);

module.exports = router;


// LOGIN
router.post("/login", authController.login);

module.exports = router;
