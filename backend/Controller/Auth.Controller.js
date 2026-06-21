import config from "../Config/Config.js";
import AuthModel from "../model/AuthMongo.js";
import jwt from "jsonwebtoken";

//Handle erros
const handleError = (err) => {
  //Contain errors
  const errors = { email: "", password: "" };

  // Check the login email is register
  if (err.message == "email") {
    errors.email = "Email is not register yet";
  }
  // Check the login password is correct
  if (err.message == "password") {
    errors.password = "Password is incorrect";
  }
  //Check the email is unique or not
  if (err.code === 11000) {
    errors.email = "That email already exised";
    return errors;
  }

  //Check The errors
  if (err.message.includes("Auth validation failed")) {
    //Convert json into object
    const error = Object.values(err.errors);

    //Loop all the errors
    error.forEach((element) => {
      //Assign errors to the error object
      errors[element.path] = element.message;
    });
  }
  //Return errors
  return errors;
};

// Jwt token
const maxAge = 1 * 24 * 60 * 60;
const token = (id) => {
  return jwt.sign({ id }, config.JWT_SECRET, {
    expiresIn: maxAge,
  });
};

//register rout
const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await AuthModel.create({
      email,
      password,
    });
    res.cookie("jwt", token(user._id), {
      maxAge: maxAge * 1000,
    });

    res.status(201).json({ user: user._id });
  } catch (error) {
    console.log(error);

    const errors = handleError(error);
    res.status(409).json({ errors });
  }
};

const Admin = (req, res) => {
  res.json({ succes: "done" });
};

const login_get = (req, res) => {
  res.json({ succes: "done" });
};

const login_post = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await AuthModel.login(email, password);
    // Get the cookies
    res.cookie("jwt", token(user._id), {
      maxAge: maxAge * 1000,
      secret: config.JWT_SECRET,
    });
    res.status(200).json({ user: user._id });
    console.log(user._id);
  } catch (error) {
    const err = handleError(error);
    res.status(400).json(err);
    console.log(error);
  }
};
export { register, Admin, login_get, login_post };
