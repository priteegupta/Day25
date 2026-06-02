const express = require("express");

const router = express.Router();

const courses = [
  {
    id: 1,
    name: "React",
  },
];

router.get(
  "/",

  (req, res) => {
    res.json(courses);
  },
);

module.exports = router;
