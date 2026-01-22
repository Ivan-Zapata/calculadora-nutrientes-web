import React, { useState, useEffect, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label, Legend  } from 'recharts';
import api from '../api'


const COLORS = ['#0088FE', '#FFBB28', '#FF8042'];

const CalculadoraNutricional = ({ isLoggedIn, isDarkMode }) => {
  const [datos, setDatos] = useState([])
  const [busqueda, setBusqueda] = useState('');
  const [listaConsumo, setListaConsumo] = useState(() => {
    const saved = localStorage.getItem('listaConsumoTemp');
    return saved ? JSON.parse(saved) : [];
  });
  const [metaProteinas, setMetaProteinas] = useState(() => {
    const saved = localStorage.getItem('metaProteinas');
    return saved ? Number(saved) : 150;
  });
  const [comparacionAyer, setComparacionAyer] = useState(null);

  const adaptarAlimento = (dbItem) => {
    return {
      id: dbItem.id,
      nombre: dbItem.nombre,
      nutrientes: {
        energia: { valor: Number(dbItem.calorias_100g), unidad: "kcal" },
        proteinas: { valor: Number(dbItem.proteinas_100g), unidad: "g" },
        grasas_totales: { valor: Number(dbItem.grasas_100g), unidad: "g" },
        carbohidratos_totales: { valor: Number(dbItem.carbohidratos_100g), unidad: "g" },
        potasio: { valor: Number(dbItem.potasio_mg), unidad: "mg" }
      },
      vitaminas_minerales: {
        hierro: { valor: Number(dbItem.hierro_mg), unidad: "mg" }
      }
    };
  };

  useEffect(() => {
    if (!isLoggedIn) {
      localStorage.setItem('listaConsumoTemp', JSON.stringify(listaConsumo));
    }
  }, [listaConsumo, isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('metaProteinas', String(metaProteinas));
  }, [metaProteinas]);

  useEffect(() => {
    const cargarAlimentos = async () => {
      try {
        const response = await api.get('/alimentos');
        const alimentosAdaptados = response.map(item => ({
          id: item.id,
          nombre: item.nombre,
          nutrientes: {
            energia: { valor: Number(item.calorias_100g), unidad: "kcal" },
            proteinas: { valor: Number(item.proteinas_100g), unidad: "g" },
            grasas_totales: { valor: Number(item.grasas_100g), unidad: "g" },
            carbohidratos_totales: { valor: Number(item.carbohidratos_100g), unidad: "g" },
            potasio: { valor: Number(item.potasio_mg), unidad: "mg" }
          },
          vitaminas_minerales: {
            hierro: { valor: Number(item.hierro_mg), unidad: "mg" }
          }
        }));
        setDatos(alimentosAdaptados);
        console.log('Alimentos cargados:', alimentosAdaptados.length);
      } catch (err) {
        console.error('Error cargando alimentos:', err);
        setDatos([]);
      }
    };
    cargarAlimentos();
  }, []);

  const resultadosFiltradosLocales = useMemo(() => {
    if (busqueda.length > 1) {
      const filtered = datos.filter(a => a.nombre && a.nombre.toLowerCase().includes(busqueda.toLowerCase()));
      console.log('Búsqueda:', busqueda, 'Resultados:', filtered.length);
      return filtered;
    }
    return [];
  }, [busqueda, datos]);

  const agregarAlimento = (alimento) => {
    setListaConsumo(prev => [...prev, { ...alimento, gramos: 100, instanceId: Date.now() }]);
    setBusqueda('');
  };

  const manejarCambioGramos = (id, valor) => {
    setListaConsumo(listaConsumo.map(item => 
      item.instanceId === id ? { ...item, gramos: Number(valor) } : item
    ));
  };

  const quitarAlimento = (id) => {
    setListaConsumo(listaConsumo.filter(item => item.instanceId !== id));
  };

  const totales = useMemo(() => {
  return listaConsumo.reduce((acc, item) => {
    const factor = item.gramos / 100;

    acc.energia += item.nutrientes.energia.valor * factor;
    acc.proteinas += item.nutrientes.proteinas.valor * factor;
    acc.grasas += item.nutrientes.grasas_totales.valor * factor;
    acc.carbohidratos += item.nutrientes.carbohidratos_totales.valor * factor;
    acc.potasio += item.nutrientes.potasio.valor * factor;
    acc.hierro += item.vitaminas_minerales?.hierro?.valor || 0;

    return acc;
  }, {
    energia: 0,
    proteinas: 0,
    grasas: 0,
    carbohidratos: 0,
    potasio: 0,
    hierro: 0
  });
}, [listaConsumo]);


  const dataGrafico = [
    { name: 'Proteínas', value: totales.proteinas, unidad:'g' },
    { name: 'Carbohidratos', value: totales.carbohidratos, unidad:'g' },
    { name: 'Grasas', value: totales.grasas, unidad:'g' },
  ].filter(d => d.value > 0);

  const labelPie = ({ value, payload }) => {
    return `${value.toFixed(1)} ${payload.unidad}`;
  };

  const guardarEnHistorial = async () => {
    if (!isLoggedIn) {
      alert("Inicia sesión para guardar tu consumo en el servidor.");
      return;
    }
    
    if (listaConsumo.length === 0) {
      alert("Primero añade algunos alimentos a tu lista.");
      return;
    }

    try {
      const promesas = listaConsumo.map(item => {
        return api.post('/consumos', {
          alimento_id: item.id,
          cantidad_gramos: item.gramos,
          fecha_consumo: new Date().toISOString().split('T')[0]
        });
      });

      await Promise.all(promesas);
      alert("¡Historial guardado con éxito!");
    } catch {
      console.error("Error al guardar");
      alert("Error al guardar. Asegúrate de haber iniciado sesión.");
    }
  };

  const cargarHistorial = async (fechaSeleccionada) => {
  if (!isLoggedIn) {
    alert("Inicia sesión para acceder a tu historial.");
    return;
  }
  
  try {
    const response = await api.get(`/consumos/historial?fecha=${fechaSeleccionada}`);
    
    const historialAdaptado = response.data.map(item => ({
      ...adaptarAlimento(item),
      gramos: item.cantidad_gramos,
      instanceId: item.consumo_id
    }));

    setListaConsumo(historialAdaptado);
  } catch (error) {
    console.error("Error al cargar historial", error);
  }
  };

  useEffect(() => {
    const cargarDiaAnteriorInternal = async () => {
      if (!isLoggedIn) return;
      
      const ayer = new Date();
      ayer.setDate(ayer.getDate() - 1);
      const fechaAyer = ayer.toISOString().split('T')[0];
      
      try {
        const response = await api.get(`/consumos/historial?fecha=${fechaAyer}`);
        const ayerTotales = response.data.reduce((acc, item) => {
          const factor = item.cantidad_gramos / 100;
          acc.proteinas += Number(item.proteinas_100g) * factor;
          acc.calorias += Number(item.calorias_100g) * factor;
          return acc;
        }, { proteinas: 0, calorias: 0 });
        
        setComparacionAyer(ayerTotales);
      } catch {
        setComparacionAyer(null);
      }
    };
    
    cargarDiaAnteriorInternal();
  }, [isLoggedIn]);

const limpiarLista = () => {
  if (listaConsumo.length > 0) {
    if (window.confirm("¿Deseas vaciar toda la lista?")) {
      setListaConsumo([]);
    }
  }
};

const exportarCSV = () => {
  if (listaConsumo.length === 0) {
    alert("No hay datos para exportar");
    return;
  }
  
  const hoy = new Date().toISOString().split('T')[0];
  let csv = 'Alimento,Proteinas (g),Calorias,Grasas (g),Carbohidratos (g),Gramos\n';
  
  listaConsumo.forEach(item => {
    const factor = item.gramos / 100;
    csv += `"${item.nombre}",${(item.nutrientes.proteinas.valor * factor).toFixed(2)},${(item.nutrientes.energia.valor * factor).toFixed(2)},${(item.nutrientes.grasas_totales.valor * factor).toFixed(2)},${(item.nutrientes.carbohidratos_totales.valor * factor).toFixed(2)},${item.gramos}\n`;
  });
  
  csv += `\nTOTAL,${totales.proteinas.toFixed(2)},${totales.energia.toFixed(2)},${totales.grasas.toFixed(2)},${totales.carbohidratos.toFixed(2)},-\n`;
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `nutricion_${hoy}.csv`;
  link.click();
};

const exportarPDF = () => {
  if (listaConsumo.length === 0) {
    alert("No hay datos para exportar");
    return;
  }
  
  window.print();
};
  return (
    <div className="contenedor-principal">
      <div className="columna-izquierda">
        <h1 className="titulo-app">Calculadora de Nutrientes</h1>
        
        <div className="buscador-contenedor">
          <input 
            className="input-busqueda"
            type="text" 
            placeholder="Buscar alimento..." 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          {resultadosFiltradosLocales.length > 0 && (
            <div className="dropdown-resultados">
              {resultadosFiltradosLocales.map(a => (
                <div 
                  key={a.id} 
                  className="item-resultado" 
                  onClick={() => agregarAlimento(a)}>
                    {a.nombre}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lista-alimentos">
          {listaConsumo.map((item) => (
            <div key={item.instanceId} className="tarjeta-alimento">
              <div className="info-alimento">
                <h3>{item.nombre}</h3>
                <p>Proteínas: <span>{((item.nutrientes.proteinas.valor * item.gramos) / 100).toFixed(1)} g</span></p>
              </div>
              <div className="controles-alimento">
                <input 
                  type="number" 
                  value={item.gramos} 
                  onChange={(e) => manejarCambioGramos(item.instanceId, e.target.value)}
                />
                <span>gr</span>
                <button onClick={() => quitarAlimento(item.instanceId)}>✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="columna-derecha">
        <div className="sticky-panel">
           <div className="resumen-card">
           <button onClick={limpiarLista} className="btn-limpiar-todo">
             Limpiar Lista
           </button>
           <h2>Total Consumido</h2>
           <div className="kcal-total">{totales.proteinas.toFixed(0)} <span >g Proteínas</span></div>

            {comparacionAyer && (
              <div className={`comparacion-ayer ${totales.proteinas >= comparacionAyer.proteinas ? '' : 'negativo'}`}>
                <div className="comparacion-texto">
                  Ayer: {comparacionAyer.proteinas.toFixed(0)}g proteínas
                </div>
                <div className={`comparacion-valor ${totales.proteinas >= comparacionAyer.proteinas ? '' : 'negativo'}`}>
                  {totales.proteinas > comparacionAyer.proteinas ? '↑' : totales.proteinas < comparacionAyer.proteinas ? '↓' : '='}
                  {Math.abs(((totales.proteinas - comparacionAyer.proteinas) / comparacionAyer.proteinas * 100)).toFixed(1)}% vs ayer
                </div>
              </div>
            )}

            <div className="meta-section">
              <div className="meta-header">
                <span className="meta-label">Meta: {metaProteinas}g</span>
                <input
                  type="number"
                  value={metaProteinas}
                  onChange={(e) => setMetaProteinas(Number(e.target.value))}
                  className="meta-input"
                />
              </div>
              <div className="barra-meta">
                <div
                  className={`fill-meta ${Math.min((totales.proteinas / metaProteinas) * 100, 100) >= 100 ? 'completa' : ''}`}
                  style={{ width: `${Math.min((totales.proteinas / metaProteinas) * 100, 100)}%` }}
                ></div>
              </div>
              <div className={`meta-porcentaje ${Math.min((totales.proteinas / metaProteinas) * 100, 100) >= 100 ? 'completa' : ''}`}>
                {Math.min((totales.proteinas / metaProteinas) * 100, 100).toFixed(0)}% de la meta
              </div>
            </div>

           <div className="grafico-contenedor">
             <ResponsiveContainer width="100%" height={300}>
               <PieChart>
                 <Pie data={dataGrafico} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" label={labelPie} labelLine={true} position="outside">
                   {dataGrafico.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Legend layout="horizontal" verticalAlign="bottom" align="center" />
               </PieChart>
             </ResponsiveContainer>
           </div>

           <div className="micronutrientes">
             <h3>Minerales clave</h3>
             <div className="barra-progreso-item">
               <div className="labels"><span>Potasio</span> <span>{totales.potasio.toFixed(0)}mg</span></div>
               <div className="track"><div className="fill" style={{ width: `${Math.min((totales.potasio/4700)*100, 100)}%` }}></div></div>
             </div>
             <div className="barra-progreso-item">
               <div className="labels"><span>Hierro</span> <span>{totales.hierro.toFixed(1)}mg</span></div>
               <div className="track"><div className="fill" style={{ width: `${Math.min((totales.hierro/18)*100, 100)}%`, backgroundColor: '#ff8042' }}></div></div>
             </div>
           </div>
         </div>
         </div>
         {isLoggedIn && (
         <div className="seccion-historial">
           <div>
             <label className="label-historial">Consultar Historial:</label>
             <input
               type="date"
               className="input-fecha"
               defaultValue={new Date().toISOString().split('T')[0]}
               onChange={(e) => cargarHistorial(e.target.value)}
             />
           </div>

           <button onClick={guardarEnHistorial} className="btn-guardar">
             Guardar Consumo de Hoy
           </button>

           <div className="export-buttons">
             <button onClick={exportarCSV} className="btn-csv">
               📄 CSV
             </button>
             <button onClick={exportarPDF} className="btn-pdf">
               📑 PDF
             </button>
           </div>
         </div>
         )}
        
      </div>
    </div>
  );
};

export default CalculadoraNutricional;

/* dataGrafico contiene los totales de macronutrientes

<PieChart> crea el gráfico

<Pie> define las propiedades del pastel

<Cell> pinta cada slice con su color

<ResponsiveContainer> asegura que se vea bien en distintos tamaños de pantalla */