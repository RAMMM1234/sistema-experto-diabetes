document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();

    let datos = {
        sed_excesiva: document.querySelector("[name=sed_excesiva]").value === "true",
        orina_frecuente: document.querySelector("[name=orina_frecuente]").value === "true",
        cansancio: document.querySelector("[name=cansancio]").value === "true",
        vision_borrosa: document.querySelector("[name=vision_borrosa]").value === "true",
        perdida_peso: document.querySelector("[name=perdida_peso]").value === "true",
        herencia: document.querySelector("[name=herencia]").value === "true"
    };

    fetch("/diagnostico", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then(res => res.json())
    .then(data => {

        let mensaje = data.resultado;
        let recomendacion = "";
        let color = "";

        // 🔴 ALTA PROBABILIDAD
        if(mensaje.includes("Alta")){
            color = "#e74c3c";
            recomendacion = `
            ⚠️ Se detecta un riesgo alto.<br>
            - Acuda a un médico lo antes posible<br>
            - Realice análisis de glucosa<br>
            - Evite azúcares y bebidas procesadas<br>
            - Inicie actividad física moderada
            `;
        }

        // 🟡 RIESGO MEDIO
        else if(mensaje.includes("Posible")){
            color = "#f39c12";
            recomendacion = `
            ⚠️ Existe un riesgo moderado.<br>
            - Mejore su alimentación<br>
            - Reduzca consumo de azúcar<br>
            - Realice ejercicio regularmente<br>
            - Considere un chequeo médico
            `;
        }

        // 🟢 BAJO RIESGO
        else {
            color = "#27ae60";
            recomendacion = `
            ✅ Riesgo bajo.<br>
            - Mantenga hábitos saludables<br>
            - Continúe con actividad física<br>
            - Realice chequeos periódicos
            `;
        }

        document.getElementById("resultado").innerHTML = `
            <div style="
                background:${color};
                color:white;
                padding:15px;
                border-radius:10px;
                margin-top: 20px;
            ">
                <h3>${mensaje}</h3>
                <p>${recomendacion}</p>
            </div>
        `;
    });
});

// --- LÓGICA DE LA VENTANA MODAL DEL HISTORIAL ---

const modal = document.getElementById("modalHistorial");
const btnAbrir = document.getElementById("btnAbrirHistorial");
const btnCerrar = document.querySelector(".close-button");

// Abrir modal y cargar datos al hacer clic en el botón
btnAbrir.onclick = function() {
    modal.style.display = "block";
    cargarHistorial();
}

// Cerrar modal al hacer clic en la (X)
btnCerrar.onclick = function() {
    modal.style.display = "none";
}

// Cerrar modal si se hace clic fuera de la caja blanca
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// 🔹 FUNCIÓN PARA CARGAR HISTORIAL DESDE LA BD
function cargarHistorial() {
    fetch("/historial")
    .then(res => res.json())
    .then(data => {
        let lista = document.getElementById("listaHistorial");
        lista.innerHTML = "";

        if(data.length === 0) {
            lista.innerHTML = "<p style='text-align:center; color:#7f8c8d;'>No hay evaluaciones registradas.</p>";
            return;
        }

        data.forEach(item => {
            let li = document.createElement("li");

            li.innerHTML = `
                <div style="
                    background:#f8f9fa;
                    padding:15px;
                    border-radius:8px;
                    margin-top:10px;
                    border-left: 5px solid #34495e;
                ">
                    <strong style="color:#2c3e50;">${item[0]}</strong><br>
                    <small>Síntomas: ${item[1] || "Ninguno"}</small><br>
                    <small style="color:#95a5a6;">Fecha: ${item[2]}</small>
                </div>
            `;

            lista.appendChild(li);
        });
    });
}