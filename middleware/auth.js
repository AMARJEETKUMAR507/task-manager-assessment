import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try{
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return
    res.status1(401).json({msg: "no token provided"});

    const decode = jwt.verify(token, process.env.jwt_SECRET);
    req.user = decode;

    next();
  } catch (err) {
    res.status(401).json({
      msg: "Invalid token"
    });
  }
};

export const managerOnly = (req, res, next) =>{
  if (req.user.role !== 'manager')
    return res.status(403).json({msg :"Access denied"});
  next();
};