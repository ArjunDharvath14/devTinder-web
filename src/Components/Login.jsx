import { useState } from "react";
import axios from "axios";
import.meta.env.VITE_BASE_URL;
import { useDispatch } from "react-redux";
import { adduser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [firstName,setFirstName]=useState("");
  const [lastName,setLastName]=useState("");
  const [emailId,setEmailId]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [isLoginForm,setIsLoginForm]=useState(true);
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const handleLogin=async()=>{
      try{
        const res=await axios.post(import.meta.env.VITE_BASE_URL+"/login",{emailId,password},{withCredentials:true});
        dispatch(adduser(res.data));
         return navigate("/");
      }
      catch(err)
      {
        setError(err.response?.data);
      }
  }
  const handleSignUp=async()=>{
    try{
      const res=await axios.post(BASE_URL+"/signup",{firstName,lastName,emailId,password},{withCredentials:true});
      dispatch(adduser(res.data.data));
      return navigate("/profile");

    }
    catch(err){
       setError(err.response?.data);
    }
  }

  return (
    <div className="flex justify-center my-10">
      <div className="card bg-base-200 w-96 shadow-sm">
  <div className="card-body">
    <h2 className="card-title justify-center">{isLoginForm?"Login":"Sign Up"}</h2>
    
    <div>
      {!isLoginForm &&(<><label className="form-control w-full max-w-xs my-2">
        <div className="label">
          <span className="label-text ">First name</span>

        </div>
        <input 
        type="text"
        value={firstName}
        className="input input-bordered w-full max-w-xs"
        onChange={(e)=>setFirstName(e.target.value)}
        />
      </label>
      <label className="form-control w-full max-w-xs my-2">
        <div className="label">
          <span className="label-text ">Last Name</span>

        </div>
        <input 
        type="text"
        value={lastName}
        className="input input-bordered w-full max-w-xs"
        onChange={(e)=>setLastName(e.target.value)}
        />
      </label></>)}
      <label className="form-control w-full max-w-xs my-2">
        <div className="label">
          <span className="label-text ">Email ID</span>

        </div>
        <input 
        type="text"
        value={emailId}
        className="input input-bordered w-full max-w-xs"
        onChange={(e)=>setEmailId(e.target.value)}
        />
      </label>
      <label className="form-control w-full max-w-xs my-2">
        <div className="label">
          <span className="label-text ">Password</span>

        </div>
        <input 
        type="text"
        value={password}
        className="input input-bordered w-full max-w-xs"
         onChange={(e)=>setPassword(e.target.value)}
        />
      </label>
    </div>
    <p className="text-red-500">{error}</p>
    <div className="card-actions justify-center">
      <button className="btn btn-primary py-2" onClick={isLoginForm ? handleLogin:handleSignUp}>{isLoginForm?"Login":"Sign Up"}</button>
    </div>
    <p className="cursor-pointer m-auto" onClick={()=>setIsLoginForm(value=>!value)}>{isLoginForm?"New user? SignUp Here":"Existing user? Login in Here"}</p>
  </div>
</div>
    </div>
  )
}

export default Login;