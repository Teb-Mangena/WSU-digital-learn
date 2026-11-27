// import { useState } from "react";
// import { useLogin } from "../hooks/useLogin";
// import "../styles/forms/Login.css";
// import { useDemoLogin } from "../hooks/useDemoLogin";

// const Login = () => {
//   const [email,setEmail] = useState('');
//   const [password,setPassword] = useState('');
//   const {login,error,isLoading} = useLogin();
//   const {login:loginDemo,error:demoErro,isLoading:demoLoading} = useDemoLogin();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await login(email,password);
//   }

//   const handleDemoSubmit = async (e) => {
//     e.preventDefault();

//     await login(email,password);
//   } 

//   return (
//     <main className="web-container">
//       <div className="login-form-cont">


//         <form className="login" onSubmit={handleSubmit}>

//           <h1>Login</h1>

//           <div className="login-icon">
//             <img src="/icons/Login-bro.png" alt="login-icon" />
//           </div>

//           <label>Email:</label>
//           <input 
//             type="email" 
//             placeholder="e.g learnemail67@gmail.com" 
//             onChange={(e)=>setEmail(e.target.value)}
//             value={email}    
//           />
//           <label>Password:</label>
//           <input 
//             type="password" 
//             placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)}
//             value={password} 
//           />

//           <button className="btn-login" disabled={isLoading}>Login</button>

//           <div>
//             <button style={} className="btn-login" disabled={isLoading}>Login</button>
//           <div>

//           {error && <div className="err-mssg">{error}</div>}
//         </form>
//       </div>
//     </main>
//   );
// };

// export default Login;

import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useDemoLogin } from "../hooks/useDemoLogin";
import "../styles/forms/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, error, isLoading } = useLogin();
  const { login: loginDemo, error: demoError, isLoading: demoLoading } = useDemoLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    await loginDemo();
  };

  return (
    <main className="web-container">
      <div className="login-form-cont">
        <form className="login" onSubmit={handleSubmit}>
          <h1>Login</h1>

          <div className="login-icon">
            <img src="/icons/Login-bro.png" alt="login-icon" />
          </div>

          <label>Email:</label>
          <input
            type="email"
            placeholder="e.g learnemail67@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />

          <button type="submit" className="btn-login" disabled={isLoading || demoLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>

          <div
            style={{
              marginTop: "16px",
              paddingTop: "14px",
              borderTop: "1px solid #e0e0e0",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "0.85rem", color: "#555", marginBottom: "8px" }}>
              Learner accounts are registered by school admins. Want to explore the platform?
            </p>
            <button
              type="button"
              onClick={handleDemoSubmit}
              className="btn-login"
              style={{
                backgroundColor: "transparent",
                color: "#0f766e",
                border: "1.5px solid #0f766e",
              }}
              disabled={isLoading || demoLoading}
            >
              {demoLoading ? "Loading Demo..." : "Try Demo Learner Account"}
            </button>
          </div>

          {error && <div className="err-mssg">{error}</div>}
          {demoError && <div className="err-mssg">{demoError}</div>}
        </form>
      </div>
    </main>
  );
};

export default Login;