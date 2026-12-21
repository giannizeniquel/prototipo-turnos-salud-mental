// Turnos Salud Mental - Prototipo - Persistencia simulada con localStorage
// NO es base de datos real. Solo para que el prototipo recuerde entre pantallas en el mismo celular/navegador.
// En el sistema real esto lo hace PostgreSQL.
const KEY = 'turnos-sm-prototipo-v1';
const DEFAULT = {
    // Datos de ejemplo (ficticios): identidad y red de apoyo
    pacienteNombre: 'Gianni Ejemplo',
    pacienteDNI: '00.000.000',
    acompananteNombre: 'Rosa Ejemplo (Madre / Conviviente)',
    acompananteTel: '000-000-0000',
    // Profesionales (Ficticios verosímiles)
    profPsicologia: 'Lic. Méndez, Valeria',
    consPsicologia: 'Consultorio 17',
    profPsiquiatria: 'Dra. Benítez, Sofía',
    consPsiquiatria: 'Consultorio 3',
    // Flujo operativo
    guardiaIngreso: 'SMG-1042',
    guardiaControl: 'SMG-1042-C',
    controlRealizado: false,
    solicitudEnviada: false,     // true cuando Gianni pulsa "Enviar solicitud"
    turnoConfirmado: false,      // true cuando la Admin pulsa "Aprobar"
    protocoloBase: '2026-11873',
    autoConfirmar: false, // Flag de servicio: si esta en true con planilla abierta, confirma directo
    cuposJueves: 4,
    cuposMartes: 2,
    bandejaGianni: 'pendiente', // pendiente | aprobado | rechazado
    ordenNueva: false, // SM-8490 (Diciembre)
    atendidoGianni: false,
    planillaMes: 'Noviembre 2026',
    // Planilla de Diciembre: la publica María; sin publicar no se puede pedir turno
    planillaDiciembrePublicada: false,
    avisoPlanilla: false,        // el paciente tocó "Avisame cuando se publique"
    turnoDicConfirmado: false,
    protocoloDic: '2026-11890',
    cuposDic: 12,
    // Auto Check-in para el día del turno
    llegadaGianni: 'sin_aviso', // 'sin_aviso' | 'en_sala' | 'demorado'
    pacienteNota: '', // nota opcional en curso (borrador protegido)
};

function load() {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return { ...DEFAULT };
        return { ...DEFAULT, ...JSON.parse(raw) };
    } catch (e) {
        return { ...DEFAULT };
    }
}

function save(s) {
    localStorage.setItem(KEY, JSON.stringify(s));
    render();
}

let S = load();

