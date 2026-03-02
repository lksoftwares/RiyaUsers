const { where } = require("sequelize");
const { Users } = require("../models/index");

exports.getAllUsers = async (req, res) => {

  try {
    const user = await Users.findAll({});

    console.log("users fetched successfully");

    res.status(200).json(user);
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  const { name, password, email } = req.body;

  try {
    const user = await Users.create({
      name: name,
      password: password,
      email: email,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    console.log("user created successfully");

    res.status(200).json({message: 'user created successfully'});
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await Users.update({name: 'Riyaaa'},
        {where:{id:id}}
    );

    console.log("user created successfully");

    res.status(200).json({message: 'user updated successfully'});
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await Users.destroy({ 
        where: {id: id}
     });

    console.log("user deleted successfully");

    res.status(200).json({message: 'user deleted successfully'});
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};