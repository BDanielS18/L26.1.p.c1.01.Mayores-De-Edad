import Cl_Persona from "./Cl_Persona.js";

export default class Cl_MayoresEdad {

    private cntPersona: number = 0;
    private cntMayoresEdad: number = 0;

    get contadorPersonas(): number {
        return this.cntPersona;
    }
    get contadorMayoresEdad(): number {
        return this.cntMayoresEdad;
    }
    procesarPersona(p: Cl_Persona): void {
        this.cntPersona++;

        if (p.edad >= 18) {
            this.cntMayoresEdad++;
        }
    }
    porcentajeMayorEdad(): number {
        return (this.cntMayoresEdad / this.cntPersona) * 100;
    }
}