function render() {
    // 1. Paciente: Estados de Turno
    const secSacar = document.getElementById('sacar-turno');
    const secProvisoria = document.getElementById('solicitud-provisoria');
    const secConfirmado = document.getElementById('confirmado');
    const btnSacar = document.getElementById('btn-sacar');

    if (S.ordenNueva) {
        // Atención terminada: emitida la nueva orden SM-8490; el caso queda atendido
        if (secSacar) secSacar.classList.add('hidden');
        if (secProvisoria) secProvisoria.classList.add('hidden');
        if (secConfirmado) secConfirmado.classList.add('hidden');
    } else if (S.turnoConfirmado) {
        if (secSacar) secSacar.classList.add('hidden');
        if (secProvisoria) secProvisoria.classList.add('hidden');
        if (secConfirmado) secConfirmado.classList.remove('hidden');
        if (btnSacar) btnSacar.classList.add('hidden');
        if (btnSacar) btnSacar.textContent = '✅ Turno TUR-2026-11873 confirmado ↓';
    } else if (S.solicitudEnviada) {
        if (secSacar) secSacar.classList.add('hidden');
        if (secProvisoria) secProvisoria.classList.remove('hidden');
        if (secConfirmado) secConfirmado.classList.add('hidden');
        if (btnSacar) btnSacar.classList.add('hidden');
        if (btnSacar) btnSacar.textContent = '🟡 Solicitud SOL-2026-11873 — En revisión ↓';
    } else {
        if (secSacar) secSacar.classList.add('hidden');
        if (secProvisoria) secProvisoria.classList.add('hidden');
        if (secConfirmado) secConfirmado.classList.add('hidden');
        if (btnSacar) btnSacar.classList.remove('hidden');
        if (btnSacar) btnSacar.textContent = 'Sacar turno de Psicología →';
    }

    const cuposEl = document.getElementById('cupos-jueves');
    if (cuposEl) cuposEl.textContent = 'Quedan ' + S.cuposJueves + ' cupos';

    const kpiTurno = document.getElementById('kpi-turno-confirmado');
    if (kpiTurno) kpiTurno.querySelector('b').textContent = S.turnoConfirmado ? '1' : '0';

    const checkinFeedback = document.getElementById('checkin-feedback');
    if (checkinFeedback) {
        if (S.llegadaGianni === 'en_sala') {
            checkinFeedback.innerHTML = '<span style="color:#067647;font-weight:600;">✅ Avisaste que ya estás en sala de espera. La Lic. Méndez ya lo ve en su consultorio.</span>';
        } else if (S.llegadaGianni === 'demorado') {
            checkinFeedback.innerHTML = '<span style="color:#b54708;font-weight:600;">⏱ Avisaste demora al consultorio. Se llamará a otro paciente primero para que no pierdas tu lugar.</span>';
        } else {
            checkinFeedback.innerHTML = '';
        }
    }

    const recordatorio = document.getElementById('recordatorio-guardia');
    if (recordatorio) recordatorio.classList.toggle('hidden', S.controlRealizado);

    // 2. Administrativa
    const badgeGianni = document.getElementById('badge-gianni');
    if (badgeGianni) {
        if (S.bandejaGianni === 'aprobado') { badgeGianni.textContent = 'CONFIRMADO'; badgeGianni.className = 'badge green'; }
        else if (S.bandejaGianni === 'rechazado') { badgeGianni.textContent = 'RECHAZADA'; badgeGianni.className = 'badge red'; }
        else { badgeGianni.textContent = 'EN REVISIÓN'; badgeGianni.className = 'badge yellow'; }
    }
    const filaPendiente = document.getElementById('fila-gianni-pendiente');
    const filaConfirmado = document.getElementById('fila-gianni-confirmado');
    const badgeTab1 = document.getElementById('badge-tab1-pendientes');
    const badgeTab3 = document.getElementById('badge-total-confirmados');
    const kpiTab1 = document.getElementById('kpi-tab1-pendientes');
    const haySolicitudActiva = S.solicitudEnviada && !S.ordenNueva && S.bandejaGianni === 'pendiente' && !S.turnoConfirmado;
    if (kpiTab1) kpiTab1.querySelector('b').textContent = haySolicitudActiva ? '1' : '0';
    if (S.turnoConfirmado) {
        if (filaPendiente) filaPendiente.classList.add('hidden');
        if (filaConfirmado) filaConfirmado.classList.remove('hidden');
        if (badgeTab1) { badgeTab1.textContent = '0 PENDIENTES'; badgeTab1.className = 'badge green'; }
        if (badgeTab3) badgeTab3.textContent = '10 CONFIRMADOS';
        const btnAprobar = document.querySelector('button[onclick="SM.aprobarGianni(this)"]');
        if (btnAprobar) { btnAprobar.textContent = '✅ Turno TUR-2026-11873 confirmado'; btnAprobar.disabled = true; }
    } else if (S.solicitudEnviada && !S.ordenNueva) {
        if (filaPendiente) filaPendiente.classList.remove('hidden');
        if (filaConfirmado) filaConfirmado.classList.add('hidden');
        if (badgeTab1) { badgeTab1.textContent = '1 PENDIENTE'; badgeTab1.className = 'badge yellow'; }
        if (badgeTab3) badgeTab3.textContent = '9 CONFIRMADOS';
        const btnAprobar = document.querySelector('button[onclick="SM.aprobarGianni(this)"]');
        if (btnAprobar) { btnAprobar.textContent = 'Aprobar'; btnAprobar.disabled = false; }
    } else {
        if (filaPendiente) filaPendiente.classList.add('hidden');
        if (filaConfirmado) filaConfirmado.classList.add('hidden');
        if (badgeTab1) { badgeTab1.textContent = '0 PENDIENTES'; badgeTab1.className = 'badge green'; }
        if (badgeTab3) badgeTab3.textContent = '9 CONFIRMADOS';
        const btnAprobar = document.querySelector('button[onclick="SM.aprobarGianni(this)"]');
        if (btnAprobar) { btnAprobar.textContent = 'Aprobar'; btnAprobar.disabled = true; }
    }
    const cuposAdmin = document.getElementById('cupos-admin-jueves');
    if (cuposAdmin) cuposAdmin.textContent = 12 - S.cuposJueves + ' de 12 cupos • ' + S.cuposJueves + ' libres';
    const kpiAdminJueves = document.getElementById('kpi-admin-jueves');
    if (kpiAdminJueves) kpiAdminJueves.querySelector('b').textContent = (12 - S.cuposJueves) + ' / 12';
    // 3. Profesional
    const ordenNueva = document.getElementById('orden-nueva');
    if (ordenNueva && S.ordenNueva) {
        ordenNueva.classList.remove('hidden');
        const btnGen = document.querySelector('button[onclick="SM.generarOrden()"]');
        if (btnGen) {
            btnGen.textContent = '✅ Orden SM-8490 emitida';
            btnGen.disabled = true;
        }
    }
    const badgeAtendiendo = document.getElementById('badge-atendiendo-gianni');
    if (badgeAtendiendo) {
        if (S.ordenNueva) {
            badgeAtendiendo.textContent = 'ATENDIDO';
            badgeAtendiendo.className = 'badge green';
        } else if (S.turnoConfirmado && !S.atendidoGianni) {
            if (S.llegadaGianni === 'en_sala') {
                badgeAtendiendo.textContent = '🟢 EN SALA (Presente)';
                badgeAtendiendo.className = 'badge green';
            } else if (S.llegadaGianni === 'demorado') {
                badgeAtendiendo.textContent = '⏱ AVISÓ DEMORA';
                badgeAtendiendo.className = 'badge yellow';
            } else {
                badgeAtendiendo.textContent = 'ATENDIENDO';
                badgeAtendiendo.className = 'badge yellow';
            }
        } else {
            // Sin aprobación del turno no hay atención posible: sin badge de consulta
            badgeAtendiendo.classList.add('hidden');
        }
    }
    const atendiendo = document.getElementById('atendiendo');
    if (atendiendo) atendiendo.classList.toggle('hidden', !(S.turnoConfirmado && !S.atendidoGianni));
    const headerOrdenes = document.getElementById('ordenes-header');
    if (headerOrdenes) headerOrdenes.textContent = S.ordenNueva ? 'Tenés 2 órdenes vigentes' : 'Tenés 2 órdenes para sacar turno';
    const ordenPaciente = document.getElementById('orden-nueva-paciente');
    if (ordenPaciente && S.ordenNueva) ordenPaciente.classList.remove('hidden');
    const secOrdenVigente = document.getElementById('orden-vigente');
    if (secOrdenVigente) secOrdenVigente.classList.toggle('hidden', !!S.ordenNueva);
    if (secConfirmado && S.ordenNueva) secConfirmado.classList.add('hidden');

    renderPlanillaDiciembre();
}

