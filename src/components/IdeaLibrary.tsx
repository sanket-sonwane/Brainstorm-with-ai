
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Search, Star, Clock, Tag, Archive, Trash2, Download } from 'lucide-react';
import { toast } from "sonner";

interface SavedIdea {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  isStarred: boolean;
  createdAt: Date;
  sessionName: string;
}

interface BrainstormSession {
  id: string;
  name: string;
  description: string;
  ideaCount: number;
  lastModified: Date;
  collaborators: string[];
}

const IdeaLibrary = () => {
  const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>([
    {
      id: '1',
      title: 'Smart Home Energy Manager',
      description: 'An AI-powered system that optimizes home energy consumption based on usage patterns and preferences.',
      category: 'technology',
      tags: ['AI', 'energy', 'smart home', 'sustainability'],
      isStarred: true,
      createdAt: new Date(Date.now() - 86400000),
      sessionName: 'Green Tech Solutions'
    },
    {
      id: '2',
      title: 'Community Garden Network',
      description: 'A platform connecting neighbors to share gardening resources and knowledge.',
      category: 'social',
      tags: ['community', 'sustainability', 'sharing economy'],
      isStarred: false,
      createdAt: new Date(Date.now() - 172800000),
      sessionName: 'Urban Living Ideas'
    },
    {
      id: '3',
      title: 'Virtual Reality Learning Pods',
      description: 'Immersive VR environments for collaborative learning experiences.',
      category: 'education',
      tags: ['VR', 'education', 'collaboration', 'technology'],
      isStarred: true,
      createdAt: new Date(Date.now() - 259200000),
      sessionName: 'Future of Education'
    }
  ]);

  const [sessions, setSessions] = useState<BrainstormSession[]>([
    {
      id: '1',
      name: 'Green Tech Solutions',
      description: 'Brainstorming sustainable technology solutions',
      ideaCount: 15,
      lastModified: new Date(Date.now() - 86400000),
      collaborators: ['Alice', 'Bob', 'Charlie']
    },
    {
      id: '2',
      name: 'Urban Living Ideas',
      description: 'Improving city life through innovation',
      ideaCount: 8,
      lastModified: new Date(Date.now() - 172800000),
      collaborators: ['Diana', 'Eve']
    },
    {
      id: '3',
      name: 'Future of Education',
      description: 'Reimagining learning for the digital age',
      ideaCount: 12,
      lastModified: new Date(Date.now() - 259200000),
      collaborators: ['Frank', 'Grace', 'Henry', 'Ivy']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'technology', name: 'Technology' },
    { id: 'business', name: 'Business' },
    { id: 'social', name: 'Social Impact' },
    { id: 'education', name: 'Education' }
  ];

  const toggleStar = (ideaId: string) => {
    setSavedIdeas(prev => prev.map(idea => 
      idea.id === ideaId ? { ...idea, isStarred: !idea.isStarred } : idea
    ));
  };

  const deleteIdea = (ideaId: string) => {
    setSavedIdeas(prev => prev.filter(idea => idea.id !== ideaId));
    toast.success("Idea deleted");
  };

  const exportSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    const sessionIdeas = savedIdeas.filter(idea => idea.sessionName === session?.name);
    
    const exportData = {
      session: session,
      ideas: sessionIdeas
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${session?.name || 'session'}-export.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success("Session exported successfully!");
  };

  const filteredIdeas = savedIdeas.filter(idea => {
    const matchesSearch = idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         idea.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         idea.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || idea.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <span>Idea Library</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search ideas, tags, or descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="ideas" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="ideas">Saved Ideas</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
        </TabsList>

        <TabsContent value="ideas" className="space-y-4">
          {filteredIdeas.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredIdeas.map(idea => (
                <Card key={idea.id} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg line-clamp-2">{idea.title}</CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleStar(idea.id)}
                        className={`ml-2 ${idea.isStarred ? 'text-yellow-500' : 'text-gray-400'}`}
                      >
                        <Star className={`w-4 h-4 ${idea.isStarred ? 'fill-current' : ''}`} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600 text-sm line-clamp-3">{idea.description}</p>
                    
                    <div className="flex flex-wrap gap-1">
                      {idea.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatDate(idea.createdAt)}</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                        {idea.sessionName}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <Badge variant="outline" className="capitalize">
                        {idea.category}
                      </Badge>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteIdea(idea.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">No ideas found</h3>
              <p className="text-gray-500">Try adjusting your search or category filter</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="sessions" className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sessions.map(session => (
              <Card key={session.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{session.name}</CardTitle>
                  <p className="text-sm text-gray-600">{session.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{session.ideaCount}</div>
                        <div className="text-xs text-gray-500">Ideas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{session.collaborators.length}</div>
                        <div className="text-xs text-gray-500">Contributors</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {session.collaborators.slice(0, 3).map(collaborator => (
                      <Badge key={collaborator} variant="outline" className="text-xs">
                        {collaborator}
                      </Badge>
                    ))}
                    {session.collaborators.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{session.collaborators.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>Updated {formatDate(session.lastModified)}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => exportSession(session.id)}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IdeaLibrary;
