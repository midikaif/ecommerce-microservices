import mongoose, {Document, Schema} from "mongoose";

export interface IAddress {
    street: String;
    city: String;
    state: String;
    zip: String;
    country: String;
}

export interface IUser extends Document {
    username: String;
    email: String;
    password?: String;
    fullName: {
        firstName: String;
        lastName: String;
    };
    role: "user" | "seller";
    addresses: IAddress[];
    createdAt: Date;
    updateAt: Date;
}


const addressSchema = new Schema<IAddress>({
    street: {type: String, trim: true},
    city: {type: String, trim: true},
    state: {type: String, trim: true},
    zip: {type: String, trim: true},
    country: {type: String, trim: true},
}, {
    _id: false, // Prevents creation of _id for subdocuments
})

const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      index: true, // Performance: Speeds up finding a user by username
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"], // Data Integrity
      index: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
      select: false, // SECURITY: Prevents password from being sent in API responses
    },
    fullName: {
      firstName: { type: String, required: true, trim: true },
      lastName: { type: String, required: true, trim: true },
    },
    role: {
      type: String,
      enum: ["user", "seller"],
      default: "user",
    },
    addresses: [addressSchema],
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  },
);

const userModel = mongoose.model<IUser>("User", userSchema);

export default userModel;