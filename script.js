var botonCalcular = document.getElementById("botonCalcular");
var areaResultados = document.getElementById("areaResultados");

var UMA = 0;
var selectorUMA = document.getElementById("selectorUMA");
var contenedor_UMA_diferente = document.getElementById("contenedor_UMA_diferente");
selectorUMA.addEventListener("change", () =>
{
	var añoUMA = selectorUMA.value;
	if (añoUMA == "otro")
	{
		contenedor_UMA_diferente.innerHTML =
		`
		<label for="cajaUMA"> Ingrese la UMA: </label>
		<input name="cajaUMA" type="text" id="cajaUMA"/>
		`;
		cajaUMA = document.getElementById("cajaUMA");
		cajaUMA.addEventListener("change", () => UMA = parseFloat(cajaUMA.value));
	}
	else
	{
		switch (añoUMA)
		{
			case "2020":
				UMA = 86.88;
				break;
			case "2019":
				UMA = 84.49;
				break;
			case "2018":
				UMA = 80.60;
				break;
			case "2017":
				UMA = 75.49;
				break;
		}
		contenedor_UMA_diferente.innerHTML = "";
	}
});

botonCalcular.addEventListener("click", () =>
{
	var PTU = parseFloat(document.getElementById("cajaPTU").value);
	var ingresoOrdinario = parseFloat(document.getElementById("cajaIngresoOrdinario").value);

	if (UMA && PTU && ingresoOrdinario > 0)
	{
		var maximo_PTU_exento = UMA * 15;
		var PTU_gravada = PTU - maximo_PTU_exento;
		var PTU_gravada_mensual_promedio = (PTU_gravada / 365) * 30.4;
		var baseGravable = ingresoOrdinario + PTU_gravada_mensual_promedio;
		var limitesInferioresArt96 = [0.01, 578.53, 4910.19, 8629.21, 10031.08, 12009.95, 24222.32, 38177.70, 72887.51, 97183.34, 291550.01];
		var limitesSuperioresArt96 = [578.52, 4910.18, 8629.20, 10031.07, 12009.94, 24222.31, 38177.69, 72887.50, 97183.33, 291550.00];
		var cuotasFijas = [0.00, 11.11, 288.33, 692.96, 917.26, 1271.87, 3880.44, 7162.74, 17575.69, 25350.35, 91435.02];
		var porcentajes = [1.92, 6.40, 10.88, 16.00, 17.92, 21.36, 23.52, 30.00, 32.00, 34.00, 35.00];
		var ISR_ingresos_ordinarios = 0;
		var ISR_art_174 = 0;
		var limitesInferioresSubsidio = [0.01, 1768.97, 2653.39, 3472.85, 3537.88, 4446.16, 4717.19, 5335.43, 6224.68, 7113.91, 7382.34];
		var limitesSuperioresSubsidio = [1768.96, 2653.38, 3472.84, 3537.87, 4446.15, 4717.18, 5335.42, 6224.67, 7113.90, 7382.33];
		var subsidiosMensuales = [407.02, 406.83, 406.62, 392.77, 382.46, 354.23, 324.87, 294.63, 253.54, 217.61, 0.00];
		var subsidioCorrespondiente = 0;
		console.log("PTU gravada = " + PTU_gravada);
		console.log("PTU mensual promedio = " + PTU_gravada_mensual_promedio)
		console.log("base gravable = " + baseGravable)

		if (ingresoOrdinario < limitesInferioresArt96[10])
		{
			var excedente = 0;
			var impuestoMarginal = 0;
			for(var i = 0; i < limitesInferioresArt96.length - 1; i++)
			{
				if (ingresoOrdinario >= limitesInferioresArt96[i] && ingresoOrdinario <= limitesSuperioresArt96[i])
				{
					console.log("rango ISR sobre ingresos ordinarios en las tablas = " + (i + 1));
					excedente = ingresoOrdinario - limitesInferioresArt96[i];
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
			excedente = baseGravable - limitesInferioresArt96[i];
			impuestoMarginal = excedente * porcentajes[i];
			ISR_ingresos_ordinarios = impuestoMarginal + cuotasFijas[i];
		}

		if (ingresoOrdinario < limitesInferioresSubsidio[10])
		{
			for(var i = 0; i < limitesInferioresSubsidio.length - 1; i++)
			{
				if (ingresoOrdinario >= limitesInferioresSubsidio[i] && ingresoOrdinario <= limitesSuperioresSubsidio[i])
				{
					console.log("rango subsidio sobre ingresos en las tablas = " + (i + 1));
					subsidioCorrespondiente = subsidiosMensuales[i];
					break;
				}
			}  
		}
		else
		{
			console.log("subsidio se ubica en el último rango");
			var i = 10;
			subsidioCorrespondiente = subsidiosMensuales[i];
		}

		if (baseGravable < limitesInferioresArt96[10])
		{
			var excedente = 0;
			var impuestoMarginal = 0;
			for(var i = 0; i < limitesInferioresArt96.length - 1; i++)
			{
				if (baseGravable >= limitesInferioresArt96[i] && baseGravable <= limitesSuperioresArt96[i])
				{
					console.log("rango ISR art 174 en las tablas = " + (i + 1));
					excedente = baseGravable - limitesInferioresArt96[i];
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
			excedente = baseGravable - limitesInferioresArt96[i];
			impuestoMarginal = excedente * porcentajes[i];
			ISR_art_174 = impuestoMarginal + cuotasFijas[i];
		}

		var diferenciaImpuestos = ISR_art_174 - ISR_ingresos_ordinarios;
		console.log("ISR sobre ingresos ordinarios = " + ISR_ingresos_ordinarios);
		console.log("diferencia de impuestos = " + diferenciaImpuestos);
		var tasaRetencion = ((diferenciaImpuestos / PTU_gravada_mensual_promedio) * 100).toFixed(2);
		console.log("tasa de retención = " + tasaRetencion);

		var ISR_a_cargo_de_la_PTU = PTU_gravada * (tasaRetencion / 100);
		var ISR_a_retener = ISR_ingresos_ordinarios - subsidioCorrespondiente;

		areaResultados.innerHTML = 
		`
		<style> .resultados {border: 5px solid; padding: 5px;} </style>
		<h3> Resultados </h3>
		<p>
		ISR sobre la base del artículo 174 = $${ISR_art_174.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
		</p>
		<p>
		Tasa de retención = ${tasaRetencion}%
		</p>
		<p>
		ISR a cargo de la PTU = $${ISR_a_cargo_de_la_PTU.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
		</p>
		<p>
		ISR total a retener = $${ISR_a_retener.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
		</p>
		`;
	}
	else
	{
		alert("Falta ingresar algún dato, intente nuevamente.");
	}
});