// Planilla de Diciembre: María publica, el paciente pide turno o pide aviso
function renderPlanillaDiciembre() {
    // Lado administrativa: estado de la planilla y bloque de Diciembre
    const estadoPlanilla = document.getElementById('estado-planilla-dic');
    if (estadoPlanilla) estadoPlanilla.textContent = S.planillaDiciembrePublicada ? 'Publicada' : 'Sin publicar';

    const btnPublicar = document.getElementById('btn-publicar-dic');
    if (btnPublicar) {
        btnPublicar.textContent = S.planillaDiciembrePublicada ? '✅ Planilla de Diciembre publicada' : 'Publicar planilla de Diciembre';
        btnPublicar.disabled = S.planillaDiciembrePublicada;
    }

    const filaBloqueDic = document.getElementById('fila-bloque-dic');
    if (filaBloqueDic) filaBloqueDic.classList.toggle('hidden', !S.planillaDiciembrePublicada);

    const cuposDicEl = document.getElementById('cupos-dic');
    if (cuposDicEl) cuposDicEl.textContent = (12 - S.cuposDic) + ' de 12 ocupados • ' + S.cuposDic + ' libres';

    // Lado paciente: la orden SM-8490 se ve siempre, pero sin planilla no se puede pedir turno
    const estadoDic = document.getElementById('dic-estado');
    if (estadoDic) {
        estadoDic.textContent = S.planillaDiciembrePublicada
            ? 'Ya hay turnos publicados.'
            : 'Orden vigente, sin turnos disponibles todavía.';
    }

    const detalleDic = document.getElementById('dic-detalle');
    if (detalleDic) {
        detalleDic.textContent = S.planillaDiciembrePublicada
            ? 'Planilla de Diciembre publicada. Elegí un bloque abajo para sacar turno.'
            : 'Sin turnos disponibles, planilla no cargada. Todavía no hay turnos publicados.';
    }

    const btnAvisame = document.getElementById('btn-avisame-dic');
    if (btnAvisame) {
        btnAvisame.classList.toggle('hidden', S.planillaDiciembrePublicada);
        btnAvisame.disabled = S.avisoPlanilla;
        btnAvisame.textContent = S.avisoPlanilla ? '🔔 Te avisaremos cuando se publique' : '🔔 Avisame cuando se publique';
    }

    const secSacarDic = document.getElementById('sacar-turno-dic');
    if (secSacarDic) secSacarDic.classList.toggle('hidden', !(S.ordenNueva && S.planillaDiciembrePublicada) || S.turnoDicConfirmado);

    const secConfirmadoDic = document.getElementById('confirmado-dic');
    if (secConfirmadoDic) secConfirmadoDic.classList.toggle('hidden', !S.turnoDicConfirmado);

    const cuposDicPaciente = document.getElementById('cupos-dic-paciente');
    if (cuposDicPaciente) cuposDicPaciente.textContent = 'Quedan ' + S.cuposDic + ' cupos';
}

