const asyncHandler = asyncFunction => {

    return (req, res, next) => {
        Promise.resolve(asyncFunction(req, res, next)).catch(err => next(err));
    }

}

// const asyncHandler = asyncFunction => async (req, res, next) => {
//     try{

//         await asyncFunction(req, res, next);

//     }catch(error){

//         return res.status(error.code || 500).json({
//             success: false,
//             message: error.message
//         })

//     }
// }

export default asyncHandler;