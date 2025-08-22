
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, MessageSquare, Plus, Heart, Share, Clock } from 'lucide-react';
import { toast } from "sonner";

interface StickyNote {
  id: string;
  text: string;
  author: string;
  color: string;
  x: number;
  y: number;
  likes: number;
  timestamp: Date;
}

interface Collaborator {
  id: string;
  name: string;
  color: string;
  isOnline: boolean;
}

const CollaborativeBoard = () => {
  const [notes, setNotes] = useState<StickyNote[]>([
    {
      id: '1',
      text: 'Great idea for improving user experience!',
      author: 'Alice',
      color: 'bg-yellow-200',
      x: 100,
      y: 100,
      likes: 3,
      timestamp: new Date(Date.now() - 5 * 60000)
    },
    {
      id: '2',
      text: 'What about mobile responsiveness?',
      author: 'Bob',
      color: 'bg-blue-200',
      x: 300,
      y: 150,
      likes: 1,
      timestamp: new Date(Date.now() - 15 * 60000)
    }
  ]);

  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    { id: '1', name: 'Alice', color: 'bg-purple-500', isOnline: true },
    { id: '2', name: 'Bob', color: 'bg-blue-500', isOnline: true },
    { id: '3', name: 'Charlie', color: 'bg-green-500', isOnline: false },
    { id: '4', name: 'Diana', color: 'bg-orange-500', isOnline: true }
  ]);

  const [newNoteText, setNewNoteText] = useState('');
  const [sessionCode, setSessionCode] = useState('BR-2024-001');

  const noteColors = [
    'bg-yellow-200',
    'bg-blue-200',
    'bg-green-200',
    'bg-pink-200',
    'bg-purple-200',
    'bg-orange-200'
  ];

  const addNote = () => {
    if (!newNoteText.trim()) {
      toast.error("Please enter some text for the note");
      return;
    }

    const newNote: StickyNote = {
      id: `note-${Date.now()}`,
      text: newNoteText,
      author: 'You',
      color: noteColors[Math.floor(Math.random() * noteColors.length)],
      x: Math.random() * 400 + 50,
      y: Math.random() * 300 + 50,
      likes: 0,
      timestamp: new Date()
    };

    setNotes(prev => [...prev, newNote]);
    setNewNoteText('');
    toast.success("Note added to board!");
  };

  const likeNote = (noteId: string) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId ? { ...note, likes: note.likes + 1 } : note
    ));
  };

  const moveNote = (noteId: string, x: number, y: number) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId ? { ...note, x, y } : note
    ));
  };

  const shareSession = () => {
    navigator.clipboard.writeText(sessionCode);
    toast.success("Session code copied to clipboard!");
  };

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Session Info & Controls */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-green-600" />
              <span>Collaborative Board</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="px-3">
                Session: {sessionCode}
              </Badge>
              <Button variant="outline" size="sm" onClick={shareSession}>
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Note Input */}
          <div className="flex space-x-2">
            <Input
              placeholder="Add your idea or comment..."
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addNote()}
              className="flex-1"
            />
            <Button onClick={addNote} className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Note
            </Button>
          </div>

          {/* Collaborators */}
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Active collaborators:</span>
            <div className="flex -space-x-2">
              {collaborators.filter(c => c.isOnline).map(collaborator => (
                <div key={collaborator.id} className="relative">
                  <Avatar className="border-2 border-white">
                    <AvatarFallback className={`${collaborator.color} text-white text-xs`}>
                      {collaborator.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
              ))}
            </div>
            <Badge variant="secondary">
              {collaborators.filter(c => c.isOnline).length} online
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Collaborative Board */}
      <Card className="p-4">
        <div className="relative bg-gray-50 rounded-lg overflow-hidden" style={{ height: '500px' }}>
          <div className="absolute inset-4 bg-white rounded border-2 border-dashed border-gray-300">
            <div className="absolute top-2 left-2 text-xs text-gray-400">
              Collaborative Brainstorming Space
            </div>
            
            {/* Sticky Notes */}
            {notes.map(note => (
              <div
                key={note.id}
                className={`absolute ${note.color} p-3 rounded-lg shadow-md cursor-move transition-all duration-200 hover:shadow-lg max-w-48`}
                style={{
                  left: note.x,
                  top: note.y,
                  transform: `rotate(${Math.random() * 6 - 3}deg)`
                }}
                draggable
                onDragEnd={(e) => {
                  const rect = e.currentTarget.parentElement?.getBoundingClientRect();
                  if (rect) {
                    const x = e.clientX - rect.left - 96; // Adjust for note width
                    const y = e.clientY - rect.top - 50; // Adjust for note height
                    moveNote(note.id, Math.max(0, x), Math.max(0, y));
                  }
                }}
              >
                <div className="text-sm font-medium mb-2 line-clamp-3">
                  {note.text}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1">
                    <Avatar className="w-4 h-4">
                      <AvatarFallback className="text-xs bg-gray-600 text-white">
                        {note.author.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-gray-600">{note.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-500">{formatTimeAgo(note.timestamp)}</span>
                    </div>
                    <button
                      onClick={() => likeNote(note.id)}
                      className="flex items-center space-x-1 text-red-500 hover:text-red-600"
                    >
                      <Heart className="w-3 h-3" />
                      <span>{note.likes}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {notes.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <MessageSquare className="w-12 h-12 mx-auto mb-2" />
                  <p>No notes yet. Add your first idea above!</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Stats & Activity */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{notes.length}</div>
            <div className="text-sm text-gray-600">Total Ideas</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">
              {collaborators.filter(c => c.isOnline).length}
            </div>
            <div className="text-sm text-gray-600">Active Users</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-purple-600">
              {notes.reduce((sum, note) => sum + note.likes, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Likes</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CollaborativeBoard;
