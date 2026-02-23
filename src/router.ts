import { Router } from "express";
import { body, param } from "express-validator";
import {
  createProduct,
  deleteProduct,
  getProducts,
  getProductsByID,
  updateAvailability,
  updateProduct,
} from "./handlers/product";
import { handlerInputErrors } from "./middleware";

const router = Router();

//Routing
router.get("/", getProducts);
router.get(
  "/:id",
  param("id").isInt().withMessage("ID no valido"),
  handlerInputErrors,
  getProductsByID,
);

router.post(
  "/",
  //Validacion
  body("name")
    .notEmpty()
    .withMessage("El nombre del producto no puede ir vacio"),

  body("price")
    .isNumeric()
    .withMessage("Valor no Valido")
    .notEmpty()
    .withMessage("El Precio del producto no puede ir vacio")
    .custom((value) => value > 0)
    .withMessage("Precio no valido"),

  handlerInputErrors,

  createProduct,
);

router.put(
  "/:id",
   param("id").isInt().withMessage("ID no valido"),

  //Validacion
  body("name")
    .notEmpty()
    .withMessage("El nombre del producto no puede ir vacio"),

  body("price")
    .isNumeric()
    .withMessage("Valor no Valido")
    .notEmpty()
    .withMessage("El Precio del producto no puede ir vacio")
    .custom((value) => value > 0)
    .withMessage("Precio no valido"),
    body('availability')
    .isBoolean().withMessage('Valor para la disponibilidad no valido'),
    handlerInputErrors,

  updateProduct,
);
router.patch("/:id",
     param("id").isInt().withMessage("ID no valido"),
    handlerInputErrors,
    updateAvailability);
    
router.delete("/:id", 
     param("id").isInt().withMessage("ID no valido"),
    handlerInputErrors,
    deleteProduct
);

export default router;
