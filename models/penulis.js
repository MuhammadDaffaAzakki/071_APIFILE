module.exports = (sequelize, DataTypes) => {
    const Penulis = sequelize.define("Penulis", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false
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
    }, {
        tableName: "penulis",
        timestamps: true
    });

    Penulis.associate = (models) => {
        Penulis.hasMany(models.Komik, {
            foreignKey: "penulis_id",
            as: "komik"
        });
    };

    return Penulis;
};