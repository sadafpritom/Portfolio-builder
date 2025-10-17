'use client';

import { Portfolio } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface PortfolioPreviewProps {
  portfolio: Portfolio;
}

export function PortfolioPreview({ portfolio }: PortfolioPreviewProps) {
  const { personalInfo, skills, experience, projects, socialLinks } = portfolio;

  return (
    <div className="w-full h-full overflow-y-auto p-8 space-y-8 bg-gradient-to-br from-slate-900 to-slate-800">
      <Card className="glass p-8">
        <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 mx-auto flex items-center justify-center text-4xl font-bold text-white">
            {personalInfo.name.charAt(0) || 'U'}
          </div>
          <h1 className="text-4xl font-bold gradient-text">
            {personalInfo.name || 'Your Name'}
          </h1>
          <p className="text-xl text-gray-300">{personalInfo.title || 'Your Title'}</p>
          <p className="text-gray-400 max-w-2xl mx-auto">{personalInfo.bio}</p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            {personalInfo.email && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4" />
                {personalInfo.email}
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4" />
                {personalInfo.phone}
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4" />
                {personalInfo.location}
              </div>
            )}
          </div>
        </div>
      </Card>

      {skills.length > 0 && (
        <Card className="glass p-8">
          <h2 className="text-2xl font-bold mb-6 gradient-text">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div key={skill.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-sm text-gray-400">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {experience.length > 0 && (
        <Card className="glass p-8">
          <h2 className="text-2xl font-bold mb-6 gradient-text">Experience</h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-blue-500 pl-6 pb-6 last:pb-0">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-bold">{exp.position}</h3>
                  <span className="text-sm text-gray-400">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-lg text-blue-400 mb-2">{exp.company}</p>
                <p className="text-gray-400">{exp.description}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {projects.length > 0 && (
        <Card className="glass p-8">
          <h2 className="text-2xl font-bold mb-6 gradient-text">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="glass-hover p-6 space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  {project.link && (
                    <ExternalLink className="w-4 h-4 text-blue-400" />
                  )}
                </div>
                <p className="text-sm text-gray-400">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}

      {socialLinks.length > 0 && (
        <Card className="glass p-8">
          <h2 className="text-2xl font-bold mb-6 gradient-text">Connect</h2>
          <div className="flex flex-wrap gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 glass glass-hover px-4 py-2 rounded-lg"
              >
                <span className="font-medium">{link.platform}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
