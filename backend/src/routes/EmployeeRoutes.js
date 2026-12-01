import express from "express";

import {
  getEmployees,
  getEmployeeByEmail,
  getEmployeeByFirstName,
  searchEmployees,
  getEmployeesBySalary,
  getEmployeesByTestQuery,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "../controllers/EmployeeController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.redirect("/home")
});

router.get("/employees", getEmployees);
router.get("/employees/email/:email", getEmployeeByEmail);
router.get("/employees/firstname/:name", getEmployeeByFirstName);
router.get("/employees/search", searchEmployees);
router.get("/employees/salary", getEmployeesBySalary);
router.get("/employees/test", getEmployeesByTestQuery);

router.post("/employees/create", createEmployee);
router.patch("/employees/edit/:email", updateEmployee);
router.delete("/employees/delete/:email", deleteEmployee);

export default router;

