/* Sea el nombre y la edad de varias personas. Se necesita un programa que lea estos datos y reporte al
final el porcentaje de personas que son mayores de edad

Se tienen las siguientes personas: Luis (15), Ana (19), Jose (21), Carmen (17), Rosa (18), Jose (22),
Maria (17), Luz (19), Rafael (23), Liz (15), Marcos (20), Leo (16)*/

import Cl_Persona from "./Cl_Persona.js";
import Cl_MayoresEdad from "./Cl_MayoresEdad.js";

const persona1: Cl_Persona = new Cl_Persona("Luis",15);
const persona2: Cl_Persona = new Cl_Persona("Ana",19);
const persona3: Cl_Persona = new Cl_Persona("Jose",21);
const persona4: Cl_Persona = new Cl_Persona("Carmen",17);
const persona5: Cl_Persona = new Cl_Persona("Rosa",18);
const persona6: Cl_Persona = new Cl_Persona("Jose",22);
const persona7: Cl_Persona = new Cl_Persona("Maria",17);
const persona8: Cl_Persona = new Cl_Persona("Luz",19);
const persona9: Cl_Persona = new Cl_Persona("Rafael",23);
const persona10: Cl_Persona = new Cl_Persona("Liz",15);
const persona11: Cl_Persona = new Cl_Persona("Marcos",20);
const persona12: Cl_Persona = new Cl_Persona("Leo",16);

const mayorEdad: Cl_MayoresEdad = new Cl_MayoresEdad();
mayorEdad.procesarPersona(persona1);
mayorEdad.procesarPersona(persona2);
mayorEdad.procesarPersona(persona3);
mayorEdad.procesarPersona(persona4);
mayorEdad.procesarPersona(persona5);
mayorEdad.procesarPersona(persona6);
mayorEdad.procesarPersona(persona7);
mayorEdad.procesarPersona(persona8);
mayorEdad.procesarPersona(persona9);
mayorEdad.procesarPersona(persona10);
mayorEdad.procesarPersona(persona11);
mayorEdad.procesarPersona(persona12);

let body = document.getElementById("body");

if (body)
body.innerHTML = `
Total de personas: ${mayorEdad.contadorPersonas} <br>
Total de mayores de edad: ${mayorEdad.contadorMayoresEdad} <br>
Porcentaje de mayores de edad: ${mayorEdad.porcentajeMayorEdad().toFixed(2)}%
`;