import asyncHandler from "../Utils/asyncHandler.js";
import apiError from "../Utils/apiError.js";
import userModel from "../Models/user.model.js"
import cloudinaryUpload from "../Utils/cloudinary.js";
import apiResponse from "../Utils/apiResponse.js";
import mongoose from "mongoose";

const generateAccessAndRefreshToken = async (userId) => {
    try {

        const user = await userModel.findById(userId);

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshTokens = refreshToken;

        await user.save({ validateBeforeSave: false });

        return { accessToken, refreshToken };

    } catch (error) {

        throw new apiError(500, "Something went wrong while generating tokens");

    }
};

const registerUser = asyncHandler(async (req, res) => {

    const {
        userName,
        email,
        fullName,
        password
    } = req.body;

    if (
        [userName, email, fullName, password].some(field => field?.trim() === "") || !userName || !email || !fullName || !password
    ) {
        throw new apiError(400, "All fields are required")
    };

    const existedUser = await userModel.findOne({
        $or: [{ userName }, { email }]
    });

    if (existedUser) {
        throw new apiError(409, "User already exists");
    };

    let avatarLocalPath;
    if (req.files && req.files.avatar && req.files.avatar.length > 0) {
        avatarLocalPath = req.files.avatar[0].path;
    }

    let coverImgLocalPath;
    if (req.files && req.files.coverImage && req.files.coverImage.length > 0) {
        coverImgLocalPath = req.files.coverImage[0].path;
    }

    if (!avatarLocalPath) {
        throw new apiError(400, "Avatar is required");
    }

    const uploadedAvatar = await cloudinaryUpload(avatarLocalPath);
    const uploadedCoverImg = await cloudinaryUpload(coverImgLocalPath);

    if (!uploadedAvatar) {
        throw new apiError(400, "Avatar didn't uploaded successfully");
    }
    
    const newUser = await userModel.create({
        userName: userName.toLowerCase(),
        email,
        fullName,
        avatar: uploadedAvatar.url,
        coverImage: uploadedCoverImg?.url || "",
        password
    });

    const createdUser = await userModel.findById(newUser._id).select(
        "-password -refreshToken"
    );
    
    if(!createdUser) {
        throw new apiError(500, "Something went wrong while registering user");
    };

    return res.status(201).json(new apiResponse(200, createdUser, "User registered successfully"));

});

const loginUser = asyncHandler(async (req, res) => {

    const { userName, email, password } = req.body;

    if(!email || !password){
        throw new apiError(400, "Email and password is required");
    };

    const user = await userModel.findOne({
        $or: [{ userName }, { email }]
    });

    if(!user){
        throw new apiError(404, "User does not exists");
    };

    const isPasswordValid = await user.isPasswordCorrect(password);
    
    if(!isPasswordValid){
        throw new apiError(401, "Invalid credentials");
    };

    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);

    const loggedInUser = await userModel.findById(user._id).select("-password -refreshTokens");

    const options = {
        httpOnly: true,
        secure: true
    };

    return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
        new apiResponse(
            200, 
            { user: loggedInUser, accessToken, refreshToken },
            "User logged in successfully"
        )
    );

});

const logoutUser = asyncHandler(async (req, res) => {
    
    await userModel.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshTokens: 1
            }
        },
        {
            new: true
        }
    );

    const options = {
        httpOnly: true,
        secure: true
    };

    return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new apiResponse(200, {}, "User logged out"))
});

const refreshToken = asyncHandler(async (req, res) => {
    const incomingToken = req.cookies.refreshToken || req.body.refreshToken;

    if(!incomingToken){
        throw new apiError(401, "unauthorized request")
    };

    const decodedToken = jwt.verify(incomingToken, process.env.REFRESH_TOKEN_SECRET);

    const user = await userModel.findById(decodedToken?._id);

    if(!user){
        throw new apiError(401, "Invalid token")
    };

    if(incomingToken !== user?.refreshTokens) {
        throw new apiError(401, "Refresh token is expired")
    };

    const options = {
        httpOnly: true,
        secure: true
    };

    const { accessToken, refreshToken } = generateAccessAndRefreshToken(user._id);

    return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json( new apiResponse(200, { accessToken, refreshToken }, "Tokens refreshed"));
});

const changeCurrentPassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const user = await userModel.findById(req.user?._id);

    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);

    if(!isPasswordCorrect){
        throw new apiError(400, "Invalid old password")
    };

    user.password = newPassword;
    await user.save({ validateBeforeSave: false });

    return res
    .status(200)
    .json(new apiResponse(200), {}, "Password changed successfully");

});

const getCurrentUser = asyncHandler(async (req, res) => {

    return res
    .status(200)
    .json(new apiResponse(200, req.user, "current user fetched successfully"));

});

const updateAccountDetails = asyncHandler(async (req, res) => {
    const { fullName, email } = req.body;

    if(!fullName || !email){
        throw new apiError(400, "All fields are required")
    };

    const user = userModel.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                fullName,
                email
            }
        },
        { new: true }
    ).select("-password");

    return res
    .status(200)
    .json(new apiResponse(200, user, "Account details updated successfully"));
});

const updateUserAvatar = asyncHandler(async (req, res) => {
    const avatarLocalPath = req.file?.path;

    if(!avatarLocalPath) {
        throw new apiError(400, "Avatar file is missing");
    };

    const avatar = await cloudinaryUpload(avatarLocalPath);

    if(!avatar.url){
        throw new apiError(400, "Error while uploading avatar");
    };

    const user = await userModel.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                avatar: avatar.url
            }
        },
        { new: true }
    ).select("-password");

    return res
    .status(200)
    .json(new apiResponse(200, user, "avatar image updated successfully"))
});

const updateUserCoverImg = asyncHandler(async (req, res) => {
    const coverImgLocalPath = req.file?.path;

    if(!coverImgLocalPath) {
        throw new apiError(400, "Cover image file is missing");
    };

    const coverImage = await cloudinaryUpload(coverImgLocalPath);

    if(!coverImage.url){
        throw new apiError(400, "Error while uploading image");
    };

    const user = await userModel.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                avatar: coverImage.url
            }
        },
        { new: true }
    ).select("-password");

    return res
    .status(200)
    .json(new apiResponse(200, user, "Cover image updated successfully"));
});

const getUserChannelProfile = asyncHandler(async (req, res) => {
    const { userName } = req.params;

    if(!userName?.trim()) {
        throw new apiError(400, "Username is missing")
    };

    const channel = await userModel.aggregate([
        {
            $match: {
                userName: userName?.toLowerCase()
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "channel",
                as: "subscribers"
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "subscriber",
                as: "subscribedTo"
            }
        },
        {
            $addFields: {
                subscribersCount: {
                    $size: "$subscribers"
                },
                channelsSubscribedToCount: {
                    $size: "$subscribedTo"
                },
                isSubscribed: {
                    $cond: {
                        if: { $in: [ req.user?._id, "$subscribers.subscriber" ]},
                        then: true,
                        else: false
                    }
                }
            }
        },
        {
            $project: {
                fullName: 1,
                userName: 1,
                subscribersCount: 1,
                channelsSubscribedToCount: 1,
                isSubscribed: 1,
                avatar: 1,
                coverImage: 1,
                email: 1
            }
        }
    ]);

    if(!channel?.length){
        throw new apiError(404, "Channel does not exists")
    };

    return res
    .status(200)
    .json(new apiResponse(200, channel[0], "User channel fetched successfully"));

});

const getWatchHistory = asyncHandler(async (req, res) => {

    const user = await userModel.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(req.user._id)
            }
        },
        {
            $lookup: {
                from: "videos",
                localField: "watchHistory",
                foreignField: "_id",
                as: "watchHistory",
                pipeline: [
                    {
                        $lookup: {
                            from: "users",
                            localField: "owner",
                            foreignField: "_id",
                            as: "owner",
                            pipeline: [
                                {
                                    $project: {
                                        fullName: 1,
                                        userName: 1,
                                        avatar: 1
                                    }
                                }
                            ]
                        }
                    },
                    {
                        $addFields: {
                            owner: {
                                $first: "$owner"
                            }
                        }
                    }
                ]
            }
        }
    ]);

    return res
    .status(200)
    .json( new apiResponse(200, user[0].watchHistory, "Watch history fetched successfully"));

});

export {

    registerUser,
    loginUser,
    logoutUser,
    refreshToken,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    updateUserAvatar,
    updateUserCoverImg,
    getUserChannelProfile,
    getWatchHistory

}