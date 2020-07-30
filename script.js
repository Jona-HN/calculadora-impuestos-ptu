const botonCalcular = document.getElementById("botonCalcular");

let UMA = 0;
const selectorUMA = document.getElementById("selectorUMA");
const contenedor_UMA_diferente = document.getElementById("contenedor_UMA_diferente");
selectorUMA.addEventListener("change", () =>
{
	let añoUMA = selectorUMA.value;
	if (añoUMA == "otro")
	{
		if (contenedor_UMA_diferente.style.display != "block")
		{
			contenedor_UMA_diferente.style.display = "block";
			cajaUMA = document.getElementById("cajaUMA");
			cajaUMA.addEventListener("change", () => UMA = parseFloat(cajaUMA.value));
		}
	}
	else
	{
		if (contenedor_UMA_diferente.style.display != "none")
		{
			contenedor_UMA_diferente.style.display = "none";
		}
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
	}
});

botonCalcular.addEventListener("click", () =>
{
	let PTU = parseFloat(document.getElementById("cajaPTU").value);
	let ingresoOrdinario = parseFloat(document.getElementById("cajaIngresoOrdinario").value);

	if (UMA && PTU && ingresoOrdinario > 0)
	{
		console.clear();
		let maximo_PTU_exento = UMA * 15;
		let PTU_gravada = PTU - maximo_PTU_exento;
		let PTU_gravada_mensual_promedio = (PTU_gravada / 365) * 30.4;
		let baseGravable = ingresoOrdinario + PTU_gravada_mensual_promedio;
		const limitesInferioresArt96 = [0.01, 578.53, 4910.19, 8629.21, 10031.08, 12009.95, 24222.32, 38177.70, 72887.51, 97183.34, 291550.01];
		const limitesSuperioresArt96 = [578.52, 4910.18, 8629.20, 10031.07, 12009.94, 24222.31, 38177.69, 72887.50, 97183.33, 291550.00];
		const cuotasFijas = [0.00, 11.11, 288.33, 692.96, 917.26, 1271.87, 3880.44, 7162.74, 17575.69, 25350.35, 91435.02];
		const porcentajes = [1.92, 6.40, 10.88, 16.00, 17.92, 21.36, 23.52, 30.00, 32.00, 34.00, 35.00];
		let ISR_ingresos_ordinarios = 0;
		let ISR_art_174 = 0;
		const limitesInferioresSubsidio = [0.01, 1768.97, 2653.39, 3472.85, 3537.88, 4446.16, 4717.19, 5335.43, 6224.68, 7113.91, 7382.34];
		const limitesSuperioresSubsidio = [1768.96, 2653.38, 3472.84, 3537.87, 4446.15, 4717.18, 5335.42, 6224.67, 7113.90, 7382.33];
		const subsidiosMensuales = [407.02, 406.83, 406.62, 392.77, 382.46, 354.23, 324.87, 294.63, 253.54, 217.61, 0.00];
		let subsidioCorrespondiente = 0;
		console.log("PTU gravada = " + PTU_gravada);
		console.log("PTU mensual promedio = " + PTU_gravada_mensual_promedio)
		console.log("base gravable = " + baseGravable)

		if (ingresoOrdinario < limitesInferioresArt96[10])
		{
			let excedente = 0;
			let impuestoMarginal = 0;
			for (let i = 0; i < limitesInferioresArt96.length - 1; i++)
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
			let excedente = 0;
			let impuestoMarginal = 0;
			let i = 10;
			excedente = baseGravable - limitesInferioresArt96[i];
			impuestoMarginal = excedente * porcentajes[i];
			ISR_ingresos_ordinarios = impuestoMarginal + cuotasFijas[i];
		}

		if (ingresoOrdinario < limitesInferioresSubsidio[10])
		{
			for (let i = 0; i < limitesInferioresSubsidio.length - 1; i++)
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
			let i = 10;
			subsidioCorrespondiente = subsidiosMensuales[i];
		}

		if (baseGravable < limitesInferioresArt96[10])
		{
			let excedente = 0;
			let impuestoMarginal = 0;
			for (let i = 0; i < limitesInferioresArt96.length - 1; i++)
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
			let excedente = 0;
			let impuestoMarginal = 0;
			let i = 10;
			excedente = baseGravable - limitesInferioresArt96[i];
			impuestoMarginal = excedente * porcentajes[i];
			ISR_art_174 = impuestoMarginal + cuotasFijas[i];
		}

		let diferenciaImpuestos = ISR_art_174 - ISR_ingresos_ordinarios;
		console.log("ISR sobre ingresos ordinarios = " + ISR_ingresos_ordinarios);
		console.log("diferencia de impuestos = " + diferenciaImpuestos);
		let tasaRetencion = ((diferenciaImpuestos / PTU_gravada_mensual_promedio) * 100).toFixed(2);
		console.log("tasa de retención = " + tasaRetencion);

		let ISR_a_cargo_de_la_PTU = PTU_gravada * (tasaRetencion / 100);
		let ISR_a_retener = ISR_ingresos_ordinarios - subsidioCorrespondiente;

		document.getElementById("areaResultados").style.display = "block";

		document.getElementById("resultado1").innerHTML = `ISR sobre la base del artículo 174 = $${ISR_art_174.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
		document.getElementById("resultado2").innerHTML = `Tasa de retención = ${tasaRetencion}%`;
		document.getElementById("resultado3").innerHTML = `ISR a cargo de la PTU = $${ISR_a_cargo_de_la_PTU.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
		document.getElementById("resultado4").innerHTML = `ISR total a retener = $${ISR_a_retener.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
	}
	else
	{
		alert("Falta ingresar algún dato, intente nuevamente.");
	}
});