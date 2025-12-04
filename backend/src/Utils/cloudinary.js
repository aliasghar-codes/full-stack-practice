import { v2 as cloudinary } from "cloudinary"
import fs from "fs"

cloudinary.config({ 
    cloud_name: "dy5fbyz2f", 
    api_key: 273811897169123, 
    api_secret: "jL-VAM3dNq-vNb353EtsAtgcW5c"
});

const uploadOnCloudinary = async (localFilePath) => {
    try {

        if(!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        });
        
        fs.unlinkSync(localFilePath);

        return response;

    } catch (error) {
        fs.unlinkSync(localFilePath)
        return null;
    }
}

export default uploadOnCloudinary;