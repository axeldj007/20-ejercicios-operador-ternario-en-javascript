//

let montoVendidoMes = 88000;
let meta = 100000;
let operacion1 = (montoVendidoMes/100)*15;
let operacion2 = (montoVendidoMes/100)*5;
montoVendidoMes>=meta? console.log("el bono es de "+
    operacion1):console.log("el bono es de "+operacion2);

//acceso por edad
let edadminima = 18;
let edadIngresada = 17;
let mensaje1 = "puede pasasr";
let mensaje2 = "no puede pasar";
edadIngresada>=edadminima? console.log(mensaje1):console.log(mensaje2);

//descuento en supermercado
let valorCompra = 4000;
let descuento = 20;
let descuentoApartir = 2000;
let mensaje3 = "el total a pagar es ";
 let verificar2 = valorCompra>=descuentoApartir? valorCompra-(valorCompra/100)*descuento:valorCompra;
 console.log(mensaje3+verificar2);

//temperatura industrial
let temperaturaActual = 45;
let temperaturaMaxima =80;
let verificartemperatura =  temperaturaActual>=temperaturaMaxima;
let mensaje5 = 'temperatura normal';
let mensaje6 = "temperatura maxima superada";
verificartemperatura? console.log(mensaje6):console.log(mensaje5);

//tarifa de energia
let consumoactualkwh = 500;
let wkhTarifaAlta = 501;
let mensaje7 = "la tarifa alta es: "+consumoactualkwh;
let mensaje8 = "la tarifa normal es: "+consumoactualkwh;
let verificartarifa = consumoactualkwh>wkhTarifaAlta?console.log(mensaje7):console.log(mensaje8);

//estado de cuenta bancaria
let saldoActual = 234;
let sinSaldo = 0;
let mensaje9 = 'su saldo es: ';
let mensaje10 = 'sin saldo';
let verificarsaldo = saldoActual<=0? console.log(mensaje10):console.log(mensaje9+saldoActual);

//produccion diaria
let produccion = 2000;
let meta4 = 1900;
let mensaje11 = "meta alcanzada";
let mensaje12 = "faltan: "+ (meta-produccion)+" para alcanzar la meta";
let verificarmeta = produccion>= meta4? mensaje11: mensaje12;
console.log(verificarmeta);

//presion arterial
let presionpaciente = 141;
let presionMaxima = 140;
let mensaje13 = 'presion reterial alta';
let mensaje14 = 'presion aretial normal';
let verificarPresionAr = presionpaciente>=presionMaxima? mensaje13:mensaje14;
console.log(verificarPresionAr);

//inventario
let stock = 67;
let stockMinimo = 70;
let mensaje17 = "stock suficiente";
let mensaje18 = 'stock insuficiente';
let operacion3 = stockMinimo-stock;
let verificarstock = stock>=stockMinimo? mensaje17:mensaje18;
console.log(`${verificarstock} faltan ${operacion3} piezas para el stock minimo`);

//nivel de combustible
let combustible = 30;
let capacidadMax = 40;
let combPorcentaje = (combustible/capacidadMax)*100;
let capacidPorcentajeMin = 30;
let mensajeD = 'capacidad suficente';
let mensajeR = 'poco combustible';
let verificarCapacidad = combPorcentaje<=capacidPorcentajeMin? mensajeR:mensajeD;
console.log(`${verificarCapacidad} tienes ${combPorcentaje}% de combustible`);

//puntaje escolar
let calificacion = 68;
let calificacionMin = 70;
let mensajeA = "aprobado";
let mensajeb = "reprobado";
let verfiicarCal = calificacion>=calificacionMin? mensajeA:mensajeb;
console.log(`${verfiicarCal}, la calificacion es de ${calificacion}`);

//credito bancario
let puntosHistorial = 800;
let puntosMin = 700;
let mensajeQ= "aprobado";
let mensajeW = "rechazado";
let verificarPun = puntosHistorial>=puntosMin? mensajeQ:mensajeW;
console.log(`${verificarPun}, su puntaje es de ${puntosHistorial}`);

//multas de transito

let velocidadMax = 80;
let velocidadConductor = 90;
let mensaje23 = "el conductor tiene una multa";
let mensaje24 = "el conductor no tienen una multa";
let tieneMulta = velocidadConductor>=velocidadMax? mensaje23: mensaje24;
console.log(tieneMulta);


//control de peso industrual
 var pesoActual = 80;
var pesoMaximo = 50;
var mensajeFF = "peso actual";
 var mensajeZ = "Sobrecarga";
 var mensajeLL = "peso normal";
var verificaarPeso = pesoActual>=pesoMaximo? mensajeZ: mensajeLL;
console.log(` ${mensajeFF} ${verificaarPeso}`);

//usuario activo

let usuario = false;
let mensajeWW = "puede ingresar";
let mensajeKL = "acceso denegado";
let verificarUsuario = usuario? mensajeWW: mensajeKL;
console.log(verificarUsuario);

//consumo de agua
let litrosUsadosActual = 600;
let consumoMaximo = 500;
let mensajeUU= "Exceso de consumo";
let mensajeTU = "consumo dentro de lo normal";
let verificarConsumo = litrosUsadosActual>consumoMaximo? mensajeUU:mensajeTU;
console.log(` el consumo de la planta es:${verificarConsumo}`);


//asistencia de empleados
let asistenciaEmpHoy = 45;
let PersonalMinDia = 40;
let verificarEmpleados = asistenciaEmpHoy>=PersonalMinDia
let mensajeoo = "persoal suficiente";
let mensajehG = "no hay suficiente personal";
 let confirmarEmpleados= verificarEmpleados?mensajeoo:mensajehG;
console.log(confirmarEmpleados); 

//estado de proyecto
let avanceProyecto = 45;
let avanceMinimo = 80;
let mensajeZX = "buen avance";
let mensajeHH = "atrasado, requiere atencion";
let verificarAvance = avanceProyecto>=avanceMinimo? mensajeZX:mensajeHH;
console.log(verificarAvance);

//pago de factura
let facturaPagada = false;
let verificarFactura = facturaPagada? console.log("factura pagada"):console.log("pago pendiente");

//turno disponible
let cuposDelTurno = 50;
let cuposOcupados = 50;
let CuposDisponibles = cuposDelTurno-cuposOcupados;
CuposDisponibles>1?console.log(`"turnos disponibles ${cuposDisponibles}`):console.log("sin cupo");
