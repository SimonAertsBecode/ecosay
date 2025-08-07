import { useState, useEffect, useRef } from "react";
import { Briefcase, User, Mail, BookOpen } from "lucide-react";
import "./SecondaryNavigation.css";

const SecondaryNavigation = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const navRef = useRef<HTMLElement>(null);

  const secondaryNavItems = [
    { id: "item1", label: "Services", href: "#services", icon: Briefcase },
    { id: "item2", label: "À propos", href: "#about", icon: User },
    { id: "item3", label: "Contact", href: "#contact", icon: Mail },
    { id: "item4", label: "Blog", href: "#blog", icon: BookOpen },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsCollapsed(true);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent) => {
    if (isCollapsed && !e.defaultPrevented) {
      e.preventDefault();
      setIsCollapsed(false);
    }
  };

  return (
    <nav
      ref={navRef}
      className={`secondary-nav ${isCollapsed ? "collapsed" : ""}`}
      onClick={handleNavClick}
    >
      <button
        className="secondary-nav-toggle"
        onClick={(e) => {
          e.stopPropagation();
          setIsCollapsed(!isCollapsed);
        }}
        aria-label={
          isCollapsed ? "Développer navigation" : "Réduire navigation"
        }
      >
        <span className="toggle-icon">{isCollapsed ? "→" : "←"}</span>
      </button>

      <div className="secondary-nav-content">
        {secondaryNavItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <a
              key={item.id}
              href={item.href}
              className="secondary-nav-item"
              title={isCollapsed ? item.label : ""}
              onClick={() => {
                if (isCollapsed) setIsCollapsed(false);
              }}
            >
              <div className="item-content">
                <span className="item-icon">
                  <IconComponent size={18} />
                </span>
                <span className="item-label">{item.label}</span>
              </div>
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default SecondaryNavigation;
