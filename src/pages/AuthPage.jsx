import {useContext, useState} from "react";
import {useForm} from "react-hook-form";
import {AuthContext} from "../context/AuthContext.jsx";
import {useNavigate} from "react-router-dom";

function AuthPage() {
    const navigate = useNavigate();
  const [mode,setMode] = useState('sign-up');
  const [error,setError] = useState(null);
  const {signUp,user,logIn} = useContext(AuthContext);
  const {register,handleSubmit,formState:{errors}} = useForm()

  const submitData = (data) => {
      setError(null);
      let result;
      if(mode === "sign-up"){
          result = signUp(data.email,data.password);
      } else {
          result = logIn(data.email,data.password);
      }
      if(result.success){
          navigate('/')
      }else{
          setError(result.error);
      }
      console.log(result);
  }

    return (
        <div className={'page'}>
            <div className={'container'}>
                <div className={'auth-container'}>
                    {user && <p className={'auth-state'}>Account successfully created</p>}
                    <h1 className={'page-title'}>
                        {mode === "sign-up" ? "Sign Up" : "Login "}
                    </h1>
                    <form className={'auth-form'} onSubmit={handleSubmit(submitData)}>
                        {error && <div className={'error-message'}>{error}</div>}
                        <div className={'form-group'}>
                            <label className={'form-label'} htmlFor={'email'}>Email</label>
                            <input type={'email'} id={'email'} placeholder={'Email'} className={'form-input'} {...register("email",{
                                required: "Please enter your email"
                            })}/>
                            <p className={'form-error'}>{errors.email?.message}</p>
                        </div>
                        <div className={'form-group'}>
                            <label className={'form-label'} htmlFor={'password'}>Password</label>
                            <input type={'text'} id={'password'} placeholder={'Password'} className={'form-input'} {...register("password",{
                                required:"Please enter your password"
                            })}/>
                            <p className={'form-error'}>{errors.password?.message}</p>
                        </div>
                      <button className={'btn btn-primary'} type={'submit'}>
                          {mode === "sign-up" ? "Sign Up" : "Login "}
                      </button>
                    </form>

                    <div className={'auth-switch'}>
                        {mode === "sign-up" ? <p>Already have an account? <span className={'auth-link'}
                            onClick={()=>setMode('login')}>Login</span> </p> :
                            <p>Don't have an account? <span className={'auth-link'} onClick={()=>setMode('sign-up')}>Sign Up</span> </p>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AuthPage;