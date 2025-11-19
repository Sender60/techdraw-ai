import './breadcrumbs.scss';

interface BreadcrumbsProps {
  items: string[];
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  return (
    <div className="custom-breadcrumbs">
      {items.map((item, index) => (
        <div key={index} className="breadcrumb-item">
          <span className={`breadcrumb-text ${index === items.length - 1 ? 'active' : ''}`}>{item}</span>
          {index < items.length - 1 && <span className="breadcrumb-separator">{'>'}</span>}
        </div>
      ))}
    </div>
  );
};

export default Breadcrumbs;
