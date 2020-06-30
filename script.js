var botonCalcular = document.getElementById("botonCalcular");
var areaResultados1 = document.getElementById("areaResultados1");
var areaResultados2 = document.getElementById("areaResultados2");
var areaResultados3 = document.getElementById("areaResultados3");
var areaResultados4 = document.getElementById("areaResultados4");

botonCalcular.addEventListener("click", calcularImpuesto);

function calcularImpuesto()
{
  var diasMes = parseFloat(document.getElementById("cajaDiasMes").value);
  var PTU = parseFloat(document.getElementById("cajaPTU").value);
  var UMA = parseFloat(document.getElementById("cajaUMA").value);
  var ingresoOrdinario = parseFloat(document.getElementById("cajaIngresoOrdinario").value);
  
  if(diasMes && PTU && UMA && ingresoOrdinario > 0)
  {
    var maximo_PTU_exento = UMA * 15;
    var PTU_gravada = PTU - maximo_PTU_exento;
    var PTU_mensual_promedio = PTU_gravada / 12; //es lo mismo que dividir el PTU entre 365 y multiplicarlo por 30.4 (365/12)
    var baseGravable = ingresoOrdinario + PTU_mensual_promedio;
    var limitesInferiores = [0.01, 578.53, 4910.19, 8629.21, 10031.08, 12009.95, 24222.32, 38177.70, 72887.51, 97183.34, 291550.01];
    var limitesSuperiores = [578.52, 4910.18, 8629.20, 10031.07, 12009.94, 24222.31, 38177.69, 72887.50, 97183.33, 291550.00];
    var cuotasFijas = [0.00, 11.11, 288.33, 692.96, 917.26, 1271.87, 3880.44, 7162.74, 17575.69, 25350.35, 91435.02];
    var porcentajes = [1.92, 6.40, 10.88, 16.00, 17.92, 21.36, 23.52, 30.00, 32.00, 34.00, 35.00];
    var ISR_ingresos_ordinarios = 0;
    var ISR_art_174 = 0;

    console.log("PTU gravada = " + PTU_gravada);
    console.log("PTU mensual promedio = " + PTU_mensual_promedio)
    console.log("base gravable = " + baseGravable)
    
    if(ingresoOrdinario < limitesInferiores[10])
    {
      var excedente = 0;
      var impuestoMarginal = 0;
      for(var i = 0; i < limitesInferiores.length - 1; i++)
      {
        if(ingresoOrdinario >= limitesInferiores[i] && ingresoOrdinario <= limitesSuperiores[i])
        {
          console.log("rango ISR sobre ingresos ordinarios en las tablas = " + (i + 1));
          excedente = ingresoOrdinario - limitesInferiores[i];
          impuestoMarginal = excedente * (porcentajes[i] / 100);
          ISR_ingresos_ordinarios = impuestoMarginal + cuotasFijas[i];
          break;
        }
      }  
    }
    else
    {
      console.log("ISR sobre ingresos ordinarios se ubica en el último rango");
      var excedente = 0;
      var impuestoMarginal = 0;
      var i = 10;
      excedente = baseGravable - limitesInferiores[i];
      impuestoMarginal = excedente * porcentajes[i];
      ISR_ingresos_ordinarios = impuestoMarginal + cuotasFijas[i];
    }

    if(baseGravable < limitesInferiores[10])
    {
      var excedente = 0;
      var impuestoMarginal = 0;
      for(var i = 0; i < limitesInferiores.length - 1; i++)
      {
        if(baseGravable >= limitesInferiores[i] && baseGravable <= limitesSuperiores[i])
        {
          console.log("rango ISR art 174 en las tablas = " + (i + 1));
          excedente = baseGravable - limitesInferiores[i];
          impuestoMarginal = excedente * (porcentajes[i] / 100);
          ISR_art_174 = impuestoMarginal + cuotasFijas[i];
          break;
        }
      }  
    }
    else
    {
      console.log("ISR art 174 se ubica en el último rango");
      var excedente = 0;
      var impuestoMarginal = 0;
      var i = 10;
      excedente = baseGravable - limitesInferiores[i];
      impuestoMarginal = excedente * porcentajes[i];
      ISR_art_174 = impuestoMarginal + cuotasFijas[i];
    }

    var diferenciaImpuestos = ISR_art_174 - ISR_ingresos_ordinarios;
    console.log("ISR sobre ingresos ordinarios = " + ISR_ingresos_ordinarios);
    console.log("diferencia de impuestos = " + diferenciaImpuestos);
    var tasaRetencion = ((diferenciaImpuestos / PTU_mensual_promedio) * 100).toFixed(2);
    console.log("tasa de retencion = " + tasaRetencion);

    var ISR_a_cargo_de_la_PTU = PTU_gravada * (tasaRetencion / 100);
    var ISR_a_retener = ISR_ingresos_ordinarios + ISR_a_cargo_de_la_PTU;
    
    areaResultados1.innerHTML = "ISR sobre la base del artículo 174: " + "$" + ISR_art_174.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    areaResultados2.innerHTML = "Tasa de retención: " + tasaRetencion + "%";
    areaResultados3.innerHTML = "ISR a cargo de la PTU: " + "$" + ISR_a_cargo_de_la_PTU.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    areaResultados4.innerHTML = "ISR total a retener: " + "$" + ISR_a_retener.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  }
  else
  {
    alert("Falta ingresar algún dato, intente nuevamente.");
  }
}