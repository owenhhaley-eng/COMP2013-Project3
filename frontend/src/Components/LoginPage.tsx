import useAuthForm from "../hooks/useAuthForm";
import AuthFormComponent from "./AuthFormComponent";

export default function LoginPage() {
  const auth = useAuthForm("login");
  return (
    <div>
      <AuthFormComponent {...auth} currentPage="login" nextPage="register" />
    </div>
  );
}
