import { Button } from "./components/ui/button";
import { useNavigate } from "react-router";

function App(){
    const navigate = useNavigate()

    return (
        <div className="flex min-h-svh flex-col items-center justify-center">
            <Button onClick={() => navigate("/login")}>ClickMe</Button>
        </div>
    )
}

export default App