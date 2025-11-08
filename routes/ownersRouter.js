const express = require("express");

const router = express.Router();
const ownerModel = require("../models/owner-model");

router.get("/", function (req, res) {
  res.send("hey it is working ");
});

router.get("/admin", async (req, res) => {
  let success = req.flash("success");
  res.render("createproducts", { success });
});

if (process.env.NODE_ENV === "development") {
  router.post("/create", async function (req, res) {
    let owners = await ownerModel.find();
    if (owners.length > 0) {
      return res
        .status(504)
        .send("you don't have permission to create a new owner");
    }
    let { fullname, email, password } = req.body;
    let createdowner = await ownerModel.create({
      fullname,
      email,
      password,
    });

    res.status(201).send(createdowner);
  });
}

module.exports = router;
