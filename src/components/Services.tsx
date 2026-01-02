import { Code2, Shield, Laptop, Rocket, Lock, Zap } from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Desarrollo Web',
    description: 'Aplicaciones web modernas, rápidas y escalables. Desde landing pages hasta sistemas empresariales complejos.',
    features: ['React & Next.js', 'APIs RESTful', 'UI/UX Responsive', 'E-commerce'],
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-600',
  },
  {
    icon: Shield,
    title: 'Ciberseguridad',
    description: 'Protección integral para tu infraestructura digital. Auditorías, pentesting y monitoreo continuo de amenazas.',
    features: ['Auditorías de seguridad', 'Pentesting ético', 'Monitoreo 24/7', 'Cumplimiento normativo'],
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
  },
  {
    icon: Laptop,
    title: 'Consultoría IT',
    description: 'Asesoramiento estratégico para optimizar tu infraestructura tecnológica y procesos digitales.',
    features: ['Arquitectura de software', 'Transformación digital', 'Optimización de procesos', 'Capacitación'],
    color: 'from-blue-500 to-slate-500',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
];

const benefits = [
  {
    icon: Rocket,
    title: 'Implementación Rápida',
    description: 'Proyectos en marcha en menos de 48 horas',
  },
  {
    icon: Lock,
    title: 'Seguridad Garantizada',
    description: 'Protocolos de seguridad de nivel empresarial',
  },
  {
    icon: Zap,
    title: 'Soporte Prioritario',
    description: 'Atención inmediata cuando más lo necesitas',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluciones tecnológicas completas para impulsar tu negocio al siguiente nivel
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:scale-105"
              >
                <div className={`${service.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`h-8 w-8 ${service.iconColor}`} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-700">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-3`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className={`mt-8 w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${service.color} hover:shadow-lg transition-all`}>
                  Más información
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-teal-900 rounded-3xl p-8 sm:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              ¿Por qué elegirnos?
            </h3>
            <p className="text-teal-100 text-lg">
              Comprometidos con la excelencia y resultados medibles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-500/20 mb-4">
                    <Icon className="h-8 w-8 text-teal-300" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-teal-100">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
