import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getRelatedLinks } from '../utils/internalLinks';

interface RelatedLinksProps {
  currentPath: string;
  title?: string;
  className?: string;
}

const RelatedLinks: React.FC<RelatedLinksProps> = ({
  currentPath,
  title = 'Related Pages',
  className = '',
}) => {
  const relatedLinks = getRelatedLinks(currentPath);

  if (relatedLinks.length === 0) return null;

  return (
    <section className={`py-12 bg-gray-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-teal-500"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-slate-800 group-hover:text-teal-600 transition-colors">
                  {link.title}
                </h3>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-teal-600 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {link.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedLinks;
