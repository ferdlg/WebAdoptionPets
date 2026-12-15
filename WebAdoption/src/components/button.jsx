import '../assets/styles/components/button.css';
import { MdPets } from "react-icons/md";

const Button = ({ label = "Ver más", onClick }) => {
  return (
    <button onClick={onClick} className="button__element" type="button">
      {label}
      <MdPets aria-hidden="true" />
    </button>
  );
};

export default Button;
