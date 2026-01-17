// Dados de eventos por cidade e data
const eventos = {
    "sao_paulo": {
        "2025-12-25": [
            {
                titulo: "Natal Luz no Parque Ibirapuera",
                descricao: "Espetáculo de luzes, shows musicais e apresentações natalinas no principal parque da cidade.",
                local: "Parque Ibirapuera",
                hora: "18:00 - 23:00",
                data: "25/12/2025"
            },
            {
                titulo: "Concerto de Natal na Sala São Paulo",
                descricao: "Orquestra Sinfônica do Estado de São Paulo apresenta repertório natalino.",
                local: "Sala São Paulo",
                hora: "20:00",
                data: "25/12/2025"
            }
        ],
        "2025-12-31": [
            {
                titulo: "Reveillon da Paulista",
                descricao: "Uma das maiores festas de ano novo do mundo, com show pirotécnico e atrações musicais.",
                local: "Avenida Paulista",
                hora: "22:00 - 02:00",
                data: "31/12/2025"
            }
        ],
        "2026-01-25": [
            {
                titulo: "Aniversário de São Paulo",
                descricao: "Desfile cívico, shows gratuitos e atividades culturais em comemoração aos 472 anos da cidade.",
                local: "Vários locais",
                hora: "09:00 - 22:00",
                data: "25/01/2026"
            }
        ],
        "2026-02-15": [
            {
                titulo: "Carnaval de Rua de São Paulo",
                descricao: "Blocos de rua, trios elétricos e shows gratuitos em diversos bairros da cidade.",
                local: "Centro e bairros",
                hora: "14:00 - 02:00",
                data: "15/02/2026"
            }
        ]
    },
    "rio_de_janeiro": {
        "2025-12-25": [
            {
                titulo: "Natal no Lago Rodrigo de Freitas",
                descricao: "Árvore de Natal flutuante com show pirotécnico e apresentações musicais.",
                local: "Lago Rodrigo de Freitas",
                hora: "19:00 - 22:00",
                data: "25/12/2025"
            }
        ],
        "2025-12-31": [
            {
                titulo: "Reveillon de Copacabana",
                descricao: "Festa de ano novo mais famosa do Brasil, com shows e queima de fogos espetacular.",
                local: "Praia de Copacabana",
                hora: "20:00 - 03:00",
                data: "31/12/2025"
            }
        ],
        "2026-02-15": [
            {
                titulo: "Desfile das Escolas de Samba",
                descricao: "O maior espetáculo da Terra. Desfiles das escolas do Grupo Especial no Sambódromo.",
                local: "Sambódromo da Marquês de Sapucaí",
                hora: "21:00 - 06:00",
                data: "15/02/2026"
            }
        ]
    },
    "salvador": {
        "2025-12-25": [
            {
                titulo: "Natal dos Orixás no Pelourinho",
                descricao: "Celebração que une tradições cristãs e afro-brasileiras com música e dança.",
                local: "Pelourinho",
                hora: "16:00 - 22:00",
                data: "25/12/2025"
            }
        ],
        "2025-12-31": [
            {
                titulo: "Reveillon da Bahia",
                descricao: "Celebração de ano novo com ritmos baianos e oferendas a Iemanjá na praia.",
                local: "Praia do Porto da Barra",
                hora: "20:00 - 03:00",
                data: "31/12/2025"
            }
        ],
        "2026-02-15": [
            {
                titulo: "Carnaval de Salvador",
                descricao: "Maior carnaval de rua do mundo, com trios elétricos e artistas baianos.",
                local: "Circuitos Dodô e Osmar",
                hora: "16:00 - 08:00",
                data: "15/02/2026"
            }
        ]
    },
    "recife": {
        "2025-12-25": [
            {
                titulo: "Natal no Recife Antigo",
                descricao: "Vila Natalina, apresentações de maracatu e shows regionais.",
                local: "Recife Antigo",
                hora: "17:00 - 23:00",
                data: "25/12/2025"
            }
        ],
        "2025-12-31": [
            {
                titulo: "Reveillon no Marco Zero",
                descricao: "Festa de ano novo com shows de frevo e queima de fogos sobre o Rio Capibaribe.",
                local: "Marco Zero",
                hora: "20:00 - 02:00",
                data: "31/12/2025"
            }
        ],
        "2026-02-15": [
            {
                titulo: "Carnaval do Recife",
                descricao: "Famoso pelo Galo da Madrugada, maior bloco carnavalesco do mundo.",
                local: "Centro do Recife",
                hora: "06:00 - 18:00",
                data: "15/02/2026"
            }
        ]
    },
    "brasilia": {
        "2025-12-25": [
            {
                titulo: "Natal na Esplanada",
                descricao: "Show de luzes nos prédios públicos e apresentações de corais.",
                local: "Esplanada dos Ministérios",
                hora: "19:00 - 22:00",
                data: "25/12/2025"
            }
        ],
        "2025-12-31": [
            {
                titulo: "Reveillon do Pontão",
                descricao: "Festa de ano novo à beira do Lago Paranoá com DJs e queima de fogos.",
                local: "Pontão do Lago Sul",
                hora: "21:00 - 03:00",
                data: "31/12/2025"
            }
        ],
        "2026-01-01": [
            {
                titulo: "Ano Novo na Capital",
                descricao: "Celebração do novo ano com atividades culturais no Parque da Cidade.",
                local: "Parque da Cidade",
                hora: "10:00 - 18:00",
                data: "01/01/2026"
            }
        ]
    }
};

