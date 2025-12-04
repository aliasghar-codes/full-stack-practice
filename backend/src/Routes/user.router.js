import { Router } from "express"
import multerUpload from "../Middlewares/multer.middleware.js"
import verifyJWT from "../Middlewares/auth.middleware.js";
import { 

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

} from "../Controllers/user.controller.js";

const router = Router();

router.route("/register").post(multerUpload.fields([
    {
        name: "avatar",
        maxCount: 1
    },
    {
        name: "coverImage",
        maxCount: 1
    }
]), registerUser);

router.route("/login").post(loginUser);

router.route("/logout").get(verifyJWT, logoutUser);

router.route("/refresh-token").get(refreshToken);

router.route("/change-password").post(verifyJWT, changeCurrentPassword);

router.route("/current-user").get(verifyJWT, getCurrentUser);

router.route("/update-account").patch(verifyJWT, updateAccountDetails);

router.route("/avatar").patch(verifyJWT, multerUpload.single("avatar"), updateUserAvatar);

router.route("/cover-image").patch(verifyJWT, multerUpload.single("coverImage"), updateUserCoverImg);

router.route("/c/:userName").get(verifyJWT, getUserChannelProfile);

router.route("/history").get(verifyJWT, getWatchHistory);

export default router;