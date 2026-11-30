import { Navigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import { useLoginVM } from "../viewmodels/useLoginVM";
import PasswordRecovery from "./PasswordRecovery";
import Brand from "../components/Brand";
import loginIllustration from "../images/login/Ilustraçãofcv.svg";

export default function Login() {
  const {
    user,
    restoring,
    email,
    setEmail,
    senha,
    setSenha,
    visible,
    setVisible,
    busy,
    error,
    recovering,
    setRecovering,
    submit,
    beginRecovery,
  } = useLoginVM();

  if (user) return <Navigate to="/" replace />;
  if (restoring)
    return (
      <div className="loading-state" role="status">
        <span className="spinner" />
        <p>Verificando sua sessão…</p>
      </div>
    );

  return (
    <main className="login-page">
      <section
        className="login-visual"
        aria-label="Fundação Cristiano Varella: cuidado e compromisso com a vida."
      >
        <img
          src={loginIllustration}
          width={3840}
          height={2160}
          decoding="async"
          alt=""
        />
      </section>
      <section className="login-form-side" aria-labelledby="login-title">
        <div className="login-panel">
          <Brand />
          <div className="login-form-content">
            {recovering ? (
              <PasswordRecovery
                defaultEmail={email}
                onBack={() => setRecovering(false)}
              />
            ) : (
              <>
                <h1 id="login-title">Acesse sua conta</h1>
                <p>Entre com seus dados para continuar.</p>
                <form onSubmit={submit} aria-busy={busy}>
                  <div className="login-field">
                    <label className="login-label" htmlFor="login-email">
                      E-mail
                    </label>
                    <div className="login-input">
                      <UserRound size={24} aria-hidden="true" />
                      <input
                        id="login-email"
                        type="email"
                        required
                        autoComplete="username"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Digite seu e-mail"
                        disabled={busy}
                      />
                    </div>
                  </div>
                  <div className="login-field">
                    <label className="login-label" htmlFor="login-senha">
                      Senha
                    </label>
                    <div className="login-input">
                      <LockKeyhole size={24} aria-hidden="true" />
                      <input
                        id="login-senha"
                        type={visible ? "text" : "password"}
                        required
                        autoComplete="current-password"
                        value={senha}
                        onChange={(event) => setSenha(event.target.value)}
                        placeholder="Digite sua senha"
                        disabled={busy}
                      />
                      <button
                        type="button"
                        className="icon-button"
                        aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                        onClick={() => setVisible(!visible)}
                      >
                        {visible ? <EyeOff size={23} /> : <Eye size={23} />}
                      </button>
                    </div>
                    <button
                      className="login-forgot"
                      type="button"
                      onClick={beginRecovery}
                    >
                      Esqueci minha senha
                    </button>
                  </div>
                  {error && (
                    <p className="form-error" role="alert">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="btn btn-primary login-submit"
                    disabled={busy}
                  >
                    {busy ? "Entrando…" : "Entrar"}
                    <ArrowRight size={23} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
        <footer className="login-footer">
          © {new Date().getFullYear()} Fundação Cristiano Varella
        </footer>
      </section>
    </main>
  );
}
