const sqlite3 = require('sqlite3');
const {open} = require('sqlite');

const criarBanco = async () => {
    const db = await open({
        filename: './database.db',
        driver: sqlite3.Database,
    })

    



    await db.exec(`
        CREATE TABLE IF NOT EXISTS cuidarIdosos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome_paciente TEXT,
        idade INTEGER,
        historico_medico TEXT,
        hora_atendimento TEXT,
        data_atendimento TEXT,
        medicamento_aplicado TEXT
        )
        
        
        
        
        `);
        

        console.log("Banco de dados configurado: A tabela de pacientes está pronta");

        


    const checagem = await db.get(`SELECT COUNT (*) AS total FROM cuidarIdosos`)
    
    if (checagem.total ===0) {
        await db.exec(`
            INSERT INTO cuidarIdosos(nome_paciente, idade, historico_medico, hora_atendimento, data_atendimento, medicamento_aplicado)
            VALUES 
            ('João Silva', 75, 'Hipertensão, Diabetes', '08:00', '25/02/2026', 'Losartana'),
            ('Maria Oliveira', 80, 'Artrite, Insuficiência Cardíaca', '10:00', '26/02/2026', 'Diclofenaco')
            
            
            
            
            
            `);
    } else {
        console.log(`Banco pronto com ${checagem.total} de pacientes atendidos`);
    }


    const todosOsPacientes = await db.all(`SELECT * FROM cuidarIdosos`)
    console.table(todosOsPacientes);

    const medicamentos = await db.all(`SELECT * FROM cuidarIdosos WHERE medicamento_aplicado = "Losartana"`);

    console.table(medicamentos);



    const resultadoFinal = await db.all(`SELECT * FROM cuidarIdosos`);
    console.table(resultadoFinal)
    return db;

    









    
};

module.exports = {criarBanco}

