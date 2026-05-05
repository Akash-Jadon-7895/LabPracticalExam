import USER from "../models/userModel.js";

// LOGIN
export const login = (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    req.session.user = username;
    return res.send("Login Successful");
  }

  res.status(401).send("Invalid Credentials");
};

// DASHBOARD
export const dashboard = (req, res) => {
  res.send(`Welcome ${req.session.user} to dashboard`);
};

// LOGOUT
export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error logging out");
    }
    res.clearCookie("connect.sid");
    res.send("Logged out successfully");
  });
};