import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";

const { isEmail } = validator;

const authSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    validate: [isEmail, "Email is incorrect"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be 6 letters"],
  },
});

authSchema.pre("save", async function () {
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password, salt);
});

// Statics function (to access from any document)
authSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email });
  if (user) {
    const auth = await bcrypt.compare(password, user.password);
    if (auth) {
      return user;
    } else {
      throw new Error("password");
    }
  } else {
    throw new Error("email");
  }
};

const AuthModel = mongoose.model("Auth", authSchema);

export default AuthModel;
