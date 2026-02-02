import { Router } from "express"
import controller from "../controllers/controller"

const router = Router()

router.post("/", controller.create)
router.get("/", controller.getAll)
router.get("/:id", controller.getOne)
router.put("/:id", controller.update)
router.delete("/:id", controller.delete)

export default router
