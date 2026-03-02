import React from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Image, 
  Settings, 
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ExtranetLayout = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Tableau de bord', path: '/extranet', icon: LayoutDashboard },
    { name: 'Documents', path: '/extranet/documents', icon: FileText },
    { name: 'Photos des passages', path: '/extranet/photos', icon: Image },
    { name: 'Mon compte', path: '/extranet/compte', icon: Settings },
  ];

  const isActive = (path) => {
    if (path === '/extranet') {
      return location.pathname === '/extranet';
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20" data-testid="extranet-layout">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-violet-600 text-white shadow-lg flex items-center justify-center"
        data-testid="sidebar-toggle"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-20 left-0 h-[calc(100vh-5rem)] w-72 bg-white border-r border-slate-100 z-40 transform transition-transform lg:transform-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        data-testid="sidebar"
      >
        <div className="p-6 h-full flex flex-col">
          {/* User info */}
          <div className="mb-8 p-4 rounded-2xl bg-slate-50">
            <div className="font-semibold text-slate-900 mb-1">{user?.company_name}</div>
            <div className="text-sm text-slate-500">{user?.contact_name}</div>
          </div>

          {/* Navigation */}
          <nav className="flex-1">
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
                    data-testid={`sidebar-${item.name.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    <item.icon size={20} strokeWidth={1.5} />
                    <span>{item.name}</span>
                    {isActive(item.path) && (
                      <ChevronRight size={16} className="ml-auto" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={handleLogout}
              className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600"
              data-testid="logout-button"
            >
              <LogOut size={20} strokeWidth={1.5} />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="lg:ml-72 min-h-[calc(100vh-5rem)]">
        <div className="p-6 md:p-8 max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default ExtranetLayout;
