import React from "react";
import { BookOpen, Users, Plane } from "lucide-react";

type Service = {
  icon: any;
  title: string;
  description: string;
  features: string[];
  color: string;
};
const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: BookOpen,
      title: "STEM Labs for Schools",
      description:
        "Transform education with state-of-the-art STEM laboratories designed to inspire and educate the next generation of innovators.",
      features: [
        "Interactive Learning Modules",
        "Cutting-edge Equipment",
        "Curriculum Integration",
        "Teacher Training",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "Consultancy Services",
      description:
        "Strategic business consulting to help organizations navigate challenges, optimize operations, and achieve sustainable growth.",
      features: ["Business Strategy", "Digital Transformation", "Process Optimization", "Market Analysis"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Plane,
      title: "Drones Business",
      description:
        "Advanced drone solutions for surveillance, mapping, agriculture, and commercial applications with cutting-edge technology.",
      features: ["Aerial Photography", "Mapping & Surveying", "Agricultural Monitoring", "Security Solutions"],
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Our Core{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-black max-w-3xl mx-auto">
            Three pillars of excellence driving innovation and growth across education, business,
            and technology sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 border border-blue-600/40 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:scale-105"
              >
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
                <p className="text-black mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-black">
                      <div className="w-2 h-2 mt-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 flex-shrink-0" />
                      <div>{feature}</div>
                    </li>
                  ))}
                </ul>

                {/* Download button: only show for STEM Labs card, placed below the 4 points and smaller */}
                {service.title === "STEM Labs for Schools" && (
                  <div className="mt-2">
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Services;
