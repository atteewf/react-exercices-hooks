import "../App.css";
import { useRef } from "react";

function LoginForm() {
  const RefMail = useRef(null);
  const RefPassword = useRef(null);
  return (
    <>
      <input type="email" ref={RefMail} />
      <input type="password" ref={RefPassword} />
      <button onClick={() => RefMail.current?.focus()}>Focus Email</button>
      <button onClick={() => RefPassword.current?.focus()}>
        Focus Mot de Passe
      </button>
      <button
        onClick={() => {
          RefMail.current.value = "";
          RefPassword.current.value = "";
          return RefPassword.current?.focus();
        }}
      >
        Reset
      </button>
    </>
  );
}

export default LoginForm;
