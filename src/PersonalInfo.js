function PersonalInfo({ headerTitle, name, photo, description }) {
  return (
    <section className="section-text">
      <h2>{headerTitle}</h2>
      <h3>{name}</h3>
      {photo && (
        <img
          src={photo.me}
          width={photo.width}
          alt={"photo of " + name}
        />
      )}
      <p>{description}</p>
    </section>
  );
}

export default PersonalInfo;
