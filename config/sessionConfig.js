import session from "express-session";

const sessionConfig = session({
  secret: "mysecretkey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60,
  },
});

export default sessionConfig;