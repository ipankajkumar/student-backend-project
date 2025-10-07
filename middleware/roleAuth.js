export const roleAuth = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ status: 0, msg: "Unauthorized: No user data" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ status: 0, msg: "Access Denied" });
    }

    next();
  };
};
