
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2, Lightbulb, Plus, Copy, Heart, Zap, Target, Rocket } from 'lucide-react';
import { toast } from "sonner";

interface Idea {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  liked: boolean;
}

const IdeaGenerator = () => {
  const [topic, setTopic] = useState('');
  const [context, setContext] = useState('');
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Ideas', icon: <Target className="w-4 h-4" /> },
    { id: 'business', name: 'Business', icon: <Rocket className="w-4 h-4" /> },
    { id: 'creative', name: 'Creative', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'technical', name: 'Technical', icon: <Zap className="w-4 h-4" /> },
  ];

  const generateIdeas = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a topic to generate ideas");
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI idea generation
    setTimeout(() => {
      const newIdeas: Idea[] = [
        {
          id: `idea-${Date.now()}-1`,
          title: `Smart ${topic} Solution`,
          description: `An intelligent approach to ${topic} that leverages modern technology and user-centered design principles.`,
          category: 'technical',
          tags: ['innovation', 'smart', 'technology'],
          liked: false
        },
        {
          id: `idea-${Date.now()}-2`,
          title: `${topic} Community Platform`,
          description: `A collaborative platform where people can share experiences and knowledge about ${topic}.`,
          category: 'business',
          tags: ['community', 'collaboration', 'platform'],
          liked: false
        },
        {
          id: `idea-${Date.now()}-3`,
          title: `Creative ${topic} Workshop`,
          description: `An interactive workshop format that makes learning about ${topic} engaging and memorable.`,
          category: 'creative',
          tags: ['workshop', 'interactive', 'learning'],
          liked: false
        }
      ];
      
      setIdeas(prev => [...newIdeas, ...prev]);
      setIsGenerating(false);
      toast.success(`Generated ${newIdeas.length} new ideas!`);
    }, 2000);
  };

  const toggleLike = (ideaId: string) => {
    setIdeas(prev => prev.map(idea => 
      idea.id === ideaId ? { ...idea, liked: !idea.liked } : idea
    ));
  };

  const copyIdea = (idea: Idea) => {
    navigator.clipboard.writeText(`${idea.title}\n\n${idea.description}`);
    toast.success("Idea copied to clipboard!");
  };

  const filteredIdeas = selectedCategory === 'all' 
    ? ideas 
    : ideas.filter(idea => idea.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-purple-600" />
            <span>AI Idea Generator</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Topic or Challenge</label>
            <Input
              placeholder="e.g., Sustainable transportation, Team productivity, Creative marketing..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="border-purple-200 focus:border-purple-400"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Additional Context (Optional)</label>
            <Textarea
              placeholder="Provide more details about your goals, constraints, or specific requirements..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="border-purple-200 focus:border-purple-400"
              rows={3}
            />
          </div>

          <Button 
            onClick={generateIdeas}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating Ideas...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Generate Ideas
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {ideas.length > 0 && (
        <>
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
              >
                {category.icon}
                <span>{category.name}</span>
                <Badge variant="secondary" className="ml-1">
                  {category.id === 'all' ? ideas.length : ideas.filter(i => i.category === category.id).length}
                </Badge>
              </Button>
            ))}
          </div>

          {/* Ideas Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredIdeas.map(idea => (
              <Card key={idea.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg line-clamp-2">{idea.title}</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleLike(idea.id)}
                      className={`ml-2 ${idea.liked ? 'text-red-500' : 'text-gray-400'}`}
                    >
                      <Heart className={`w-4 h-4 ${idea.liked ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-600 text-sm line-clamp-3">{idea.description}</p>
                  
                  <div className="flex flex-wrap gap-1">
                    {idea.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Badge variant="outline" className="capitalize">
                      {idea.category}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyIdea(idea)}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {ideas.length === 0 && (
        <div className="text-center py-12">
          <Lightbulb className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No ideas yet</h3>
          <p className="text-gray-500">Enter a topic above to generate AI-powered ideas</p>
        </div>
      )}
    </div>
  );
};

export default IdeaGenerator;
