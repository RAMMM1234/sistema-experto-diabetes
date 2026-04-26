from flask import Flask, render_template, request, jsonify
from logica import diagnosticar
import psycopg2  

app = Flask(__name__)

# 🔹 Conexión reutilizable a PostgreSQL
def conectar_db():
    return psycopg2.connect(
        host="localhost",
        database="sistema_experto",
        user="postgres",
        password="Ramcesneftaly1"
    )

# 1. PANTALLA DE BIENVENIDA (Ahora es la principal)
@app.route('/')
def inicio():
    return render_template('login.html')

# 2. PANTALLA DEL FORMULARIO DE EVALUACIÓN
@app.route('/evaluacion')
def cuestionario():
    return render_template('index.html')

# 🔹 DIAGNÓSTICO + GUARDAR DATOS EN LA BD
@app.route('/diagnostico', methods=['POST'])
def evaluar():
    data = request.json
    resultado = diagnosticar(data)

    # Convertir síntomas seleccionados a texto para la base de datos
    sintomas_texto = ", ".join([k.replace('_', ' ') for k, v in data.items() if v])
    if not sintomas_texto:
        sintomas_texto = "Ninguno"

    try:
        conexion = conectar_db()
        cursor = conexion.cursor()

        cursor.execute(
            "INSERT INTO evaluaciones (resultado, sintomas) VALUES (%s, %s)",
            (resultado, sintomas_texto)
        )

        conexion.commit()
        cursor.close()
        conexion.close()
    except Exception as e:
        print(f"Error al guardar en BD: {e}")

    return jsonify({"resultado": resultado})

# 🔹 OBTENER HISTORIAL DESDE LA BD
@app.route('/historial')
def historial():
    try:
        conexion = conectar_db()
        cursor = conexion.cursor()

        cursor.execute(
            "SELECT resultado, sintomas, fecha FROM evaluaciones ORDER BY fecha DESC"
        )

        datos = cursor.fetchall()
        cursor.close()
        conexion.close()
        return jsonify(datos)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)