window.SM = {
    state: () => S,
    enviarSolicitud() {
        if (S.turnoConfirmado || S.solicitudEnviada || S.atendidoGianni || S.cuposJueves < 1) return;
        S.solicitudEnviada = true;
        S.bandejaGianni = 'pendiente';
        S.cuposJueves = S.cuposJueves - 1; // PRE-RESERVA: Descuenta el cupo de inmediato
        save(S);
        const el = document.getElementById('solicitud-provisoria');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        render();
    },
    aprobarGianni(btn) {
        if (!(S.solicitudEnviada && S.bandejaGianni === 'pendiente')) return;
        S.bandejaGianni = 'aprobado';
        S.turnoConfirmado = true;
        save(S);
        if (btn) {
            btn.textContent = '✅ Turno TUR-2026-11873 confirmado';
            btn.disabled = true;
        }
        alert('Aprobado. Al volver como Paciente, Gianni ya verá su Turno Confirmado (TUR-2026-11873) con QR.');
        render();
    },
    rechazarGianni() {
        if (!(S.solicitudEnviada && S.bandejaGianni === 'pendiente')) return;
        const motivo = prompt('Ingrese motivo de rechazo (ej: Sin cupo disponible, Orden vencida, Derivación incompleta):', 'Sin cupo en el bloque solicitado');
        if (motivo) {
            S.bandejaGianni = 'rechazado';
            S.solicitudEnviada = false;
            S.cuposJueves = S.cuposJueves + 1; // LIBERACIÓN DE CUPO: Vuelve a sumar +1 libre en agenda
            save(S);
            alert('Solicitud rechazada (' + motivo + '). El cupo fue liberado (+1 libre en la agenda) y la orden física SM-8472 de Gianni sigue vigente para otro bloque.');
            render();
        }
    },
    marcarLlegada(estado) {
        if (!(S.turnoConfirmado && !S.atendidoGianni)) return;
        S.llegadaGianni = estado;
        save(S);
        render();
    },
    cancelarTurno() {
        if (S.turnoConfirmado && !S.atendidoGianni && confirm('¿Cancelar el turno TUR-2026-11873 de Gianni Ejemplo?')) {
            S.turnoConfirmado = false;
            S.solicitudEnviada = false;
            S.bandejaGianni = 'pendiente';
            S.llegadaGianni = 'sin_aviso';
            S.cuposJueves = S.cuposJueves + 1; // Libera cupo
            save(S);
            alert('Turno cancelado. Se liberó el cupo del Jueves (+1 libre) y la orden SM-8472 de Gianni sigue vigente.');
            render();
        }
    },
    generarOrden() {
        if (S.ordenNueva || !S.turnoConfirmado) return;
        S.ordenNueva = true;
        S.atendidoGianni = true;
        save(S);
        const el = document.getElementById('orden-nueva');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        render();
    },
    // El paciente pide que le avisen cuando María publique la planilla (queda guardado)
    avisarPlanilla() {
        S.avisoPlanilla = true;
        save(S);
    },
    // María publica la planilla de Diciembre: desde acá el paciente ya puede pedir turno
    publicarPlanillaDiciembre() {
        if (S.planillaDiciembrePublicada) return;
        S.planillaDiciembrePublicada = true;
        save(S);
        alert('Planilla de Diciembre publicada. Los pacientes que pidieron aviso ya la ven en su perfil.');
    },
    pedirTurnoDiciembre() {
        if (!S.planillaDiciembrePublicada || S.turnoDicConfirmado || S.cuposDic < 1) return;
        S.turnoDicConfirmado = true;
        S.cuposDic = S.cuposDic - 1; // Descuenta el cupo de Diciembre
        save(S);
        const el = document.getElementById('confirmado-dic');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    marcarControlGuardia() {
        S.controlRealizado = true;
        save(S);
        render();
    },
    cargarNota() {
        S.pacienteNota = (document.getElementById('nota-paciente') || {}).value || '';
        save(S);
    },
    reset() {
        const btns = document.querySelectorAll('[onclick*="SM.reset"]');
        btns.forEach(b => b.classList.add('hidden'));
        if (confirm('¿Resetear el prototipo a datos iniciales? Se descartan notas y cambios en curso.')) {
            localStorage.removeItem(KEY);
            S = { ...DEFAULT };
            save(S);
            alert('Prototipo reseteado a datos iniciales.');
            location.reload();
        }
    },
};

document.addEventListener('DOMContentLoaded', render);
