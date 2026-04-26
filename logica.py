def diagnosticar(sintomas):
    puntos = 0

    for s in sintomas:
        if sintomas[s]:
            puntos += 1

    if puntos >= 4:
        return "Alta probabilidad de diabetes"
    elif puntos >= 2:
        return "Posible riesgo de diabetes"
    else:
        return "Riesgo bajo"