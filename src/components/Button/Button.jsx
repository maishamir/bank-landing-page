import "./Button.scss";

function Button({ className = "" }) {
  return <button className={`button ${className}`}>Request Invite</button>;
}

export default Button;
