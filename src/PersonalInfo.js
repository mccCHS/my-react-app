import genericPhoto from './genericPhoto.png';

export function PersonalInfo() {
  return (
    <div className="section-text">
      <h2>Personal Information</h2>
      <h3>Caden Sedlacek</h3>
      <p>
        <img src={genericPhoto} alt="Caden Sedlacek" />
      </p>
      <p>I am amazing at piracy</p>
    </div>
  );
}

export default PersonalInfo;
