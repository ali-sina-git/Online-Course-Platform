import { useState } from "react";
import Register from "@/components/Header/Register/Register";
import RegisterComplete from "@/components/Header/Register/RegisterComplete";

const RegisterPage = () => {
    const [verify,setVerify] = useState(false);

    return (
        <div className="flex justify-center flex-col items-center">
            {verify ? <RegisterComplete /> : <Register setVerify={setVerify} />}
        </div>
    )
}

export default RegisterPage;