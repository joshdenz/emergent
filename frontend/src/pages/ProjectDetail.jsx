import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../App';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Progress } from '../components/ui/progress';
import axios from 'axios';
import { API } from '../App';
import { toast } from 'sonner';
import { ArrowLeft, Download, MessageSquare, Package, Image as ImageIcon, Video, Box } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [media, setMedia] = useState({ photos: [], videos: [], '3d': [] });
  const [notes, setNotes] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(true);
  const [noteLoading, setNoteLoading] = useState(false);

  useEffect(() => {
    fetchProjectData();
  }, [id]);

  const fetchProjectData = async () => {
    try {
      const [projectRes, mediaRes, notesRes] = await Promise.all([
        axios.get(`${API}/projects/${id}`),
        axios.get(`${API}/projects/${id}/media`),
        axios.get(`${API}/projects/${id}/notes`)
      ]);

      setProject(projectRes.data);
      
      // Group media by type
      const groupedMedia = {
        photos: mediaRes.data.filter(m => m.type === 'photo'),
        videos: mediaRes.data.filter(m => m.type === 'video'),
        '3d': mediaRes.data.filter(m => m.type === '3d')
      };
      setMedia(groupedMedia);
      setNotes(notesRes.data);
    } catch (error) {
      console.error('Failed to fetch project data:', error);
      toast.error('Failed to load project data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setNoteLoading(true);
    try {
      const response = await axios.post(`${API}/projects/${id}/notes`, {
        content: newNote
      });
      setNotes([...notes, response.data]);
      setNewNote('');
      toast.success('Note added successfully');
    } catch (error) {
      console.error('Failed to add note:', error);
      toast.error('Failed to add note');
    } finally {
      setNoteLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-blue-100 text-blue-700',
      'Proofing': 'bg-amber-100 text-amber-700',
      'Editing': 'bg-indigo-100 text-indigo-700',
      'Ready': 'bg-emerald-100 text-emerald-700',
      'Delivered': 'bg-gray-100 text-gray-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const renderMediaGrid = (items) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
      {items.map((item, index) => (
        <motion.button
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          onClick={() => {
            setSelectedImage(item);
            setDialogOpen(true);
          }}
          className="group rounded-lg overflow-hidden bg-muted aspect-[4/3] relative"
          data-testid={`project-media-item-${item.id}`}
        >
          <img
            src={item.thumbnail || item.url}
            alt={item.filename}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {item.type === 'video' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
              <div className="h-10 w-10 rounded-full bg-white/90 flex items-center justify-center">
                <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
        </motion.button>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-lg mb-4">Project not found</p>
          <Button onClick={() => navigate('/portal/dashboard')}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="project-detail-page">
      {/* Header */}
      <header className="bg-[hsl(221,41%,12%)] text-white py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/portal/dashboard')}
              className="text-white hover:text-white hover:bg-white/10"
              data-testid="back-to-dashboard-button"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex-1">
              <h1 className="text-xl font-bold">{project.title}</h1>
            </div>
            <Badge className={getStatusColor(project.status)} data-testid="project-status-badge">
              {project.status}
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Project Info */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Created</p>
                <p className="font-medium">{new Date(project.created_at).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Last Updated</p>
                <p className="font-medium">{new Date(project.updated_at).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Status</p>
                <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="photos" data-testid="project-photos-tab">
              <ImageIcon className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Photos</span>
            </TabsTrigger>
            <TabsTrigger value="videos" data-testid="project-videos-tab">
              <Video className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Videos</span>
            </TabsTrigger>
            <TabsTrigger value="3d" data-testid="project-3d-tab">
              <Box className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">3D Luma</span>
            </TabsTrigger>
            <TabsTrigger value="notes" data-testid="project-notes-tab">
              <MessageSquare className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Notes</span>
            </TabsTrigger>
            <TabsTrigger value="deliverables" data-testid="project-deliverables-tab">
              <Package className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Files</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="photos" data-testid="project-photos-content">
            {media.photos.length === 0 ? (
              <Card className="p-12 text-center">
                <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No photos available yet</p>
              </Card>
            ) : (
              renderMediaGrid(media.photos)
            )}
          </TabsContent>

          <TabsContent value="videos" data-testid="project-videos-content">
            {media.videos.length === 0 ? (
              <Card className="p-12 text-center">
                <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No videos available yet</p>
              </Card>
            ) : (
              renderMediaGrid(media.videos)
            )}
          </TabsContent>

          <TabsContent value="3d" data-testid="project-3d-content">
            {project.luma_embed_url ? (
              <div className="rounded-xl overflow-hidden border bg-card" data-testid="luma-embed-container">
                <iframe
                  src={project.luma_embed_url}
                  title="3D View"
                  className="w-full h-[60vh]"
                  frameBorder="0"
                  allow="xr-spatial-tracking; fullscreen; vr"
                  loading="lazy"
                />
              </div>
            ) : (
              <Card className="p-12 text-center">
                <Box className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No 3D content available yet</p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="notes" data-testid="project-notes-content">
            <div className="space-y-6">
              {/* Add Note Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Add a Note</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddNote} className="space-y-4">
                    <div>
                      <Label htmlFor="note">Your Note</Label>
                      <Textarea
                        id="note"
                        placeholder="Share your feedback, questions, or comments..."
                        rows={4}
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        data-testid="project-note-textarea"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={noteLoading || !newNote.trim()}
                      data-testid="project-add-note-button"
                    >
                      {noteLoading ? 'Adding...' : 'Add Note'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Notes List */}
              <div className="space-y-4">
                {notes.length === 0 ? (
                  <Card className="p-8 text-center">
                    <p className="text-muted-foreground">No notes yet. Be the first to add one!</p>
                  </Card>
                ) : (
                  notes.map((note) => (
                    <Card key={note.id} data-testid={`project-note-${note.id}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{note.user_name}</CardTitle>
                            <p className="text-sm text-muted-foreground">
                              {new Date(note.created_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm whitespace-pre-wrap">{note.content}</p>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="deliverables" data-testid="project-deliverables-content">
            <Card>
              <CardHeader>
                <CardTitle>Downloadable Files</CardTitle>
              </CardHeader>
              <CardContent>
                {[...media.photos, ...media.videos].length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No files available for download yet</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {[...media.photos, ...media.videos].map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                        data-testid={`deliverable-item-${item.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded bg-primary/10 flex items-center justify-center">
                            {item.type === 'photo' ? (
                              <ImageIcon className="h-5 w-5 text-primary" />
                            ) : (
                              <Video className="h-5 w-5 text-primary" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{item.filename}</p>
                            <p className="text-xs text-muted-foreground capitalize">{item.type}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          asChild
                          data-testid={`download-button-${item.id}`}
                        >
                          <a href={item.url} download={item.filename}>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Media Preview Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-[1000px] p-0">
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.url}
                alt={selectedImage.filename}
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
              />
              <div className="p-4 flex items-center justify-between border-t">
                <div className="text-sm">
                  <p className="font-medium">{selectedImage.filename}</p>
                  <p className="text-muted-foreground">High resolution</p>
                </div>
                <Button
                  size="sm"
                  variant="default"
                  asChild
                  data-testid="lightbox-download-button"
                >
                  <a href={selectedImage.url} download={selectedImage.filename}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProjectDetail;
