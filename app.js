// Turnos Salud Mental - Prototipo - Persistencia simulada con localStorage
// NO es base de datos real. Solo para que el prototipo recuerde entre pantallas en el mismo celular/navegador.
// En el sistema real esto lo hace PostgreSQL.
const KEY = 'turnos-sm-prototipo-v1';
const DEFAULT = {
    guardiaIngreso: 'SMG-1042',
    guardiaControl: 'SMG-1042-C',
    controlRealizado: false,
    turnoConfirmado: false,
    protocolo: '2026-11873',
    cuposJueves: 4,
    cuposMartes: 2,
    bandejaGianni: 'pendiente', // pendiente | aprobado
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
    // Paciente
    const conf = document.getElementById('confirmado');
    if (conf && S.turnoConfirmado) conf.classList.remove('hidden');
    const cuposEl = document.getElementById('cupos-jueves');
    if (cuposEl) cuposEl.textContent = 'Quedan ' + S.cuposJueves + ' cupos';
    const btnSacar = document.getElementById('btn-sacar');
    if (btnSacar && S.turnoConfirmado)
        btnSacar.textContent = '✅ Turno ya confirmado — ver abajo';
    const recordatorio = document.getElementById('recordatorio-guardia');
    if (recordatorio) recordatorio.classList.toggle('hidden', S.controlRealizado);
    // Admin
    const badgeGianni = document.getElementById('badge-gianni');
    if (badgeGianni && S.bandejaGianni === 'aprobado') {
        badgeGianni.textContent = 'APROBADO';
        badgeGianni.className = 'badge green';
    }
    const cuposAdmin = document.getElementById('cupos-admin-jueves');
    if (cuposAdmin)
        cuposAdmin.textContent =
            12 - S.cuposJueves + ' de 12 cupos • ' + S.cuposJueves + ' libres';
    // Profesional
    const ordenNueva = document.getElementById('orden-nueva');
    if (ordenNueva && S.ordenNueva) ordenNueva.classList.remove('hidden');
    const ordenPaciente = document.getElementById('orden-nueva-paciente');
    if (ordenPaciente && S.ordenNueva) ordenPaciente.classList.remove('hidden');
}

window.SM = {
    state: () => S,
    confirmarTurno() {
        if (S.turnoConfirmado) {
            alert('Prototipo: turno ya confirmado, protocolo 2026-11873');
            return;
        }
        S.turnoConfirmado = true;
        S.bandejaGianni = 'aprobado';
        S.cuposJueves = Math.max(0, S.cuposJueves - 1);
        save(S);
        const el = document.getElementById('confirmado');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    aprobarGianni(btn) {
        S.bandejaGianni = 'aprobado';
        if (!S.turnoConfirmado) {
            S.cuposJueves = Math.max(0, S.cuposJueves - 1);
        }
        S.turnoConfirmado = true;
        save(S);
        if (btn) {
            btn.textContent = '✅ Aprobado — Gianni ya ve su turno';
            btn.disabled = true;
        }
        alert(
            'Aprobado. Si ahora entrás como Paciente (Gianni) en este mismo celular, ya vas a ver el turno confirmado.',
        );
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
