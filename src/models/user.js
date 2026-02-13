const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 30,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    emailId: {
      type: String,
      lowercase: true,
      required: true,
      unique: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid email address: " + value);
        }
      },
    },
    password: {
      type: String,
      required: true,
      validate(value) {
        if (!validator.isStrongPassword(value)) {
          throw new Error(
            "Enter a strong password { minLength: 8, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1 }: " +
              value,
          );
        }
      },
    },
    age: {
      type: Number,
      min: 18,
      max: 100,
    },
    gender: {
      type: String,
      trim: true,
      enum: {
        values: ["male", "female", "other", "Male", "Female", "Other"],
        message: `{VALUE} is not a valid gender type!`,
      },
    },
    photoUrl: {
      type: String,
      default:
        "https://img.freepik.com/premium-vector/vector-flat-illustration-gray-colors-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-844.jpg",
      validate(value) {
        if (!validator.isURL(value)) {
          throw new Error("Invalid photo url: " + value);
        }
      },
    },
    about: {
      type: String,
      default: "Default about me text",
      maxlength: 500,
    },
    skills: {
      type: [String],
      validate: {
        validator: function (v) {
          return (
            v.length <= 10 &&
            v.every((skill) => skill.length >= 1 && skill.length <= 50)
          );
        },
        message:
          "Skills must be an array of up to 10 strings, each 1-50 characters long",
      },
    },
  },
  { timestamps: true },
);

userSchema.methods.getJWT = async function () {
  const JWT_SECRET = process.env.JWT_SECRET;
  const token = await jwt.sign({ _id: this._id }, JWT_SECRET, {
    expiresIn: "1d",
  });
  return token;
};

userSchema.methods.validatePassword = async function (password) {
  const isPasswordValid = await bcrypt.compare(password, this.password);
  return isPasswordValid;
};

module.exports = mongoose.model("User", userSchema);
