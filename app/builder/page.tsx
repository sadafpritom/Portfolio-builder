'use client';

import { useState } from 'react';
import { Plus, Save, Download, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Portfolio, Skill, Experience, Project, SocialLink } from '@/lib/types';
import { emptyPortfolio, mockTemplates } from '@/lib/mockData';
import { PortfolioPreview } from '@/components/PortfolioPreview';

export default function BuilderPage() {
  const [portfolio, setPortfolio] = useState<Portfolio>(emptyPortfolio);
  const [showPreview, setShowPreview] = useState(true);
  const { toast } = useToast();

  const updatePersonalInfo = (field: string, value: string) => {
    setPortfolio((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: '',
      level: 50
    };
    setPortfolio((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
  };

  const updateSkill = (id: string, field: string, value: string | number) => {
    setPortfolio((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) =>
        skill.id === id ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const removeSkill = (id: string) => {
    setPortfolio((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id)
    }));
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    setPortfolio((prev) => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    setPortfolio((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (id: string) => {
    setPortfolio((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id)
    }));
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: '',
      description: '',
      technologies: [],
      link: ''
    };
    setPortfolio((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject]
    }));
  };

  const updateProject = (id: string, field: string, value: string | string[]) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const removeProject = (id: string) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.filter((proj) => proj.id !== id)
    }));
  };

  const addSocialLink = () => {
    const newLink: SocialLink = {
      id: Date.now().toString(),
      platform: '',
      url: '',
      icon: 'link'
    };
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, newLink]
    }));
  };

  const updateSocialLink = (id: string, field: string, value: string) => {
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((link) =>
        link.id === id ? { ...link, [field]: value } : link
      )
    }));
  };

  const removeSocialLink = (id: string) => {
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((link) => link.id !== id)
    }));
  };

  const handleSave = () => {
    const saved = localStorage.getItem('portfolios');
    const portfolios = saved ? JSON.parse(saved) : [];
    const newPortfolio = {
      ...portfolio,
      id: portfolio.id || Date.now().toString(),
      updatedAt: new Date().toISOString()
    };
    const exists = portfolios.findIndex((p: Portfolio) => p.id === newPortfolio.id);
    if (exists >= 0) {
      portfolios[exists] = newPortfolio;
    } else {
      portfolios.push(newPortfolio);
    }
    localStorage.setItem('portfolios', JSON.stringify(portfolios));
    setPortfolio(newPortfolio);
    toast({
      title: 'Saved!',
      description: 'Your portfolio has been saved successfully.'
    });
  };

  const handleDownload = () => {
    toast({
      title: 'Download Started',
      description: 'Your portfolio is being prepared for download.'
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Portfolio Builder</h1>
            <p className="text-gray-400">Create your stunning portfolio</p>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <Button
              variant="outline"
              className="glass glass-hover"
              onClick={() => setShowPreview(!showPreview)}
            >
              <Eye className="w-4 h-4 mr-2" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
            <Button
              variant="outline"
              className="glass glass-hover"
              onClick={handleSave}
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="glass p-6">
              <Tabs defaultValue="personal">
                <TabsList className="grid grid-cols-5 w-full mb-6">
                  <TabsTrigger value="personal">Info</TabsTrigger>
                  <TabsTrigger value="skills">Skills</TabsTrigger>
                  <TabsTrigger value="experience">Work</TabsTrigger>
                  <TabsTrigger value="projects">Projects</TabsTrigger>
                  <TabsTrigger value="social">Social</TabsTrigger>
                </TabsList>

                <TabsContent value="personal" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="template">Template</Label>
                    <Select
                      value={portfolio.templateId}
                      onValueChange={(value) =>
                        setPortfolio((prev) => ({ ...prev, templateId: value }))
                      }
                    >
                      <SelectTrigger className="glass">
                        <SelectValue placeholder="Choose a template" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockTemplates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      className="glass"
                      value={portfolio.personalInfo.name}
                      onChange={(e) => updatePersonalInfo('name', e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title">Professional Title</Label>
                    <Input
                      id="title"
                      className="glass"
                      value={portfolio.personalInfo.title}
                      onChange={(e) => updatePersonalInfo('title', e.target.value)}
                      placeholder="Full Stack Developer"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      className="glass"
                      value={portfolio.personalInfo.email}
                      onChange={(e) => updatePersonalInfo('email', e.target.value)}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      className="glass"
                      value={portfolio.personalInfo.phone}
                      onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                      placeholder="+1 234 567 8900"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      className="glass"
                      value={portfolio.personalInfo.location}
                      onChange={(e) => updatePersonalInfo('location', e.target.value)}
                      placeholder="San Francisco, CA"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      className="glass min-h-[100px]"
                      value={portfolio.personalInfo.bio}
                      onChange={(e) => updatePersonalInfo('bio', e.target.value)}
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </TabsContent>

                <TabsContent value="skills" className="space-y-4">
                  <Button onClick={addSkill} className="w-full glass glass-hover" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Skill
                  </Button>

                  {portfolio.skills.map((skill) => (
                    <Card key={skill.id} className="glass p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 space-y-3">
                          <Input
                            className="glass"
                            value={skill.name}
                            onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                            placeholder="Skill name"
                          />
                          <div className="space-y-2">
                            <Label>Level: {skill.level}%</Label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={skill.level}
                              onChange={(e) => updateSkill(skill.id, 'level', parseInt(e.target.value))}
                              className="w-full"
                            />
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSkill(skill.id)}
                          className="ml-2"
                        >
                          Remove
                        </Button>
                      </div>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="experience" className="space-y-4">
                  <Button onClick={addExperience} className="w-full glass glass-hover" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                  </Button>

                  {portfolio.experience.map((exp) => (
                    <Card key={exp.id} className="glass p-4 space-y-3">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">Experience Entry</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExperience(exp.id)}
                        >
                          Remove
                        </Button>
                      </div>
                      <Input
                        className="glass"
                        value={exp.position}
                        onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                        placeholder="Position"
                      />
                      <Input
                        className="glass"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                        placeholder="Company"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          className="glass"
                          type="month"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                          placeholder="Start Date"
                        />
                        <Input
                          className="glass"
                          type="month"
                          value={exp.endDate}
                          onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                          placeholder="End Date"
                          disabled={exp.current}
                        />
                      </div>
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={exp.current}
                          onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                        />
                        <span className="text-sm">Currently working here</span>
                      </label>
                      <Textarea
                        className="glass"
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                        placeholder="Description"
                      />
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="projects" className="space-y-4">
                  <Button onClick={addProject} className="w-full glass glass-hover" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                  </Button>

                  {portfolio.projects.map((project) => (
                    <Card key={project.id} className="glass p-4 space-y-3">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">Project Entry</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeProject(project.id)}
                        >
                          Remove
                        </Button>
                      </div>
                      <Input
                        className="glass"
                        value={project.title}
                        onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                        placeholder="Project Title"
                      />
                      <Textarea
                        className="glass"
                        value={project.description}
                        onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                        placeholder="Project Description"
                      />
                      <Input
                        className="glass"
                        value={project.technologies.join(', ')}
                        onChange={(e) =>
                          updateProject(
                            project.id,
                            'technologies',
                            e.target.value.split(',').map((t) => t.trim())
                          )
                        }
                        placeholder="Technologies (comma separated)"
                      />
                      <Input
                        className="glass"
                        value={project.link || ''}
                        onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                        placeholder="Project URL (optional)"
                      />
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="social" className="space-y-4">
                  <Button onClick={addSocialLink} className="w-full glass glass-hover" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Social Link
                  </Button>

                  {portfolio.socialLinks.map((link) => (
                    <Card key={link.id} className="glass p-4 space-y-3">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">Social Link</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSocialLink(link.id)}
                        >
                          Remove
                        </Button>
                      </div>
                      <Input
                        className="glass"
                        value={link.platform}
                        onChange={(e) => updateSocialLink(link.id, 'platform', e.target.value)}
                        placeholder="Platform (e.g., GitHub)"
                      />
                      <Input
                        className="glass"
                        value={link.url}
                        onChange={(e) => updateSocialLink(link.id, 'url', e.target.value)}
                        placeholder="URL"
                      />
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {showPreview && (
            <div className="lg:sticky lg:top-24">
              <Card className="glass overflow-hidden h-[800px]">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-4">
                  <h3 className="text-lg font-bold text-white">Live Preview</h3>
                </div>
                <PortfolioPreview portfolio={portfolio} />
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
