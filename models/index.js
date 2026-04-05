const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: 'smart_parking.db',
    logging: false,
});

module.exports = sequelize;