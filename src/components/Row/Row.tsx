import React from 'react';

interface RowProps {
  className?: string;
  type?: "vertical" | "horizontal";
  as?: "div" | "nav" | "ul" | "li";
  children: React.ReactNode;
}


const Row: React.FC<RowProps> = ({className, type = "vertical", as = 'div', children }) => {
 
const dynamicClassName = `flex ${type === 'vertical' ? 'flex-col justify-center' : 'items-center'} ${className}` 

  switch (as) {
    case 'div':
      return <div className={dynamicClassName}>{children}</div>
        case 'nav':
      return <nav className={dynamicClassName}>{children}</nav>
        case 'ul':
      return <ul className={`flex flex-col ${className}`}>{children}</ul>
        case 'li':
      return  <li className={dynamicClassName}>{children}</li>
  
    default:
      return null
  
  }
};

export default Row;
