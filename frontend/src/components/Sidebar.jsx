
import {
    LayoutDashboard,
    Users,
    CheckSquare,
    Settings,
    Layers,
    ListTodo
} from "lucide-react";



function Sidebar({ activePage, onNavigate }) {

    const menuItems = [
        {
            name: "Dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Teams",
            icon: Users
        },
        {
            name: "Tasks",
            icon: CheckSquare
        },
        {
            name: "My Tasks",
            icon: ListTodo
        },
        {
            name: "Settings",
            icon: Settings
        }
    ];

   const handleNavigation = (page) => {
  onNavigate(page);
};

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Layers size={28} />
                <h2>TeamFlow</h2>
            </div>

            <p className="sidebar-label">MENU</p>

            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.name}
                            className={`sidebar-item ${activePage === item.name ? "active" : ""
                                }`}
                            onClick={() => handleNavigation(item.name)}
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <p>TeamFlow Workspace</p>
                <span>Manage your work efficiently.</span>
            </div>
        </aside>
    );
}

export default Sidebar;
