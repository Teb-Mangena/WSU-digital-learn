import { useState } from "react"
import { useAuthContext } from "./useAuthContext";

export const useDemoLogin = () => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  const { dispatch } = useAuthContext();

  const login = async () => {
    setIsLoading(true);
    setError(null);

    // JUST DEMO NO REAL ACCOUNTS
    const email = "tebatsomangena8@gmail.com";
    const password = "@ManT237";

    const response = await fetch('https://wsu-dl-server.onrender.com/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const json = await response.json();

    if (!response.ok) {
      setIsLoading(false);
      setError(json.error);
    }
    if (response.ok) {
      // save user to the localstorage
      localStorage.setItem('user', JSON.stringify(json));

      // update auth context
      dispatch({ type: 'LOGIN', payload: json })

      setIsLoading(false);
    }
  }

  return { login, error, isLoading }
}