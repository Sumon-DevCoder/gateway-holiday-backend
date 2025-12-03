import { StatusCodes } from "http-status-codes";
import config from "../../config/env";
import ApiError from "../../utils/ApiError";
import generateToken from "../../utils/generateToken";
import { LoginInput, RegisterInput } from "./auth.interface";
import User, { IUser } from "./auth.model";

class AuthService {
  async register(
    input: RegisterInput
  ): Promise<{ user: IUser; token: string }> {
    const existingUser = await User.findOne({ email: input.email });
    if (existingUser) {
      throw new ApiError(400, "Email already registered");
    }

    const user = new User({ ...input, role: "user" });
    await user.save();

    const token = generateToken((user._id as any).toString(), user.role);

    // Fetch user without password for response
    const userWithoutPassword = await User.findById(user._id).select(
      "-password"
    );
    return { user: userWithoutPassword!, token };
  }

  async login(input: LoginInput): Promise<{ user: IUser; token: string }> {
    console.log(input, "this is input");
    const user = await User.findOne({ email: input.email }).select("+password");
    console.log(user);
    if (!user) throw new ApiError(400, "Invalid email or password");

    const isMatch = await user.comparePassword(input.password);
    if (!isMatch) throw new ApiError(400, "Invalid email or password");

    const token = generateToken((user._id as any).toString(), user.role);

    // Fetch user without password for response
    const userWithoutPassword = await User.findById(user._id).select(
      "-password"
    );
    return { user: userWithoutPassword!, token };
  }

  // Update user profile
  async updateProfile(userId: string, updateData: any): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    // If email is being updated, check if it already exists
    if (updateData.email && updateData.email !== user.email) {
      const existingUser = await User.findOne({
        email: updateData.email,
        _id: { $ne: userId },
      });
      if (existingUser) {
        throw new ApiError(
          StatusCodes.CONFLICT,
          "User with this email already exists"
        );
      }
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    return updatedUser;
  }

  // Change user password
  async changePassword(userId: string, passwordData: any): Promise<IUser> {
    const { currentPassword, newPassword } = passwordData;

    const user = await User.findById(userId).select("+password");
    if (!user) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    // Verify current password
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      throw new ApiError(
        StatusCodes.BAD_REQUEST,
        "Current password is incorrect"
      );
    }

    // Update password
    user.password = newPassword;
    await user.save();

    // Return user without password
    const updatedUser = await User.findById(userId).select("-password");
    return updatedUser!;
  }

  // Default admin creation
  async createDefaultAdmin() {
    const adminEmail = config.super_admin.email;
    const adminPassword = config.super_admin.password;

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const admin = new User({
        name: "Super Admin",
        email: adminEmail,
        password: adminPassword,
        role: "super_admin",
      });
      await admin.save();
      console.log("✅ Default admin user created");
    }
  }
}

export default new AuthService();
