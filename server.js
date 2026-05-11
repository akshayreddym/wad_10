import express from "express";

const app = express();
const PORT = 8080;

// middleware
app.use(express.json());

// dummy data
let users = [
  {
    id: 100,
    name: "Ravi",
    age: 21
  },
  {
    id: 200,
    name: "Vikay",
    age: 23
  }
];


// =====================================================
// READ ALL USERS
// GET http://localhost:8080/users
// =====================================================

app.get("/users", (req, res) => {

  res.json({
    message: "All Users",
    payload: users
  });

});


// =====================================================
// READ USER BY ID
// GET http://localhost:8080/users/100
// =====================================================

app.get("/users/:userId", (req, res) => {

  let idOfUrl = Number(req.params.userId);

  let user = users.find(
    (userObj) => userObj.id === idOfUrl
  );

  if (user === undefined) {

    res.json({
      message: "User Not Found"
    });

  } else {

    res.json({
      message: "User By ID",
      payload: user
    });

  }

});


// =====================================================
// ADD USER
// POST http://localhost:8080/user
// =====================================================

app.post("/user", (req, res) => {

  let newUser = req.body;

  users.push(newUser);

  res.json({
    message: "User Added",
    payload: users
  });

});


// =====================================================
// UPDATE USER BY ID
// PUT http://localhost:8080/user/100
// =====================================================

app.put("/user/:userId", (req, res) => {

  let modifiedUser = req.body;

  let userIndex = users.findIndex(
    (userObj) => userObj.id === modifiedUser.id
  );

  if (userIndex === -1) {

    res.json({
      message: "User Not Found"
    });

  } else {

    users.splice(userIndex, 1, modifiedUser);

    res.json({
      message: "User Updated",
      payload: users
    });

  }

});


// =====================================================
// DELETE USER BY ID
// DELETE http://localhost:8080/user/200
// =====================================================

app.delete("/user/:userId", (req, res) => {

  let idOfUser = Number(req.params.userId);

  let index = users.findIndex(
    (userObj) => userObj.id === idOfUser
  );

  if (index === -1) {

    res.json({
      message: "User Not Found"
    });

  } else {

    users.splice(index, 1);

    res.json({
      message: "User Deleted",
      payload: users
    });

  }

});


// =====================================================
// START SERVER
// =====================================================

app.listen(PORT, () => {
  console.log(`Server Listening On Port ${PORT}`);
});