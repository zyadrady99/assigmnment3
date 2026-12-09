import express from "express";
import fs from "fs";
const router = express.Router();
router.post("/user", async (req, res) => {
  const newUser = {
    id: req.body.id,
    name: req.body.name,
    age: req.body.age,
    email: req.body.email,
  };
  const data = await fs.promises.readFile("./users.json", "utf8");
  const user = JSON.parse(data);
  for (const item of Object.values(user)) {
    if (item.email === newUser.email) {
      return res.json({
        message: "Email already exists.",
      });
    }
  }
  user[newUser.id] = newUser;
  await fs.promises.writeFile("./users.json", JSON.stringify(user, null, 2));
  res.json({ message: "User added successfully" });
});
router.patch("/user/:id", async (req, res) => {
  const id = req.params.id;
  const data = await fs.promises.readFile("./users.json", "utf8");
  const user = JSON.parse(data);
  const founduser = user[id];
  if (founduser) {
    if (req.body.name !== undefined) {
      founduser.name = req.body.name;
    }

    if (req.body.age !== undefined) {
      founduser.age = req.body.age;
    }

    if (req.body.email !== undefined) {
      founduser.email = req.body.email;
    }
  } else {
    return res.json({
      message: "user id not found",
    });
  }
  await fs.promises.writeFile("./users.json", JSON.stringify(user, null, 2));
  return res.json({
    message: "User updated successfully.",
  });
});

router.delete("/user/:id", async (req, res) => {
  const id = req.params.id;
  const data = await fs.promises.readFile("./users.json", "utf8");
  const user = JSON.parse(data);
  const founduser = user[id];
  if (founduser) {
    delete user[id];

    await fs.promises.writeFile("./users.json", JSON.stringify(user, null, 2));

    return res.json({
      message: "User deleted successfully.",
    });
  } else {
    return res.json({
      message: "User ID not found.",
    });
  }
});
router.get("/user/getByName", async (req, res) => {
  const name = req.query.name;

  const data = await fs.promises.readFile("./users.json", "utf8");
  const user = JSON.parse(data);

  const founduser = Object.values(user).find((item) => {
    return item.name === name;
  });

  if (founduser) {
    return res.json(founduser);
  } else {
    return res.json({
      message: "User name not found.",
    });
  }
});
router.get("/user", async (req, res) => {
  const data = await fs.promises.readFile("./users.json", "utf8");
  const user = JSON.parse(data);

  return res.json(Object.values(user));
});

router.get("/user/filter", async (req, res) => {
  const minAge = Number(req.query.minAge);

  const data = await fs.promises.readFile("./users.json", "utf8");
  const user = JSON.parse(data);

  const founduser = Object.values(user).filter((item) => {
    return item.age >= minAge;
  });

  if (founduser.length > 0) {
    return res.json(founduser);
  } else {
    return res.json({
      message: "no user found",
    });
  }
});
router.get("/user/:id", async (req, res) => {
  const id = req.params.id;

  const data = await fs.promises.readFile("./users.json", "utf8");
  const user = JSON.parse(data);

  const founduser = user[id];

  if (founduser) {
    return res.json(founduser);
  } else {
    return res.json({
      message: "User not found.",
    });
  }
});
export default router;
