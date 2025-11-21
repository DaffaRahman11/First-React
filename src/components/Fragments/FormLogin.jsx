import FormInput from "../Elements/Input";
import Button from "../Elements/Button";

const FormLogin = () => {
    return (
        <form action="" className="">
            <FormInput type="email" label="Email" name="email" placeholder="example@mail.com"></FormInput>
            <FormInput type="password" label="Password" name="password" placeholder="******"></FormInput>
            <Button classname="bg-blue-600 hover:bg-blue-400 w-full">Login</Button>
        </form>
    );
};

export default FormLogin;