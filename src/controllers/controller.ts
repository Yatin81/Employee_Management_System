import { Request, Response } from "express"
import model from "../model/model"

class EmployeeController {
  create(req: Request, res: Response) {
    const employee = model.create(req.body)
    res.status(201).json(employee)
  }

  getAll(req: Request, res: Response) {
    res.json(model.findAll())
  }

  getOne(req: Request, res: Response) {
    const employee = model.findById(Number(req.params.id))
    if (!employee) return res.status(404).json({ message: "Not found" })
    res.json(employee)
  }

  update(req: Request, res: Response) {
    const employee = model.update(Number(req.params.id), req.body)
    if (!employee) return res.status(404).json({ message: "Not found" })
    res.json(employee)
  }

  delete(req: Request, res: Response) {
    const success = model.delete(Number(req.params.id))
    if (!success) return res.status(404).json({ message: "Not found" })
    res.json({ success: true })
  }
}

export default new EmployeeController()