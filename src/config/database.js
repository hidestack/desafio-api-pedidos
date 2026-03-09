const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        // Cria um servidor MongoDB na memória do seu computador
        const mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();

        // Conecta o Mongoose nesse banco local e invisível
        await mongoose.connect(uri);
        console.log('✅ Banco de Dados em Memória conectado com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao conectar ao banco:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;