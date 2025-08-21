const fs = require('fs');
const path = require('path');

// Criar umas pasta
//fs.mkdir(path.join(__dirname, '/teste'), (error)  => {
//    if (error) {
//    return console.log('ERROR: ', error);
//    }
//
//    console.log('Pasta Criada com Sucesso!');
//});

// Criar um Arquivo
fs.writeFile(path.join(__dirname, '/teste', 'teste.txt'), 'Hello Node!', (error) => {
    if (error) {
        return console.log('ERROR: ', error);
    }

    console.log('Arquivo Criado com Sucesso:')

    // Adicionar à um Arquivo
    fs.appendFile(path.join(__dirname, '/teste', 'teste.txt'), ' Hello World', (error) => {
        if (error) {
            return console.log('ERROR: ', error)
        }

        console.log('Texto adicionado com sucesso!')
    })

    // Ler Arquivo
    fs.readFile(path.join(__dirname, '/teste', 'teste.txt'), 'utf8', (error, data) => {
        if (error) {
            return console.log('ERROR: ', error)
        }

        console.log(data)
    })
}
);

