/**
 * Terracota Rooftop — Reservation App
 * Alpine.js application for restaurant reservations
 *
 * Configuration:
 * - Set USE_MOCK = false and update API_BASE when n8n webhooks are ready
 * - All times are in America/Guayaquil timezone (UTC-5)
 */

// ============================================================
// CONFIGURATION
// ============================================================
const CONFIG = {
  // Set to false when n8n webhooks are deployed
  USE_MOCK: false,

  // n8n webhook base URL (update when ready)
  API_BASE: 'https://scale-project-n8n.jfigq5.easypanel.host/webhook',

  // Restaurant info
  restaurant: {
    name: 'Terracota Rooftop',
    address: 'Presidente Borrero & Juan Jaramillo, Edificio Pacífico, 5to Piso, Cuenca',
    phone: '099 292 6368',
    hours: 'Mar-Mié: 4PM-12AM | Jue-Sáb: 4PM-3AM',
    closedDays: [0, 1], // 0=Dom, 1=Lun — Cerrado domingos y lunes
    timezone: 'America/Guayaquil',
  },

  // Menu items (real Terracota Rooftop menu)
  menu: [
    // Entradas y Piqueos
    { name: 'Calamares Crocantes Fritos', description: 'Acompañados con salsa ligeramente picante de Maracuyá.', price: 8.50, category: 'Entradas', tag: '' },
    { name: 'Atún Akami Fresco', description: 'Atún de nuestro Pacífico, sellado con ajonjolí y pepa de Sambo.', price: 15.00, category: 'Entradas', tag: 'Premium' },
    { name: 'Crostini de Hongos', description: 'Champiñones, portobelos y pimientos morrones, gratinados con queso gruyère y vinagre balsámico.', price: 7.50, category: 'Entradas', tag: 'Nuevo' },
    { name: 'Tostadas de Camarón', description: 'Tostadas de maíz crocantes con camarón, salsa chipotle, lechuga y pico de gallo.', price: 8.50, category: 'Entradas', tag: 'Nuevo' },
    { name: 'Tartar de Salmón Curado', description: 'Salmón curado sobre croqueta de arroz japonés crocante.', price: 8.50, category: 'Entradas', tag: 'Nuevo' },
    { name: 'Mini Sanduchitos de Pernil', description: 'Pernil cuencano para compartir: láminas finas, desmechado BBQ y en su jugo.', price: 8.00, category: 'Entradas', tag: 'Para compartir' },
    { name: 'Trío de Won Ton', description: 'Relleno de Cerdo, Cangrejo y Camarón.', price: 7.50, category: 'Entradas', tag: '' },
    { name: 'Mix de Camarón Crocante', description: 'Camarones ecuatorianos cubiertos de coco, panko y crocante. Para 2-3 personas.', price: 17.00, category: 'Entradas', tag: 'Para compartir' },

    // Platos Fuertes
    { name: 'Ribeye', description: '350gr de corte de res con chimichurri y mantequilla de vino tinto.', price: 23.50, category: 'Platos Fuertes', tag: 'Nuevo' },
    { name: 'Lomo de Res en 5 Pimientas', description: '220gr de Res sobre cama de Champiñones y Cebolla de Verde.', price: 20.00, category: 'Platos Fuertes', tag: '' },
    { name: 'Medallón de Lomo de Res', description: 'Lomo fino con costra de hierbas y parmesano, reducción de vino tinto.', price: 21.50, category: 'Platos Fuertes', tag: 'Nuevo' },
    { name: 'Salmón con Salsa de Almendras', description: '180gr de salmón chileno con salsa de Almendras y Crema de Leche.', price: 19.50, category: 'Platos Fuertes', tag: '' },
    { name: 'Pulpo al Grill', description: 'Pulpo grillado en brasa sobre puré de plátano maduro.', price: 19.00, category: 'Platos Fuertes', tag: 'Nuevo' },
    { name: '"Seco" de Cordero', description: 'Rack de cordero en tradicional salsa de seco de chivo.', price: 20.00, category: 'Platos Fuertes', tag: '' },
    { name: 'Saltimboca de Pollo', description: 'Rollito de pollo relleno de prosciutto, mozzarella y albahaca.', price: 16.00, category: 'Platos Fuertes', tag: 'Nuevo' },
    { name: 'Hamburguesa Terracota', description: 'Carne rellena de jalapeño y queso cheddar, guacamole y aros de cebolla.', price: 13.00, category: 'Platos Fuertes', tag: 'Nuevo' },

    // Postres
    { name: 'Semi Esfera de Chocolate', description: 'Mousse de chocolate, corazón de brigadeiro sobre tarta de Pistacho. Con helado.', price: 7.00, category: 'Postres', tag: '' },
    { name: 'Semi Esfera de Chocolate Blanco', description: 'Chocolate blanco en cremoso pie de maracuyá con corazón de blueberries. Con helado.', price: 7.00, category: 'Postres', tag: '' },
    { name: 'Crocante de Masa Phillo', description: 'Fusión entre pecan pie y baklava. Con helado.', price: 7.00, category: 'Postres', tag: '' },
    { name: 'Postre del Día', description: 'Consultar con el mesero. Siempre con porción de helado.', price: 7.00, category: 'Postres', tag: '' },

    // Cócteles
    { name: 'Old Fashioned Nº7', description: 'Jack Daniels, Azúcar, Bitter Angostura, Piel de Naranja.', price: 14.50, category: 'Cócteles', tag: 'Premium' },
    { name: 'Espresso Martini', description: 'Vodka Smirnoff, Licor de Café, Almíbar, Café Espresso.', price: 13.00, category: 'Cócteles', tag: 'Popular' },
    { name: 'Negroni', description: 'Gin Tanqueray, Campari, Vermouth Rosso, Piel de Naranja.', price: 13.00, category: 'Cócteles', tag: '' },
    { name: 'Aperol Spritz', description: 'Aperol, Espumante, Agua Con Gas, Rodaja de Naranja.', price: 13.00, category: 'Cócteles', tag: 'Popular' },
    { name: 'Mojito', description: 'Ron Blanco, Almíbar, Limón, Agua con Gas, Hierba Buena.', price: 11.00, category: 'Cócteles', tag: '' },
    { name: 'Margarita', description: 'Tequila Karnal, triple sec, zumo de limón, syrop simple.', price: 11.00, category: 'Cócteles', tag: '' },
    { name: 'Moscow Mule', description: 'Vodka Smirnoff, Ginger Beer, Almíbar, Limón, Hierba Buena.', price: 13.00, category: 'Cócteles', tag: '' },
    { name: 'Pisco Sour', description: 'Pisco Ocucaje, Limón, Almíbar Simple, Clara de Huevo, Angostura.', price: 13.00, category: 'Cócteles', tag: '' },
  ],
};

