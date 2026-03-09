export default class Cl_MayoresEdad {
    constructor() {
        this.cntPersona = 0;
        this.cntMayoresEdad = 0;
    }
    get contadorPersonas() {
        return this.cntPersona;
    }
    get contadorMayoresEdad() {
        return this.cntMayoresEdad;
    }
    procesarPersona(p) {
        this.cntPersona++;
        if (p.edad >= 18) {
            this.cntMayoresEdad++;
        }
    }
    porcentajeMayorEdad() {
        return (this.cntMayoresEdad / this.cntPersona) * 100;
    }
}
