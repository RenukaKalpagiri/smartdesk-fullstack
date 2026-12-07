export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // Check whether user information exists
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please authenticate first",
      });
    }

    // Check whether user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource",
      });
    }

    // Allow authorized user
    next();
  };
};