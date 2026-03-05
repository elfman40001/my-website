
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const PortfolioPage = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: t.portfolio.filters.all },
    { id: 'ngo', label: t.portfolio.filters.ngo },
    { id: 'corporate', label: t.portfolio.filters.corporate },
    { id: 'banking', label: t.portfolio.filters.banking }
  ];

  const filteredProjects = activeFilter === 'all'
    ? t.portfolio.projects
    : t.portfolio.projects.filter(project => project.category === activeFilter);

  return (
    <>
      <Helmet>
        <title>{t.portfolio.title}</title>
        <meta name="description" content={t.portfolio.metaDescription} />
      </Helmet>

      <div className="min-h-screen pt-24 pb-16 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.portfolio.pageHeading}
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              {t.portfolio.pageSubheading}
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {filters.map((filter) => (
              <Button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                variant={activeFilter === filter.id ? 'default' : 'outline'}
                className={`transition-all duration-300 rounded-full px-6 ${
                  activeFilter === filter.id
                    ? 'bg-[#ed1c27] text-white hover:bg-[#ed1c27]/90 border-[#ed1c27]'
                    : 'bg-transparent border-gray-600 text-gray-300 hover:border-[#ed1c27] hover:text-[#ed1c27]'
                }`}
              >
                {filter.label}
              </Button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-[#2d2d2d] rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-800 hover:border-[#ed1c27]/50 flex flex-col h-full"
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-[#ed1c27] mb-2 leading-tight">
                      {project.heading}
                    </h3>
                    <p className="text-sm font-medium text-gray-400">
                      {project.date}
                    </p>
                  </div>
                  
                  <p className="text-[#ffffff] text-sm leading-relaxed mb-6 flex-grow opacity-90">
                    {project.description}
                  </p>

                  {/* Image Placeholders */}
                  <div className="grid grid-cols-3 gap-2 mt-auto pt-4 border-t border-gray-700/50">
                    <Skeleton className="h-16 w-full rounded-md bg-gray-700/50" />
                    <Skeleton className="h-16 w-full rounded-md bg-gray-700/50" />
                    <Skeleton className="h-16 w-full rounded-md bg-gray-700/50" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-gray-400 text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default PortfolioPage;
