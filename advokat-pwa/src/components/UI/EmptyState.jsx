// src/components/UI/EmptyState.jsx
const EmptyState = ({ icon, title, description, action }) => {
  return (
    <div className="text-center py-5 my-5">
      <div className="mb-4">
        <span className="display-1 opacity-50">{icon}</span>
      </div>
      <h4 className="text-muted mb-2">{title}</h4>
      <p className="text-muted mb-4">{description}</p>
      {action && action}
    </div>
  );
};

export default EmptyState;
