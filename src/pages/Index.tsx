import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Lightbulb, Users, Zap, Plus, Sparkles, Map, Target } from 'lucide-react';
import IdeaGenerator from '@/components/IdeaGenerator';
import MindMap from '@/components/MindMap';
import CollaborativeBoard from '@/components/CollaborativeBoard';
import IdeaLibrary from '@/components/IdeaLibrary';

const Index = () => {
  const [activeSession, setActiveSession] = useState<string | null>(null);

  const features = [
    {
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      title: "AI-Powered Generation",
      description: "Get instant creative suggestions and idea expansions using advanced AI"
    },
    {
      icon: <Map className="w-8 h-8 text-blue-600" />,
      title: "Visual Mind Mapping",
      description: "Create beautiful, interactive mind maps to visualize connections"
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Real-time Collaboration",
      description: "Brainstorm together with your team in real-time"
    },
    {
      icon: <Target className="w-8 h-8 text-orange-600" />,
      title: "Organized Sessions",
      description: "Keep all your brainstorming sessions organized and accessible"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-xl">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  BrainStorm AI
                </h1>
                <p className="text-sm text-gray-600">Interactive Brainstorming Platform</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              New Session
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!activeSession ? (
          <>
            {/* Hero Section */}
            <section className="text-center mb-16">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
                <h2 className="text-5xl font-bold mb-4">
                  Unleash Your Creativity
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Transform your ideas into innovation with AI-powered brainstorming tools that enhance collaboration and creativity.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-3"
                  onClick={() => setActiveSession('brainstorm')}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Brainstorming
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-purple-200 hover:bg-purple-50"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Join Session
                </Button>
              </div>
            </section>

            {/* Features Grid */}
            <section className="mb-16">
              <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
                Powerful Features for Creative Teams
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <Card key={index} className="bg-white/60 backdrop-blur-sm border-white/20 hover:bg-white/80 transition-all duration-300 hover:scale-105">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto mb-4 p-3 bg-white rounded-xl shadow-sm">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-center text-gray-600">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Quick Start Options */}
            <section className="mb-16">
              <h3 className="text-3xl font-bold text-center mb-8 text-gray-800">
                Quick Start Options
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <Card 
                  className="bg-gradient-to-br from-purple-500 to-purple-600 text-white cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => setActiveSession('generator')}
                >
                  <CardHeader>
                    <Lightbulb className="w-10 h-10 mb-4" />
                    <CardTitle>Idea Generator</CardTitle>
                    <CardDescription className="text-purple-100">
                      Get AI-powered suggestions for any topic or challenge
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card 
                  className="bg-gradient-to-br from-blue-500 to-blue-600 text-white cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => setActiveSession('mindmap')}
                >
                  <CardHeader>
                    <Map className="w-10 h-10 mb-4" />
                    <CardTitle>Mind Mapping</CardTitle>
                    <CardDescription className="text-blue-100">
                      Visualize connections between ideas with interactive maps
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card 
                  className="bg-gradient-to-br from-green-500 to-green-600 text-white cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => setActiveSession('collaborate')}
                >
                  <CardHeader>
                    <Users className="w-10 h-10 mb-4" />
                    <CardTitle>Collaborate</CardTitle>
                    <CardDescription className="text-green-100">
                      Work together with your team in real-time sessions
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </section>
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <Button 
                  variant="outline" 
                  onClick={() => setActiveSession(null)}
                  className="flex items-center space-x-2"
                >
                  ← Back to Home
                </Button>
                <Badge variant="secondary" className="px-3 py-1">
                  Active Session
                </Badge>
              </div>
            </div>

            <Tabs value={activeSession} onValueChange={setActiveSession} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="generator" className="flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>Generate</span>
                </TabsTrigger>
                <TabsTrigger value="mindmap" className="flex items-center space-x-2">
                  <Map className="w-4 h-4" />
                  <span>Mind Map</span>
                </TabsTrigger>
                <TabsTrigger value="collaborate" className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Collaborate</span>
                </TabsTrigger>
                <TabsTrigger value="library" className="flex items-center space-x-2">
                  <Target className="w-4 h-4" />
                  <span>Library</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="generator">
                <IdeaGenerator />
              </TabsContent>

              <TabsContent value="mindmap">
                <MindMap />
              </TabsContent>

              <TabsContent value="collaborate">
                <CollaborativeBoard />
              </TabsContent>

              <TabsContent value="library">
                <IdeaLibrary />
              </TabsContent>
            </Tabs>
          
          </div>
          
        )}
      </main>
      <footer className="w-full text-center py-6 text-gray-500 text-sm">
      made with <span className="text-red-500">♥</span> by Sankettt...
    </footer>
  </div>
  );
};

export default Index;
