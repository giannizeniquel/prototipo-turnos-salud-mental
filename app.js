// Turnos Salud Mental - Prototipo - Persistencia simulada con localStorage
// NO es base de datos real. Solo para que el prototipo recuerde entre pantallas en el mismo celular/navegador.
// En el sistema real esto lo hace PostgreSQL.
const KEY = 'turnos-sm-prototipo-v1';
const DEFAULT = {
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

    if (S.turnoConfirmado) {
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
        if (btnSacar) btnSacar.textContent = 'Sacar turno con esta orden →';
    }

    const cuposEl = document.getElementById('cupos-jueves');
    if (cuposEl) cuposEl.textContent = 'Quedan ' + S.cuposJueves + ' cupos';

    const kpiTurno = document.getElementById('kpi-turno-confirmado');
    if (kpiTurno) kpiTurno.querySelector('b').textContent = S.turnoConfirmado ? '1' : '0';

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
    if (S.turnoConfirmado) {
        if (filaPendiente) filaPendiente.classList.add('hidden');
        if (filaConfirmado) filaConfirmado.classList.remove('hidden');
        if (badgeTab1) { badgeTab1.textContent = '0 PENDIENTES'; badgeTab1.className = 'badge green'; }
        if (badgeTab3) badgeTab3.textContent = '10 CONFIRMADOS';
    } else {
        if (filaPendiente) filaPendiente.classList.remove('hidden');
        if (filaConfirmado) filaConfirmado.classList.add('hidden');
        if (badgeTab1) { badgeTab1.textContent = '1 PENDIENTE'; badgeTab1.className = 'badge yellow'; }
        if (badgeTab3) badgeTab3.textContent = '9 CONFIRMADOS';
    }
    const cuposAdmin = document.getElementById('cupos-admin-jueves');
    if (cuposAdmin) cuposAdmin.textContent = 12 - S.cuposJueves + ' de 12 cupos • ' + S.cuposJueves + ' libres';
    // 3. Profesional
    const ordenNueva = document.getElementById('orden-nueva');
    if (ordenNueva && S.ordenNueva) {
        ordenNueva.classList.remove('hidden');
        const badgeAtendiendo = document.getElementById('badge-atendiendo-gianni');
        if (badgeAtendiendo) {
            badgeAtendiendo.textContent = 'ATENDIDO';
            badgeAtendiendo.className = 'badge green';
        }
        const btnGen = document.querySelector('button[onclick="SM.generarOrden()"]');
        if (btnGen) {
            btnGen.textContent = '✅ Orden SM-8490 emitida';
            btnGen.disabled = true;
        }
    }
    const ordenPaciente = document.getElementById('orden-nueva-paciente');
    if (ordenPaciente && S.ordenNueva) ordenPaciente.classList.remove('hidden');
}

window.SM = {
    state: () => S,
    enviarSolicitud() {
        S.solicitudEnviada = true;
        S.bandejaGianni = 'pendiente';
        S.cuposJueves = Math.max(0, S.cuposJueves - 1); // PRE-RESERVA: Descuenta el cupo de inmediato
        save(S);
        const el = document.getElementById('solicitud-provisoria');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    aprobarGianni(btn) {
        S.bandejaGianni = 'aprobado';
        S.turnoConfirmado = true;
        save(S);
        if (btn) {
            btn.textContent = '✅ Turno TUR-2026-11873 confirmado';
            btn.disabled = true;
        }
        alert('Aprobado. Al volver como Paciente, Gianni ya verá su Turno Confirmado (TUR-2026-11873) con QR.');
    },
    rechazarGianni() {
        const motivo = prompt('Ingrese motivo de rechazo (ej: Sin cupo disponible, Orden vencida, Derivación incompleta):', 'Sin cupo en el bloque solicitado');
        if (motivo) {
            S.bandejaGianni = 'rechazado';
            S.solicitudEnviada = false;
            S.cuposJueves = S.cuposJueves + 1; // LIBERACIÓN DE CUPO: Vuelve a sumar +1 libre en agenda
            save(S);
            alert('Solicitud rechazada (' + motivo + '). El cupo fue liberado (+1 libre en la agenda) y la orden física SM-8472 de Gianni sigue vigente para otro bloque.');
        }
    },
    cancelarTurno() {
        if (confirm('¿Cancelar el turno TUR-2026-11873 de Gianni Z.?')) {
            S.turnoConfirmado = false;
            S.solicitudEnviada = false;
            S.bandejaGianni = 'pendiente';
            S.cuposJueves = S.cuposJueves + 1; // Libera cupo
            save(S);
            alert('Turno cancelado. Se liberó el cupo del Jueves (+1 libre) y la orden SM-8472 de Gianni sigue vigente.');
        }
    },
    generarOrden() {
        S.ordenNueva = true;
        save(S);
        const el = document.getElementById('orden-nueva');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    marcarControlGuardia() {
        S.controlRealizado = true;
        save(S);
    },
    reset() {
        localStorage.removeItem(KEY);
        S = { ...DEFAULT };
        save(S);
        alert('Prototipo reseteado a datos iniciales.');
        location.reload();
    },
};

document.addEventListener('DOMContentLoaded', render);
