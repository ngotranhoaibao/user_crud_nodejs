export const success =(res, message, data=null) =>{
    res.status(200).json({
        success: true,
        message,
        data
    });
};

export const error =(res, message, status =400, errorCode =null) =>{
    return res.status (status).json({
        success: false,
        message,
        errorCode
    })
}