const express = require("express");

const router = express.Router();

const users = [
  {
    id: 1,
    name: "Rahul",
  },
];

router.get(
  "/",

  (req, res) => {
    res.json(users);
  },
);

module.exports = router;
//exporting the router to be used in other files, such as app.js