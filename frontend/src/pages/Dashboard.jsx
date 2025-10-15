import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../App';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import axios from 'axios';
import { API } from '../App';
import { LogOut, FolderOpen, Clock, CheckCircle, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API}/projects`);
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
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

  const handleLogout = () => {
    logout();
    navigate('/portal/login');
  };

  const stats = [
    {
      icon: FolderOpen,
      label: 'Active',
      value: projects.filter(p => p.status === 'Active' || p.status === 'Editing').length,
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      label: 'Proofing',
      value: projects.filter(p => p.status === 'Proofing').length,
      color: 'text-amber-600'
    },
    {
      icon: CheckCircle,
      label: 'Ready',
      value: projects.filter(p => p.status === 'Ready').length,
      color: 'text-emerald-600'
    },
    {
      icon: Package,
      label: 'Total',
      value: projects.length,
      color: 'text-gray-600'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="dashboard-page">
      {/* Header */}
      <header className="bg-[hsl(221,41%,12%)] text-white py-4 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Client Portal</h1>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <p className="font-medium">{user?.name}</p>
                <p className="text-white/70">{user?.email}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-white hover:text-white hover:bg-white/10"
                data-testid="logout-button"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user?.name}!</h2>
          <p className="text-muted-foreground">Here's an overview of your projects</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8" data-testid="dashboard-stats-strip">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm text-muted-foreground font-medium">{stat.label}</CardTitle>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Your Projects</h3>
          {projects.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No projects yet. Your projects will appear here once they're created.</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    className="cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden group"
                    onClick={() => navigate(`/portal/projects/${project.id}`)}
                    data-testid="dashboard-project-card"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-muted">
                      <img
                        src={project.cover_image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-base">{project.title}</CardTitle>
                        <Badge
                          className={getStatusColor(project.status)}
                          data-testid="dashboard-project-status-badge"
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{project.description}</p>
                      <p className="text-xs text-muted-foreground">
                        Updated {new Date(project.updated_at).toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;