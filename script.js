const ISR_ingresos_ordinarios = 4957.11;

var cajaPTU = document.getElementById("cajaPTU");
var cajaUMA = document.getElementById("cajaUMA");
var cajaIngresoOrdinario = document.getElementById("cajaIngresoOrdinario");
var botonCalcular = document.getElementById("botonCalcular");
var areaResultados1 = document.getElementById("areaResultados1");
var areaResultados2 = document.getElementById("areaResultados2");
var areaResultados3 = document.getElementById("areaResultados3");
var areaResultados4 = document.getElementById("areaResultados4");

botonCalcular.addEventListener("click", calcularImpuesto);

function calcularImpuesto()
{
  if(cajaPTU.value && cajaUMA.value && cajaIngresoOrdinario.value > 0)
  {
    var maximo_PTU_exento = parseFloat(cajaUMA.value) * 15;
    var PTU_a_favor = parseFloat(cajaPTU.value);
    var PTU_gravada = PTU_a_favor - maximo_PTU_exento;
    var PTU_mensual_promedio = (PTU_gravada / 365) * 30.4;
    var ingresoOrdinario = parseFloat(cajaIngresoOrdinario.value);
    var baseGravable = ingresoOrdinario + PTU_mensual_promedio;
    var limitesInferiores = [0.01, 578.53, 4910.19, 8629.21, 10031.08, 12009.95, 24222.32, 38177.70, 72887.51, 97183.34, 291550.01];
    var limitesSuperiores = [578.52, 4910.18, 8629.20, 10031.07, 12009.94, 24222.31, 38177.69, 72887.50, 97183.33, 291550.00];
    var cuotasFijas = [0.00, 11.11, 288.33, 692.96, 917.26, 1271.87, 3880.44, 7162.74, 17575.69, 25350.35, 91435.02];
    var porcentajes = [1.92, 6.40, 10.88, 16.00, 17.92, 21.36, 23.52, 30.00, 32.00, 34.00, 35.00];
    var ISR_art_174 = 0;
    var excedente = 0;
    var impuestoMarginal = 0;
    
    console.log("PTU gravada = " + PTU_gravada);
    console.log("PTU mensual promedio = " + PTU_mensual_promedio)
    console.log("base gravable = " + baseGravable)
    
    if(baseGravable < limitesInferiores[10])
    {
      for(var i = 0; i < limitesInferiores.length - 1; i++)
      {
        if(baseGravable >= limitesInferiores[i] && baseGravable <= limitesSuperiores[i])
        {
          console.log("rango en las tablas: " + i + 1);
          excedente = baseGravable - limitesInferiores[i];
          impuestoMarginal = excedente * (porcentajes[i] / 100);
          ISR_art_174 = impuestoMarginal + cuotasFijas[i];
          break;
        }
        else
        {
          continue;
        }
      }  
    }
    else
    {
      console.log("mucho dinero");
      var i = 10;
      excedente = baseGravable - limitesInferiores[i];
      impuestoMarginal = excedente * porcentajes[i];
      ISR_art_174 = impuestoMarginal + cuotasFijas[i];
    }

    var diferenciaImpuestos = ISR_art_174 - ISR_ingresos_ordinarios;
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