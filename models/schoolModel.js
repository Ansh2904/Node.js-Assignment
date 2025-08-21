const db = require("../config/db");

const School = {
  addSchool: (data, callback) => {
    const { name, address, latitude, longitude } = data;
    const query = "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";
    db.query(query, [name, address, latitude, longitude], callback);
  },

  getAllSchools: callback => {
    db.query("SELECT * FROM schools", callback);
  }
};

module.exports = School;
