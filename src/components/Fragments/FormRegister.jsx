import FormInput from "../Elements/Input";
import Button from "../Elements/Button";

const FormRegister = () => {
    return (
        <form action="" className="">
            <FormInput type="text" label="Full Name" name="name" placeholder="Daffa Rahman"></FormInput>
            <FormInput type="email" label="Email" name="email" placeholder="example@mail.com"></FormInput>
            <FormInput type="password" label="Password" name="password" placeholder="******"></FormInput>
            <FormInput type="password" label="Confirm Password" name="confirm_password" placeholder="******"></FormInput>
            <Button classname="bg-blue-600 hover:bg-blue-400 w-full">Register</Button>
        </form>
    );
};

export default FormRegister;