// importação dos modelos do Sequelize (relacional) e do Mongoose (não relacional)
const { Participante, Espaco, Reserva } = require('../model/modelosSequelize.js');
const { Equipamento } = require('../model/modelosMongoose.js');

// função responsável pela tela principal
exports.tela_principal = async function (req, res) {
    const pesquisa = req.body && req.body.pesquisa ? req.body.pesquisa.trim() : '';

    // lista os equipamentos recuperando apenas os campos exibidos, ordenados por nome e limitados a 6
    const filtro = pesquisa ? { $text: { $search: pesquisa } } : {};
    const equipamentos = await Equipamento.find(
        filtro,
        ['nome', 'categoria', 'quantidade_disponivel'],
        { sort: { nome: 1 }, limit: 6 },
    );

    const contexto = {
        titulo_pagina: pesquisa ? `Resultados para "${pesquisa}"` : "Centro de Atividades",
        equipamentos: equipamentos.map((e) => ({
            id: e._id.toString(),
            nome: e.nome,
            categoria: e.categoria,
            quantidade_disponivel: e.quantidade_disponivel,
        })),
        pesquisa: pesquisa,
    }
    // renderiza o arquivo index.hbs
    res.render('index', contexto);
}

// função responsável pelo povoamento inicial dos bancos de dados
exports.cria_dados = async function (req, res) {
    // 3 participantes
    const ana = await Participante.create({ nome: 'Ana Martins', email: 'ana.martins@email.com.br', telefone: '(32) 99999-9999' });
    const bruno = await Participante.create({ nome: 'Bruno Silva', email: 'bruno.silva@email.com.br', telefone: '(31) 98888-8888' });
    const carla = await Participante.create({ nome: 'Carla Souza', email: 'carla.souza@email.com.br', telefone: '(33) 97171-7171' });

    // 3 espaços
    const auditorio = await Espaco.create({ nome: 'Auditório', localizacao: 'Térreo', capacidade_pessoas: 120 });
    const laboratorio = await Espaco.create({ nome: 'Laboratório', localizacao: '1º andar', capacidade_pessoas: 30 });
    const salaReunioes = await Espaco.create({ nome: 'Sala de Reuniões', localizacao: '2º andar', capacidade_pessoas: 12 });

    // 10 equipamentos
    await Equipamento.create({
        nome: 'Caixa de Som Portátil', categoria: 'AUDIO', quantidade_disponivel: 0,
        detalhes: { potencia: '50 W', conexao: 'Bluetooth', bateria: '8 horas' },
    });
    await Equipamento.create({
        nome: 'Computador Desktop', categoria: 'INFORMATICA', quantidade_disponivel: 3,
        detalhes: { processador: 'Intel Core i5', memoria: '16 GB', armazenamento: 'SSD 512 GB' },
    });
    await Equipamento.create({
        nome: 'Câmera de Vídeo', categoria: 'VIDEO', quantidade_disponivel: 4,
        detalhes: { resolucao: '4K', zoom: '20x', armazenamento: 'Cartão SD' },
    });
    const mesaSom = await Equipamento.create({
        nome: 'Mesa de Som', categoria: 'AUDIO', quantidade_disponivel: 3,
        detalhes: { canais: 12, alimentacao: 'Bivolt' },
    });
    const microfone = await Equipamento.create({
        nome: 'Microfone sem Fio', categoria: 'AUDIO', quantidade_disponivel: 2,
        detalhes: { tipo: 'Dinâmico', alcance: '50 metros' },
    });
    await Equipamento.create({
        nome: 'Monitor', categoria: 'INFORMATICA', quantidade_disponivel: 6,
        detalhes: { tela: '24 polegadas', conexao: 'HDMI' },
    });
    const projetor = await Equipamento.create({
        nome: 'Projetor Multimídia', categoria: 'VIDEO', quantidade_disponivel: 2,
        detalhes: { lumens: 3500, resolucao: '1920x1080', saidas: 'HDMI e VGA' },
    });
    await Equipamento.create({
        nome: 'Tela de Projeção', categoria: 'VIDEO', quantidade_disponivel: 5,
        detalhes: { tamanho: '100 polegadas', formato: '16:9' },
    });
    await Equipamento.create({
        nome: 'Notebook', categoria: 'INFORMATICA', quantidade_disponivel: 1,
        detalhes: { processador: 'Intel Core i3', memoria: '8 GB', tela: '15 polegadas' },
    });
    await Equipamento.create({
        nome: 'Tablet', categoria: 'INFORMATICA', quantidade_disponivel: 0,
        detalhes: { tela: '11 polegadas', armazenamento: '128 GB' },
    });

    // 3 reservas
    await Reserva.create({
        data_uso: '2026-12-10', periodo: 'MANHA', quantidade: 1, status: 'PENDENTE',
        equipamento_mongodb_id: microfone._id.toString(),
        participante_id: ana.id, espaco_id: auditorio.id,
    });
    await Reserva.create({
        data_uso: '2026-12-11', periodo: 'TARDE', quantidade: 1, status: 'CONFIRMADA',
        equipamento_mongodb_id: mesaSom._id.toString(),
        participante_id: bruno.id, espaco_id: salaReunioes.id,
    });
    await Reserva.create({
        data_uso: '2026-12-12', periodo: 'NOITE', quantidade: 1, status: 'CANCELADA',
        equipamento_mongodb_id: projetor._id.toString(),
        participante_id: carla.id, espaco_id: laboratorio.id,
    });

    // redireciona para a página principal
    res.redirect('/');
}
