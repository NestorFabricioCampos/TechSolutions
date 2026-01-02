import { Clock, Users, TrendingUp, Award, HeadphonesIcon, Globe } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Respuesta Inmediata',
    description: 'Tiempos de respuesta garantizados para mantener tu operación sin interrupciones.',
  },
  {
    icon: Users,
    title: 'Equipo Experto',
    description: 'Profesionales certificados con años de experiencia en tecnología y seguridad.',
  },
  {
    icon: TrendingUp,
    title: 'Escalabilidad',
    description: 'Soluciones que crecen con tu negocio sin comprometer el rendimiento.',
  },
  {
    icon: Award,
    title: 'Calidad Certificada',
    description: 'Cumplimos con los más altos estándares internacionales de la industria.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Soporte 24/7',
    description: 'Asistencia técnica disponible todos los días del año, sin excepciones.',
  },
  {
    icon: Globe,
    title: 'Alcance Global',
    description: 'Tecnología de clase mundial adaptada al mercado argentino.',
  },
];

const testimonials = [
  {
    name: 'María González',
    role: 'CEO, TechStart',
    content: 'Transformaron completamente nuestra presencia digital. El equipo es excepcional y el soporte es inmejorable.',
    rating: 5,
  },
  {
    name: 'Carlos Ruiz',
    role: 'Director IT, Innovacorp',
    content: 'La auditoría de seguridad reveló vulnerabilidades críticas que desconocíamos. Su profesionalismo nos salvó de potenciales pérdidas millonarias.',
    rating: 5,
  },
  {
    name: 'Ana Martínez',
    role: 'Fundadora, EcoCommerce',
    content: 'Desarrollaron nuestra tienda online en tiempo récord. Las ventas aumentaron un 300% en el primer trimestre.',
    rating: 5,
  },
];

export default function Features() {
  return (
    <>
      <section id="caracteristicas" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Lo que nos diferencia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprometidos con la excelencia en cada proyecto
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group p-6 rounded-xl hover:bg-gradient-to-br hover:from-teal-50 hover:to-cyan-50 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center group-hover:bg-teal-600 group-hover:scale-110 transition-all">
                        <Icon className="h-6 w-6 text-teal-600 group-hover:text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-teal-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              La confianza de nuestros clientes es nuestro mayor logro
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-xl text-teal-50 mb-8">
            Únete a las empresas que ya confían en nosotros para su infraestructura tecnológica
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#planes"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-600 rounded-lg hover:bg-gray-50 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Ver planes
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-teal-600 transition-all font-semibold"
            >
              Contactar ahora
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
