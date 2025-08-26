import { AppRouter } from "./routes/AppRouter";
import { BootstrapHydrator } from "./app/providers/BootstrapHydrator";

export function App() { 
    return (
        <>
            <BootstrapHydrator/>
            <AppRouter/>
        </>
    )
}
