const { Router } = require("express");
const userRouter = require("./user.router");

const mainRouter = Router();
mainRouter.use("/users", userRouter)

module.exports = mainRouter;