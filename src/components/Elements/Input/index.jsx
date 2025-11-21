import Label from "./Label";
import Input from "./Input";

const FormInput = (props) => {
    const {type, label, name, placeholder} = props;
    return (
        <div className="mb-6">
            <Label htmlFor={name}>{label}</Label>
            <Input type={type} name={name} placeholder={placeholder}/>
        </div>
    );
};

export default FormInput;