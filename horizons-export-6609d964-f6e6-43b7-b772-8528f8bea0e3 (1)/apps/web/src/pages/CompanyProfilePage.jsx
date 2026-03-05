
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Lightbulb, Sparkles, Rocket } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const CompanyProfilePage = () => {
  const { t } = useLanguage();

  const steps = [
    {
      number: '01',
      icon: Lightbulb,
      title: t.companyProfile.step1.title,
      description: t.companyProfile.step1.description
    },
    {
      number: '02',
      icon: Sparkles,
      title: t.companyProfile.step2.title,
      description: t.companyProfile.step2.description
    },
    {
      number: '03',
      icon: Rocket,
      title: t.companyProfile.step3.title,
      description: t.companyProfile.step3.description
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t.companyProfile.title}</title>
        <meta name="description" content={t.companyProfile.metaDescription} />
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
              {t.companyProfile.pageHeading}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.companyProfile.pageSubheading}
            </p>
          </motion.div>

          {/* Process Flow */}
          <div className="max-w-5xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative mb-12 last:mb-0"
                >
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Step Number and Icon */}
                    <div className="flex-shrink-0 relative">
                      <div className="w-32 h-32 rounded-full bg-primary/10 border-4 border-primary flex items-center justify-center">
                        <Icon className="text-primary" size={48} />
                      </div>
                      <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg">
                        <span className="text-2xl font-bold text-white">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-card rounded-xl p-8 shadow-lg border border-border hover:border-primary/50 transition-all duration-300">
                      <h3 className="text-2xl font-bold text-primary mb-3">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute left-16 top-32 w-0.5 h-12 bg-primary/30 transform translate-y-4"></div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default CompanyProfilePage;
