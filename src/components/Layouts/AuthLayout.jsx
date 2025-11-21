import { Link } from "react-router-dom";

const AuthLayout = (props) => {
    const {children, title, type} = props;
    return (
      <div className="flex justify-center min-h-screen items-center">
        <div className="w-full max-w-xs py-10 px-10 bg-blue-100 rounded-2xl">
          <h1 className="text-3xl  font-bold mb-2 text-blue-600">
            {title}
          </h1>
          <p className="font-medium text-slate-500 mb-8">
            Welcom, Please Enter Your Details
          </p>
          {children}
          <Navigation type={type}></Navigation>
        </div>
      </div>
    );
};

const Navigation = ({type}) => {
  if (type === "login"){
    return (
      <p className="text-sm my-5 text-center">
          Don't Have an account ? 
          <Link to="/register" className="font-bold text-blue-700 hover:text-blue-400"> Register</Link> 
      </p>
    );
  }else {
    return (
      <p className="text-sm my-5 text-center">
          Have an account ? 
          <Link to="/login" className="font-bold text-blue-700 hover:text-blue-400"> Login</Link> 
      </p>
    );
  }
  
};
export default AuthLayout;