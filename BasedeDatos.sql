CREATE TABLE enfermedades (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100),
    descripcion TEXT
);

CREATE TABLE sintomas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100),
    enfermedad_id INT,
    FOREIGN KEY (enfermedad_id) REFERENCES enfermedades(id)
);

CREATE TABLE evaluaciones (
    id SERIAL PRIMARY KEY,
    resultado TEXT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM evaluaciones;


