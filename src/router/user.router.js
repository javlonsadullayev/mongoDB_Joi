const { Router } = require("express");
const userController = require("../controllers/user.controller");

const userRouter = Router();

userRouter.get("/",userController.GET);
userRouter.post("/create",userController.POST)
userRouter.delete("/:id",userController.DELETE);
userRouter.put("/:id",userController.PUT);
userRouter.get("/:id",userController.GET);

module.exports = userRouter;