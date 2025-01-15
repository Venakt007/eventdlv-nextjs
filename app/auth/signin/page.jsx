"use client"

import SignInForm from "@/components/forms/auth/SignInForm"
import googleLogo from "assets/icons/google.svg"
import facebookLogo from "assets/icons/Facebook.svg"
import appleLogo from "assets/icons/apple.svg"
import { useState } from "react"
import SignUpForm from "@/components/forms/auth/SignUpForm"
import Image from "next/image"

function SignIn() {
  const [isLoginActive, setIsLoginActive] = useState(true)

  return (
    <>
      <h2 className="text-center text-sm text-black mb-3">
        {isLoginActive
          ? "Welcome Back to EventDTL"
          : "Create an Account on EventDTL"}
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          padding: "12px",
          backgroundColor: "#323334",
          borderRadius: "33px",
          maxWidth: "329px",
          maxHeight: "69px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <button
          style={{
            padding: isLoginActive ? "10px 50px" : "5px 40px", // Larger padding for active state
            fontSize: isLoginActive ? "16px" : "12px", // Increase font size for active state
            color: "#fff",
            backgroundColor: isLoginActive ? "#4e4f51" : "#323334",
            borderRadius: "33px",
            transition: "all 0.3s ease",
          }}
          onClick={() => setIsLoginActive(true)}
        >
          Login
        </button>
        <button
          style={{
            padding: !isLoginActive ? "10px 30px" : "5px 20px", // Larger padding for active state
            fontSize: !isLoginActive ? "16px" : "12px", // Increase font size for active state
            color: "#fff",
            backgroundColor: !isLoginActive ? "#4e4f51" : "#323334",
            borderRadius: "33px",
            transition: "all 0.3s ease",
          }}
          onClick={() => setIsLoginActive(false)}
        >
          Register
        </button>
      </div>
      <p className="my-2 text-center text-sm text-gray-600">
        {isLoginActive
          ? "Login to access your EventDTL Account"
          : "Sign up to create your EventDTL Account"}
      </p>
      {isLoginActive ? <SignInForm /> : <SignUpForm />}

      <div className="text-center mt-4 text-sm text-gray-600">
        {isLoginActive ? (
          <>
            Don't have an account?{" "}
            <span
              className="text-[#ff8682] cursor-pointer"
              onClick={() => setIsLoginActive(false)}
            >
              Sign up
            </span>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <span
              className="text-[#ff8682] cursor-pointer"
              onClick={() => setIsLoginActive(true)}
            >
              Login
            </span>
          </>
        )}
      </div>

      <div className="mt-4">
        <div className="flex-grow border-t border-gray-300"></div>

        <div className="flex justify-center items-center space-x-6 px-4 py-2">
          <Image
            src={googleLogo}
            alt="Google"
            className="w-8 h-8 cursor-pointer transition-transform transform hover:scale-110"
          />
          <Image
            src={facebookLogo}
            alt="Facebook"
            className="w-8 h-8 cursor-pointer transition-transform transform hover:scale-110"
          />
          <Image
            src={appleLogo}
            alt="Apple"
            className="w-8 h-8 cursor-pointer transition-transform transform hover:scale-110"
          />
        </div>
      </div>
    </>
  )
}

export default SignIn
