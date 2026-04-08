const express = require('express');
const {criarBanco} = require('./database')
const cors = require('cors')
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    
    res.send(`
        <body>
            <h1>CuidarIdosos</h1>
            <h2>Gestão de cuidados com idosos</h2>
        
        
        </body>
        
        `)
});



app.get('/cuidarIdosos', async (req, res) => {
    const db = await criarBanco()
    const listaPacientes = await db.all(`SELECT * FROM cuidarIdosos`)
    res.json(listaPacientes)
});

app.get('/cuidarIdosos/:id', async (req, res) => {
    const {id} = req.params
    const db = await criarBanco()
    const pacienteEspecifico = await db.all(`SELECT * FROM cuidarIdosos WHERE id = ?`, [id])
    res.json(pacienteEspecifico)
} )

app.post('/cuidarIdosos', async (req, res) => {
    const {nome_paciente, idade, historico_medico, hora_atendimento, data_atendimento, medicamento_aplicado} = req.body
    const db = await criarBanco()
    await db.run(`INSERT INTO cuidarIdosos(nome_paciente, idade, historico_medico, hora_atendimento, data_atendimento, medicamento_aplicado) VALUES (?, ?, ?, ?, ?, ?)`, [nome_paciente, idade, historico_medico, hora_atendimento, data_atendimento, medicamento_aplicado])
    res.send(`Novo paciente atendido: ${nome_paciente} atendido na data ${data_atendimento}`)
})


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://Localhost:${PORT}`);
});

