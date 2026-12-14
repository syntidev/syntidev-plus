// Datos de ejemplo de las emulaciones de producto (site.json → piezas.emulaciones).
// Nunca datos reales de clientes.

export interface EmuActivoPOS {
  dia: string;
  vendido: string;
  vendidoDespues: string;
  vendidoTexto: string;
  cuadre: string;
  tasa: string;
  venta: string;
  items: { nombre: string; cantidad: string; precio: string }[];
  totalTexto: string;
  total: string;
  cobrar: string;
  cobrado: string;
}

export interface EmuSyntiweb {
  url: string;
  negocio: string;
  menu: string[];
  titulo: string;
  tituloAcento: string;
  texto: string;
  boton: string;
  mensaje: string;
  enviado: string;
  productos: string[];
}

export type IconoLleva = 'franela' | 'gorra' | 'bolso' | 'reloj';

export interface EmuLleva {
  tienda: string;
  buscar: string;
  categorias: string[];
  productos: { nombre: string; precio: string; icono: string }[];
  pedir: string;
  carritoAntes: string;
  carrito: string;
  etiquetaTotal: string;
  totalAntes: string;
  total: string;
  mensaje: string;
  enviado: string;
}

export interface EmuOrdena {
  local: string;
  estado: string;
  seccion: string;
  platos: { nombre: string; precio: string }[];
  verPedidoAntes: string;
  verPedido: string;
  carritoAntes: string;
  carrito: string;
  totalAntes: string;
  total: string;
  mensaje: string;
  enviado: string;
}

export interface EmuKredix {
  titulo: string;
  hoy: string;
  filas: { iniciales: string; nombre: string; saldo: string; saldoDespues?: string; dias: number; diasTexto: string }[];
  calleTitulo: string;
  calle: string;
  calleDespues: string;
  calleTexto: string;
  conciliar: string;
  conciliado: string;
  conciliadoTexto: string;
}

export type EstadoPaso = 'hecho' | 'actual' | 'pendiente';

export interface EmuMecaFlow {
  orden: string;
  estado: string;
  estadoDespues: string;
  accion: string;
  unidad: string;
  pasos: { titulo: string; detalle: string; estado: string }[];
  fotos: string;
  historial: string;
}
