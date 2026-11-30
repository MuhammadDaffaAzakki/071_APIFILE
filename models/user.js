module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define("User", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            autoIncrement: true
        },
        email: {
            typre: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        password: {
            typre: DataTypes.STRING,
            allowNull: false
        }
    });

    return User;
};