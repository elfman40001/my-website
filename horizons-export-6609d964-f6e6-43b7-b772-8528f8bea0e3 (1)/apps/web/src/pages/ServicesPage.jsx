
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Briefcase, FileText, Film, Palette, Megaphone, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const ServicesPage = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Briefcase,
      title: t.services.service1.title,
      description: t.services.service1.description,
      featured: true
    },
    {
      icon: FileText,
      title: t.services.service2.title,
      description: t.services.service2.description,
      featured: false
    },
    {
      icon: Film,
      title: t.services.service3.title,
      description: t.services.service3.description,
      featured: false
    },
    {
      icon: Palette,
      title: t.services.service4.title,
      description: t.services.service4.description,
      featured: false
    },
    {
      icon: Megaphone,
      title: t.services.service5.title,
      description: t.services.service5.description,
      featured: false
    },
    {
      icon: Users,
      title: t.services.service6.title,
      description: t.services.service6.description,
      featured: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <Helmet>
        <title>{t.services.title}</title>
        <meta name="description" content={t.services.metaDescription} />
      </Helmet>

      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t.services.pageHeading}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.services.pageSubheading}
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className={`bg-card rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border ${
                    service.featured
                      ? 'border-primary ring-2 ring-primary/20'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className={`inline-flex p-3 rounded-lg mb-4 ${
                    service.featured ? 'bg-primary/10' : 'bg-muted'
                  }`}>
                    <Icon className={service.featured ? 'text-primary' : 'text-foreground'} size={28} />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  {service.featured && (
                    <div className="mt-4 inline-block">
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        Featured
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ServicesPage;
