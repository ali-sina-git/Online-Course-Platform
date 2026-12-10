import Login1 from "@/components/Header/Login/Login1";
import Login2 from "@/components/Header/Login/Login2";
import Login3 from "@/components/Header/Login/Login3";

const LoginPage = (stage: any) => {
    return (
        <div className="pt-[64px] flex justify-center flex-col items-center text-right">
            {stage.stage1=='stage1' && <Login1 stage1={stage.stage1} setStage1={stage.setStage1} />}
            {stage.stage1=='stage2' && <Login2 stage1={stage.stage1} setStage1={stage.setStage1} />}
            {stage.stage1=='stage3' && <Login3 stage1={stage.stage1} setStage1={stage.setStage1} />}
        </div>
    )
}

export default LoginPage;