// Feriados por cidade
const feriados = {
    "sao_paulo": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-01-25", "2026-02-15"],
    "rio_de_janeiro": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-01-20", "2026-02-15"],
    "belo_horizonte": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-02-15"],
    "salvador": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-02-02", "2026-02-15"],
    "fortaleza": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-02-15"],
    "brasilia": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-02-15"],
    "curitiba": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-02-15"],
    "recife": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-02-15"],
    "porto_alegre": ["2025-12-25", "2025-12-31", "2026-01-01", "2026-02-15"]
};

// Estado da aplicação
let state = {
    currentDate: new Date(2025, 11, 1), // Dezembro 2025
    selectedCity: "",
    selectedDate: null,
    currentEvents: []
};

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    // Configurar alternância de tema
    const themeSwitch = document.getElementById('theme-switch');
    const themeLabel = document.getElementById('theme-label');

    themeSwitch.addEventListener('change', function () {
        if (this.checked) {
            document.body.classList.add('dark-theme');
            themeLabel.textContent = 'Tema claro';
        } else {
            document.body.classList.remove('dark-theme');
            themeLabel.textContent = 'Tema escuro';
        }
    });

    // Inicializar calendário
    renderCalendar();

    // Configurar navegação do calendário
    document.querySelector('.prev-month').addEventListener('click', previousMonth);
    document.querySelector('.next-month').addEventListener('click', nextMonth);

    // Configurar seleção de cidade
    document.getElementById('city-select').addEventListener('change', function () {
        state.selectedCity = this.value;
        renderCalendar();
        clearEvents();
    });

    // Configurar botões de notificação
    document.getElementById('whatsapp-btn').addEventListener('click', sendWhatsAppNotification);
    document.getElementById('email-btn').addEventListener('click', sendEmailNotification);
});

// Funções do calendário
function renderCalendar() {
    const year = state.currentDate.getFullYear();
    const month = state.currentDate.getMonth();

    // Atualizar título do mês/ano
    const monthNames = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    document.getElementById('current-month-year').textContent = `${monthNames[month]} ${year}`;

    // Obter primeiro dia do mês e último dia do mês
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    // Obter o dia da semana do primeiro dia (0 = Domingo, 1 = Segunda, etc.)
    const firstDayIndex = firstDay.getDay();

    // Obter o dia de hoje
    const today = new Date();
    const todayFormatted = formatDate(today);

    // Limpar calendário
    const calendarDays = document.getElementById('calendar-days');
    calendarDays.innerHTML = '';

    // Adicionar dias vazios para preencher a primeira semana
    for (let i = 0; i < firstDayIndex; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.classList.add('day', 'empty');
        calendarDays.appendChild(emptyDay);
    }

    // Adicionar os dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('button');
        dayElement.classList.add('day');
        dayElement.textContent = day;
        dayElement.setAttribute('aria-label', `${day} de ${monthNames[month]} de ${year}`);

        // Formatar data para comparação
        const currentDateFormatted = formatDate(new Date(year, month, day));

        // Verificar se é hoje
        if (currentDateFormatted === todayFormatted) {
            dayElement.classList.add('today');
        }

        // Verificar se é feriado na cidade selecionada
        if (state.selectedCity && feriados[state.selectedCity]) {
            if (feriados[state.selectedCity].includes(currentDateFormatted)) {
                dayElement.classList.add('holiday');
                dayElement.setAttribute('data-date', currentDateFormatted);
                dayElement.addEventListener('click', () => selectDate(currentDateFormatted));
            }
        }

        calendarDays.appendChild(dayElement);
    }
}

