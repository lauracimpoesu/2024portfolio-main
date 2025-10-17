const ProjectCard = ({ image, title, description, alt }) => {
  return (
    <div className="card glass w-80 bg-base-100 shadow-xl">
      <figure>
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;