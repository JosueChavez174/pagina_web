document.addEventListener("DOMContentLoaded", function () {
    calcularEjercicio1();
    calcularEjercicio2();
    calcularEjercicio3();
});

// Ejercicio 1
function calcularEjercicio1() {
    const xa = parseFloat(document.getElementById('e1_xa').value);
    const xv = parseFloat(document.getElementById('e1_xv').value);

    if (isNaN(xa) || isNaN(xv) || xv === 0) {
        alert("Por favor ingrese valores válidos para el Ejercicio 1.");
        return;
    }

    const Ea = Math.abs(xv - xa);
    const Er = (Ea / Math.abs(xv)) * 100;
    const dA = Math.abs(2 * xv) * Ea;
    const A_real = xv * xv;
    const Er_A = (dA / A_real) * 100;

    document.getElementById('e1_out_a').innerHTML = `a) Error absoluto (E<sub>a</sub>): <span>${Ea.toFixed(4)} cm</span>`;
    document.getElementById('e1_out_b').innerHTML = `b) Error relativo porcentual (E<sub>r</sub>%): <span>${Er.toFixed(4)} %</span>`;
    document.getElementById('e1_out_c').innerHTML = `c) Error absoluto propagado al área (ΔA): <span>${dA.toFixed(4)} cm²</span>`;
    document.getElementById('e1_out_d').innerHTML = `d) Error relativo porcentual del área (E<sub>r</sub>(A)%): <span>${Er_A.toFixed(4)} %</span>`;
}

// Ejercicio 2
function calcularEjercicio2() {
    const x = parseFloat(document.getElementById('e2_x').value);

    if (isNaN(x)) {
        alert("Por favor ingrese un valor válido para x en el Ejercicio 2.");
        return;
    }

    const realVal = Math.exp(x);
    const p1 = 1 + x;
    const p2 = 1 + x + (x * x) / 2.0;

    const ea1 = Math.abs(realVal - p1);
    const er1 = (ea1 / realVal) * 100;

    const ea2 = Math.abs(realVal - p2);
    const er2 = (ea2 / realVal) * 100;

    const cota = (Math.exp(Math.abs(x)) / 6.0) * Math.pow(Math.abs(x), 3);

    document.getElementById('e2_p1_val').textContent = p1.toFixed(6);
    document.getElementById('e2_p2_val').textContent = p2.toFixed(6);
    document.getElementById('e2_real_val').textContent = realVal.toFixed(6);

    document.getElementById('e2_ea1').textContent = ea1.toFixed(6);
    document.getElementById('e2_er1').textContent = er1.toFixed(4);

    document.getElementById('e2_ea2').textContent = ea2.toFixed(6);
    document.getElementById('e2_er2').textContent = er2.toFixed(4);

    document.getElementById('e2_cota').textContent = cota.toFixed(6);
    document.getElementById('e2_cota_cmp').textContent = cota.toFixed(6);
    document.getElementById('e2_ea2_cmp').textContent = ea2.toFixed(6);
}

// Ejercicio 3
function calcularEjercicio3() {
    const L = parseFloat(document.getElementById('e3_L').value);
    const dL = parseFloat(document.getElementById('e3_dL').value);
    const T = parseFloat(document.getElementById('e3_T').value);
    const dT = parseFloat(document.getElementById('e3_dT').value);
    const greal = parseFloat(document.getElementById('e3_greal').value);

    if (isNaN(L) || isNaN(dL) || isNaN(T) || isNaN(dT) || isNaN(greal) || T === 0) {
        alert("Por favor ingrese valores válidos para el Ejercicio 3.");
        return;
    }

    const gExp = (4 * Math.PI * Math.PI * L) / (T * T);
    const ea = Math.abs(greal - gExp);
    const er = (ea / greal) * 100;

    const dgdL = (4 * Math.PI * Math.PI) / (T * T);
    const dgdT = (-8 * Math.PI * Math.PI * L) / Math.pow(T, 3);

    const dg = Math.abs(dgdL) * dL + Math.abs(dgdT) * dT;

    const esCoherente = ea <= dg;
    const coherenciaText = esCoherente 
        ? `<span class="badge-success">SÍ ES COHERENTE</span> (El error absoluto E<sub>a</sub> = ${ea.toFixed(4)} es ≤ que la incertidumbre propagada Δg = ${dg.toFixed(4)}).`
        : `<span class="badge-danger">NO ES COHERENTE</span> (El error absoluto E<sub>a</sub> = ${ea.toFixed(4)} supera la incertidumbre propagada Δg = ${dg.toFixed(4)}).`;

    const gTaylor = Math.PI * Math.PI * (3 - T);
    const diffTaylor = Math.abs(gExp - gTaylor);

    document.getElementById('e3_gexp').textContent = gExp.toFixed(4);
    document.getElementById('e3_ea').textContent = ea.toFixed(4);
    document.getElementById('e3_er').textContent = er.toFixed(4);

    document.getElementById('e3_dgdL').textContent = dgdL.toFixed(4);
    document.getElementById('e3_dgdT').textContent = dgdT.toFixed(4);

    document.getElementById('e3_dg').textContent = dg.toFixed(4);
    document.getElementById('e3_coherencia').innerHTML = coherenciaText;

    document.getElementById('e3_T_val').textContent = T.toFixed(3);
    document.getElementById('e3_gtaylor').textContent = gTaylor.toFixed(4);
    document.getElementById('e3_taylor_diff').textContent = diffTaylor.toFixed(6);
}