// ============================================================
// MOCK DATA (for development without n8n)
// ============================================================
const MOCK_SLOTS = [
  { hora: '16:00', disponible: true, capacidad_restante: 40 },
  { hora: '16:30', disponible: true, capacidad_restante: 35 },
  { hora: '17:00', disponible: true, capacidad_restante: 30 },
  { hora: '17:30', disponible: true, capacidad_restante: 28 },
  { hora: '18:00', disponible: true, capacidad_restante: 25 },
  { hora: '18:30', disponible: true, capacidad_restante: 20 },
  { hora: '19:00', disponible: true, capacidad_restante: 12 },
  { hora: '19:30', disponible: true, capacidad_restante: 8 },
  { hora: '20:00', disponible: false, capacidad_restante: 0 },
  { hora: '20:30', disponible: true, capacidad_restante: 5 },
  { hora: '21:00', disponible: true, capacidad_restante: 15 },
  { hora: '21:30', disponible: true, capacidad_restante: 22 },
  { hora: '22:00', disponible: true, capacidad_restante: 30 },
  { hora: '22:30', disponible: true, capacidad_restante: 35 },
  { hora: '23:00', disponible: true, capacidad_restante: 38 },
];

function generateMockId() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `RSV-${date}-${code}`;
}

// ============================================================
// ALPINE.JS APP
// ============================================================
function reservationApp() {
  return {
    // Navigation
    currentView: 'landing',
    scrolled: false,
    mobileMenu: false,

    // Restaurant config
    config: CONFIG.restaurant,

    // Menu
    menuCategories: ['Entradas', 'Platos Fuertes', 'Postres', 'Cócteles'],
    activeMenuCategory: 'Entradas',

    get filteredMenuItems() {
      return CONFIG.menu.filter(item => item.category === this.activeMenuCategory);
    },

    // Reservation form
    step: 1,
    form: {
      fecha: '',
      hora: '',
      numPersonas: 2,
      nombre: '',
      telefono: '',
      email: '',
      alergias: '',
      notas: '',
    },

    // State
    slots: [],
    loadingSlots: false,
    submitting: false,
    errorMessage: '',
    confirmation: {},

    // Computed
    get minDate() {
      const today = new Date();
      // Format as YYYY-MM-DD in local timezone
      const offset = today.getTimezoneOffset();
      const local = new Date(today.getTime() - offset * 60000);
      return local.toISOString().split('T')[0];
    },

    // Methods
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    formatDate(dateStr) {
      if (!dateStr) return '';
      const [year, month, day] = dateStr.split('-');
      const date = new Date(year, month - 1, day);
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const formatted = date.toLocaleDateString('es-ES', options);
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    },

    async fetchAvailability() {
      if (!this.form.fecha) return;

      // Check if closed day
      const [y, m, d] = this.form.fecha.split('-');
      const dateObj = new Date(y, m - 1, d);
      const dayOfWeek = dateObj.getDay();

      if (CONFIG.restaurant.closedDays.includes(dayOfWeek)) {
        this.slots = [];
        this.errorMessage = 'Lo sentimos, estamos cerrados ese día.';
        setTimeout(() => { this.errorMessage = ''; }, 4000);
        return;
      }

      this.loadingSlots = true;
      this.form.hora = '';

      try {
        if (CONFIG.USE_MOCK) {
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 800));
          this.slots = JSON.parse(JSON.stringify(MOCK_SLOTS));
        } else {
          const response = await fetch(
            `${CONFIG.API_BASE}/terracota-disponibilidad?fecha=${this.form.fecha}`
          );
          if (!response.ok) throw new Error('Error al consultar disponibilidad');
          const data = await response.json();
          // Filter slots to only show operating hours (16:00-23:30 for web reservations)
          this.slots = (data.slots || []).filter(s => s.hora >= '16:00' && s.hora <= '23:30');
        }
      } catch (error) {
        console.error('Error fetching availability:', error);
        this.errorMessage = 'No pudimos consultar la disponibilidad. Intenta de nuevo.';
        setTimeout(() => { this.errorMessage = ''; }, 5000);
        this.slots = [];
      } finally {
        this.loadingSlots = false;
      }
    },

    async submitReservation() {
      if (!this.form.nombre || !this.form.telefono) return;

      this.submitting = true;
      this.errorMessage = '';

      try {
        if (CONFIG.USE_MOCK) {
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 1500));
          this.confirmation = {
            success: true,
            id_reserva: generateMockId(),
            mensaje: 'Reserva confirmada exitosamente',
          };
        } else {
          const response = await fetch(`${CONFIG.API_BASE}/terracota-reservar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fecha: this.form.fecha,
              hora: this.form.hora,
              numPersonas: this.form.numPersonas,
              nombre: this.form.nombre,
              telefono: this.form.telefono,
              email: this.form.email,
              alergias: this.form.alergias,
              notas: this.form.notas,
              origen: 'web',
            }),
          });

          const data = await response.json();

          if (!data.success) {
            throw new Error(data.mensaje || 'Error al crear la reserva');
          }

          this.confirmation = data;
        }

        this.step = 3;
      } catch (error) {
        console.error('Error submitting reservation:', error);
        this.errorMessage = error.message || 'Hubo un error al confirmar tu reserva. Por favor intenta de nuevo.';
        setTimeout(() => { this.errorMessage = ''; }, 6000);
      } finally {
        this.submitting = false;
      }
    },

    resetForm() {
      this.step = 1;
      this.form = {
        fecha: '',
        hora: '',
        numPersonas: 2,
        nombre: '',
        telefono: '',
        email: '',
        alergias: '',
        notas: '',
      };
      this.slots = [];
      this.confirmation = {};
      this.errorMessage = '';
    },
  };
}
