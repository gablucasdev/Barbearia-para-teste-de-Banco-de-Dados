const mongoose = require('mongoose')

const connectToDatabase = async () => {
    await mongoose.connect('mongodb+srv://gabriellucas:<db_password>@users.k0hk5.mongodb.net/?retryWrites=true&w=majority&appName=Users', (error) => {
        if (error) {
            return console.log('Ocorreu um erro ao tentar se conectar com o banco de dados: ', error);
        }

        return console.log('Conexão com o banco de dados realisada com sucesso ');
    });
};

module.exports = connectToDatabase