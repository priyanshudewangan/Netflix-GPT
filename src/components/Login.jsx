import React, { useState, useRef, useEffect } from "react";
import { CheckValidate } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Header from "./Header";

import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 🔑 get user from Redux
  const user = useSelector((store) => store.user);

  // 🚫 if user already logged in → block login page
  useEffect(() => {
    if (user) {
      navigate("/browse");
    }
  }, [user]);

  const [isSignIn, setIsSignIn] = useState(true);
  const ToggleClick = () => setIsSignIn(!isSignIn);

  const Name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);

  const [errorMessage, setErrorMessage] = useState(null);

  const handleButtonClick = () => {
    const message = CheckValidate(
      isSignIn ? null : Name.current.value,
      email.current.value,
      password.current.value,
      !isSignIn
    );

    setErrorMessage(message);
    if (message) return;

    if (!isSignIn) {
      // SIGN UP
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then(() => {
          navigate("/browse");
        })
        .catch((error) => {
          setErrorMessage(error.message);
        });
    } else {
      // SIGN IN
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then(() => {
          navigate("/browse");
        })
        .catch((error) => {
          setErrorMessage(error.message);
        });
    }
  };

  // ⛔ prevent UI flash if user already exists
  if (user) return null;

  //handling Demo login

  const handleDemoLogin = () => {
  dispatch(
    addUser({
      uid: "demo-user",
      email: "demo@netflix.com",
      displayName: "Demo User",
    })
  );

  navigate("/browse");
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <Header />

      <img
        className="object-cover w-full h-full absolute"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/a92a67ee-cd07-46a8-8354-c431a96a97b0/web/IN-en-20251103-TRIFECTA-perspective_8a65e995-9926-414c-83c5-f7cc9af10871_large.jpg"
        alt="Netflix background"
      />

      <div className="relative text-white flex flex-col bg-black/80 p-8 rounded-md shadow-lg">
        <h2 className="text-3xl font-bold mb-6">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h2>

        {!isSignIn && (
          <div className="relative mb-4">
            <input
              ref={Name}
              type="text"
              className="peer w-80 pt-4 pb-2 px-3 text-sm border border-gray-400 rounded bg-black/60 text-white placeholder-transparent"
              placeholder="Full Name"
            />
            <label className="absolute left-3 top-3 text-gray-400 text-sm peer-focus:top-1 peer-focus:text-xs peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs">
              Full Name
            </label>
          </div>
        )}

        <div className="relative mb-4">
          <input
            ref={email}
            type="email"
            className="peer w-80 pt-4 pb-2 px-3 text-sm border border-gray-400 rounded bg-black/60 text-white placeholder-transparent"
            placeholder="Email"
          />
          <label className="absolute left-3 top-3 text-gray-400 text-sm peer-focus:top-1 peer-focus:text-xs peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs">
            Email
          </label>
        </div>

        <div className="relative mb-4">
          <input
            ref={password}
            type="password"
            className="peer w-80 pt-4 pb-2 px-3 text-sm border border-gray-400 rounded bg-black/60 text-white placeholder-transparent"
            placeholder="Password"
          />
          <label className="absolute left-3 top-3 text-gray-400 text-sm peer-focus:top-1 peer-focus:text-xs peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs">
            Password
          </label>
        </div>

        <p className="text-red-500 text-sm mb-3">{errorMessage}</p>

        <button
          onClick={handleButtonClick}
          className="w-80 p-3 bg-red-600 hover:bg-red-700 rounded font-semibold"
        >
          Continue
        </button>

        <p className="mt-4 text-center text-sm">
          New to Netflix?{" "}
          <span
            onClick={ToggleClick}
            className="cursor-pointer underline"
          >
            {isSignIn ? "Sign Up Now" : "Sign In now"}
          </span>
        </p>
        <div className="flex justify-center items-center">
          <button
            onClick={handleDemoLogin}
            className="mt-4 bg-red-500 p-2 rounded-lg"
          >
            Demo Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;