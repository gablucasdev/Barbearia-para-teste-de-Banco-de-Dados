const path = require("path")

// Apenas Nome Atual do Arquivo
console.log(path.basename(__filename));

// Diretorio Atual
console.log(path.dirname(__filename));

// Extesão do Arquivo
console.log(path.extname(__filename));

// Criar Objeto path
console.log(path.parse(__filename));

// JUntar Caminho de Arquivos
console.log(path.join(__dirname, 'teste', 'index.js'));

// 