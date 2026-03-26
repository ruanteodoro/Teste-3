function calcular() {

    let valorHora = parseFloat(document.getElementById("valorHora").value);
    let horas = parseFloat(document.getElementById("horas").value);
    let vale = document.getElementById("vale").value.toUpperCase();
    let outras = parseFloat(document.getElementById("outras").value);

    if (valorHora === 0) {
        alert("Sistema encerrado.");
        return;
    }

    let salarioBruto = valorHora * horas;

    // ===== INSS =====
    let inss = 0;

    if (salarioBruto <= 1320) {
        inss = salarioBruto * 0.075;
    } 
    else if (salarioBruto <= 2571.29) {
        inss = (1320 * 0.075) +
               ((salarioBruto - 1320) * 0.09);
    } 
    else if (salarioBruto <= 3856.94) {
        inss = (1320 * 0.075) +
               ((2571.29 - 1320) * 0.09) +
               ((salarioBruto - 2571.29) * 0.12);
    } 
    else if (salarioBruto <= 7507.49) {
        inss = (1320 * 0.075) +
               ((2571.29 - 1320) * 0.09) +
               ((3856.94 - 2571.29) * 0.12) +
               ((salarioBruto - 3856.94) * 0.14);
    }

    // ===== IRPF =====
    let baseIR = salarioBruto - inss;
    let irpf = 0;

    if (baseIR <= 2112) {
        irpf = 0;
    } 
    else if (baseIR <= 2826.65) {
        irpf = (baseIR * 0.075) - 158.40;
    } 
    else if (baseIR <= 3751.05) {
        irpf = (baseIR * 0.15) - 370.40;
    } 
    else if (baseIR <= 4664.68) {
        irpf = (baseIR * 0.225) - 651.73;
    } 
    else {
        irpf = (baseIR * 0.275) - 884.96;
    }

    if (irpf < 0) irpf = 0;

    // ===== Vale Transporte =====
    let valeDesc = 0;
    if (vale === "S") {
        valeDesc = salarioBruto * 0.06;
    }

    // ===== Salário Líquido =====
    let salarioLiquido = salarioBruto - inss - irpf - valeDesc - outras;

    // ===== Saída =====
    document.getElementById("resultado").innerHTML = `
        Salário Bruto: R$ ${salarioBruto.toFixed(2)} <br>
        Desconto INSS: R$ ${inss.toFixed(2)} <br>
        Desconto IRPF: R$ ${irpf.toFixed(2)} <br>
        Desconto Vale Transporte: R$ ${valeDesc.toFixed(2)} <br>
        Outras Deduções: R$ ${outras.toFixed(2)} <br>
        <hr>
        Salário Líquido: R$ ${salarioLiquido.toFixed(2)}
    `;
}