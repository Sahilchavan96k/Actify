function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><div className="page-eyebrow"><span className="eyebrow-line" />{eyebrow}</div><h1>{title}</h1>{description && <p className="page-subtitle">{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>;
}

export default PageHeading;
