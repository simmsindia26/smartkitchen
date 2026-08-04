export const isAdmin = (req, res, next) => {
  console.log("Authenticated User:", req.user);

  if (req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access Denied",
    });
  }

  next();
};
export default isAdmin;