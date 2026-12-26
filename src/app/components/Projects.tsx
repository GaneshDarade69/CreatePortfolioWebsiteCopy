import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useEffect, useState } from 'react';

export function Projects() {
  const [images, setImages] = useState<string[]>([]);

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with cart, checkout, and payment integration',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      imageQuery: 'ecommerce website',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team features',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      imageQuery: 'task management app',
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio website with smooth animations and responsive design',
      tags: ['React', 'Tailwind CSS', 'Framer Motion'],
      imageQuery: 'portfolio website design',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for tracking social media metrics and engagement',
      tags: ['React', 'Chart.js', 'REST API'],
      imageQuery: 'analytics dashboard',
    },
    {
      title: 'Weather Application',
      description: 'Real-time weather app with forecasts and interactive maps',
      tags: ['React', 'OpenWeather API', 'Mapbox'],
      imageQuery: 'weather app interface',
    },
    {
      title: 'Fitness Tracker',
      description: 'Track workouts, set goals, and monitor progress over time',
      tags: ['React Native', 'Firebase', 'Redux'],
      imageQuery: 'fitness tracker app',
    },
  ];

  return (
    <section id="projects" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl mb-6">Featured Projects</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            A selection of my recent work showcasing different skills and technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-900/50 to-blue-900/50">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-[5px]" />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl mb-3">{project.title}</h3>
                <p className="text-white/70 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-300"
                  >
                    <Github size={18} />
                    Code
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-300"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
