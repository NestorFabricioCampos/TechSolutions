import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Inicial',
    price: '89.900',
    description: 'Perfecto para emprendimientos y startups',
    popular: false,
    features: [
      'Desarrollo web básico',
      'Hosting incluido',
      'SSL certificado',
      'Soporte por email',
      '2 revisiones mensuales',
      'Panel de administración',
      'Optimización SEO básica',
    ],
    color: 'border-gray-200',
    buttonStyle: 'bg-gray-900 hover:bg-gray-800 text-white',
  },
  {
    name: 'Profesional',
    price: '179.900',
    description: 'Ideal para empresas en crecimiento',
    popular: true,
    features: [
      'Todo lo del plan Inicial',
      'Desarrollo web avanzado',
      'Auditoría de seguridad mensual',
      'Consultoría IT (4hs/mes)',
      'Soporte prioritario 24/7',
      'Integraciones API',
      'Optimización de performance',
      'Backup automático diario',
      'Análisis de métricas',
    ],
    color: 'border-teal-500 ring-2 ring-teal-500',
    buttonStyle: 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white',
  },
  {
    name: 'Empresarial',
    price: '349.900',
    description: 'Soluciones completas para grandes empresas',
    popular: false,
    features: [
      'Todo lo del plan Profesional',
      'Desarrollo personalizado ilimitado',
      'Pentesting trimestral',
      'Consultoría IT ilimitada',
      'Arquitectura de software',
      'Monitoreo de seguridad 24/7',
      'Equipo dedicado',
      'SLA garantizado',
      'Capacitación del equipo',
      'Infraestructura escalable',
    ],
    color: 'border-gray-200',
    buttonStyle: 'bg-gray-900 hover:bg-gray-800 text-white',
  },
];

export default function PricingPlans() {
  return (
    <section id="planes" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Planes de Suscripción
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Elige el plan que mejor se adapte a las necesidades de tu negocio
          </p>
          <div className="mt-4 inline-flex items-center space-x-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium">
            <span>Precios en pesos argentinos</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl shadow-xl p-8 ${plan.color} border-2 ${
                plan.popular ? 'transform scale-105' : ''
              } transition-all hover:shadow-2xl`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    <Star className="h-4 w-4" />
                    <span>Más Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-gray-600 ml-2">/mes</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-lg font-semibold transition-all ${plan.buttonStyle} shadow-lg hover:shadow-xl transform hover:scale-105`}
              >
                Contratar ahora
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Necesitas algo personalizado?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Ofrecemos soluciones a medida para proyectos especiales. Contáctanos y diseñaremos un plan único para tu empresa.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-teal-600 text-teal-600 rounded-lg hover:bg-teal-600 hover:text-white transition-all font-semibold"
            >
              Solicitar cotización personalizada
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