function previousMonth() {
    state.currentDate.setMonth(state.currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    state.currentDate.setMonth(state.currentDate.getMonth() + 1);
    renderCalendar();
}

function selectDate(dateString) {
    state.selectedDate = dateString;

    // Remover seleção anterior
    document.querySelectorAll('.day.selected').forEach(day => {
        day.classList.remove('selected');
    });

    // Adicionar seleção ao dia clicado
    document.querySelectorAll('.day').forEach(day => {
        if (day.getAttribute('data-date') === dateString) {
            day.classList.add('selected');
        }
    });

    // Exibir eventos da data selecionada
    displayEvents(dateString);
}

function displayEvents(dateString) {
    const eventsList = document.getElementById('events-list');

    // Limpar eventos anteriores
    clearEvents();

    // Verificar se há eventos para esta cidade e data
    if (!state.selectedCity || !eventos[state.selectedCity] || !eventos[state.selectedCity][dateString]) {
        eventsList.innerHTML = '<p class="no-events">Nenhum evento cultural encontrado para esta data.</p>';
        state.currentEvents = [];
        return;
    }

    // Obter eventos para esta data
    const eventosDoDia = eventos[state.selectedCity][dateString];
    state.currentEvents = eventosDoDia;

    // Criar elementos para cada evento
    eventsList.innerHTML = '';

    eventosDoDia.forEach(evento => {
        const eventElement = document.createElement('div');
        eventElement.className = 'event-item';
        eventElement.innerHTML = `
                    <div class="event-date">${evento.data}</div>
                    <h3>${evento.titulo}</h3>
                    <div class="event-details">
                        <div class="event-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${evento.local}</span>
                        </div>
                        <div class="event-detail">
                            <i class="fas fa-clock"></i>
                            <span>${evento.hora}</span>
                        </div>
                    </div>
                    <p class="event-description">${evento.descricao}</p>
                `;
        eventsList.appendChild(eventElement);
    });
}

function clearEvents() {
    state.currentEvents = [];
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function sendWhatsAppNotification() {
    if (!state.selectedCity || !state.selectedDate || state.currentEvents.length === 0) {
        alert('Por favor, selecione uma cidade e uma data com eventos para receber as informações.');
        return;
    }

    const cityName = document.getElementById('city-select').options[document.getElementById('city-select').selectedIndex].text;
    const dateFormatted = state.selectedDate.split('-').reverse().join('/');

    let message = `Informações sobre eventos culturais em ${cityName} na data ${dateFormatted}:\n\n`;

    state.currentEvents.forEach((evento, index) => {
        message += `*${evento.titulo}*\n`;
        message += `📅 ${evento.data} | 🕒 ${evento.hora}\n`;
        message += `📍 ${evento.local}\n`;
        message += `${evento.descricao}\n\n`;
    });

    // Codificar a mensagem para URL
    const encodedMessage = encodeURIComponent(message);

    // Abrir WhatsApp Web com a mensagem pré-preenchida
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
}

function sendEmailNotification() {
    if (!state.selectedCity || !state.selectedDate || state.currentEvents.length === 0) {
        alert('Por favor, selecione uma cidade e uma data com eventos para receber as informações.');
        return;
    }

    const cityName = document.getElementById('city-select').options[document.getElementById('city-select').selectedIndex].text;
    const dateFormatted = state.selectedDate.split('-').reverse().join('/');

    let subject = `Informações sobre eventos culturais em ${cityName} - ${dateFormatted}`;

    let body = `Segue abaixo informações sobre os eventos culturais em ${cityName} na data ${dateFormatted}:\n\n`;

    state.currentEvents.forEach((evento, index) => {
        body += `Título: ${evento.titulo}\n`;
        body += `Data: ${evento.data}\n`;
        body += `Horário: ${evento.hora}\n`;
        body += `Local: ${evento.local}\n`;
        body += `Descrição: ${evento.descricao}\n\n`;
    });

    body += `\n--\nInformações fornecidas pelo site Atividades Culturais`;

    // Codificar assunto e corpo para URL
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);

    // Abrir cliente de e-mail padrão
    window.open(`mailto:?subject=${encodedSubject}&body=${encodedBody}`);
}